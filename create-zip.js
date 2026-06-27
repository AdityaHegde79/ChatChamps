const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

// Create zip
const output = fs.createWriteStream('gamified-language-learning.zip');
const archive = archiver('zip', { zlib: { level: 9 } });

output.on('close', () => {
  console.log(`✅ ZIP created! Size: ${archive.pointer()} bytes`);
  console.log('📦 File: gamified-language-learning.zip');
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);

// Add files (exclude node_modules, .git, dist)
const filesToAdd = [
  'src',
  'public',
  'package.json',
  'vite.config.js',
  '.gitignore',
  'README.md',
  'WALKTHROUGH.md',
  'FEATURES.md',
  'index.html',
  'tailwind.config.js',
  'postcss.config.js'
];

filesToAdd.forEach(file => {
  if (fs.existsSync(file)) {
    if (fs.statSync(file).isDirectory()) {
      archive.directory(file, file);
    } else {
      archive.file(file, { name: file });
    }
  }
});

archive.finalize();
