import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const uploadDir = 'C:/Users/Dhanush Ram/.gemini/antigravity-ide/brain/a6400197-31d1-4209-b4ca-83420f19d46f/.user_uploaded/';
const outDir = 'public/assets/workshops/';

mkdirSync(outDir, { recursive: true });

async function processImages() {
  console.log('Processing VIT Hackovation photos...');

  // 1. Certificate
  await sharp('public/assets/certificates/hackovation-vit.jpg')
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 92 })
    .toFile(outDir + 'vit-hackovation-certificate.webp');
  console.log('Created vit-hackovation-certificate.webp');

  // 2. Dhanush Coding Sprint
  await sharp(uploadDir + 'media_1792688021856.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'vit-hackovation-coding.webp');
  console.log('Created vit-hackovation-coding.webp');

  // 3. Final Teams Projector Screen
  await sharp(uploadDir + 'media_1792688057796.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'vit-hackovation-final-teams.webp');
  console.log('Created vit-hackovation-final-teams.webp');

  // 4. Team Sprint Discussion / Mentoring
  await sharp(uploadDir + 'media_1792688106349.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'vit-hackovation-team-huddle.webp');
  console.log('Created vit-hackovation-team-huddle.webp');

  // 5. graVITas Night Illumination
  await sharp(uploadDir + 'media_1792688085542.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'vit-hackovation-gravitas-night.webp');
  console.log('Created vit-hackovation-gravitas-night.webp');

  // 6. VIT Campus Gate
  await sharp(uploadDir + 'media_1792688191049.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'vit-hackovation-campus-gate.webp');
  console.log('Created vit-hackovation-campus-gate.webp');

  console.log('All 6 VIT Hackovation assets generated successfully!');
}

processImages().catch(err => {
  console.error('Error processing photos:', err);
  process.exit(1);
});
