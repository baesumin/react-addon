const fs = require('fs')
const path = require('path')

const root = process.cwd()
const filesToCopy = ['manifest.json', 'content.js', 'background.js']

function copyFile(name) {
  const src = path.join(root, name)
  const dest = path.join(root, 'dist', name)
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest)
    console.log(`Copied ${name} -> dist/${name}`)
  } else {
    console.warn(`${name} not found, skipping`)
  }
}

filesToCopy.forEach(copyFile)

// Copy icons directory if exists
const iconsSrc = path.join(root, 'icons')
const iconsDest = path.join(root, 'dist', 'icons')
if (fs.existsSync(iconsSrc)) {
  fs.cpSync(iconsSrc, iconsDest, { recursive: true })
  console.log('Copied icons/ -> dist/icons/')
}
