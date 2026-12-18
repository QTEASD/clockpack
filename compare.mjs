// Compare an application's UTC candidates with the seven calendar fixtures.
import {readFileSync, readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const read = path => JSON.parse(readFileSync(path,'utf8'));
const observed = read(process.argv[2] ?? 'sample-app.json');
const rows = [];
for (const file of readdirSync('proof').filter(f=>/^qr_.*\.json$/.test(f))) {
  const {receipt} = read('proof/'+file);
  const tag = receipt.query;
  assert(/^[a-z]+$/.test(tag));
  const note = readFileSync('notes/'+tag+'/SKILL.md','utf8');
  const [,wall,zone,count,values] = note.match(/Local time (\S+) in (\S+)\. Matching UTC instants \((\d+)\): ([^.]+)\./);
  const expected = values==='none' ? [] : values.split(', ');
  assert.equal(expected.length, Number(count));
  const actual = observed[tag];
  assert(Array.isArray(actual) && actual.every(t=>typeof t==='string' && /^\d{4}-\d\d-\d\dT\d\d:\d\dZ$/.test(t)), 'Missing or malformed UTC array for '+tag);
  const ok = JSON.stringify([...actual].sort()) === JSON.stringify([...expected].sort());
  const format = list => list.join('<br>') || 'none';
  rows.push({ok,line:'| ['+tag+'](proof/'+file+'.cite) | '+wall+' · '+zone+' | '+format(expected)+' | '+format(actual)+' | '+(ok?'Pass':'Review')+' |'});
}
assert.equal(rows.length,7);
assert.equal(Object.keys(observed).length,rows.length);
console.log('# Calendar check\n');
if (!process.argv[2]) console.log('Synthetic example with intentional mistakes. Each case links to the Knolo citation for its reference note.\n');
console.log(rows.filter(r=>!r.ok).length+' of '+rows.length+' cases need review.\n');
console.log('| Case | Local input | Expected UTC | Returned UTC | Result |\n|---|---|---|---|---|');
for(const row of rows) console.log(row.line);
if(process.argv[2] && rows.some(r=>!r.ok)) process.exitCode=1;
