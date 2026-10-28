// Lossless PNG recompression: preserve dimensions, metadata and every decoded pixel.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
function walk(dir) { return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]); }
async function main() {
 const source = walk('app').filter(f => /\.(tsx?|json|css)$/.test(f) && !/privacy-policy|terms-and-conditions|ai-image-map/.test(f)).map(f => fs.readFileSync(f,'utf8')).join('\n');
 const files = [...walk('public'),...walk('app/assets')].filter(f => /\.png$/i.test(f) && !f.includes('ai-things') && source.includes(path.basename(f)) && fs.statSync(f).size > 50000);
 const results=[];
 for(const file of files) {
  const original=fs.readFileSync(file);
  const meta=await sharp(original).metadata();
  if((meta.pages??1)>1) continue;
  const output=await sharp(original).keepMetadata().png({compressionLevel:9,effort:10,palette:false}).toBuffer();
  if(output.length >= original.length) continue;
  const before=await sharp(original).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const after=await sharp(output).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  if(JSON.stringify(before.info)!==JSON.stringify(after.info)||!before.data.equals(after.data)) throw new Error('Pixel mismatch: '+file);
  fs.writeFileSync(file,output);
  results.push({file,before:original.length,after:output.length});
  console.log(`${file}: ${(original.length/1000).toFixed(1)} -> ${(output.length/1000).toFixed(1)} KB`);
 }
 fs.writeFileSync('scripts/image-performance-report.json',JSON.stringify(results,null,2)+'\n');
 console.log(JSON.stringify({images:results.length,beforeKB:results.reduce((s,r)=>s+r.before,0)/1000,afterKB:results.reduce((s,r)=>s+r.after,0)/1000}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
