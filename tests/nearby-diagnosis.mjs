import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../desktop/app.js', import.meta.url), 'utf8');
const start = source.indexOf('function nearbyDiagnosis(scan){');
const end = source.indexOf('async function refreshNearby(){', start);
assert(start >= 0 && end > start, 'Nearby diagnosis function must exist');
const diagnose = runInNewContext(`${source.slice(start, end)}; nearbyDiagnosis`);
const base = {
  advertised_address: '192.168.1.10:50000',
  available_addresses: ['192.168.1.10:0'],
  browsing_seconds: 10,
  search_started: true,
  found: 0,
  resolved: 0,
  own: 0,
  incompatible: 0,
  invalid_metadata: 0,
  no_private_address: 0,
};

for (const [change, expected] of [
  [{ advertised_address: null }, 'not advertising'],
  [{ available_addresses: ['172.29.96.1:0'] }, 'no longer on an active'],
  [{ browsing_seconds: 1 }, 'Searching'],
  [{ search_started: false }, 'search has not started'],
  [{ incompatible: 1 }, 'incompatible protocol'],
  [{ invalid_metadata: 1 }, 'security metadata'],
  [{ no_private_address: 1 }, 'private IPv4'],
  [{ found: 1 }, 'did not resolve'],
  [{ found: 1, resolved: 1, own: 1 }, 'Only this laptop'],
  [{}, 'No SendSpan announcements'],
]) {
  assert.match(diagnose({ ...base, ...change }), new RegExp(expected));
}
console.log('Nearby discovery diagnosis cases passed');
