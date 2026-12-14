const path = require('node:path');

function loadConfig(env = process.env) {
  const nodeEnv = env.NODE_ENV || 'development';
  if (!['development', 'test', 'production'].includes(nodeEnv)) {
    throw new Error('NODE_ENV harus development, test, atau production.');
  }

  const portValue = env.PORT || '3000';
  const port = Number(portValue);
  if (!/^\d+$/.test(portValue) || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT harus berupa angka antara 1 dan 65535.');
  }

  const sessionSecret = env.SESSION_SECRET || '';
  if (sessionSecret.length < 32) {
    throw new Error('SESSION_SECRET wajib diisi minimal 32 karakter. Untuk development, jalankan npm run setup lalu npm run dev.');
  }

  const trustProxyValue = env.TRUST_PROXY || 'false';
  if (!['true', 'false'].includes(trustProxyValue)) {
    throw new Error('TRUST_PROXY harus true atau false.');
  }

  return Object.freeze({
    nodeEnv,
    port,
    host: env.HOST || '0.0.0.0',
    dataFile: path.resolve(__dirname, env.DATA_FILE || 'data/db.json'),
    sessionSecret,
    secureCookies: nodeEnv === 'production',
    trustProxy: trustProxyValue === 'true'
  });
}

module.exports = { loadConfig };
