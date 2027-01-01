const fs=require('fs');
const cssRequire=require('module').createRequire(require.resolve('./tools/css/package.json'))
const version=require('./manifest.json').version

function generate(target,start,end,parts){
 const source=fs.readFileSync(target,'utf8').replace(/\r\n/g,'\n');
 const body=parts.map(p=>'\n// Source: '+p+'\n'+fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').trimEnd()).join('\n')+'\n';
 const a=source.indexOf(start),b=source.indexOf(end,a+start.length);
 if(a<0||b<0)throw Error('Generated section missing in '+target);
 const result=source.slice(0,a+start.length)+'\n'+body+source.slice(b);
 if(process.argv.includes('--check')){if(result!==source)throw Error(target+' is not synchronized');}else fs.writeFileSync(target,result,'utf8');
}
generate('index.js','// BEGIN GENERATED V31 MODULES','// END GENERATED V31 MODULES',['src/v31/design-core.js','src/v31/save-safety.js','src/v31/presentation.js','src/v31/paper.js','src/v31/secondary.js','src/v31/history.js','src/v31/host.js','src/v31/offline.js']);
function generateCss(){
 const file='style.css',source=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n'),start='/* BEGIN GENERATED V31 STYLES */',end='/* END GENERATED V31 STYLES */',part=cssRequire("postcss")([cssRequire("postcss-nested")()]).process(fs.readFileSync('src/v31/presentation.css','utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').trimEnd(),{from:undefined}).css+'\n#cd-modal-root{--hc-paper-build:v'+version+'}',a=source.indexOf(start),b=source.indexOf(end,a+start.length);
 const next=(a<0?source.trimEnd()+'\n\n'+start+'\n'+part+'\n'+end+'\n':source.slice(0,a+start.length)+'\n'+part+'\n'+source.slice(b));
 if(process.argv.includes('--check')){if(next!==source)throw Error('style.css is not synchronized');}else fs.writeFileSync(file,next,'utf8');
}
generateCss()
const js=fs.readFileSync('index.js','utf8')
const baked=js.replace(/^const CD_PACKAGED_STYLE = .*$/m,()=> 'const CD_PACKAGED_STYLE = '+JSON.stringify(fs.readFileSync('style.css','utf8').replace(/\r\n/g,'\n'))+';')
if(!js.includes('const CD_PACKAGED_STYLE = '))throw Error('CSS fallback marker missing')
if(process.argv.includes('--check')){if(baked!==js)throw Error('Stale CSS fallback')}else fs.writeFileSync('index.js',baked)
console.log('v31 single-entry modules synchronized');
