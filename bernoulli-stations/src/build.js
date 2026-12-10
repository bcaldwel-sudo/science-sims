const fs=require('fs');const t=fs.readFileSync(__dirname+'/template.html','utf8');
fs.writeFileSync(process.argv[2],t.replace('__ASSETS__',fs.readFileSync(__dirname+'/assets.json','utf8')));
