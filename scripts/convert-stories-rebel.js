#!/usr/bin/env node

const mammoth = require('mammoth');
const fs = require('fs-extra');
const path = require('path');

const SOURCE_DIR = path.join(__dirname, '..', 'Source FIles');
const OUTPUT_DIR = path.join(__dirname, '..', 'api', 'data', 'characters');

/**
 * Extract character data from .docx file
 */
async function parseCharacterDocx(filePath) {
  try {
    const result = await mammoth.extractRawText({ path: filePath });
    const text = result.value;
    
    // Extract character name from filename
    const fileName = path.basename(filePath, '.docx');
    const name = fileName.replace(/_/g, ' ').trim();
    
    // Basic parsing - extract sections
    const lines = text.split('\n').filter(line => line.trim());
    
    // Try to identify species from filename or content
    let species = 'Unknown';
    const speciesMatch = fileName.match(/-([\w]+)\.png/i);
    if (speciesMatch) {
      species = speciesMatch[1];
    } else {
      // Look for species in text
      const speciesLine = lines.find(line => 
        line.toLowerCase().includes('species:') || 
        line.toLowerCase().includes('race:')
      );
      if (speciesLine) {
        species = speciesLine.split(':')[1]?.trim() || species;
      }
    }
    
    // Extract full backstory text
    const backstory = text.trim();
    
    // Find matching image file (with species suffix)
    const imageFiles = await fs.readdir(path.join(__dirname, '..', 'Source FIles'));
    const matchingImage = imageFiles.find(f => 
      f.endsWith('.png') && 
      f.toLowerCase().startsWith(fileName.toLowerCase().replace(/\s+/g, ''))
    );
    const imageFileName = matchingImage ? matchingImage.replace('.png', '.webp') : `${fileName}.webp`;
    
    return {
      id: fileName.toLowerCase().replace(/\s+/g, '-'),
      name,
      species,
      backstory,
      affiliation: 'Rebel Alliance',
      status: 'Active',
      imageUrl: `/images/${imageFileName}`,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error(`Error parsing ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Main conversion function
 */
async function convertStories() {
  console.log('🔧 Starting character conversion...\n');
  
  // Ensure output directory exists
  await fs.ensureDir(OUTPUT_DIR);
  
  // Get all .docx files
  const files = await fs.readdir(SOURCE_DIR);
  const docxFiles = files.filter(f => 
    f.endsWith('.docx') && 
    !f.startsWith('~') && 
    f !== 'WingsOfDefiance.docx'
  );
  
  console.log(`Found ${docxFiles.length} character files\n`);
  
  const characters = [];
  
  for (const file of docxFiles) {
    const filePath = path.join(SOURCE_DIR, file);
    console.log(`Processing: ${file}`);
    
    const character = await parseCharacterDocx(filePath);
    if (character) {
      characters.push(character);
      
      // Write individual character file
      const outputPath = path.join(OUTPUT_DIR, `${character.id}.json`);
      await fs.writeJson(outputPath, character, { spaces: 2 });
      console.log(`  ✓ Generated: ${character.id}.json`);
    }
  }
  
  // Write combined characters file
  const allCharactersPath = path.join(OUTPUT_DIR, 'all-characters.json');
  await fs.writeJson(allCharactersPath, characters, { spaces: 2 });
  
  console.log(`\n✅ Conversion complete! Generated ${characters.length} character files.`);
  console.log(`📁 Output directory: ${OUTPUT_DIR}`);
}

// Run the conversion
convertStories().catch(error => {
  console.error('❌ Conversion failed:', error);
  process.exit(1);
});
