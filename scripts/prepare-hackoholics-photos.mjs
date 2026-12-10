import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const uploadDir = 'C:/Users/Dhanush Ram/.gemini/antigravity-ide/brain/ea150211-95d1-4e6e-9ab8-9601433cbb46/.user_uploaded/';
const outDir = 'public/assets/workshops/';

mkdirSync(outDir, { recursive: true });

async function processImages() {
  console.log('Processing St. Joseph\'s Hack\'o\'Holics 5.0 photos...');

  // 1. Dhanush Ram Participant ID Badge (Tech Savants)
  await sharp(uploadDir + 'media_1792762635703.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'hackoholics-badge-dhanush.webp');
  console.log('Created hackoholics-badge-dhanush.webp');

  // 2. Team Badges Fan
  await sharp(uploadDir + 'media_1792762652844.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'hackoholics-badges-fan.webp');
  console.log('Created hackoholics-badges-fan.webp');

  // 3. Hackathon Auditorium Coding Hall (24 Hours Sprint)
  await sharp(uploadDir + 'media_1792762668508.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'hackoholics-hackathon-hall.webp');
  console.log('Created hackoholics-hackathon-hall.webp');

  // 4. St. Joseph\'s Centre For Innovation Campus
  await sharp(uploadDir + 'media_1792762812405.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'hackoholics-sjit-campus.webp');
  console.log('Created hackoholics-sjit-campus.webp');

  // 5. Official Certificates Fan (Zoho & CSI)
  await sharp(uploadDir + 'media_1792762830687.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'hackoholics-certificates-fan.webp');
  console.log('Created hackoholics-certificates-fan.webp');

  console.log('All 5 Hack\'o\'Holics 5.0 assets generated successfully!');
}

processImages().catch(err => {
  console.error('Error processing photos:', err);
  process.exit(1);
});
