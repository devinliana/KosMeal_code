const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');
const { spawn, spawnSync } = require('node:child_process');
const { once } = require('node:events');
const { loadConfig } = require('../config');

const root = path.resolve(__dirname, '..');
const secret = 'kosmeal-test-secret-that-is-at-least-32-characters';

test('konfigurasi menolak secret kosong dan port di luar rentang', () => {
  assert.throws(() => loadConfig({}), /SESSION_SECRET/);
  assert.throws(() => loadConfig({ SESSION_SECRET: secret, PORT: '70000' }), /PORT/);
  const config = loadConfig({ SESSION_SECRET: secret, PORT: '4100', NODE_ENV: 'production', TRUST_PROXY: 'true' });
  assert.equal(config.port, 4100);
  assert.equal(config.secureCookies, true);
  assert.equal(config.trustProxy, true);
});

test('setup menghasilkan secret acak dan mempertahankan konfigurasi yang sudah ada', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'kosmeal-setup-'));
  try {
    fs.mkdirSync(path.join(temp, 'scripts'));
    fs.copyFileSync(path.join(root, 'scripts/setup-dev.js'), path.join(temp, 'scripts/setup-dev.js'));
    fs.copyFileSync(path.join(root, '.env.example'), path.join(temp, '.env.example'));
    const setup = () => spawnSync(process.execPath, [path.join(temp, 'scripts/setup-dev.js')], { encoding: 'utf8' });
    assert.equal(setup().status, 0);
    const first = fs.readFileSync(path.join(temp, '.env'), 'utf8');
    assert.match(first, /^SESSION_SECRET=[a-f0-9]{64}$/m);
    fs.writeFileSync(path.join(temp, '.env'), first.replace('PORT=3000', 'PORT=4101'));
    assert.equal(setup().status, 0);
    assert.match(fs.readFileSync(path.join(temp, '.env'), 'utf8'), /^PORT=4101$/m);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

test('frontend dan backend berjalan memakai port serta lokasi data dari environment', { timeout: 15000 }, async () => {
  const reservation = net.createServer();
  reservation.listen(0, '127.0.0.1');
  await once(reservation, 'listening');
  const port = reservation.address().port;
  await new Promise(resolve => reservation.close(resolve));
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'kosmeal-http-'));
  const dataFile = path.join(temp, 'custom-data', 'db.json');
  const child = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: { ...process.env, NODE_ENV: 'test', HOST: '127.0.0.1', PORT: String(port), DATA_FILE: dataFile, SESSION_SECRET: secret, TRUST_PROXY: 'false' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let output = '';
  child.stdout.on('data', value => { output += value; });
  child.stderr.on('data', value => { output += value; });
  try {
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error(output || 'Server tidak siap')), 5000);
      child.stdout.on('data', () => {
        if (output.includes('KosMeal berjalan')) {
          clearTimeout(timeout);
          resolve();
        }
      });
      child.once('exit', code => {
        clearTimeout(timeout);
        reject(new Error(`Server berhenti dengan kode ${code}: ${output}`));
      });
    });
    const base = `http://127.0.0.1:${port}`;
    const index = await fetch(base);
    assert.equal(index.status, 200);
    assert.match(await index.text(), /\/fonts\/poppins\.css/);
    const profile = await fetch(base + '/profil.html');
    assert.equal(profile.status, 200);
    assert.match(await profile.text(), /Devi Nurliana/);
    for (const weight of [400, 500, 600, 700]) {
      const font = await fetch(base + `/fonts/poppins-latin-${weight}-normal.woff2`);
      assert.equal(font.status, 200);
      assert.ok((await font.arrayBuffer()).byteLength > 1000);
    }
    assert.equal((await fetch(base + '/api/auth/me')).status, 401);
    const register = await fetch(base + '/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Pengguna Pengujian', email: 'test@example.test', password: 'kosmeal-test-password' })
    });
    assert.equal(register.status, 201);
    const cookie = register.headers.get('set-cookie').split(';')[0];
    const menu = await fetch(base + '/api/menus', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ name: 'Nasi telur', type: 'Masak', cost: 10000, duration: 15 })
    });
    assert.equal(menu.status, 201);
    const db = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    assert.equal(db.users.length, 1);
    assert.equal(db.menus[0].name, 'Nasi telur');
    assert.notEqual(db.users[0].password, 'kosmeal-test-password');
    const login = await fetch(base + '/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.test', password: 'kosmeal-test-password' })
    });
    assert.equal(login.status, 200);
  } finally {
    if (child.exitCode === null) {
      const exit = once(child, 'exit');
      child.kill();
      await exit;
    }
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
