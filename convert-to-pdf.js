const { mdToPdf } = require('md-to-pdf');
const path = require('path');
const fs = require('fs');
const readline = require('readline');

const INPUT_DIR = path.join(process.cwd(), 'input');
const OUTPUT_DIR = path.join(process.cwd(), 'output');

function askQuestion(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise(resolve =>
    rl.question(query, answer => {
      rl.close();
      resolve(answer);
    })
  );
}

async function convertMarkdownToPdf() {
  if (!fs.existsSync(INPUT_DIR)) {
    console.error(`❌ Input directory not found: ${INPUT_DIR}`);
    process.exit(1);
  }

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR);
  }

  const files = fs
    .readdirSync(INPUT_DIR)
    .filter(file => file.endsWith('.md'));

  if (files.length === 0) {
    console.error('❌ No markdown files found in input directory');
    process.exit(1);
  }

  console.log('\n📄 Available Markdown files:\n');
  files.forEach((file, index) => {
    console.log(`${index + 1}. ${file}`);
  });

  const answer = await askQuestion('\nSelect a file number: ');
  const index = Number(answer) - 1;

  if (isNaN(index) || index < 0 || index >= files.length) {
    console.error('❌ Invalid selection');
    process.exit(1);
  }

  const selectedFile = files[index];
  const markdownFile = path.join(INPUT_DIR, selectedFile);
  const outputFile = path.join(
    OUTPUT_DIR,
    selectedFile.replace(/\.md$/, '.pdf')
  );

  console.log('\n🛠 Converting...');
  console.log(`Input:  ${markdownFile}`);
  console.log(`Output: ${outputFile}`);

  try {
    const pdf = await mdToPdf(
      { path: markdownFile },
      {
        pdf_options: {
          format: 'A4',
          margin: {
            top: '20mm',
            right: '15mm',
            bottom: '20mm',
            left: '15mm',
          },
          printBackground: true,
        },
        stylesheet: path.join(process.cwd(), 'pdf-styles.css'),
        body_class: 'markdown-body',
        marked_options: {
          headerIds: true,
          mangle: false,
        },
      }
    );

    if (!pdf) throw new Error('PDF generation failed');

    fs.writeFileSync(outputFile, pdf.content);
    console.log(`\n✅ Success! PDF created`);
    console.log(`📦 Size: ${(pdf.content.length / 1024).toFixed(2)} KB`);
  } catch (error) {
    console.error('❌ Error converting to PDF:', error);
    process.exit(1);
  }
}

convertMarkdownToPdf();
