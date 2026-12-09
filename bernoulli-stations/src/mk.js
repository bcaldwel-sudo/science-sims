// Builds the image data URIs used by the Bernoulli Stations Lab.
const sharp=require('sharp'),fs=require('fs');
const {getIconData,iconToSVG,iconToHTML,replaceIDs}=require('@iconify/utils');
const F=require('@iconify-json/fluent-emoji/icons.json');
(async()=>{
 const out={};
 const svg=async(k,f,w,opt={})=>{let img=sharp(fs.readFileSync('assets/'+f),{density:300}).trim({threshold:1});
   img=img.resize({width:w});const b=await img.webp({quality:88,alphaQuality:95}).toBuffer();out[k]='data:image/webp;base64,'+b.toString('base64');};
 await svg('pingpong','kattekrab_Ping_Pong_Ball.svg',140);
 await svg('baseball','Baseball2.svg',300);
 await svg('can','Cola_Soda_Can_Remix_by_Merlin2525.svg',240);
 for(const [k,n] of [['t1','page-facing-up'],['t2','canned-food'],['t3','ping-pong'],['t4','test-tube'],['t5','droplet'],['t6','cup-with-straw'],['t7','baseball'],['t8','airplane']]){
   const d=getIconData(F,n);if(!d)throw n;const r=iconToSVG(d,{height:64});const s=iconToHTML(replaceIDs(r.body),{...r.attributes,width:64,height:64});
   const b=await sharp(Buffer.from(s)).resize(56,56).webp({quality:90,alphaQuality:95}).toBuffer();out[k]='data:image/webp;base64,'+b.toString('base64');}
 for(const k in out)console.error(k,out[k].length);
 fs.writeFileSync('assets.json',JSON.stringify(out));
})();
