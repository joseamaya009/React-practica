const fs = require('fs');
const path = require('path');

const runtimeRoot = path.join(__dirname, '..', 'node_modules', '@expo', 'metro-runtime', 'src');

function copyWithTypeScriptExtensions(directory) {
  if (!fs.existsSync(directory)) {
    return;
  }

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      copyWithTypeScriptExtensions(source);
      continue;
    }

    const extension = path.extname(entry.name);
    if (extension !== '.js' && extension !== '.jsx') {
      continue;
    }

    const target = source.slice(0, -extension.length) + (extension === '.jsx' ? '.tsx' : '.ts');
    fs.copyFileSync(source, target);
  }
}

copyWithTypeScriptExtensions(runtimeRoot);
