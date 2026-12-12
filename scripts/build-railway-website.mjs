import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";

const root = new URL("../", import.meta.url);
const target = process.argv[2];
if (!target) throw new Error("Specify a new output directory.");
const output = resolve(target);
await mkdir(output);
await mkdir(join(output, "assets"));

const homepage = await readFile(new URL("index.html", root), "utf8");
const privacy = await readFile(new URL("datenschutz.html", root), "utf8");
const hosting = await readFile(new URL("website/railway-hosting.html", root), "utf8");
const pattern = /  <!-- BEGIN HOSTING NOTICE -->[\s\S]*?  <!-- END HOSTING NOTICE -->/;
if (!pattern.test(privacy)) throw new Error("Hosting notice markers are missing.");
const railwayPrivacy = privacy
  .replace(/<p class="page-meta">Stand: [^<]+<\/p>/, '<p class="page-meta">Stand: Dezember 2026 · Auslieferung über Railway.</p>')
  .replace(pattern, () => hosting.trimEnd())
  .replace(" Die oben beschriebene Auslieferung über GitHub Pages ist davon zu unterscheiden.", "");
if (railwayPrivacy.includes("GitHub Pages")) throw new Error("The Railway notice still references GitHub Pages.");

await Promise.all([
  ...["impressum.html", "styles.css", "assets/portrait.png", "_headers", "robots.txt", "sitemap.xml"].map((file) => {
    const source = file.startsWith("_") || file.endsWith(".xml") || file.endsWith(".txt") ? "website/" + file : file;
    return copyFile(new URL(source, root), join(output, file));
  }),
  writeFile(join(output, "index.html"), homepage.replace("</head>", '<link rel="canonical" href="https://florianhoffarth.com/">\n</head>')),
  writeFile(join(output, "datenschutz.html"), railwayPrivacy),
]);
