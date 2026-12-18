const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const projectRoot = __dirname;
const isInOneDrive = projectRoot.split(path.sep).some((part) => part.toLowerCase() === 'onedrive');
const distDir = '.next';

if (isInOneDrive) {
  const cacheRoot = path.join(os.tmpdir(), 'nocturne-nectar-next-cache', path.basename(projectRoot));
  const cacheDir = path.join(cacheRoot, 'dist');
  const modulesJunction = path.join(cacheRoot, 'node_modules');
  const distPath = path.join(projectRoot, distDir);
  fs.mkdirSync(cacheDir, { recursive: true });

  // The temp build's runtime must still resolve the app's installed dependencies.
  let modulesStat;
  try { modulesStat = fs.lstatSync(modulesJunction); } catch { /* create below */ }
  if (!modulesStat) fs.symlinkSync(path.join(projectRoot, 'node_modules'), modulesJunction, 'junction');
  else if (!modulesStat.isSymbolicLink()) throw new Error(`Expected a dependency junction at ${modulesJunction}.`);

  let distStat;
  try { distStat = fs.lstatSync(distPath); } catch { /* create below */ }
  if (!distStat) fs.symlinkSync(cacheDir, distPath, 'junction');
  else if (!distStat.isSymbolicLink() || path.resolve(fs.realpathSync(distPath)) !== path.resolve(cacheDir)) {
    throw new Error(`Next.js cache path ${distPath} must be a junction to the local temp cache. Remove the generated .next cache and restart.`);
  }
}

module.exports = { distDir };
