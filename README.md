# Meemaken: website

Statische site (Astro) voor drie interactieve workshops: De informatiebubbel,
Nepnieuws-detective en Samen een land besturen. De opbouw volgt
aibedrijfsdag.nl; vormgeving en tekst zijn eigen.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # statische site in dist/
```

## Waar staat wat

| Wat | Bestand |
|---|---|
| Naam, e-mailadres, formulier-endpoint | `src/config.ts` |
| Alle tekst per workshop (programma, wat nodig is, aankondiging) | `src/data/workshops.ts` |
| Veelgestelde vragen | `src/data/faq.ts` |
| Kleuren, lettertypes, schaal | `src/styles/global.css` (bovenin) |
| Beeld per workshop (gegenereerde SVG) | `src/components/WorkshopCover.astro` |

Pagina's: `/`, `/workshops/`, `/workshops/<slug>/`, `/aanpak/`, `/over/`,
`/contact/`, `/privacy/`.

## Voor livegang

- **Railway:** koppel de repo; Railway draait `npm run build` en daarna
  `npm start` (`server.mjs` op `$PORT`, met de echte 404-pagina). Elk ander
  domein dan `url` (meemaken.xyz, www., *.up.railway.app) krijgt een 301 naar
  hetzelfde pad op `url`. Node-versie staat in `engines` in `package.json`.
- **Domein:** vul `url` in `src/config.ts` in (bijv. `https://meemaken.nl`).
  Pas dan komen er een sitemap, canonieke links en een `Sitemap:`-regel in
  `robots.txt` in de build.
- **E-mailadres:** `contactEmail` (hallo@meemaken.nl) wordt via ImprovMX doorgestuurd naar Gmail.
- **Formulier:** gaat via Web3Forms (`formEndpoint`, `formKey` in
  `src/config.ts`) naar de Gmail waar de key bij hoort. Web3Forms weigert
  verzoeken van buiten een browser, dus testen met curl werkt niet. Maak
  `formEndpoint` leeg om terug te vallen op het mailprogramma van de bezoeker.
- **Bron van de inhoud:** de workshops zelf staan in
  `~/Projects/Workshops/autom_workshops/sessions/<slug>/` (brief.md,
  structuur.md). Verandert daar het programma, werk dan `src/data/workshops.ts`
  bij.

## Vindbaarheid

Per workshop staan zoektitel, omschrijving en thema's in `src/data/workshops.ts`.
Gestructureerde data (schema.org) staat in `src/data/schema.ts`. `/llms.txt` en
`/robots.txt` worden uit dezelfde data gemaakt.

- **Deelafbeeldingen** (1200x630, voor LinkedIn, WhatsApp en zoekresultaten)
  staan in `public/og/`: `meemaken.png` voor de site, `<slug>.png` per
  workshop. Een workshop zonder eigen plaatje krijgt dat van de site. Verander
  je een titel of vraag, maak het plaatje dan opnieuw.
- **IndexNow:** `server.mjs` meldt een minuut na elke start in de
  Railway-productieomgeving alle pagina's uit de sitemap bij IndexNow (Bing,
  Yandex, Seznam, Naver). Zie de Railway-logs: `IndexNow: … gemeld, status 200`
  (of 202) betekent dat het gelukt is. De sleutel staat in `server.mjs`.

Geen cookies, geen trackers; lettertypes (Archivo, Atkinson Hyperlegible)
worden zelf gehost via Fontsource.
