const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { getElementPhaseAtKelvin } = require('../server/db/database');
const elements = require('../data/elements.json');

test('canonical snapshot has unique identities, valid neutral-atom shell counts and source labels', () => {
  assert.equal(elements.length, 118);
  assert.equal(new Set(elements.map(e => e.symbol)).size, 118);
  assert.deepEqual(elements.map(e => e.number), Array.from({length:118}, (_,i)=>i+1));
  assert.equal(fs.existsSync('data/elements.seed.json'), false);
  for (const e of elements) {
    assert.equal(e.shells.reduce((sum,n)=>sum+n,0),e.number, e.symbol);
    assert.ok(e.sourceUrl && e.dataSource, e.symbol);
  }
});

test('phase estimates agree between React and SQLite for all elements and sampled Kelvin values', async () => {
  const { getPhaseAtTemp } = await import('../src/utils/chemistry.js');
  const legacy = {window:{}};
  require('node:vm').runInNewContext(fs.readFileSync('public/js/constants.js','utf8'),legacy);
  const translations = {'جامد':'solid','مایع':'liquid','گاز':'gas','نامشخص':'unknown'};
  for (const e of elements) {
    for (const temp of [-1,0,1,4,10,15,298,298.15,500,1000,2000,4000,6000,NaN]) {
      assert.equal(legacy.window.getPhaseAtTemp(e,temp),getPhaseAtTemp(e,temp), 'legacy '+e.symbol+' '+temp);
      const phase = getPhaseAtTemp(e,temp).replace('پیش‌بینی: ','');
      assert.equal(translations[phase],getElementPhaseAtKelvin(e,temp), e.symbol+' '+temp);
    }
  }
});

test('pressure-sensitive thresholds and predicted states are not presented as ordinary phase transitions', async () => {
  const { getPhaseAtTemp } = await import('../src/utils/chemistry.js');
  const el = symbol => elements.find(e=>e.symbol===symbol);
  assert.equal(getPhaseAtTemp(el('He'),0.5),'نامشخص');
  assert.equal(getPhaseAtTemp(el('As'),950),'نامشخص');
  assert.equal(getPhaseAtTemp(el('C'),3900),'نامشخص');
  assert.equal(getPhaseAtTemp(el('Og'),298),'پیش‌بینی: گاز');
  assert.equal(getPhaseAtTemp(el('Og'),1000),'نامشخص');
  assert.equal(getPhaseAtTemp(el('Hg'),298),'مایع');
  assert.equal(getPhaseAtTemp(el('H'),15),'مایع');
});
