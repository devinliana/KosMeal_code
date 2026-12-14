const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const target = path.join(root, '.env');

if (fs.existsSync(target)) {
  console.log('File .env sudah ada dan tetap dipertahankan.');
} else {
  const example = fs.readFileSync(path.join(root, '.env.example'), 'utf8');
  const value = example.replace(/^SESSION_SECRET=.*$/m, `SESSION_SECRET=${crypto.randomBytes(32).toString('hex')}`);
  fs.writeFileSync(target, value, { flag: 'wx', mode: 0o600 });
  console.log('Konfigurasi development dibuat pada .env dengan kunci sesi acak.');
}
