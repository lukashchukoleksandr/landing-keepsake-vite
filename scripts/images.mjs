import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const inputDir = path.resolve('src/assets/images/source');
const outputDir = path.resolve('public/assets');
const sizes = [400, 800];
await fs.mkdir(outputDir, { recursive: true });
const files = (await fs.readdir(inputDir)).filter((file) => /\.(jpe?g|png)$/i.test(file));

for (const file of files) {
  const name = path.parse(file).name;
  for (const width of sizes) {
    const source = sharp(path.join(inputDir, file)).resize({ width, withoutEnlargement: true });
    await source
      .clone()
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(outputDir, `${name}-${width}.jpg`));
    await source
      .clone()
      .webp({ quality: 75 })
      .toFile(path.join(outputDir, `${name}-${width}.webp`));
    await source
      .clone()
      .avif({ quality: 48 })
      .toFile(path.join(outputDir, `${name}-${width}.avif`));
  }
  console.log(`Optimized: ${name}`);
}
console.log(`Done: ${files.length} originals × ${sizes.length} widths × 3 formats`);
