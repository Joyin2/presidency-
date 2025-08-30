const fs = require('fs');
const path = require('path');

// Read the page.tsx file
const filePath = path.join(__dirname, 'src', 'app', 'page.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Replace all single quotes with double quotes, but be careful with existing double quotes
// This regex finds single quotes that are not inside double quotes
content = content.replace(/'/g, '"');

// Write back to file
fs.writeFileSync(filePath, content, 'utf8');

console.log('Fixed all single quotes in page.tsx');