# Tech Terrain IT — Connected Intelligence

Unofficial, uncommissioned frontend demonstration by Dropdown Digital. No backend, message delivery, analytics trackers, authentication or deployment. All routes are noindex/nofollow.

## Run

Node 24 and npm 11 were used.

```sh
npm ci
npm run dev -- --port 3000
```

Production: `npm run build` then `npm run start -- --port 3000`.

Checks: `npm run lint`, `npm run typecheck`, `npm test`. With the server running, `node tests/browser.mjs` uses the installed `/usr/bin/chromium` for responsive and interaction checks. Screenshots and results go to ignored `artifacts/`.

## Routes

`/`, `/solutions`, `/solutions/erp`, `/solutions/healthtech`, `/solutions/custom-software`, `/industries`, `/work`, `/about`, `/contact`.

## Implementation

- Next.js App Router, React, strict TypeScript, custom CSS tokens; locally bundled Manrope and IBM Plex Mono fonts, Lucide SVG icons.
- Static server-rendered section structure, isolated client components for interactions.
- Interactive architectural hero, six solution categories, five industry perspectives.
- Rehab HIS: 24 fictional patients / 36 appointments; department/status filters; valid check-in/completion transitions; derived metrics; billing and reports; reset.
- Terrain ERP: supplied initial inventory; validated order approval; atomic stock/invoice updates; cancellation before commit; derived financial totals; activity log and reset.
- Integration simulation: valid/invalid payload paths, validation, transformation, destination update, logs and reset.
- Three-step consultation recommendation, copy summary, edit/reset and validated local inquiry. No information is transmitted or persisted.
- Pausable ambient SVG animation, hidden/offscreen pause, reduced-motion fallback, accessible mobile disclosure navigation and Escape focus restoration.

## Evidence and remaining work

See `docs/research-and-design.md`. The original website and public research pages are network-blocked. The five images displayed in chat have no downloadable file IDs/local binaries available in this workspace; their visible award and leadership captions informed the text, but the photographs themselves are not embedded. Add the actual files before claiming original-asset integration complete. The neutral text wordmark is provisional, not the original logo.

No production performance or WCAG compliance certification is claimed. Field INP cannot be measured from this local demonstration. No commits, pushes or deployment were performed.

## Editorial imagery

Five original AI-generated industry illustrations now enrich the industry explorer and healthcare/ERP context panels. They are visibly labeled and are not representations of actual company/client facilities. Responsive WebP variants are local under public/images. Run `TEST_BASE_URL=http://localhost:3000 node tests/imagery.mjs` for imagery checks. Original company logo/photo integration remains a separate outstanding item.
