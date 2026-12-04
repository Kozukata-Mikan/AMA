import test from 'node:test';
import assert from 'node:assert/strict';
import {compareNavalCatalogEntries} from '../js/naval-catalog-order.js';

test('naval classes use role priority, then the newest keel, and accept legacy entries', () => {
  const items = [
    ['carrier', 'CV', '1940'], ['armored carrier', 'CVB', '1941'],
    ['light carrier', 'CVL', '1945'], ['battleship', 'BB', '1935'],
    ['battlecruiser', 'CC', '1937'], ['pocket battleship', 'PB', '1940'],
    ['large cruiser', 'CB', '1943'], ['heavy cruiser', 'CA', '1945'],
    ['light cruiser', 'CL', '1940'], ['undated cruiser', 'CL', ''],
    ['destroyer', 'DD', '1941'], ['escort', 'DE', '1942'], ['submarine', 'SS', '1943'],
    ['tender', 'AS', '1945']
  ].map(([name, type, laidDown]) => ({name, naval: {type, laidDown}}));
  const sorted = items.reverse().sort(compareNavalCatalogEntries);
  assert.deepEqual(sorted.map(item => item.name), ['armored carrier','carrier','light carrier',
    'battlecruiser','battleship','pocket battleship','large cruiser','heavy cruiser',
    'light cruiser','undated cruiser','destroyer','escort','submarine','tender']);
  assert.ok(compareNavalCatalogEntries({name:'a'}, sorted[0]) > 0);
});
