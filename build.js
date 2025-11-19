const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');

async function build() {
  try {
    // Start the server to fetch data
    const server = require('./server');

    const response = await fetch('http://localhost:3000/api/talks');
    const talks = await response.json();

    const htmlPath = path.join(__dirname, 'index.html');
    let html = fs.readFileSync(htmlPath, 'utf8');

    const scriptPath = path.join(__dirname, 'script.js');
    let script = fs.readFileSync(scriptPath, 'utf8');

    const stylePath = path.join(__dirname, 'style.css');
    const style = fs.readFileSync(stylePath, 'utf8');

    // Inject data and remove fetch call
    script = script.replace(
      "fetch('/api/talks').then(response => response.json()).then(data => { talks = data; renderSchedule(talks); });",
      `talks = ${JSON.stringify(talks)}; renderSchedule(talks);`
    );

    html = html.replace('<link rel="stylesheet" href="style.css">', `<style>${style}</style>`);
    html = html.replace('<script src="script.js"></script>', `<script>${script}</script>`);

    const outputPath = path.join(__dirname, 'dist', 'index.html');
    if (!fs.existsSync(path.join(__dirname, 'dist'))) {
      fs.mkdirSync(path.join(__dirname, 'dist'));
    }
    fs.writeFileSync(outputPath, html);

    console.log('Build successful! The serverless file is at dist/index.html');
    process.exit(0);
  } catch (error) {
    console.error('Build failed:', error);
    process.exit(1);
  }
}

build();
