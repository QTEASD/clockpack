import {writeFileSync,readFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
// Independent expected instants for each local wall time. Times have minute precision.
const cases = [
 ['gap','America/New_York','2026-03-08T02:30',[],'Ask for a replacement time. Moving to 03:00 and shifting by one hour to 03:30 are different policies.'],
 ['fold','America/New_York','2026-11-01T01:30',['05:30','06:30'],'Show both offsets (UTC−04:00 and UTC−05:00). Ask which occurrence the organizer means before booking.'],
 ['halfshift','Australia/Lord_Howe','2026-04-05T01:45',['-14:45','-15:15'],'The two occurrences are 30 minutes apart and both fall on the previous UTC date. Never infer a one-hour transition.'],
 ['skipday','Pacific/Apia','2011-12-30T12:00',[],'The entire civil date was skipped. Moving by one hour will still give an invalid local time. Ask for a different date.'],
 ['quarter','Asia/Kathmandu','2026-01-01T00:05',['-18:20'],'The UTC offset is +05:45. Retain minute precision and carry the date across midnight.'],
 ['weekly','America/New_York','2026-03-09T09:00',['13:00'],'March 2 at 09:00 was 14:00 UTC. A weekly local meeting now occurs at 13:00 UTC. Advance the calendar date in the named zone before converting.'],
 ['baseline','America/New_York','2026-03-02T09:00',['14:00'],'Use this as the starting occurrence for the weekly March 9 example. Adding 168 elapsed hours would schedule 10:00 local on March 9.']
];
for (const [tag,zone,wall,expected,advice] of cases) {
 const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,dateStyle:'short',timeStyle:'short',hourCycle:'h23'});
 const center=Date.parse(wall+'Z'), hits=[];
 for(let i=-14*60;i<=14*60;i++){
   const d=new Date(center+i*60000);
   if(fmt.format(d).replace(' ','T')===wall) hits.push(d.toISOString().slice(0,16)+'Z');
 }
 const iso=expected.map(t=>new Date(Date.parse(wall.slice(0,10)+'T'+t.replace(/^-/,'')+'Z')-(t.startsWith('-')?86400000:0)).toISOString().slice(0,16)+'Z');
 assert.deepEqual(hits,iso,tag);
 const body='# '+tag+' | '+zone+'\n\nLocal time '+wall+' in '+zone+'. Matching UTC instants ('+hits.length+'): '+(hits.join(', ')||'none')+'. '+advice+'\n';
 const file='notes/'+tag+'/SKILL.md';
 if(process.argv.includes('--write')) {mkdirSync('notes/'+tag,{recursive:true}); writeFileSync(file,body)}
 assert.equal(readFileSync(file,'utf8'),body);
 console.log(tag, hits);
}
