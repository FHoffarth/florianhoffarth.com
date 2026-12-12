import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const [output, base = "https://florianhoffarth.com"] = process.argv.slice(2);
assert.ok(output, "Specify the built website directory.");
const expected = [
  ["/", "index.html", "text/html"],
  ["/en/", "en/index.html", "text/html"],
  ["/impressum.html", "impressum.html", "text/html"],
  ["/datenschutz.html", "datenschutz.html", "text/html"],
  ["/styles.css", "styles.css", "text/css"],
  ["/assets/portrait.png", "assets/portrait.png", "image/png"],
  ["/robots.txt", "robots.txt", "text/plain"],
  ["/sitemap.xml", "sitemap.xml", /(?:application|text)\/xml/],
];
const securityHeaders = [
  "content-security-policy", "referrer-policy", "strict-transport-security",
  "x-content-type-options", "x-frame-options",
];
const request = (url) => fetch(url, { redirect: "manual", signal: AbortSignal.timeout(10_000) });

await Promise.all(expected.map(async ([path, file, contentType]) => {
  const [response, expectedBody] = await Promise.all([request(base + path), readFile(join(output, file))]);
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get("content-type") ?? "", new RegExp(contentType));
  assert.equal(response.headers.has("x-robots-tag"), false, path);
  assert.doesNotMatch(response.headers.get("cache-control") ?? "", /no-store/i, path);
  for (const header of securityHeaders) assert.ok(response.headers.has(header), path + " missing " + header);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), expectedBody, path);
}));

const missing = await request(base + "/unknown-cutover-check");
assert.equal(missing.status, 404, "Unknown path");
await missing.body?.cancel();

if (base === "https://florianhoffarth.com") {
  const path = "/impressum.html?check=1&keep=ok";
  const www = await request("https://www.florianhoffarth.com" + path);
  assert.equal(www.status, 308);
  assert.equal(www.headers.get("location"), base + path);
  await www.body?.cancel();
  const debother = await request("https://www.debother.com/impressum/?check=1");
  assert.equal(debother.status, 308);
  assert.equal(debother.headers.get("location"), "https://debother.com/impressum/?check=1");
  await debother.body?.cancel();
}

console.log("Website contents, headers, indexing files, and routes verified.");
