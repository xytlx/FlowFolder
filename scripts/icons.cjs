// Optional regeneration of checked-in toolbar icons from the project vector.
const sharp=require('sharp'),path=require('node:path');
(async()=>{
 for(const size of [16,32,48,128])await sharp(path.join(__dirname,'../ui/logo.svg'),{density:384}).resize(size,size)
 .png().toFile(path.join(__dirname,'../extension/icon-'+size+'.png'));
})().catch(e=>{console.error(e);process.exitCode=1});
