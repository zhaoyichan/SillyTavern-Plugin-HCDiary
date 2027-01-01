const fs=require('fs');
function generate(target,start,end,parts){
 const source=fs.readFileSync(target,'utf8').replace(/\r\n/g,'\n');
 const body=parts.map(p=>'\n// Source: '+p+'\n'+fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').trimEnd()).join('\n')+'\n';
 const a=source.indexOf(start),b=source.indexOf(end,a+start.length);
 if(a<0||b<0)throw Error('Generated section missing in '+target);
 const result=source.slice(0,a+start.length)+'\n'+body+source.slice(b);
 if(process.argv.includes('--check')){if(result!==source)throw Error(target+' is not synchronized');}else fs.writeFileSync(target,result,'utf8');
}
generate('index.js','// BEGIN GENERATED V31 MODULES','// END GENERATED V31 MODULES',['src/v31/design-core.js','src/v31/save-safety.js','src/v31/presentation.js','src/v31/paper.js','src/v31/secondary.js']);
function generateCss(){
 const file='style.css',source=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n'),start='/* BEGIN GENERATED V31 STYLES */',end='/* END GENERATED V31 STYLES */',part=fs.readFileSync('src/v31/presentation.css','utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').trimEnd(),a=source.indexOf(start),b=source.indexOf(end,a+start.length);
 const next=(a<0?source.trimEnd()+'\n\n'+start+'\n'+part+'\n'+end+'\n':source.slice(0,a+start.length)+'\n'+part+'\n'+source.slice(b));
 if(process.argv.includes('--check')){if(next!==source)throw Error('style.css is not synchronized');}else fs.writeFileSync(file,next,'utf8');
}
generateCss();console.log('v31 single-entry modules synchronized');
