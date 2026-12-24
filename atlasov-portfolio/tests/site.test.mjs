// Checks the built site over localhost. Run `npm run build` first, then `npm test`.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const PORT = 3217;
const BASE = `http://localhost:${PORT}`;
const PROD = "https://portfolio-me-2f53.vercel.app";
const EMAIL = "timurkuzhelev2004@gmail.com";
const slugs = ["operator-workspace", "bonus-approval-system", "customer-accounts-crm"];
const paths = ["/", "/projects", ...slugs.map((s) => `/work/${s}`)];
const ruPath = (p) => (p === "/" ? "/ru" : `/ru${p}`);
const all = [...paths, ...paths.map(ruPath)];

let server;
const pages = new Map();

async function get(path) {
  if (!pages.has(path)) {
    const res = await fetch(BASE + path);
    pages.set(path, { status: res.status, html: await res.text() });
  }
  return pages.get(path);
}

/** HTML without scripts, so the React payload does not count as visible text. */
const visible = (html) => html.replace(/<script[\s\S]*?<\/script>/g, "");
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const attr = (tag, name) => decode(tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1] ?? "");
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, "gi")) ?? [];
const meta = (html, key) =>
  attr(tags(html, "meta").find((t) => attr(t, "name") === key || attr(t, "property") === key) ?? "", "content");
const title = (html) => decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");

before(async () => {
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  server = spawn(process.execPath, [next, "start", "-p", String(PORT)], { stdio: "ignore" });
  for (let i = 0; i < 80; i++) {
    try {
      await fetch(BASE);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw new Error("server did not start; did you run `npm run build`?");
});
after(() => server?.kill());

test("every page answers 200 and unknown addresses answer 404 in both languages", async () => {
  for (const p of all) assert.equal((await get(p)).status, 200, p);
  for (const p of ["/nope", "/ru/nope", "/work/nope"]) assert.equal((await get(p)).status, 404, p);
});

test("the old name, localhost and 'Senior' are gone", async () => {
  for (const p of all) {
    const { html } = await get(p);
    for (const bad of [/Atlasov/i, /Атласов/i, /localhost:3000/, /\bSenior\b/i, /Kazakhstan-based VPS/, /VPS в Казахстане/]) {
      assert.doesNotMatch(html, bad, `${p} contains ${bad}`);
    }
  }
});

test("each page has the right language, one h1 and its own title and description", async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const p of all) {
    const html = visible((await get(p)).html);
    const ru = p.startsWith("/ru");
    assert.equal(attr(tags(html, "html")[0], "lang"), ru ? "ru" : "en", p);
    assert.equal(tags(html, "h1").length, 1, `${p} h1 count`);
    assert.match(title(html), ru ? /Кужелев/ : /Kuzhelev/, p);
    assert.ok(meta(html, "description").length > 50, `${p} description`);
    titles.add(title(html));
    descriptions.add(meta(html, "description"));
  }
  assert.equal(titles.size, all.length, "titles are unique");
  assert.equal(descriptions.size, all.length, "descriptions are unique");
});

test("canonical, hreflang and link-preview tags use the public address", async () => {
  for (const p of all) {
    const { html } = await get(p);
    const links = tags(html, "link");
    const canonical = attr(links.find((t) => attr(t, "rel") === "canonical") ?? "", "href");
    assert.equal(canonical.replace(/\/$/, ""), (PROD + p).replace(/\/$/, ""), p);
    for (const lang of ["en", "ru", "x-default"]) {
      const alt = links.find((t) => attr(t, "hreflang") === lang && attr(t, "rel") === "alternate");
      assert.ok(alt && attr(alt, "href").startsWith(PROD), `${p} hreflang ${lang}`);
    }
    for (const key of ["og:image", "twitter:image"]) {
      const url = meta(html, key);
      assert.ok(url.startsWith(PROD), `${p} ${key}: ${url}`);
      const res = await fetch(url.replace(PROD, BASE));
      assert.equal(res.status, 200, `${p} ${key} loads`);
      assert.match(res.headers.get("content-type"), /^image\/png/);
    }
  }
});

test("sitemap lists every page and robots.txt points to it", async () => {
  const sitemap = await get("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  const locs = [...sitemap.html.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/\/$/, ""));
  assert.deepEqual(locs.sort(), all.map((p) => (PROD + p).replace(/\/$/, "")).sort());
  const robots = await get("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(robots.html, /Allow: \//);
  assert.ok(robots.html.includes(`Sitemap: ${PROD}/sitemap.xml`));
});

test("structured data describes the person", async () => {
  for (const p of ["/", "/ru"]) {
    const { html } = await get(p);
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(json, `${p} has JSON-LD`);
    const person = JSON.parse(json);
    assert.equal(person["@type"], "Person");
    assert.equal(person.email, `mailto:${EMAIL}`);
    assert.deepEqual(person.knowsLanguage, ["en", "ru"]);
  }
});

test("email is the first contact on every page and Telegram is still there", async () => {
  for (const p of all) {
    const html = visible((await get(p)).html);
    const mail = html.indexOf(`href="mailto:${EMAIL}`);
    const tg = html.indexOf('href="https://t.me/Osyaass"');
    assert.ok(mail > -1, `${p} has email`);
    assert.ok(tg > -1, `${p} has Telegram`);
    assert.ok(mail < tg, `${p} shows email before Telegram`);
  }
});

test("internal links and their anchors resolve", async () => {
  for (const p of all) {
    const html = visible((await get(p)).html);
    for (const a of tags(html, "a")) {
      const href = attr(a, "href");
      if (!href.startsWith("/") && !href.startsWith("#")) continue;
      const [path, hash] = href.split("#");
      const target = await get(path || p);
      assert.equal(target.status, 200, `${p} -> ${href}`);
      if (hash) assert.ok(target.html.includes(`id="${hash}"`), `${p} -> ${href}: no such anchor`);
    }
  }
});

test("home page states the verified proof and how to hire", async () => {
  const en = visible((await get("/")).html);
  for (const fact of ["500–700 ms", "150–220 ms", "UK client", "40 hours a week", "UTC+5", "English and Russian"]) {
    assert.ok(en.includes(fact), `EN home: ${fact}`);
  }
  const ru = visible((await get("/ru")).html);
  for (const fact of ["500–700 мс", "150–220 мс", "Великобритании", "40 часов в неделю", "UTC+5"]) {
    assert.ok(ru.includes(fact), `RU home: ${fact}`);
  }
});

test("projects are explained by diagrams, not invented interfaces", async () => {
  for (const s of slugs) {
    for (const p of [`/work/${s}`, `/ru/work/${s}`]) {
      const html = visible((await get(p)).html);
      assert.match(html, /data-diagram=/, p);
      assert.doesNotMatch(html, /Illustrative interface|Иллюстрация интерфейса/, p);
    }
  }
});

test("the home page does not repeat the case-study work lists", async () => {
  const home = visible((await get("/")).html);
  for (const s of slugs) {
    const page = visible((await get(`/work/${s}`)).html);
    const items = [...page.matchAll(/<li>([^<]{30,})<\/li>/g)].map((m) => m[1]);
    assert.ok(items.length > 0, `${s} lists the work done`);
    for (const item of items) assert.ok(!home.includes(`<li>${item}</li>`), `home repeats: ${item}`);
  }
});
