# Jaberson’s portfolio

The portfolio uses React, TypeScript, Vite, and ui-sdk for the dialogs and galleries. Use Node 22.22.2+, 24.15.0+, or 26+, and run `npm ci` to install the locked dependencies.

- `npm run dev` starts the Vite development server at [localhost:5173](http://localhost:5173/).
- `npm run typecheck` and `npm test` check the TypeScript and run the interaction tests.
- `npm run build` prerenders the homepage and project routes into `dist/`. Run `npm run preview` to check the production build locally.

Serve `dist/` from the root of the site with directory indexes enabled. The build creates `/` and four directly accessible routes under `/projects/`. The same URLs open overlays from the homepage and handle browser Back and Forward.

## Before launch

Add Jaberson’s résumé to `public/` and set its root-relative path in `links.json`. The same file configures the footer links for email, phone, LinkedIn, and Instagram. Rebuild and check the résumé download and the contact destinations.

The portfolio follows the [Section 2 homepage in Figma](https://www.figma.com/design/Et26G8tngxmhVS3eLRRcZb/Port--Testing?node-id=53964-11490) and the Section 2 PDF. The Rapid Info title, typography, and palette slides use PDF crops. A clean original export of the typography slide would improve legibility when enlarged. Anybody is bundled under the [SIL Open Font License](public/fonts/OFL.txt).
