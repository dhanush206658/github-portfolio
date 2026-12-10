import sharp from 'sharp';

async function run() {
  const cutout = await sharp('pic.png').resize({ height: 580 }).png().toBuffer();
  await sharp({
    create: {
      width: 1280,
      height: 640,
      channels: 4,
      background: '#0d0d0d'
    }
  })
  .composite([
    {
      input: Buffer.from(`
        <svg width="1280" height="640" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="g" cx="75%" cy="50%" r="55%">
              <stop offset="0%" stop-color="#e50914" stop-opacity="0.38"/>
              <stop offset="60%" stop-color="#e50914" stop-opacity="0.08"/>
              <stop offset="100%" stop-color="#0d0d0d" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="1280" height="640" fill="url(#g)"/>
        </svg>
      `),
    },
    {
      input: cutout,
      gravity: 'southeast',
    }
  ])
  .webp({ quality: 90 })
  .toFile('public/assets/lets-build-banner.webp');
  console.log('lets-build-banner.webp created successfully');
}

run().catch(console.error);
