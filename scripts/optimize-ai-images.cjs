const fs = require('node:fs');
const sharp = require('sharp');
async function main() {
  const file = 'app/lib/ai-page-defaults.json';
  const manifest = 'app/lib/ai-image-map.json';
  let content = fs.readFileSync(file, 'utf8');
  const previous = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest, 'utf8')) : {};
  const sources = [...new Set([...Object.keys(previous), ...Array.from(content.matchAll(/\/figma-assets\/[^"\s]+\.(?:png|jpg|jpeg)/g), m => m[0])])];
  const map = {};
  let before = 0, after = 0;
  for (const source of sources) {
    const original = fs.readFileSync('public' + source);
    const target = source.replace(/\.(png|jpe?g)$/, '.webp');
    let output, width = 1920;
    do {
      output = await sharp(original).rotate().resize({width, height: width, fit: 'inside', withoutEnlargement: true}).webp({quality: 80, effort: 6}).toBuffer();
      width = Math.floor(width * 0.8);
    } while (output.length > 500000 && width >= 100);
    const selected = output.length < original.length ? target : source;
    const size = selected === target ? output.length : original.length;
    if (size > 500000) throw new Error('Image exceeds 500 KB: ' + source);
    if (selected === target) fs.writeFileSync('public' + target, output);
    map[source] = selected;
    content = content.split(source).join(selected);
    before += original.length; after += size;
    console.log(`${(original.length/1000).toFixed(1)} KB -> ${(size/1000).toFixed(1)} KB ${selected}`);
  }
  fs.writeFileSync(file, content);
  fs.writeFileSync(manifest, JSON.stringify(map, null, 2) + '\n');
  console.log(`Total: ${(before/1000).toFixed(1)} KB -> ${(after/1000).toFixed(1)} KB`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
