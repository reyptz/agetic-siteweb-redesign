// Génère public/og-image.png (1200x630) à partir de scripts/og-image.svg
// Usage : npm run og:image  (nécessite la devDependency "sharp")
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = await readFile(join(root, 'scripts/og-image.svg'));

const png = await sharp(svg, { density: 96 })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toBuffer();

await writeFile(join(root, 'public/og-image.png'), png);
console.log(`og-image.png généré (${(png.length / 1024).toFixed(1)} Ko)`);
