const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

(async () => {
  try {
    const src = path.resolve(__dirname, '../frontend/public/ai-portfolio-hero.png');
    if (!fs.existsSync(src)) {
      console.error('Source image not found:', src);
      process.exit(1);
    }

    const outDir = path.resolve(__dirname, '../frontend/public');
    const name = 'ai-portfolio-hero';
    const widths = [800, 1200, 1920];

    for (const w of widths) {
      const webpOut = path.join(outDir, `${name}-${w}.webp`);
      const avifOut = path.join(outDir, `${name}-${w}.avif`);

      await sharp(src).resize({ width: w }).webp({ quality: 80 }).toFile(webpOut);
      console.log('Written', webpOut);

      await sharp(src).resize({ width: w }).avif({ quality: 50 }).toFile(avifOut);
      console.log('Written', avifOut);
    }

    console.log('Image optimization complete.');
  } catch (err) {
    console.error('Error optimizing images:', err);
    process.exit(1);
  }
})();
