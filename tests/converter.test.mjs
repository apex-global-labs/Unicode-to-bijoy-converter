import { toBijoy, toUnicode } from '@kovapdf/bijoy-unicode';
import assert from 'node:assert/strict';
const samples=['আমি','আমার সোনার বাংলা','বাংলাদেশ','শিক্ষা','ক্ষ','জ্ঞ','ত্র','বাংলা ভাষা','রেফ ও কারচিহ্ন','আমি বাংলা লিখি।'];
let checks=0;
for(const text of samples){
 const bijoy=toBijoy(text,{flavour:'classic'});
 assert.equal(/[\u0980-\u09ff]/u.test(bijoy),false,'Bijoy output should use legacy codes: '+text);
 const back=toUnicode(bijoy);
 const clean=s=>s.normalize('NFC').replace(/[\u200c\u200d]/g,'');
 assert.equal(clean(back),clean(text),'round-trip: '+text);
 checks+=2;
}
assert.equal(toUnicode('Avgvi †mvbvi evsjv'),'আমার সোনার বাংলা');
checks++;
console.log('PASS: '+checks+' converter assertions');
