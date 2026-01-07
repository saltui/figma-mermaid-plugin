const fs = require('fs');
const path = require('path');

// Read the bundled JS
const jsPath = path.join(__dirname, '../dist/ui.js');
const jsContent = fs.readFileSync(jsPath, 'utf8');

// Create the HTML with inlined JS
const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mermaid Diagram Creator</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
</head>
<body>
  <div id="root"></div>
  <script>${jsContent}</script>
</body>
</html>`;

// Write the HTML file
const htmlPath = path.join(__dirname, '../dist/ui.html');
fs.writeFileSync(htmlPath, html);

console.log('✅ Built ui.html successfully');
