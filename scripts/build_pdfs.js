// Builds one PDF for each guide. A guide PDF contains the wrapper topic and all
// topics of the guide, in the order of the wrapper's table.
// Usage: SITE_DIR=site OUT_DIR=pdf node scripts/build_pdfs.js
// Requires: playwright (with Chromium) and python3. Build the site first: mkdocs build --strict
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const SITE_DIR = path.resolve(process.env.SITE_DIR || "site");
const OUT_DIR = path.resolve(process.env.OUT_DIR || "pdf");
const GUIDES = JSON.parse(
  execFileSync("python3", [path.join(__dirname, "list_guides.py")], { encoding: "utf-8" })
);

const PRINT_CSS = `
  .md-header, .md-tabs, .md-sidebar, .md-footer, .md-top, .headerlink, .md-code__button, .md-clipboard, .md-source-file, .md-content__button { display: none !important; }
  .md-main__inner, .md-content, .md-content__inner { margin: 0 !important; max-width: 100% !important; padding: 0 !important; }
  .md-grid { max-width: 100% !important; }
  body { font-size: 14px; }
  pre, img, .admonition, tr { break-inside: avoid; }
  h1, h2, h3, h4 { font-weight: 600 !important; break-after: avoid; }
  img { max-width: 100%; height: auto; }
  .topic { margin-top: 28px; padding-top: 14px; border-top: 1px solid #ddd; }
  .topic:first-child { margin-top: 0; padding-top: 0; border-top: 0; }
  .topic h1 { font-size: 1.7em; margin-top: 0; }
`;

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.emulateMedia({ media: "print" });

  for (const guide of GUIDES) {
    const files = guide.pages.map((p) => path.join(SITE_DIR, p, "index.html"));
    for (const f of files) if (!fs.existsSync(f)) throw new Error(`Missing page: ${f}`);

    // Collect the article HTML of every topic. Make image paths absolute first.
    const sections = [];
    for (const f of files) {
      await page.goto("file://" + f, { waitUntil: "load" });
      sections.push(
        await page.evaluate(() => {
          const article = document.querySelector("article");
          article.querySelectorAll("img").forEach((i) => i.setAttribute("src", i.src));
          article.querySelectorAll(".headerlink").forEach((a) => a.remove());
          return article.innerHTML;
        })
      );
    }

    // Put all topics into the first page, then print it once.
    await page.goto("file://" + files[0], { waitUntil: "load" });
    await page.evaluate((html) => {
      document.querySelector("article").innerHTML = html
        .map((h) => `<section class="topic">${h}</section>`)
        .join("");
    }, sections);
    await page.addStyleTag({ content: PRINT_CSS });
    await page.waitForLoadState("load");
    await page.pdf({
      path: path.join(OUT_DIR, `${guide.pdf}.pdf`),
      format: "A4",
      printBackground: true,
      margin: { top: "18mm", bottom: "18mm", left: "16mm", right: "16mm" },
      displayHeaderFooter: true,
      headerTemplate: `<div style="font-size:8px;width:100%;padding:0 16mm;color:#666;">EdgePulse Documentation</div>`,
      footerTemplate: `<div style="font-size:8px;width:100%;padding:0 16mm;color:#666;display:flex;justify-content:space-between;"><span>Rakesh Pattanaik</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`,
    });
    console.log("ok", guide.pdf, `(${files.length} topics)`);
  }
  await browser.close();
})();
