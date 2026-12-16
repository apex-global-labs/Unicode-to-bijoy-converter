import { toBijoy, toUnicode } from '@kovapdf/bijoy-unicode';
import assert from 'node:assert/strict';

const samples = [
  'আমি',
  'আমার সোনার বাংলা',
  'বাংলাদেশ',
  'শিক্ষা',
  'ক্ষ',
  'জ্ঞ',
  'ত্র',
  'বাংলা ভাষা',
  'রেফ ও কারচিহ্ন',
  'আমি বাংলা লিখি।',
  'আমার সোনার বাংলা।আমি তোমায় ভালোবাস',
  'সোনার বাংলা',
  'বাংলা।আমি'
];
const clean = s => s.normalize('NFC').replace(/[\u200c\u200d]/g, '');
let checks = 0;

// Bijoy 52 / modern is the recommended default and supports round-tripping.
for (const text of samples) {
  const bijoy = toBijoy(text, { flavour: 'modern' });
  assert.equal(/[\u0980-\u09ff]/u.test(bijoy), false, 'Bijoy output should use legacy codes: ' + text);
  assert.equal(clean(toUnicode(bijoy)), clean(text), 'modern round-trip must preserve punctuation and spacing: ' + text);
  checks += 2;
}

// A danda directly followed by a word must not gain spaces during conversion.
const punctuationInput='বাংলা।আমি';
const punctuationOutput=toBijoy(punctuationInput,{flavour:'modern'});
assert.equal(punctuationOutput.includes(' '),false,'conversion must not insert spaces around danda');
assert.equal(clean(toUnicode(punctuationOutput)),clean(punctuationInput),'danda spacing must survive round-trip');
checks+=2;

// Keep the older Bijoy 2000 option available for legacy workflows.
assert.equal(toBijoy('শিক্ষা', { flavour: 'classic' }), 'wk¶v');
assert.equal(toBijoy('আমার সোনার বাংলা'), 'Avgvi †mvbvi evsjv');
assert.equal(toUnicode('Avgvi †mvbvi evsjv'), 'আমার সোনার বাংলা');
checks += 3;

console.log('PASS: ' + checks + ' converter assertions');
