import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { apps, appPath, locales, playUrl, siteOrigin } from "../assets/currency-app-catalog.mjs";

const file = path => new URL(".." + path, import.meta.url);
const sitemap = await readFile(file("/sitemap.xml"), "utf8");
const languages = Object.keys(locales);

for (const [slug, app] of Object.entries(apps)) {
  for (const language of languages) {
    test(slug + " " + language + " metadata, alternates and Google Play destination", async () => {
      const path = appPath(slug, language);
      const canonical = siteOrigin + path;
      const html = await readFile(file(path + "index.html"), "utf8");
      assert.ok(html.includes(`<html lang="${language}">`));
      assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
      assert.equal(sitemap.split(`<loc>${canonical}</loc>`).length, 2);
      for (const tag of [...languages, "x-default"]) {
        const href = siteOrigin + appPath(slug, tag === "x-default" ? "en" : tag);
        assert.ok(html.includes(`rel="alternate" hreflang="${tag}" href="${href}"`));
      }
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
      assert.equal(schema.url, canonical);
      assert.equal(schema.inLanguage, language);
      assert.equal(schema.description, app.descriptions[language]);
      assert.ok(html.includes(`name="description" content="${schema.description}"`));
      assert.ok(html.includes(`property="og:description" content="${schema.description}"`));
      assert.equal(schema.installUrl, playUrl(app));
      const badge = "/assets/google-play/" + language.split("-")[0] + ".png";
      assert.ok(html.includes(`class="play-badge" href="${schema.installUrl}"><img src="${badge}"`));
      assert.match(html, /class="play-badge"[^>]*><img [^>]*alt="[^"]*Google Play[^"]*"/);
      const image = await readFile(file(badge));
      assert.equal(image.readUInt32BE(16), 646);
      assert.equal(image.readUInt32BE(20), 250);
    });
  }
}
