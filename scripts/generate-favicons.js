import sharp from 'sharp';
import { promises as fs } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const LOGO_PATH = join(__dirname, '..', 'src', 'assets', 'SHWETA INTERIOR.png');
const FAVICON_DIR = join(__dirname, '..', 'public', 'favicon');

const FAVICON_SIZES = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 },
  { name: 'mstile-150x150.png', size: 150 }
];

async function generateFavicons() {
  try {
    // Verify source image exists
    try {
      await fs.access(LOGO_PATH);
    } catch (error) {
      throw new Error(`Source image not found at ${LOGO_PATH}`);
    }

    // Create favicon directory if it doesn't exist
    await fs.mkdir(FAVICON_DIR, { recursive: true });

    // Load the image once
    const image = sharp(LOGO_PATH);
    
    // Verify the image is valid
    await image.metadata();

    // Generate PNG favicons
    for (const { name, size } of FAVICON_SIZES) {
      const outputPath = join(FAVICON_DIR, name);
      await image
        .clone()
        .resize(size, size, { 
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 0 }
        })
        .png()
        .toFile(outputPath);
      console.log(`Generated ${name}`);
    }

    // Generate ICO file
    await image
      .clone()
      .resize(32, 32)
      .png()
      .toFile(join(FAVICON_DIR, 'favicon.ico'));
    console.log('Generated favicon.ico');

    console.log('All favicons generated successfully!');
  } catch (error) {
    if (error.message.includes('Input file contains unsupported image format')) {
      console.error('Error: The source image format is not supported. Please provide a valid PNG or JPEG image.');
    } else {
      console.error('Error generating favicons:', error.message);
    }
    process.exit(1);
  }
}

generateFavicons();
