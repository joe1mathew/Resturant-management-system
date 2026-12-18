
/************************************************************
 INVENTORY & ORDER MANAGEMENT SYSTEM
 Google Sheets + Google Apps Script
************************************************************/

const SPREADSHEET_ID = "1rk9QvSLVkuYIX7c2U2-x61aSBErACwEb2wi8m0qatt8";

const ITEMS_SHEET = "items ";
const ORDERS_SHEET = "orders ";


/************************************************************
 1. COMMON FUNCTIONS
************************************************************/

function getSpreadsheet() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function getSheet(sheetName) {
  const ss = getSpreadsheet();

  const sheet = ss.getSheets().find(
    s => s.getName().trim().toLowerCase() ===
         String(sheetName).trim().toLowerCase()
  );

  if (!sheet) {
    throw new Error(
      "Sheet not found: " + sheetName +
      ". Available sheets: " +
      ss.getSheets().map(s => s.getName()).join(", ")
    );
  }

  return sheet;
}

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[\s_-]+/g, "");
}

function getHeaders(sheet) {
  if (sheet.getLastColumn() === 0) {
    throw new Error("No headers found in " + sheet.getName());
  }

  return sheet.getRange(
    1, 1, 1, sheet.getLastColumn()
  ).getDisplayValues()[0].map(normalize);
}

function getColumnIndex(headers, aliases, label) {
  const normalizedAliases = aliases.map(normalize);

  for (const alias of normalizedAliases) {
    const index = headers.indexOf(alias);
    if (index !== -1) return index;
  }

  throw new Error(
    "Missing column: " + label +
    ". Available headers: " + headers.join(", ")
  );
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function getRequestData(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (error) {
      return e.parameter || {};
    }
  }

  return (e && e.parameter) ? e.parameter : {};
}


/************************************************************
 2. ITEM LOOKUP
************************************************************/

function findItemRow(itemId) {
  const sheet = getSheet(ITEMS_SHEET);
  const headers = getHeaders(sheet);

  const idCol = getColumnIndex(
    headers,
    ["item id", "itemid", "id"],
    "item id"
  );

  const values = sheet.getDataRange().getValues();

  for (let i = 1; i < values.length; i++) {
    if (
      String(values[i][idCol]).trim() ===
      String(itemId).trim()
    ) {
      return {
        sheet: sheet,
        row: i + 1,
        headers: headers,
        values: values[i]
      };
    }
  }

  return null;
}


/************************************************************
 3. SETUP SHEETS
 Run setupSheets() once
************************************************************/

function setupSheets() {
  const items = getSheet(ITEMS_SHEET);
  const orders = getSheet(ORDERS_SHEET);

  const itemHeaders = getHeaders(items);
  const orderHeaders = getHeaders(orders);

  getColumnIndex(
    itemHeaders, ["item id", "itemid", "id"], "item id"
  );

  getColumnIndex(itemHeaders, ["name"], "name");
  getColumnIndex(itemHeaders, ["price"], "price");
  getColumnIndex(itemHeaders, ["stock"], "stock");

  getColumnIndex(
    itemHeaders, ["img url", "image url", "image"], "img url"
  );

  // Recognize common order item ID header variations
  getColumnIndex(
    orderHeaders,
    [
      "order itemid",
      "order item id",
      "item id",
      "itemid",
      "item"
    ],
    "order item ID"
  );

  getColumnIndex(
    orderHeaders,
    ["orderid", "order id", "order"],
    "order ID"
  );

  getColumnIndex(orderHeaders, ["price"], "price");

  getColumnIndex(
    orderHeaders,
    ["quanitity", "quantity", "qty"],
    "quantity"
  );

  [
    "status",
    "payment status",
    "stock deducted"
  ].forEach(header => {
    if (!orderHeaders.includes(normalize(header))) {
      orders.getRange(
        1,
        orders.getLastColumn() + 1
      ).setValue(header);

      orderHeaders.push(normalize(header));
    }
  });

  Logger.log("Setup completed successfully!");
  Logger.log("Items sheet: " + items.getName());
  Logger.log("Orders sheet: " + orders.getName());

  return "Setup successful";
}


/************************************************************
 4. GET ITEMS
************************************************************/

function getItems() {
  const sheet = getSheet(ITEMS_SHEET);
  const headers = getHeaders(sheet);

  const idCol = getColumnIndex(
    headers, ["item id", "itemid", "id"], "item id"
  );

  const nameCol = getColumnIndex(headers, ["name"], "name");
  const priceCol = getColumnIndex(headers, ["price"], "price");
  const stockCol = getColumnIndex(headers, ["stock"], "stock");

  const imgCol = getColumnIndex(
    headers, ["img url", "image url", "image"], "img url"
  );

  const values = sheet.getDataRange().getValues();

  return values.slice(1)
    .filter(row => row[idCol] !== "")
    .map(row => ({
      itemId: row[idCol],
      name: row[nameCol],
      price: Number(row[priceCol]) || 0,
      stock: Number(row[stockCol]) || 0,
      imgUrl: row[imgCol] || ""
    }));
}


/************************************************************
 5. ADD ITEM
************************************************************/

function addItem(data) {
  const sheet = getSheet(ITEMS_SHEET);
  const headers = getHeaders(sheet);

  const idCol = getColumnIndex(
    headers, ["item id", "itemid", "id"], "item id"
  );

  const nameCol = getColumnIndex(headers, ["name"], "name");
  const priceCol = getColumnIndex(headers, ["price"], "price");
  const stockCol = getColumnIndex(headers, ["stock"], "stock");

  const imgCol = getColumnIndex(
    headers, ["img url", "image url", "image"], "img url"
  );

  const name = String(data.name || "").trim();
  const price = Number(data.price);
  const stock = Number(data.stock);

  if (!name) throw new Error("Item name is required.");

  if (!Number.isFinite(price) || price < 0) {
    throw new Error("Invalid item price.");
  }

  if (!Number.isInteger(stock) || stock < 0) {
    throw new Error("Invalid stock quantity.");
  }

  const itemId = String(
    data.itemId || ("ITEM-" + Date.now())
  ).trim();

  if (findItemRow(itemId)) {
    throw new Error("Item ID already exists: " + itemId);
  }

  const row = new Array(headers.length).fill("");

  row[idCol] = itemId;
  row[nameCol] = name;
  row[priceCol] = price;
  row[stockCol] = stock;
  row[imgCol] = data.imgUrl || "";

  sheet.appendRow(row);

  return {
    success: true,
    message: "Item added successfully",
    itemId: itemId
  };
}


/************************************************************
 6. GET ORDERS
************************************************************/

function getOrders() {
  const sheet = getSheet(ORDERS_SHEET);
  const headers = getHeaders(sheet);

  const itemIdCol = getColumnIndex(
    headers,
    ["order itemid", "order item id", "item id", "itemid", "item"],
    "order item ID"
  );

  const orderIdCol = getColumnIndex(
    headers, ["orderid", "order id", "order"], "order ID"
  );

  const priceCol = getColumnIndex(headers, ["price"], "price");

  const quantityCol = getColumnIndex(
    headers, ["quanitity", "quantity", "qty"], "quantity"
  );

  const statusCol = getColumnIndex(
    headers, ["status"], "status"
  );

  const paymentCol = getColumnIndex(
    headers, ["payment status"], "payment status"
  );

  const deductedCol = getColumnIndex(
    headers, ["stock deducted"], "stock deducted"
  );

  const values = sheet.getDataRange().getValues();

  return values.slice(1)
    .filter(row => row[orderIdCol] !== "")
    .map(row => ({
      itemId: row[itemIdCol],
      orderId: row[orderIdCol],
      price: Number(row[priceCol]) || 0,
      quantity: Number(row[quantityCol]) || 0,
      status: row[statusCol] || "Pending",
      paymentStatus: row[paymentCol] || "Unpaid",
      stockDeducted:
        row[deductedCol] === true ||
        normalize(row[deductedCol]) === "true"
    }));
}


/************************************************************
 7. CREATE MULTI-ITEM ORDER
************************************************************/

function createOrder(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const sheet = getSheet(ORDERS_SHEET);
    const headers = getHeaders(sheet);

    if (!Array.isArray(data.items) || !data.items.length) {
      throw new Error("Please provide order items.");
    }

    const itemIdCol = getColumnIndex(
      headers,
      ["order itemid", "order item id", "item id", "itemid", "item"],
      "order item ID"
    );

    const orderIdCol = getColumnIndex(
      headers, ["orderid", "order id", "order"], "order ID"
    );

    const priceCol = getColumnIndex(headers, ["price"], "price");

    const quantityCol = getColumnIndex(
      headers, ["quanitity", "quantity", "qty"], "quantity"
    );

    const statusCol = getColumnIndex(headers, ["status"], "status");
    const paymentCol = getColumnIndex(
      headers, ["payment status"], "payment status"
    );

    const deductedCol = getColumnIndex(
      headers, ["stock deducted"], "stock deducted"
    );

    const combined = {};

    data.items.forEach(item => {
      const id = String(item.itemId || "").trim();
      const qty = Number(item.quantity);

      if (!id) throw new Error("Missing item ID.");

      if (!Number.isInteger(qty) || qty <= 0) {
        throw new Error("Invalid quantity for " + id);
      }

      combined[id] = (combined[id] || 0) + qty;
    });

    const lines = [];

    Object.keys(combined).forEach(id => {
      const found = findItemRow(id);

      if (!found) throw new Error("Item not found: " + id);

      const stockCol = getColumnIndex(
        found.headers, ["stock"], "stock"
      );

      const priceItemCol = getColumnIndex(
        found.headers, ["price"], "price"
      );

      const stock = Number(found.values[stockCol]);
      const qty = combined[id];

      if (!Number.isFinite(stock) || stock < qty) {
        throw new Error(
          "Insufficient stock for " + id +
          ". Available: " + stock
        );
      }

      lines.push({
        itemId: id,
        quantity: qty,
        price: Number(found.values[priceItemCol])
      });
    });

    const orderId = "ORD-" + Date.now();

    const rows = lines.map(item => {
      const row = new Array(headers.length).fill("");

      row[itemIdCol] = item.itemId;
      row[orderIdCol] = orderId;
      row[priceCol] = item.price;
      row[quantityCol] = item.quantity;
      row[statusCol] = "Pending";
      row[paymentCol] = "Unpaid";
      row[deductedCol] = false;

      return row;
    });

    sheet.getRange(
      sheet.getLastRow() + 1,
      1,
      rows.length,
      headers.length
    ).setValues(rows);

    return {
      success: true,
      message: "Order created successfully",
      orderId: orderId,
      items: lines
    };

  } finally {
    lock.releaseLock();
  }
}


/************************************************************
 8. UPDATE ORDER STATUS
 Stock deducts only once when Approved.
************************************************************/

function updateOrderStatus(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const orderId = String(data.orderId || "").trim();
    const newStatus = String(data.status || "").trim();

    if (!orderId || !newStatus) {
      throw new Error("Order ID and status are required.");
    }

    const sheet = getSheet(ORDERS_SHEET);
    const headers = getHeaders(sheet);
    const values = sheet.getDataRange().getValues();

    const orderIdCol = getColumnIndex(
      headers, ["orderid", "order id", "order"], "order ID"
    );

    const itemIdCol = getColumnIndex(
      headers,
      ["order itemid", "order item id", "item id", "itemid", "item"],
      "order item ID"
    );

    const quantityCol = getColumnIndex(
      headers, ["quanitity", "quantity", "qty"], "quantity"
    );

    const statusCol = getColumnIndex(
      headers, ["status"], "status"
    );

    const deductedCol = getColumnIndex(
      headers, ["stock deducted"], "stock deducted"
    );

    const matching = [];

    for (let i = 1; i < values.length; i++) {
      if (String(values[i][orderIdCol]).trim() === orderId) {
        matching.push({
          row: i + 1,
          itemId: values[i][itemIdCol],
          quantity: Number(values[i][quantityCol]),
          deducted:
            values[i][deductedCol] === true ||
            normalize(values[i][deductedCol]) === "true"
        });
      }
    }

    if (!matching.length) {
      throw new Error("Order not found: " + orderId);
    }

    if (normalize(newStatus) === "approved") {
      const totals = {};

      matching.forEach(order => {
        if (!order.deducted) {
          const id = String(order.itemId).trim();

          totals[id] = (totals[id] || 0) + order.quantity;
        }
      });

      const updates = [];

      Object.keys(totals).forEach(id => {
        const found = findItemRow(id);

        if (!found) throw new Error("Item not found: " + id);

        const stockCol = getColumnIndex(
          found.headers, ["stock"], "stock"
        );

        const currentStock = Number(found.values[stockCol]);
        const required = totals[id];

        if (!Number.isFinite(currentStock) ||
            currentStock < required) {
          throw new Error(
            "Insufficient stock for " + id +
            ". Available: " + currentStock +
            ", required: " + required
          );
        }

        updates.push({
          sheet: found.sheet,
          row: found.row,
          column: stockCol + 1,
          stock: currentStock - required
        });
      });

      updates.forEach(update => {
        update.sheet.getRange(
          update.row, update.column
        ).setValue(update.stock);
      });

      matching.forEach(order => {
        sheet.getRange(
          order.row, deductedCol + 1
        ).setValue(true);
      });
    }

    matching.forEach(order => {
      sheet.getRange(
        order.row, statusCol + 1
      ).setValue(newStatus);
    });

    return {
      success: true,
      message: "Order status updated successfully",
      orderId: orderId,
      status: newStatus
    };

  } finally {
    lock.releaseLock();
  }
}


/************************************************************
 9. UPDATE PAYMENT STATUS
************************************************************/

function updatePaymentStatus(data) {
  const orderId = String(data.orderId || "").trim();
  const paymentStatus = String(data.paymentStatus || "").trim();

  if (!orderId || !paymentStatus) {
    throw new Error("Order ID and payment status are required.");
  }

  const sheet = getSheet(ORDERS_SHEET);
  const headers = getHeaders(sheet);

  const orderIdCol = getColumnIndex(
    headers, ["orderid", "order id", "order"], "order ID"
  );

  const paymentCol = getColumnIndex(
    headers, ["payment status"], "payment status"
  );

  const values = sheet.getDataRange().getValues();
  let count = 0;

  for (let i = 1; i < values.length; i++) {
    if (String(values[i][orderIdCol]).trim() === orderId) {
      sheet.getRange(
        i + 1, paymentCol + 1
      ).setValue(paymentStatus);

      count++;
    }
  }

  if (!count) throw new Error("Order not found: " + orderId);

  return {
    success: true,
    message: "Payment status updated successfully",
    orderId: orderId,
    paymentStatus: paymentStatus
  };
}


/************************************************************
 10. GET API
************************************************************/

function doGet(e) {
  try {
    const action = e && e.parameter ? e.parameter.action : "";

    if (action === "getItems") {
      return jsonResponse({
        success: true,
        items: getItems()
      });
    }

    // if (action === "getOrders") {
    //   return jsonResponse({
    //     success: true,
    //     orders: getOrders()
    //   });
    // }

    if (action === "getOrders") {
  const token = String(e.parameter.token || e.parameter.sessionToken || "");

  if (!verifyAdminToken(token)) {
    throw new Error("Unauthorized access");
  }

  return jsonResponse({
    success: true,
    orders: getOrders()
  });
}

    return jsonResponse({
      success: true,
      message: "Inventory API is running",
      actions: [
        "getItems",
        "getOrders",
        "addItem",
        "createOrder",
        "updateOrderStatus",
        "updatePaymentStatus"
      ]
    });

  } catch (error) {
    return jsonResponse({
      success: false,
      error: error.message
    });
  }
}


/************************************************************
 11. POST API
************************************************************/

// function doPost(e) {
//   try {
//     const data = getRequestData(e);
//     let result;

//     switch (data.action) {
//       case "addItem":
//         result = addItem(data);
//         break;

//       case "createOrder":
//         result = createOrder(data);
//         break;

//       case "updateOrderStatus":
//         result = updateOrderStatus(data);
//         break;

//       case "updatePaymentStatus":
//         result = updatePaymentStatus(data);
//         break;

//       default:
//         throw new Error("Invalid action: " + data.action);
//     }

//     return jsonResponse(result);

//   } catch (error) {
//     return jsonResponse({
//       success: false,
//       error: error.message
//     });
//   }
// }




function doPost(e) {
  try {
    const data = getRequestData(e);
    const action = String(data.action || "");
    const token = String(data.token || data.sessionToken || "");

    // Use this file's existing signed-token authentication system.
    if (action === "adminLogin") {
      const loginResult = adminLogin(data);
      if (loginResult && loginResult.success && loginResult.token) {
        // The frontend currently reads sessionToken; retain token as the
        // canonical Main.gs field and return the alias for compatibility.
        loginResult.sessionToken = loginResult.token;
      }
      return jsonResponse(loginResult);
    }

    if (action === "validateAdminSession") {
      return jsonResponse({ authenticated: verifyAdminToken(token) });
    }

    // This token format is signed and expires; logout clears the frontend
    // cookie. No second cache-backed session system is involved.
    if (action === "logoutAdmin") {
      return jsonResponse({ success: true });
    }

    // createOrder is intentionally public for customer checkout.
    const adminActions = [
      "getOrders",
      "addItem",
      "updateOrderStatus",
      "updatePaymentStatus"
    ];

    if (adminActions.includes(action) && !verifyAdminToken(token)) {
      return jsonResponse({
        success: false,
        error: "Unauthorized. Please login again."
      });
    }

    let result;

    switch (action) {
      case "addItem":
        result = addItem(data);
        break;

      case "createOrder":
        result = createOrder(data);
        break;

      case "updateOrderStatus":
        result = updateOrderStatus(data);
        break;

      case "updatePaymentStatus":
        result = updatePaymentStatus(data);
        break;

      default:
        throw new Error("Invalid action: " + data.action);
    }

    return jsonResponse(result);

  } catch (error) {
    return jsonResponse({
      success: false,
      error: error.message
    });
  }
}




/************************************************************
 12. CHECK ACTUAL HEADERS
************************************************************/

function checkHeaders() {
  const items = getSheet(ITEMS_SHEET);
  const orders = getSheet(ORDERS_SHEET);

  Logger.log("ITEMS HEADERS:");
  Logger.log(JSON.stringify(
    items.getRange(1, 1, 1, items.getLastColumn())
      .getDisplayValues()[0]
  ));

  Logger.log("ORDERS HEADERS:");
  Logger.log(JSON.stringify(
    orders.getRange(1, 1, 1, orders.getLastColumn())
      .getDisplayValues()[0]
  ));
}



/************************************************************
 ADMIN AUTHENTICATION SETUP
 Run setupAdminCredentials() ONCE
************************************************************/

function setupAdminCredentials() {
  const properties = PropertiesService.getScriptProperties();
  const username = String(properties.getProperty("ADMIN_USERNAME") || "").trim();
  const password = properties.getProperty("ADMIN_SETUP_PASSWORD") || "";
  if (!username || !password) {
    throw new Error("Set ADMIN_USERNAME and ADMIN_SETUP_PASSWORD in Script Properties first.");
  }

  const salt = Utilities.getUuid();
  const secret = Utilities.getUuid() + Utilities.getUuid();
  const hash = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    salt + password,
    Utilities.Charset.UTF_8
  );
  const passwordHash = Utilities.base64Encode(hash);

  properties.setProperties({
    ADMIN_USERNAME: username,
    ADMIN_PASSWORD_SALT: salt,
    ADMIN_PASSWORD_HASH: passwordHash,
    ADMIN_SESSION_SECRET: secret
  });
  properties.deleteProperty("ADMIN_SETUP_PASSWORD");

  Logger.log("Admin credentials configured; temporary setup password removed.");
}


/************************************************************
 ADMIN LOGIN
************************************************************/

function adminLogin(data) {
  const props = PropertiesService.getScriptProperties();

  const savedUsername = props.getProperty("ADMIN_USERNAME");
  const salt = props.getProperty("ADMIN_PASSWORD_SALT");
  const savedHash = props.getProperty("ADMIN_PASSWORD_HASH");

  if (!savedUsername || !salt || !savedHash) {
    throw new Error("Admin credentials are not configured.");
  }

  const username = String(data.username || "").trim();
  const password = String(data.password || "");

  const hash = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    salt + password,
    Utilities.Charset.UTF_8
  );

  const enteredHash = Utilities.base64Encode(hash);

  if (username !== savedUsername || enteredHash !== savedHash) {
    throw new Error("Invalid username or password.");
  }

  const expiry = Date.now() + (6 * 60 * 60 * 1000);
  const payload = Utilities.base64EncodeWebSafe(
    JSON.stringify({ username: username, expiry: expiry })
  );

  const secret = props.getProperty("ADMIN_SESSION_SECRET");

  const signature = Utilities.base64EncodeWebSafe(
    Utilities.computeHmacSha256Signature(payload, secret)
  );

  return {
    success: true,
    token: payload + "." + signature,
    expiresAt: expiry
  };
}


/************************************************************
 VERIFY ADMIN SESSION
************************************************************/

function verifyAdminToken(token) {
  if (!token) return false;

  try {
    const parts = String(token).split(".");
    if (parts.length !== 2) return false;

    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty("ADMIN_SESSION_SECRET");

    if (!secret) return false;

    const expectedSignature = Utilities.base64EncodeWebSafe(
      Utilities.computeHmacSha256Signature(parts[0], secret)
    );

    if (parts[1] !== expectedSignature) return false;

    const payload = JSON.parse(
      Utilities.newBlob(
        Utilities.base64DecodeWebSafe(parts[0])
      ).getDataAsString()
    );

    return (
      payload.username === props.getProperty("ADMIN_USERNAME") &&
      payload.expiry > Date.now()
    );

  } catch (error) {
    return false;
  }
}
