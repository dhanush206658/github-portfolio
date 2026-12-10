import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const uploadDir = 'C:/Users/Dhanush Ram/.gemini/antigravity-ide/brain/a6400197-31d1-4209-b4ca-83420f19d46f/.user_uploaded/';
const outDir = 'public/assets/workshops/';

mkdirSync(outDir, { recursive: true });

async function processImages() {
  console.log('Processing NIT Trichy photos...');

  // 1. Certificate + Badge (rotate 270 deg)
  await sharp(uploadDir + 'media_1792679478393.jpg')
    .rotate(270)
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 92 })
    .toFile(outDir + 'nit-trichy-certificate.webp');
  console.log('Created nit-trichy-certificate.webp');

  // 2. Team Group Photo in front of Pragyan backdrop
  await sharp(uploadDir + 'media_1792672223977.jpg')
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'nit-trichy-group.webp');
  console.log('Created nit-trichy-group.webp');

  // 3. NIT Trichy Main Entrance Gate
  await sharp(uploadDir + 'media_1792672706390.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'nit-trichy-campus-gate.webp');
  console.log('Created nit-trichy-campus-gate.webp');

  // 4. Certificates Fan of the whole team
  await sharp(uploadDir + 'media_1792672720546.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'nit-trichy-certificates-fan.webp');
  console.log('Created nit-trichy-certificates-fan.webp');

  // 5. Dhanush Ram at Pragyan 2025 installation
  await sharp(uploadDir + 'media_1792672196554.jpg')
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outDir + 'nit-trichy-dhanush-pragyan.webp');
  console.log('Created nit-trichy-dhanush-pragyan.webp');

  console.log('All 5 NIT Trichy images processed successfully!');
}

processImages().catch(err => {
  console.error('Error processing photos:', err);
  process.exit(1);
});
