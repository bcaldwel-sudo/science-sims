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
 for(const [k,n] of [['t1','page-facing-up'],['t2','canned-food'],['t7','baseball'],['t8','airplane']]){
   const d=getIconData(F,n);if(!d)throw n;const r=iconToSVG(d,{height:64});const s=iconToHTML(replaceIDs(r.body),{...r.attributes,width:64,height:64});
   const b=await sharp(Buffer.from(s)).resize(56,56).webp({quality:90,alphaQuality:95}).toBuffer();out[k]='data:image/webp;base64,'+b.toString('base64');}
 // custom drawn icons for stations 3-6 (floating ball, funnel, Venturi tube, straw sprayer)
 for(const k of ['t3','t4','t5','t6']){const b=await sharp(fs.readFileSync('assets/icons/'+k+'.svg'),{density:300}).resize(56,56).webp({quality:90,alphaQuality:95}).toBuffer();out[k]='data:image/webp;base64,'+b.toString('base64');}
 // head: public-domain side profile, filled row by row so it is one solid silhouette
 {const {data,info}=await sharp(fs.readFileSync('assets/female_side_profile.svg'),{density:144}).resize({height:2800}).extract({left:0,top:0,width:1006,height:1700}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const w=info.width;for(let y=0;y<info.height;y++){let l=-1,r=-1;for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>200){if(l<0)l=x;r=x;}
   if(l>=0)for(let x=l;x<=r;x++){const i=(y*w+x)*4;data[i]=data[i+1]=data[i+2]=0;data[i+3]=255;}}
  const b=await sharp(data,{raw:info}).resize({width:503}).webp({quality:90,alphaQuality:95}).toBuffer();out.head='data:image/webp;base64,'+b.toString('base64');}
 for(const k in out)console.error(k,out[k].length);
 fs.writeFileSync('assets.json',JSON.stringify(out));
})();
