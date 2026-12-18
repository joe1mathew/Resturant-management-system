# Deploy the Main.gs authentication fix

`Main.gs` is the only authentication implementation to use. It defines `adminLogin(data)` and `verifyAdminToken(token)`. The active `doPost(e)` now parses the request first, routes `adminLogin`, `validateAdminSession`, and `logoutAdmin`, and verifies the existing signed token for admin-only actions. It does not call `adminAuthAction_` or `adminSessionIsValid_`.

The `createOrder` action intentionally has no admin-token check and continues to the existing `createOrder(data)` Sheets handler. The existing product, order, stock, payment, sheet names, and spreadsheet ID logic is retained. `getOrders` accepts either `token` or `sessionToken` in its GET query and checks the token with `verifyAdminToken`.

## Update the existing Apps Script deployment

1. Open the existing Apps Script project behind your current `/exec` URL.
2. Replace the contents of its `Main.gs` with the complete `apps_script/Main.gs` from this project. Do not replace the web app URL or spreadsheet properties.
3. Remove `AdminAuth.gs` from the Apps Script project. Its cache-based `setupAdminCredentialsOnce`, `adminLogin_`, `adminSessionIsValid_`, and related helpers are a separate authentication system and must not be used alongside Main.gs.
4. Save, then choose **Deploy → Manage deployments → Edit → Version → New version → Deploy**. Keep the existing deployment and URL.
5. Check admin login and session validation. Then place a customer test order without an admin cookie and verify its generated order ID and item rows appear in the existing orders sheet. The existing `createOrder` implementation continues to generate its order ID and validate product stock as before.

The frontend reads `sessionToken`, while Main.gs historically returned `token`. Successful login now returns both fields with the same signed token. Requests may present that value as either `token` or `sessionToken`.

## Verification limit

The source changes can be checked locally, but deployment and a real Google Sheets order must be verified in the Apps Script project and spreadsheet. Do not consider the backend fix deployed until the order row is visible in Sheets.
