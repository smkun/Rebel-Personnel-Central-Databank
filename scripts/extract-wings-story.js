const fs = require('fs-extra');
const path = require('path');
const mammoth = require('mammoth');

const SOURCE_FILE = path.join(__dirname, '..', 'Source FIles', 'WingsOfDefiance.docx');
const OUTPUT_FILE = path.join(__dirname, '..', 'web', 'src', 'data', 'wings-of-defiance.ts');

async function extractStory() {
  console.log('📖 Extracting Wings of Defiance story...\n');

  try {
    // Extract text from docx
    const result = await mammoth.extractRawText({ path: SOURCE_FILE });
    const text = result.value;

    // Clean up excessive blank lines
    const cleanedText = text.trim().replace(/\n{3,}/g, '\n\n');

    // Ensure output directory exists
    await fs.ensureDir(path.dirname(OUTPUT_FILE));

    // Write as TypeScript file
    const tsContent = `// Wings of Defiance Campaign Story
// Extracted from WingsOfDefiance.docx

export const wingsOfDefianceStory = \`${cleanedText.replace(/`/g, '\\`')}\`;
`;

    await fs.writeFile(OUTPUT_FILE, tsContent);

    console.log('✅ Story extracted successfully!');
    console.log(`📁 Output: ${OUTPUT_FILE}`);
    console.log(`📏 Length: ${cleanedText.length} characters`);

  } catch (error) {
    console.error('❌ Error extracting story:', error.message);
    process.exit(1);
  }
}

extractStory();
