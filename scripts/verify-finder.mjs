import assert from 'node:assert/strict';
import { cartridgeCatalog, findSupplies } from '../src/lib/cartridges.ts';

const matches = (q, brand = '', direction = 'both') =>
  findSupplies(q, brand, direction).map(({item}) => item.sku);
const seen = new Set();
let count = 0;
for (const {brand, items} of cartridgeCatalog) {
  for (const item of items) {
    assert(!seen.has(item.sku), item.sku);
    seen.add(item.sku);
    const reverse = findSupplies(item.sku, brand, 'cartridge');
    assert.equal(reverse[0].item.sku, item.sku);
    assert.deepEqual(reverse[0].models, item.models);
    for (const model of item.models) {
      assert(matches(brand + ' ' + model, '', 'printer').includes(item.sku), model);
      count++;
    }
  }
}
assert.deepEqual(matches('HP 12a'), ['Q2612A']);
assert.deepEqual(matches('HP LaserJet 1020 Plus'), ['Q2612A']);
assert.deepEqual(matches('P1108'), ['CC388A']);
assert.deepEqual(matches('canon crg 337'), ['CRG-337']);
assert.deepEqual(matches('tn2365'), ['TN-2365']);
assert.deepEqual(matches('m203'), ['CF230A', 'CF232A']);
assert.deepEqual(matches('m252').sort(), ['CF400A','CF401A','CF402A','CF403A']);
assert.deepEqual(matches('88A', 'Canon'), []);
assert.deepEqual(matches('P1108', '', 'cartridge'), []);
assert.deepEqual(matches('88A', '', 'printer'), []);
assert.deepEqual(matches('ZZ999xyz'), []);
assert.deepEqual(matches(''), []);
console.log('PASS',seen.size,'unique supplies and', count,'printer mappings');

import {readFileSync} from 'node:fs';
const source = readFileSync(new URL('../public/finder-sources.csv', import.meta.url), 'utf8').trim().split(/\r?\n/).slice(1);
const printers = new Set();
for (const line of source) {
  const [sku, printer, url] = line.split(',');
  const brand = sku.startsWith('TN-') ? 'Brother' : 'HP';
  assert(url.startsWith('https://www.' + brand.toLowerCase() + '.'));
  const row = findSupplies(sku, brand, 'cartridge').find(r => r.item.sku === sku && !r.suggestion);
  assert(row?.models.includes(printer), line);
  assert(matches(printer, brand, 'printer').includes(sku), line);
  assert(matches(printer.match(/\d{4}/)[0], brand, 'printer').includes(sku), line);
  printers.add(printer);
  seen.add(sku);
}
assert.deepEqual(matches('1020').sort(), ['Q2612A','TN-1020']);
assert.deepEqual(matches('1020','HP'), ['Q2612A']);
assert.deepEqual(matches('337'), ['CRG-337']);
assert.deepEqual(matches('HP 337a'), []);
assert(findSupplies('337a','','both')[0].suggestion);
assert(findSupplies('unknown7535','','both')[0].suggestion);
assert.deepEqual(matches('9999'), []);
console.log('PASS',source.length,'source rows,',printers.size,'printers,',seen.size,'total supplies');
