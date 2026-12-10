import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const uploadDir = 'C:/Users/Dhanush Ram/.gemini/antigravity-ide/brain/a6400197-31d1-4209-b4ca-83420f19d46f/.user_uploaded/';
const outDir = 'public/assets/workshops/';

mkdirSync(outDir, { recursive: true });

async function processImages() {
  console.log('Processing PSG iTech photos...');

  // 1. Certificate from existing psg-itech-summit.jpg
  await sharp('public/assets/certificates/psg-itech-summit.jpg')
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 92 })
    .toFile(outDir + 'psg-itech-certificate.webp');
  console.log('Created psg-itech-certificate.webp');

  // 2. Team Selfie with Dhanush in front
  await sharp(uploadDir + 'media_1792680841558.jpg')
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'psg-itech-selfie.webp');
  console.log('Created psg-itech-selfie.webp');

  // 3. Team standing on lawn
  await sharp(uploadDir + 'media_1792680827589.jpg')
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'psg-itech-team-lawn.webp');
  console.log('Created psg-itech-team-lawn.webp');

  // 4. PSG Dome Auditorium
  await sharp(uploadDir + 'media_1792680860104.jpg')
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'psg-itech-dome.webp');
  console.log('Created psg-itech-dome.webp');

  // 5. PSG Architecture Building
  await sharp(uploadDir + 'media_1792680806074.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'psg-itech-architecture.webp');
  console.log('Created psg-itech-architecture.webp');

  // 6. YUKTA Event Stage
  await sharp(uploadDir + 'media_1792680877381.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'psg-itech-stage.webp');
  console.log('Created psg-itech-stage.webp');

  console.log('All PSG iTech assets generated successfully!');
}

processImages().catch(err => {
  console.error('Error processing photos:', err);
  process.exit(1);
});
