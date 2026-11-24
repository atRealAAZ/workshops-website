// Serveert de gebouwde site uit dist/ (npm start, ook op Railway).
// Staat `url` in src/config.ts ingevuld, dan gaat elk ander domein dat hier
// binnenkomt (meemaken.xyz, www., *.up.railway.app) met een 301 naar dat
// adres, met hetzelfde pad erachter.
import http from 'node:http';
import handler from 'serve-handler';
import { site } from './src/config.ts';

const poort = Number(process.env.PORT) || 3000;
const hoofd = site.url ? new URL(site.url) : null;
const lokaal = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;

http
  .createServer((req, res) => {
    const host = (req.headers.host ?? '').toLowerCase();
    if (hoofd && host !== hoofd.host && !lokaal.test(host)) {
      res.writeHead(301, { Location: new URL(req.url ?? '/', hoofd).href });
      res.end();
      return;
    }
    return handler(req, res, { public: 'dist' });
  })
  .listen(poort, '0.0.0.0', () => console.log(`Site op poort ${poort}`));
