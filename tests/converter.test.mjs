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
  'আমি বাংলা লিখি।'
];
const clean = s => s.normalize('NFC').replace(/[\\u200c\\u200d]/g, '');
let checks = 0;

// Bijoy 52 / modern is the default and supports reliable round-tripping.
for (const text of samples) {
  const bijoy = toBijoy(text, { flavour: 'modern' });
  assert.equal(/[\\u0980-\\u09ff]/u.test(bijoy), false, 'Bijoy output should use legacy codes: ' + text);
  assert.equal(clean(toUnicode(bijoy)), clean(text), 'modern round-trip: ' + text);
  checks += 2;
}

// Keep the older Bijoy 2000 option available, but don't require its legacy
// one-character ক্ষ code (¶) to round-trip through the modern decoder.
assert.equal(toBijoy('শিক্ষা', { flavour: 'classic' }), 'wk¶v');
assert.equal(toBijoy('আমার সোনার বাংলা'), 'Avgvi †mvbvi evsjv');
assert.equal(toUnicode('Avgvi †mvbvi evsjv'), 'আমার সোনার বাংলা');
checks += 3;

console.log('PASS: ' + checks + ' converter assertions');
