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
    
    // Find matching image file (with species suffix)
    // Extract first word of character name for matching (e.g., "DEEKA OF BRIGHT TREE" -> "Deeka")
    const firstWord = fileName.split(/\s+/)[0];
    const sourceFiles = await fs.readdir(path.join(__dirname, '..', 'Source FIles'));
    const matchingImage = sourceFiles.find(f =>
      f.endsWith('.png') &&
      f.toLowerCase().startsWith(firstWord.toLowerCase())
    );

    // Find matching PDF file (exact match by name)
    const matchingPdf = sourceFiles.find(f =>
      f.endsWith('.pdf') &&
      f.toLowerCase().replace('.pdf', '') === fileName.toLowerCase()
    );

    // Extract species from image filename (e.g., "DavinKorr-Human.png" -> "Human")
    let species = 'Unknown';
    if (matchingImage) {
      const speciesMatch = matchingImage.match(/-([^.]+)\.png$/i);
      if (speciesMatch) {
        species = speciesMatch[1];
      }
    }
    
    // Extract full backstory text and clean up excessive blank lines
    const backstory = text.trim().replace(/\n{3,}/g, '\n\n');
    
    const imageFileName = matchingImage ? matchingImage.replace('.png', '.webp') : `${fileName}.webp`;
    
    // Generate a fictional Rebel Alliance file ID
    // Format: RA-[SECTOR]-[YEAR]-[SEQUENCE]
    // Using character name to generate consistent but fictional-looking IDs
    const nameHash = fileName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const sector = String.fromCharCode(65 + (nameHash % 26)) + String.fromCharCode(65 + ((nameHash * 7) % 26));
    const year = 3 + (nameHash % 5); // Years 3-7 ABY (After Battle of Yavin)
    const sequence = String(1000 + (nameHash % 9000)).padStart(4, '0');
    const fileId = `RA-${sector}-${year}ABY-${sequence}`;
    
    return {
      id: fileName.toLowerCase().replace(/\s+/g, '-'),
      fileId,
      name,
      species,
      backstory,
      affiliation: 'Rebel Alliance',
      status: 'Active',
      imageUrl: `/images/${imageFileName}`,
      pdfUrl: matchingPdf ? `/pdfs/${matchingPdf}` : `/pdfs/${name}.pdf`,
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
