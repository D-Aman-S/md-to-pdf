# Markdown to PDF Converter

A powerful, easy-to-use Node.js tool for converting Markdown files to beautifully formatted PDF documents. Perfect for documentation, reports, and professional document generation.

## 🚀 Features

- **Interactive CLI** - Select from multiple Markdown files with an intuitive interface
- **Professional Styling** - Custom CSS styling for polished PDF output
- **A4 Format** - Standard A4 page size with optimized margins
- **Batch Processing Ready** - Process multiple files from your input directory
- **Customizable** - Easy to modify styles and PDF options
- **Lightweight** - Minimal dependencies, fast conversion

## 📋 Prerequisites

- Node.js (v12 or higher)
- npm (comes with Node.js)

## 🔧 Installation

1. Clone this repository:
```bash
git clone https://github.com/yourusername/md-to-pdf.git
cd md-to-pdf
```

2. Install dependencies:
```bash
npm install
```

## 📖 Usage

1. **Prepare your Markdown files:**
   - Create an `input` directory in the project root
   - Place your `.md` files in the `input` directory

2. **Run the converter:**
```bash
npm run pdf
```

3. **Select a file:**
   - The tool will display all available Markdown files
   - Enter the number corresponding to the file you want to convert

4. **Get your PDF:**
   - The converted PDF will be saved in the `output` directory
   - The output filename matches your Markdown file (with `.pdf` extension)

### Example

```bash
$ npm run pdf

📄 Available Markdown files:

1. documentation.md
2. report.md
3. guide.md

Select a file number: 1

🛠 Converting...
Input:  C:\path\to\input\documentation.md
Output: C:\path\to\output\documentation.pdf

✅ Success! PDF created
📦 Size: 245.67 KB
```

## 📁 Project Structure

```
md-to-pdf/
├── input/              # Place your .md files here
├── output/             # Generated PDFs appear here
├── convert-to-pdf.js   # Main conversion script
├── pdf-styles.css      # Custom PDF styling
├── package.json        # Project dependencies
└── README.md          # This file
```

## 🎨 Customization

### Modifying PDF Styles

Edit `pdf-styles.css` to customize the appearance of your PDFs:

- **Colors**: Change heading colors, borders, and backgrounds
- **Typography**: Adjust fonts, sizes, and spacing
- **Layout**: Modify margins, padding, and page breaks
- **Elements**: Style tables, code blocks, blockquotes, and more

### Adjusting PDF Options

Edit `convert-to-pdf.js` to modify PDF settings:

```javascript
pdf_options: {
  format: 'A4',              // Page size (A4, Letter, etc.)
  margin: {
    top: '20mm',
    right: '15mm',
    bottom: '20mm',
    left: '15mm',
  },
  printBackground: true,     // Include background colors
}
```

## 🔍 SEO Keywords

This tool is perfect for:
- Markdown to PDF conversion
- Document generation
- PDF creation from Markdown
- Documentation tools
- Report generation
- Markdown PDF converter
- Node.js PDF tools
- CLI document converter

## 🛠️ Technical Details

- **Package**: Uses `md-to-pdf` (v5.2.5)
- **Format**: A4 with 20mm top/bottom and 15mm left/right margins
- **Styling**: Custom CSS with modern, professional design
- **Markdown Support**: Full Markdown syntax including headers, lists, code blocks, tables, and more

## 📝 Supported Markdown Features

- Headers (H1-H6)
- Lists (ordered and unordered)
- Code blocks and inline code
- Tables
- Blockquotes
- Links
- Bold and italic text
- Horizontal rules
- And more!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Built with [md-to-pdf](https://www.npmjs.com/package/md-to-pdf)
- Inspired by the need for simple, effective document conversion tools

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the documentation above
- Review the `md-to-pdf` package documentation

---

**Made with ❤️ for developers who need quick, reliable Markdown to PDF conversion**
