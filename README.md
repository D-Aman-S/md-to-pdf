# 📄 Markdown to PDF Converter (Node.js)

A simple, interactive **Node.js CLI tool** to convert Markdown (`.md`) files into beautifully formatted **PDF documents** using `md-to-pdf`.

This tool automatically detects Markdown files from an `input/` directory, lets you **select a file interactively**, and outputs a polished PDF to an `output/` directory.

---

## 🚀 Features

- ✅ Interactive CLI file selection  
- 📂 Auto-detects Markdown files from `input/`  
- 🖨 Converts Markdown → PDF with custom styling  
- 📐 A4 layout with clean margins  
- 🎨 Supports custom CSS for PDF styling  
- 📁 Auto-creates output directory  
- ⚡ Zero configuration after setup  

---

## 🧩 Use Cases

- Generate **user guides & documentation**
- Convert **README.md to PDF**
- Create **offline manuals**
- Export **Markdown notes as PDFs**
- Automate documentation pipelines

---

## 🛠 Tech Stack

- **Node.js**
- **md-to-pdf**
- **Markdown**
- **Puppeteer (under the hood)**

---

## 📁 Project Structure

```txt
project-root/
├── input/
│   ├── guide.md
│   ├── api-docs.md
├── output/
│   ├── guide.pdf
├── scripts/
│   └── convert.js
├── pdf-styles.css
├── package.json
└── README.md
