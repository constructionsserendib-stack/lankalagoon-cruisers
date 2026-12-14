import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port =
  Number(process.env.DEFAULT_APP_PORT) ||
  (process.env.NGINX_PORT ? 3000 : Number(process.env.PORT) || 3000);
const distDir = path.resolve(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { index: 'index.html' }));
}

app.use((_req, res) => {
  if (fs.existsSync(indexHtmlPath)) {
    res.sendFile(indexHtmlPath);
    return;
  }
  res.status(200).send('OK');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${port}`);
});
