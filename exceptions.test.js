import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exceptions, matchExceptions } from './exceptions.mjs';

const ids = (text) => matchExceptions(text).map((entry) => entry.id);

test('each well-known exception is found from a plain question', () => {
  const cases = {
    'why does ionization energy drop from N to O': 'ie-n-o',
    'first ionisation energy Be and B': 'ie-be-b',
    'IE1 of magnesium and aluminium': 'ie-mg-al',
    'ionization energy P to S': 'ie-p-s',
    'electron affinity of F and Cl': 'gain-f-cl',
    'electron configuration of Cr': 'config-cr',
    'electronic configuration of copper': 'config-cu',
    'Fe2+ ion configuration': 'ion-4s-first',
    'is zinc a transition element': 'transition-zn-sc',
    'melting point across period 3': 'mp-period3-si',
    'why does water have a high boiling point': 'hydride-bp',
    'why does ice float, density of water': 'water-density',
    'solubility of group 2 sulphates': 'group2-solubility',
    'why is lithium different from sodium': 'lithium-anomaly',
    'oxidation number of O in H2O2': 'oxidation-number',
    'does ohms law always work': 'ohms-law',
    'පළමු අයනීකරණ ශක්තිය N සිට O දක්වා': 'ie-n-o',
  };
  for (const [question, id] of Object.entries(cases)) assert.ok(ids(question).includes(id), `${question} -> ${id}`);
});

test('unrelated questions and stray capitals match nothing', () => {
  for (const question of [
    'what is the unit of resistance',
    'Sir said it is boring',
    'i.e. the answer',
    'Newtons law of cooling',
    'balance the equation Na + O2',
    'how do I practice for the exam',
    'Ionic bonding in NaCl',
  ])
    assert.deepEqual(ids(question), [], question);
});

test('every rule is written out', () => {
  for (const entry of exceptions) assert.ok(entry.rule.length > 80 && entry.when.length >= 1, entry.id);
  assert.equal(new Set(exceptions.map((entry) => entry.id)).size, exceptions.length);
});
