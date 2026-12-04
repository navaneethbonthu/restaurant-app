import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const jsonPath = "src/assets/data/menu.json";
const outDir = "src/assets/images/menu";

await fs.mkdir(outDir, { recursive: true });
const data = JSON.parse(await fs.readFile(jsonPath, "utf8"));

for (const item of data.items) {
  if (!item.image.startsWith("http")) continue; // already local, skip
  try {
    const base = item.image.split("?")[0]; // drops w=480&q=65...
    const source = `${base}?w=900&q=85&fit=crop&fm=jpg`; // big, clean JPEG source
    const res = await fetch(source);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const input = Buffer.from(await res.arrayBuffer());

    const file = `${item.id}.webp`;
    await sharp(input)
      .resize({ width: 640, height: 284, fit: "cover" })
      .webp({ quality: 65 })
      .toFile(path.join(outDir, file));

    item.image = `assets/images/menu/${file}`;
    console.log("ok    ", item.id, item.name);
  } catch (e) {
    console.log("FAILED", item.id, item.name, e.message);
  }
}

await fs.writeFile(jsonPath, JSON.stringify(data, null, 2));
console.log("Done");
