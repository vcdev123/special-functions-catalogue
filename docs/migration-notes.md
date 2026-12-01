# Website migration notes

## Current state

- Existing production site: `specialfunctionscatalogue.vercel.app`, still attached to the original Vercel project `special-functions-encyclopedia`.
- New source repository: `vcdev123/special-functions-catalogue`.
- New Vercel project: `special-functions-catalogue`, linked to the repository's `main` branch.
- New website source: `apps/website/index.html`.
- New project root directory: `apps/website`.
- Preview/production deployment URL currently available: `https://special-functions-catalogue-e3bznddp7-vcalculus1-7195.vercel.app`.

## Fidelity note

The original deployment source was a single HTML file. Its contents could be downloaded from the old deployment into a migration sandbox, but the deployment-file connector returned a truncated payload that could not be transferred intact through the available interface. Therefore, `apps/website/index.html` is a reconstruction from the documented catalogue inventory and feature requirements, not a byte-for-byte migration of the previous HTML file.

The reconstruction currently indexes 65 function families, supports category filtering and text search, and includes a small number of equation previews. It does not yet reproduce every previous interaction, relationship map, plot, or article detail.

## Verification performed

- New Vercel deployment reached `READY`.
- HTTP request to the new deployment returned the page successfully.
- HTML parser accepted the delivered page.
- Inline JavaScript passed `node --check`.
- The deployed source contains 65 catalogue records and a mobile layout breakpoint.

No full browser-based visual regression test has been performed.

## Production cutover policy

Do not move `specialfunctionscatalogue.vercel.app` from the original project until:
1. the owner reviews the new preview;
2. key desktop and mobile flows are visually tested;
3. the catalogue content and interactions are reconciled against the previous production version;
4. a rollback plan is confirmed.

The original production project and its domain have not been modified by this migration.
