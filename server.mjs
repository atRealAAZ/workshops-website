// Serveert de gebouwde site uit dist/ (npm start, ook op Railway).
// Staat `url` in src/config.ts ingevuld, dan gaat elk ander domein dat hier
// binnenkomt (meemaken.xyz, www., *.up.railway.app) met een 301 naar dat
// adres, met hetzelfde pad erachter.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import handler from 'serve-handler';
import { site } from './src/config.ts';

const poort = Number(process.env.PORT) || 3000;
const hoofd = site.url ? new URL(site.url) : null;
const lokaal = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;

// IndexNow: na elke deploy krijgen Bing (en daarmee ChatGPT en Copilot),
// Yandex, Seznam en Naver de lijst met pagina's, zodat ze niet hoeven te
// wachten tot ze zelf weer langskomen. De sleutel is openbaar; hij bewijst
// alleen dat de melding van dit domein komt, en staat op /<sleutel>.txt.
const indexNowSleutel = '528eece0e5ab28ab88be0e0c430b6d92';
const sleutelPad = `/${indexNowSleutel}.txt`;

http
  .createServer((req, res) => {
    const host = (req.headers.host ?? '').toLowerCase();
    if (hoofd && host !== hoofd.host && !lokaal.test(host)) {
      res.writeHead(301, { Location: new URL(req.url ?? '/', hoofd).href });
      res.end();
      return;
    }
    if (req.url === sleutelPad) {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(indexNowSleutel);
      return;
    }
    // Eén adres per pagina: /workshops/x gaat met een 301 naar /workshops/x/, zoals
    // in de sitemap en de canonieke links, anders ziet Google twee pagina's met
    // dezelfde inhoud. Bestanden (robots.txt, .png) niet; de query gaat mee.
    const { pathname, search } = new URL(req.url ?? '/', 'http://x');
    if (!pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname)) {
      res.writeHead(301, { Location: `${pathname}/${search}` });
      res.end();
      return;
    }
    // Geen mappenoverzicht (bijv. /_astro/): dat is geen pagina.
    return handler(req, res, { public: 'dist', directoryListing: false });
  })
  .listen(poort, '0.0.0.0', () => {
    console.log(`Site op poort ${poort}`);
    // Alleen vanuit de productie-omgeving op Railway, niet lokaal. Een minuut
    // wachten, zodat de nieuwe versie al het verkeer krijgt als Bing komt kijken.
    if (hoofd && process.env.RAILWAY_ENVIRONMENT_NAME === 'production') {
      setTimeout(meldBijIndexNow, 60_000);
    }
  });

async function meldBijIndexNow() {
  try {
    const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
    const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    if (urlList.length === 0) return;
    const antwoord = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: hoofd.host,
        key: indexNowSleutel,
        keyLocation: new URL(sleutelPad, hoofd).href,
        urlList,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    console.log(`IndexNow: ${urlList.length} pagina's gemeld, status ${antwoord.status}`);
  } catch (fout) {
    // Een mislukte melding mag de site nooit raken.
    console.log(`IndexNow: melden mislukt (${fout.message})`);
  }
}
