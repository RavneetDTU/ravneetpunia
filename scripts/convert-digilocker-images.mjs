import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2] || "digilocker";
const sourceRoot = path.join(root, "assets/img/case-studies", slug);
const extensions = new Set([".png", ".jpg", ".jpeg"]);
const quality = 80;
const wideScreens = new Set(["07-brand-dashboard"]);

function maxWidthFor(file) {
  const name = path.parse(file).name;
  if (wideScreens.has(name)) return 1600;
  return 900;
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (extensions.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

const files = await walk(sourceRoot);
if (!files.length) {
  throw new Error("No source images found in " + sourceRoot);
}

for (const file of files) {
  const parsed = path.parse(file);
  const outFile = path.join(parsed.dir, parsed.name + ".webp");
  const image = sharp(file);
  const meta = await image.metadata();
  const limit = maxWidthFor(file);
  const width = meta.width && meta.width > limit ? limit : meta.width;
  await mkdir(parsed.dir, { recursive: true });
  await image
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(outFile);
  console.log(path.relative(sourceRoot, outFile));
}
