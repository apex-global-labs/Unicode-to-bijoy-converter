# Unicode ↔ Bijoy Converter | বাংলা কনভার্টার

A browser-based Bengali text workspace for Unicode ↔ Bijoy (SutonnyMJ) conversion. Static GitHub Pages site: no paid API, no backend, and no text upload.

## Features
- Unicode → Bijoy and Bijoy → Unicode conversion in the browser.
- SutonnyMJ font preview loader is implemented; the optimized binary font must be uploaded as assets/SUTONNYMJ.woff2 before the preview is enabled for all visitors.
- Bijoy 2000 (classic) and Bijoy 52 (modern) output flavours.
- Auto conversion, direction swap, copy, paste, clear, TXT import/export, live counts, round-trip check, themes and responsive layout.
- Optional local draft saving (off by default); conversion text is never sent to a server.
- Bengali-first SEO content, FAQ, privacy, about and contact pages.
- GitHub Actions deployment to GitHub Pages.

## Run locally
npm install && npm run dev && npm run build && npm test

## Deployment
Repository Settings → Pages → Build and deployment → Source: GitHub Actions. The workflow builds the Vite site and deploys dist/.

## Conversion engine and attribution
The conversion engine is provided by @kovapdf/bijoy-unicode 1.0.1 (https://github.com/KovaPDF/bijoy-unicode), under the MIT License. Its MIT license text is preserved in THIRD_PARTY_LICENSES.md. The engine supports classic and modern Bijoy variants and is bundled locally; conversion runs in the browser.

## Important
Bijoy is a legacy font encoding. The output bytes are not Unicode Bangla; a compatible Bijoy font such as SutonnyMJ is required to display those legacy codes as Bengali glyphs. For Microsoft Word / DTP workflows, copy the Bijoy output and set the target text font to SutonnyMJ. Always proofread rare conjuncts and mixed-language text before publication.

Original website code is MIT licensed. Third-party engine terms are listed separately. The owner-supplied font remains subject to its original font license / owner's rights.
