import {test} from 'node:test';
import assert from 'node:assert/strict';
import {lineupFor,lineupHtml,players} from '../lib/player-lineup.mjs';
const rows=[
 ['match-c90e9736-79f2-4349-8b05-f8b894ef813a','2026-12-06',['Gijs','Thijs','Tijn','Lucas V'],11],
 ['match-2a247f9c-2087-473b-84d8-8891121fb1a9','2026-12-13',['Boris','Mattijs','Menno','Kerem'],11],
 ['match-00849cc8-26fc-4ef9-a0a4-f8b7ddcb8038','2026-12-20',['Lucas B','Bart','Berend','Menno','Kerem'],10],
 ['match-db7c6d63-8bec-42b2-a1a6-01805adf1715','2027-01-23',['Thijs','Bart','Kaio','Mattijs'],11],
 ['match-08152765-277a-415b-9d53-f69406fe9388','2027-02-06',['Lucas B','David','Lucas V','Alexander'],11]
];
test('all 75 cells match the supplied coach schedule, including both Lucas players',()=>{
 assert.equal(new Set(players).size,15);
 for(const [id,isoDate,out,count] of rows){const match={id,isoDate};const before=JSON.stringify(match);const result=lineupFor(match);assert.equal(result.length,15);assert.deepEqual(result.filter(p=>!p.playing).map(p=>p.name),out);assert.equal(result.filter(p=>p.playing).length,count);assert.equal(JSON.stringify(match),before)}
});
test('unknown blocks, moved dates and information events never inherit the selection',()=>{
 const [id,isoDate]=rows[0];for(const match of [null,{}, {id:'unknown',isoDate},{id,isoDate:'2026-12-07'},{id,isoDate,type:'info'}]){assert.equal(lineupFor(match),null);assert.equal(lineupHtml(match),'')}
});
test('personal status is explicit for both outcomes and never accepts arbitrary markup',()=>{
 const [id,isoDate]=rows[0];assert.match(lineupHtml({id,isoDate},'Lucas B'),/Lucas B speelt mee/);assert.match(lineupHtml({id,isoDate},'Lucas V'),/Lucas V speelt niet mee/);assert.ok(!lineupHtml({id,isoDate},'<img>').includes('<img>'));
 assert.match(lineupHtml({id,isoDate}),/beide wedstrijden/);
});
