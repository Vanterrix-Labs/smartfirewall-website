// Opens every built page in dist/ at phone widths and measures what a visitor sees.
// Run with `npm run layout` after a build. Exits non-zero and lists every problem it finds.
// Needs Chrome: the one in CHROME_PATH, or else the installed one.
import { createServer } from "node:http";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join } from "node:path";
import puppeteer from "puppeteer-core";

const DIST = "dist";
const WIDTHS = [280, 320, 360, 412, 768]; // Keep 320 (the menu rule) and one from 720 up, where the phone styles stop.
const TABS = 4; // Pages open at the same time.
const problems = [];

const pages = readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith(".html")).map((f) => f.replace(/\\/g, "/"));
if (!pages.length) problems.push(`${DIST}: has no pages`);

// Assets use absolute paths, so the site needs a server. Chrome works out the other types itself.
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml" };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname).replace(/\/$/, "/index.html");
  const file = join(DIST, path);
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, TYPES[extname(file)] && { "content-type": TYPES[extname(file)] }).end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

// Runs inside the page and returns its problems.
async function measure(width, isPolicy) {
  const found = [];
  const px = (n) => `${Math.floor(n * 10) / 10}px`; // Rounds down, so 43.97 never reads as 44.
  for (const d of document.querySelectorAll("details")) d.open = true; // Measure the FAQ answers too.
  await Promise.all([...document.fonts].map((font) => font.load().catch(() => found.push(`the font ${font.family} did not load`))));

  // 1. The page doesn't scroll sideways.
  const content = document.documentElement.scrollWidth;
  if (content > width) found.push(`scrolls sideways: the content is ${content}px wide`);

  // 2. Headings, paragraphs, list items and FAQ questions keep 24px clear on both sides, give or take rounding.
  // Measures the lines of text themselves, not their boxes, which may have padding or be wider than the text.
  const linesOf = (el) => {
    const lines = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      lines.push(...range.getClientRects());
    }
    return lines.filter((r) => r.width);
  };
  const main = document.querySelector("main");
  const inSwipingRow = (el) => {
    for (let box = el; box !== main; box = box.parentElement)
      if (/auto|scroll/.test(getComputedStyle(box).overflowX) && box.scrollWidth > box.clientWidth) return true;
    return false;
  };
  const gapOf = (el) => Math.min(...linesOf(el).flatMap((r) => [r.left, width - r.right])); // Infinity for hidden text
  const h1 = main?.querySelector("h1");
  if (!h1 || !linesOf(h1).length) found.push("has no visible <h1> in <main>");
  const tooClose = [...(main?.querySelectorAll("h1, h2, h3, p, li, summary") ?? [])]
    .filter((el) => !inSwipingRow(el))
    .map((el) => ({ el, gap: gapOf(el) }))
    .filter(({ gap }) => gap < 23.5)
    .sort((a, b) => a.gap - b.gap);
  if (tooClose.length) {
    const [{ el, gap }] = tooClose;
    const text = el.textContent.trim().replace(/\s+/g, " ").slice(0, 40);
    found.push(`${tooClose.length} piece(s) of text less than 24px from the side of the screen; the closest is ${px(gap)}: <${el.localName}> "${text}"`);
  }

  if (isPolicy) return found; // It has its own layout, with no site header or footer.

  // 3. The logos, menu links and footer list links are tall enough for a thumb on phones. Links in sentences don't count.
  const menu = [...document.querySelectorAll("body > header nav a")];
  const targets = { "header logo": document.querySelectorAll('body > header a[href="/"]'), "footer logo": document.querySelectorAll('body > footer a[href="/"]'), "menu links": menu, "footer list links": document.querySelectorAll("body > footer li a") };
  for (const [name, links] of Object.entries(targets)) {
    if (!links.length) found.push(`has no ${name}`);
    const short = [...links].map((a) => [a.textContent.trim(), a.getBoundingClientRect().height]).filter(([, height]) => height < 44);
    if (width < 720 && short.length) found.push(`${name} less than 44px tall: ${short.map(([text, height]) => `"${text}" ${px(height)}`).join(", ")}`);
  }

  // 4. The menu fits on one line on a 320px phone: every piece of its text overlaps every other in height.
  const menuText = menu.flatMap(linesOf);
  if (width === 320 && Math.max(...menuText.map((r) => r.top)) >= Math.min(...menuText.map((r) => r.bottom))) found.push("the menu takes more than one line");

  return found;
}

const { CHROME_PATH } = process.env;
const browser = await puppeteer.launch({ ...(CHROME_PATH ? { executablePath: CHROME_PATH } : { channel: "chrome" }), args: ["--no-sandbox"] });
try {
  const queue = [...pages];
  const work = async () => {
    const tab = await browser.newPage();
    for (let page; (page = queue.shift()); )
      for (const width of WIDTHS) {
        const fail = (msg) => problems.push(`${DIST}/${page} at ${width}px: ${msg}`);
        try {
          // A mobile viewport, so no scrollbar narrows the page.
          await tab.setViewport({ width, height: 800, isMobile: true });
          await tab.goto(`${origin}/${page}`);
          (await tab.evaluate(measure, width, page === "privacy/index.html")).forEach(fail);
        } catch (e) {
          fail(`could not be measured: ${e.message}`);
        }
      }
  };
  await Promise.all(Array.from({ length: TABS }, work));
} finally {
  await browser.close();
  server.close();
}

if (problems.length) {
  console.error(`✗ ${problems.length} layout problem(s) in the built site:\n- ` + problems.sort().join("\n- "));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages measured at ${WIDTHS.join(", ")}px: side margins, tap targets, menu and width all good.`);
