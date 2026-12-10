import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const uploadDir = 'C:/Users/Dhanush Ram/.gemini/antigravity-ide/brain/c815f8ca-2d67-495e-bf9c-345305c6d7e6/.user_uploaded/';
const profilesDir = 'public/assets/profiles';
const assetsDir = 'public/assets';

mkdirSync(profilesDir, { recursive: true });

async function processImages() {
  console.log('Processing images...');

  // 1. About Me photo (Pic 1 - Formal white shirt)
  await sharp(uploadDir + 'media_1792590210736.jpg')
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(`${assetsDir}/about-me.webp`);
  console.log('Created about-me.webp');

  // 2. Dhanush Profile (Pic 2 - Red hoodie)
  // Pic 2 is 928x1024. Head & upper torso are centered around top 10%-60%
  await sharp(uploadDir + 'media_1792590350571.jpg')
    .extract({ left: 160, top: 40, width: 720, height: 720 })
    .resize(400, 400)
    .webp({ quality: 90 })
    .toFile(`${profilesDir}/dhanush.webp`);
  console.log('Created profiles/dhanush.webp');

  // 3. Recruiter Profile (Pic 3 - Glasses & pattern shirt)
  // Pic 3 is 591x1024. Head & shoulders: left 20, top 60, width 550, height 550
  await sharp(uploadDir + 'media_1792590369021.jpg')
    .extract({ left: 20, top: 60, width: 550, height: 550 })
    .resize(400, 400)
    .webp({ quality: 90 })
    .toFile(`${profilesDir}/recruiter.webp`);
  console.log('Created profiles/recruiter.webp');

  // 4. Developer Profile (Pic 4 - Denim shirt & sunglasses)
  // Pic 4 is 720x525. Head & upper torso: center horizontally, top 0..480
  await sharp(uploadDir + 'media_1792590552314.jpg')
    .extract({ left: 150, top: 20, width: 480, height: 480 })
    .resize(400, 400)
    .webp({ quality: 90 })
    .toFile(`${profilesDir}/developer.webp`);
  console.log('Created profiles/developer.webp');

  // 5. Creative Profile (Pic 5 - Checked shirt temple)
  // Pic 5 is 720x383. Subject is on right side (x: 320..700, y: 30..380)
  await sharp(uploadDir + 'media_1792590587834.jpg')
    .extract({ left: 340, top: 10, width: 360, height: 360 })
    .resize(400, 400)
    .webp({ quality: 90 })
    .toFile(`${profilesDir}/creative.webp`);
  console.log('Created profiles/creative.webp');

  console.log('All photos processed successfully!');
}

processImages().catch(err => {
  console.error('Error processing photos:', err);
  process.exit(1);
});
