import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const outHtmlPath = path.resolve(projectRoot, '..', 'index.html');

const vite = await createServer({
  root: projectRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const appHtml = renderToString(createElement(App));
  const html = fs.readFileSync(outHtmlPath, 'utf8');
  if (!html.includes('<!--app-html-->')) {
    throw new Error('Prerender placeholder <!--app-html--> not found in built index.html');
  }
  const rendered = html.replace('<!--app-html-->', appHtml);
  fs.writeFileSync(outHtmlPath, rendered, 'utf8');
  console.log(`Prerendered ${appHtml.length} bytes of static HTML into ${outHtmlPath}`);
} finally {
  await vite.close();
}
