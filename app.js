import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createApp } = require('./app.cjs');

const { server, fb } = createApp();
const port = Number(process.env.PORT) || 3000;

server.listen(port, '0.0.0.0', () => {
  console.log(`𝐌𝐮𝐬𝐤𝐚𝐧 𝐏𝐚𝐧𝐞𝐥 𝐒𝐡𝐨𝐩 server listening on :${port}`);
  if (!fb.configured()) {
    console.warn('WARNING: FIREBASE_SERVICE_ACCOUNT not set - payment API will return 503 until you add it.');
  }
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
