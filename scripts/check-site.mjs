// Checks the built site in dist/ for what visitors and search engines receive.
// Run with `npm run check` (builds first). Exits non-zero and lists every problem it finds.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, dirname } from "node:path";

const DIST = "dist";
const SITE = "https://smartfirewall.app";
const problems = [];
const fail = (file, msg) => problems.push(`${file}: ${msg}`);

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const files = walk(DIST);
const pages = files.filter((f) => f.endsWith(".html"));
const urlOf = (file) => "/" + relative(DIST, file).replace(/index\.html$/, "").replace(/\\/g, "/");
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const metas = (html, key, value) => [...html.matchAll(/<meta\s[^>]*>/g)].map((m) => m[0]).filter((t) => attr(t, key) === value);

// Links that leave the site on purpose: navigation, not loaded resources.
const OUTBOUND_OK = [/^https:\/\/play\.google\.com\//, /^https:\/\/mfarooqch\.com\/?$/, /^https:\/\/policies\.google\.com\//, /^mailto:/];

// 1. The privacy policy is the hand-written file, byte for byte.
if (!existsSync(join(DIST, "privacy/index.html")) || !readFileSync("privacy/index.html").equals(readFileSync(join(DIST, "privacy/index.html"))))
  fail("dist/privacy/index.html", "is not byte-identical to privacy/index.html");

const titles = new Map();
const descriptions = new Map();
for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const url = urlOf(file);
  const isPolicy = url === "/privacy/";
  const is404 = url === "/404.html";

  // 2. No scripts besides JSON-LD.
  for (const m of html.matchAll(/<script\b[^>]*>/gi)) if (attr(m[0], "type") !== "application/ld+json") fail(file, `has a script: ${m[0]}`);
  if (/\son[a-z]+="/i.test(html)) fail(file, "has an inline event handler");

  // 3. Nothing loaded from another host.
  const resources = [
    ...[...html.matchAll(/<(?:img|source|script|iframe|video|audio|embed)\b[^>]*>/gi)].flatMap((m) => [attr(m[0], "src"), ...(attr(m[0], "srcset") ?? "").split(",").map((s) => s.trim().split(/\s+/)[0])]),
    ...[...html.matchAll(/<link\b[^>]*>/gi)].filter((m) => attr(m[0], "rel") !== "canonical").map((m) => attr(m[0], "href")),
    ...[...html.matchAll(/url\(\s*['"]?([^'")]+)/gi)].map((m) => m[1]),
  ].filter(Boolean);
  for (const r of resources) if (/^(https?:)?\/\//.test(r) && !r.startsWith(SITE)) fail(file, `loads a third-party resource: ${r}`);

  // 4. Every link and resource on the site resolves; outbound links are on the allow list.
  const hrefs = [...html.matchAll(/<a\b[^>]*>/gi)].map((m) => attr(m[0], "href")).filter(Boolean);
  for (const ref of [...hrefs, ...resources]) {
    if (ref.startsWith("#")) continue;
    if (/^(https?:|mailto:)/.test(ref) && !ref.startsWith(SITE)) {
      if (!OUTBOUND_OK.some((re) => re.test(ref))) fail(file, `links off-site to an unexpected address: ${ref}`);
      continue;
    }
    const path = ref.replace(SITE, "").split("#")[0].split("?")[0];
    if (!path) continue;
    const target = path.startsWith("/") ? join(DIST, path) : join(dirname(file), path);
    const resolved = path.endsWith("/") ? join(target, "index.html") : target;
    if (!existsSync(resolved)) fail(file, `broken link or resource: ${ref}`);
  }

  if (isPolicy) continue; // Hand-written and checked by the app's InfoContentTest instead.

  // 5. Head metadata.
  if (!/<html lang="en"/.test(html)) fail(file, 'missing <html lang="en">');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = metas(html, "name", "description")[0];
  if (!title) fail(file, "missing <title>");
  else titles.set(title, [...(titles.get(title) ?? []), file]);
  if (!description) fail(file, "missing meta description");
  else {
    const d = attr(description, "content");
    descriptions.set(d, [...(descriptions.get(d) ?? []), file]);
    if (d.length < 70 || d.length > 170) fail(file, `meta description is ${d.length} characters; aim for 70–170`);
  }
  if ((html.match(/<h1\b/g) ?? []).length !== 1) fail(file, "must have exactly one <h1>");
  if (!metas(html, "property", "og:image").length) fail(file, "missing og:image");
  const canonical = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)].map((m) => attr(m[0], "href"))[0];
  if (!is404 && canonical !== SITE + url) fail(file, `canonical is ${canonical}, expected ${SITE + url}`);

  // 6. Images carry alt text and dimensions.
  for (const m of html.matchAll(/<img\b[^>]*>/gi))
    for (const a of ["alt", "width", "height"]) if (attr(m[0], a) === undefined) fail(file, `<img> without ${a}: ${m[0]}`);

  // 7. Structured data parses and has the expected types.
  const types = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      types.push(...(data["@graph"] ?? [data]).map((n) => n["@type"]));
    } catch (e) {
      fail(file, `JSON-LD does not parse: ${e.message}`);
    }
  }
  const expected = { "/": ["MobileApplication"], "/faq/": ["FAQPage", "BreadcrumbList"], "/about/": ["AboutPage"] }[url] ?? [];
  for (const t of ["Organization", "WebSite", ...expected]) if (!types.includes(t)) fail(file, `JSON-LD lacks ${t}`);
  if (url.length > 1 && !is404 && !types.includes("BreadcrumbList")) fail(file, "JSON-LD lacks BreadcrumbList");
}
for (const [t, f] of titles) if (f.length > 1) problems.push(`duplicate title "${t}": ${f.join(", ")}`);
for (const [d, f] of descriptions) if (f.length > 1) problems.push(`duplicate description on ${f.join(", ")}`);

// 8. The sitemap lists every page but 404, and robots.txt points at it.
const sitemap = files.filter((f) => /sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(f, "utf8")).join("");
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
for (const file of pages) if (!file.endsWith("404.html") && !listed.has(SITE + urlOf(file))) fail("sitemap", `does not list ${urlOf(file)}`);
if (!readFileSync(join(DIST, "robots.txt"), "utf8").includes(`Sitemap: ${SITE}/sitemap-index.xml`)) fail("robots.txt", "does not point at the sitemap");

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s) in the built site:\n- ` + problems.join("\n- "));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages checked: no scripts or third-party requests, metadata, structured data, links and sitemap all good.`);
