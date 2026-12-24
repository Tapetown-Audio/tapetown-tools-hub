import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "site", "public");

const indexHtml = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");
const llmsTxt = fs.readFileSync(path.join(publicDir, "llms.txt"), "utf8");
const robotsTxt = fs.readFileSync(path.join(publicDir, "robots.txt"), "utf8");
const sitemapXml = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
const notFoundHtml = fs.readFileSync(path.join(publicDir, "404.html"), "utf8");
const styleCss = fs.readFileSync(path.join(publicDir, "style.css"), "utf8");
const appJs = fs.readFileSync(path.join(publicDir, "app.js"), "utf8");
const wranglerJsonc = fs.readFileSync(path.join(rootDir, "site", "wrangler.jsonc"), "utf8");
const readmeMd = fs.readFileSync(path.join(rootDir, "README.md"), "utf8");
const citationCff = fs.readFileSync(path.join(rootDir, "CITATION.cff"), "utf8");

const TOOL_SUBDOMAINS = [
  { url: "https://acoustics.tapetownstudio.com/", repo: "room-acoustics" },
  { url: "https://phase.tapetownstudio.com/", repo: "phase-lab" },
  { url: "https://ir.tapetownstudio.com/", repo: "ir-sweep" },
  { url: "https://tempo.tapetownstudio.com/", repo: "tempo-map-extractor" },
  { url: "https://prep.tapetownstudio.com/", repo: "tapetown-preflight" },
  { url: "https://markers.tapetownstudio.com/", repo: "mix-notes-markers" },
  { url: "https://null.tapetownstudio.com/", repo: "null-delta" },
  { url: "https://recall.tapetownstudio.com/", repo: "recall-sheet" },
  { url: "https://patchbay.tapetownstudio.com/", repo: "patchbay-craft" },
  { url: "https://ab.tapetownstudio.com/", repo: "ab-match" },
  { url: "https://loudness.tapetownstudio.com/", repo: "stream-norm" },
  { url: "https://vinylplanner.tapetownstudio.com/", repo: "vinyl-side-planner" },
  { url: "https://splits.tapetownstudio.com/", repo: "split-sheet" },
  { url: "https://credits.tapetownstudio.com/", repo: "release-credits" },
  { url: "https://archive.tapetownstudio.com/", repo: "session-bag" },
  { url: "https://mcp.tapetownstudio.com/", repo: "tapetown-indie-mcp" }
];

const DIRECTORY_SUBDOMAINS = [
  "https://indielabels.tapetownstudio.com/",
  "https://sessions.tapetownstudio.com/",
  "https://vinylpressing.tapetownstudio.com/",
  "https://cassetteduplication.tapetownstudio.com/",
  "https://musicblogs.tapetownstudio.com/"
];

const ALL_21_SUBDOMAINS = [
  ...TOOL_SUBDOMAINS.map((t) => t.url),
  ...DIRECTORY_SUBDOMAINS
];

const TAPETOWN_SERVICE_LINKS = [
  "https://www.tapetownstudio.com/online-mixing",
  "https://www.tapetownstudio.com/online-mastering",
  "https://www.tapetownstudio.com/post-punk-mixing",
  "https://www.tapetownstudio.com/shoegaze-mixing",
  "https://www.tapetownstudio.com/indie-rock-mixing",
  "https://www.tapetownstudio.com/folk-country-mixing",
  "https://www.tapetownstudio.com/live-recording-mixing",
  "https://www.tapetownstudio.com/rasmus-bredvig",
  "https://www.tapetownstudio.com/gustav-scheel",
  "https://www.tapetownstudio.com/contact"
];

function extractJsonLd(html) {
  const match = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
  assert.ok(match, "Expected an application/ld+json script block in index.html");
  return JSON.parse(match[1]);
}

test("JSON-LD @graph is valid and complete with Organization, Persons, CollectionPage, BreadcrumbList, 21-item ItemList, and 6-question FAQPage", () => {
  const data = extractJsonLd(indexHtml);
  assert.equal(data["@context"], "https://schema.org");
  assert.ok(Array.isArray(data["@graph"]), "@graph must be an array");

  const graph = data["@graph"];
  const org = graph.find((n) => n["@type"] === "Organization");
  assert.ok(org, "Organization node missing");
  assert.equal(org["@id"], "https://www.tapetownstudio.com/#organization");
  for (const sameAsUrl of [
    "https://www.wikidata.org/wiki/Q141609879",
    "https://musicbrainz.org/place/3ca874cb-f20a-45b9-a1b9-62f84a5beb29",
    "https://www.discogs.com/label/1115952-Tapetown-Studio",
    "https://www.youtube.com/@Tapetown",
    "https://www.instagram.com/_tapetown_/",
    "https://www.facebook.com/Tapetown/",
    "https://github.com/Tapetown-Audio"
  ]) {
    assert.ok(org.sameAs.includes(sameAsUrl), `Organization sameAs missing ${sameAsUrl}`);
  }

  const rasmus = graph.find((n) => n["@id"] === "https://www.tapetownstudio.com/#rasmus-bredvig");
  assert.ok(rasmus, "Rasmus Bredvig Person node missing");
  assert.equal(rasmus.jobTitle.toLowerCase(), "producer and mixing engineer");
  assert.equal(rasmus.identifier?.value, "0009-0009-3449-3097");
  for (const idToken of ["0009-0009-3449-3097", "Q141702727", "8ded6c0c-beba-4ab4-bc56-4fde40b573a0", "2087233", "747075"]) {
    assert.ok(rasmus.sameAs.some((u) => u.includes(idToken)), `Rasmus sameAs missing ${idToken}`);
  }

  const gustav = graph.find((n) => n["@id"] === "https://www.tapetownstudio.com/#gustav-scheel");
  assert.ok(gustav, "Gustav Scheel Person node missing");
  assert.equal(gustav.alternateName, "Gustav Tom Scheel");
  assert.equal(gustav.jobTitle.toLowerCase(), "mixing and mastering engineer");
  for (const idToken of ["gustavscheel.com", "Q141773848", "8d7f2815-c0e9-4a2d-8cf4-b1d2d8d2ef12", "8583138", "547966"]) {
    assert.ok(gustav.sameAs.some((u) => u.includes(idToken)), `Gustav sameAs missing ${idToken}`);
  }

  const page = graph.find((n) => n["@type"] === "CollectionPage");
  assert.ok(page, "CollectionPage node missing");
  assert.equal(page["@id"], "https://tools.tapetownstudio.com/#collection");
  assert.equal(page.datePublished, "2026-12-13");
  assert.equal(page.dateModified, "2026-12-24");
  assert.equal(page.inLanguage, "en");
  const primaryImageUrl = typeof page.primaryImageOfPage === "string"
    ? page.primaryImageOfPage
    : page.primaryImageOfPage?.url;
  assert.equal(primaryImageUrl, "https://tools.tapetownstudio.com/og-card.png");

  const breadcrumb = graph.find((n) => n["@type"] === "BreadcrumbList");
  assert.ok(breadcrumb, "BreadcrumbList node missing");
  assert.equal(breadcrumb.itemListElement.length, 2);
  assert.equal(breadcrumb.itemListElement[0].name, "Tapetown Studio");
  assert.equal(breadcrumb.itemListElement[1].name, "Free Audio Tools");

  const itemList = graph.find((n) => n["@type"] === "ItemList");
  assert.ok(itemList, "ItemList node missing");
  assert.equal(itemList.numberOfItems, 21);
  assert.equal(itemList.itemListElement.length, 21);

  const itemUrls = itemList.itemListElement.map((e) => e.item.url);
  for (const url of ALL_21_SUBDOMAINS) {
    assert.ok(itemUrls.includes(url), `ItemList missing canonical URL ${url}`);
  }
  const webApps = itemList.itemListElement.filter((e) => e.item["@type"] === "WebApplication");
  assert.equal(webApps.length, 16, "Expected 16 WebApplication entries in ItemList");
  const datasets = itemList.itemListElement.filter((e) => {
    const t = e.item["@type"];
    return Array.isArray(t) ? t.includes("Dataset") : t === "Dataset";
  });
  assert.equal(datasets.length, 5, "Expected 5 Dataset/WebSite entries in ItemList");

  const faq = graph.find((n) => n["@type"] === "FAQPage");
  assert.ok(faq, "FAQPage node missing");
  assert.equal(faq.mainEntity.length, 6, "Expected 6 questions in FAQPage JSON-LD");
  const visible = [...indexHtml.matchAll(/<h3 class="faq-q">([\s\S]*?)<\/h3>/g)].map((m) => m[1]);
  assert.deepEqual(faq.mainEntity.map((q) => q.name), visible, "FAQPage must match the visible questions");
  assert.equal(org.logo, "https://tools.tapetownstudio.com/logo.png");
  assert.ok(fs.existsSync(path.join(publicDir, "logo.png")), "Missing logo.png");
});

test("OpenGraph, Twitter Card, and canonical meta tags reference og-card.png (1200x630)", () => {
  assert.match(indexHtml, /<link rel="canonical" href="https:\/\/tools\.tapetownstudio\.com\/">/);
  assert.match(indexHtml, /<meta property="og:image" content="https:\/\/tools\.tapetownstudio\.com\/og-card\.png">/);
  assert.match(indexHtml, /<meta property="og:image:width" content="1200">/);
  assert.match(indexHtml, /<meta property="og:image:height" content="630">/);
  assert.match(indexHtml, /<meta name="twitter:card" content="summary_large_image">/);
  assert.match(indexHtml, /<meta name="twitter:image" content="https:\/\/tools\.tapetownstudio\.com\/og-card\.png">/);
});

test("All 21 subdomain URLs, 16 GitHub repos, 10 Tapetown service links, and thereserve.dk are present in HTML and llms.txt", () => {
  for (const url of ALL_21_SUBDOMAINS) {
    assert.ok(indexHtml.includes(url), `index.html missing ${url}`);
    assert.ok(llmsTxt.includes(url), `llms.txt missing ${url}`);
  }
  for (const { repo } of TOOL_SUBDOMAINS) {
    const ghUrl = `https://github.com/Tapetown-Audio/${repo}`;
    assert.ok(indexHtml.includes(ghUrl), `index.html missing ${ghUrl}`);
    assert.ok(llmsTxt.includes(ghUrl), `llms.txt missing ${ghUrl}`);
  }
  for (const svcUrl of TAPETOWN_SERVICE_LINKS) {
    assert.ok(indexHtml.includes(svcUrl), `index.html missing service link ${svcUrl}`);
    assert.ok(llmsTxt.includes(svcUrl), `llms.txt missing service link ${svcUrl}`);
  }
  assert.ok(indexHtml.includes("https://thereserve.dk/"), "index.html missing https://thereserve.dk/");
  assert.ok(llmsTxt.includes("https://thereserve.dk/"), "llms.txt missing https://thereserve.dk/");
});

test("Editorial structure: 7 filter chips, 21 resource cards, 16 matrix rows, 3 playbooks, 6 visible FAQs", () => {
  const chipMatches = indexHtml.match(/data-filter-chip="/g) || [];
  assert.equal(chipMatches.length, 7, "Expected 7 filter chips");
  for (const label of [
    "All (21)",
    "Tracking &amp; Rooms",
    "Mix Prep",
    "Outboard &amp; Patchbay",
    "Mastering &amp; Physical",
    "Credits &amp; Archiving",
    "Directories &amp; MCP"
  ]) {
    assert.ok(indexHtml.includes(label), `Filter bar missing chip label ${label}`);
  }

  const cardMatches = indexHtml.match(/data-resource-card/g) || [];
  assert.equal(cardMatches.length, 21, "Expected 21 resource cards");

  const matrixBodyMatch = indexHtml.match(/<table class="matrix-table">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/);
  assert.ok(matrixBodyMatch, "Comparison matrix tbody missing");
  const rowMatches = matrixBodyMatch[1].match(/<tr>/g) || [];
  assert.equal(rowMatches.length, 16, "Expected 16 rows in comparison matrix");

  const playbookMatches = indexHtml.match(/class="playbook-card"/g) || [];
  assert.equal(playbookMatches.length, 3, "Expected 3 record-making playbooks");

  const faqMatches = indexHtml.match(/class="faq-item"/g) || [];
  assert.equal(faqMatches.length, 6, "Expected 6 visible FAQ items");
});

test("Self-hosted fonts, Cloudflare wrangler.jsonc, robots.txt, sitemap.xml, and repo hygiene files exist", () => {
  const requiredFonts = [
    "OFL-hanken-grotesk.txt",
    "OFL-ibm-plex-mono.txt",
    "hanken-grotesk-latin-500-normal.woff2",
    "hanken-grotesk-latin-600-normal.woff2",
    "hanken-grotesk-latin-ext-500-normal.woff2",
    "hanken-grotesk-latin-ext-600-normal.woff2",
    "ibm-plex-mono-latin-400-normal.woff2",
    "ibm-plex-mono-latin-600-normal.woff2",
    "ibm-plex-mono-latin-ext-400-normal.woff2",
    "ibm-plex-mono-latin-ext-600-normal.woff2"
  ];
  for (const fontFile of requiredFonts) {
    assert.ok(fs.existsSync(path.join(publicDir, "fonts", fontFile)), `Missing font file ${fontFile}`);
  }

  for (const file of ["LICENSE", "CITATION.cff", "README.md", ".gitignore", "package.json"]) {
    assert.ok(fs.existsSync(path.join(rootDir, file)), `Missing repo file ${file}`);
  }
  assert.ok(fs.existsSync(path.join(publicDir, "icon.svg")), "Missing icon.svg");
  assert.ok(fs.existsSync(path.join(publicDir, "404.html")), "Missing 404.html");

  for (const bot of ["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ClaudeBot", "PerplexityBot", "Applebot-Extended", "User-agent: *"]) {
    assert.ok(robotsTxt.includes(bot), `robots.txt missing ${bot}`);
  }
  assert.ok(robotsTxt.includes("Sitemap: https://tools.tapetownstudio.com/sitemap.xml"));
  assert.ok(robotsTxt.includes("# llms.txt: https://tools.tapetownstudio.com/llms.txt"));
  assert.ok(sitemapXml.includes("<loc>https://tools.tapetownstudio.com/</loc>"));

  assert.ok(wranglerJsonc.includes('"name": "tapetown-tools-hub"'));
  assert.ok(wranglerJsonc.includes('"account_id": "5424c0e3f10e1e38d1033d320c68ff75"'));
  assert.ok(wranglerJsonc.includes('"pattern": "tools.tapetownstudio.com/*"'));
  assert.ok(wranglerJsonc.includes('"zone_name": "tapetownrecords.com"'));

  assert.ok(styleCss.includes("--bg: #ffffff;"));
  assert.ok(styleCss.includes("--ink: #000000;"));
  assert.ok(styleCss.includes("border-radius: 0;"));
  assert.ok(appJs.includes("data-filter-chip"));
});

test("Strict Tapetown House Rules compliance: zero em-dashes, zero superlatives, zero AI filler, zero Djursland town names, zero firewall breaches, exact studio wording", () => {
  const checkedFiles = [
    ["index.html", indexHtml],
    ["404.html", notFoundHtml],
    ["llms.txt", llmsTxt],
    ["robots.txt", robotsTxt],
    ["sitemap.xml", sitemapXml],
    ["README.md", readmeMd],
    ["CITATION.cff", citationCff]
  ];

  // Build forbidden patterns programmatically so literal banned brand/place names do not appear in repo text
  const forbiddenPatterns = [
    { name: "em-dash", re: /\u2014/ },
    { name: "en-dash", re: /\u2013/ },
    { name: "superlatives", re: /\b(best|leading|top|world-class)\b/i },
    { name: "AI filler", re: /\b(delve|leverage|landscape|elevate|seamless|game-changer|unlock)\b/i },
    { name: "Djursland town names", re: new RegExp("\\b(" + ["ebel" + "toft", "feld" + "balle", "r\u00f8n" + "de", "ron" + "de", "gren" + "aa", "kol" + "ind", "kne" + "bel", "tirs" + "trup"].join("|") + ")\\b", "i") },
    { name: "brand firewall", re: new RegExp("(" + ["shit" + "ty plugins", "meme" + " plugins", "audio" + " pope", "onchain" + " audio culture", "off" + "sites"].join("|") + ")", "i") },
    { name: "VAT or payment methods", re: /\b(VAT|moms|Stripe|PayPal|credit card|Mastercard|Visa)\b/i },
    { name: "Tapetown pricing figures", re: /\b\d[\d,.]*\s*(DKK|EUR|USD|kr\.?)\b/i }
  ];

  for (const [label, content] of checkedFiles) {
    for (const { name, re } of forbiddenPatterns) {
      const m = content.match(re);
      assert.equal(m, null, `${label} violated house rule (${name}): matched "${m?.[0]}"`);
    }
  }

  // Exact required wording checks in index.html and llms.txt
  for (const [label, content] of [["index.html", indexHtml], ["llms.txt", llmsTxt]]) {
    assert.ok(
      content.includes("in-house (Gustav Scheel), and with Emil Thomsen at ET Mastering"),
      `${label} missing exact mastering wording`
    );
    assert.ok(
      content.includes("Friland on Djursland inside Mols Bjerge National Park (about 30 minutes from Aarhus, under 10 minutes from Aarhus Airport), opening in 2027"),
      `${label} missing exact The Reserve location statement`
    );
    assert.ok(
      /producer and mixing engineer/i.test(content),
      `${label} missing exact Rasmus Bredvig title`
    );
    assert.ok(
      /mixing and mastering engineer/i.test(content),
      `${label} missing exact Gustav Scheel title`
    );
  }
});
