#!/usr/bin/env node

const sharp = require('sharp');
const fs = require('fs-extra');
const path = require('path');

const SOURCE_DIR = path.join(__dirname, '..', 'Source FIles');
const OUTPUT_DIR = path.join(__dirname, '..', 'web', 'public', 'images');

/**
 * Convert PNG images to WebP format
 */
async function convertImages() {
  console.log('🖼️  Starting image conversion...\n');
  
  // Ensure output directory exists
  await fs.ensureDir(OUTPUT_DIR);
  
  // Get all PNG files
  const files = await fs.readdir(SOURCE_DIR);
  const pngFiles = files.filter(f => f.endsWith('.png') && !f.includes('Zone.Identifier'));
  
  console.log(`Found ${pngFiles.length} PNG images\n`);
  
  let converted = 0;
  
  for (const file of pngFiles) {
    const inputPath = path.join(SOURCE_DIR, file);
    const outputFileName = file.replace('.png', '.webp');
    const outputPath = path.join(OUTPUT_DIR, outputFileName);
    
    try {
      console.log(`Converting: ${file}`);
      
      await sharp(inputPath)
        .webp({ quality: 85 })
        .toFile(outputPath);
      
      const inputStats = await fs.stat(inputPath);
      const outputStats = await fs.stat(outputPath);
      const savings = ((1 - outputStats.size / inputStats.size) * 100).toFixed(1);
      
      console.log(`  ✓ ${outputFileName} (${savings}% smaller)`);
      converted++;
    } catch (error) {
      console.error(`  ✗ Failed to convert ${file}:`, error.message);
    }
  }
  
  console.log(`\n✅ Conversion complete! Converted ${converted}/${pngFiles.length} images.`);
  console.log(`📁 Output directory: ${OUTPUT_DIR}`);
}

// Run the conversion
convertImages().catch(error => {
  console.error('❌ Conversion failed:', error);
  process.exit(1);
});
