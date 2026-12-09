---
topic_type: task
---

# Generate the PDF versions

Build one PDF for each guide from the published pages.

Each PDF contains all topics of a guide, in menu order, so that the PDF matches the site.

## Prerequisites

- Playwright with Chromium: `npm install playwright` and `npx playwright install chromium`.

## Steps

1. Build the site: `mkdocs build --strict`.
2. Run `node scripts/build_pdfs.js`.
3. Open a few PDFs and check the page breaks, then commit them.

## Result

The `pdf/` folder contains one PDF for each guide.
