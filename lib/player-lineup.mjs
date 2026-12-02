// Coach selection supplied and approved by Mike, 2 December 2026.
// This is an informational lineup; it never changes parent responses or rides.
export const players=Object.freeze(['Lucas B','Gijs','Boris','Thijs','Bart','Kaio','Berend','Tijn','David','Mattijs','Mees','Menno','Lucas V','Kerem','Alexander']);
const blocks=Object.freeze({
 'match-c90e9736-79f2-4349-8b05-f8b894ef813a':{date:'2026-12-06',out:['Gijs','Thijs','Tijn','Lucas V']},
 'match-2a247f9c-2087-473b-84d8-8891121fb1a9':{date:'2026-12-13',out:['Boris','Mattijs','Menno','Kerem']},
 'match-00849cc8-26fc-4ef9-a0a4-f8b7ddcb8038':{date:'2026-12-20',out:['Lucas B','Bart','Berend','Menno','Kerem']},
 'match-db7c6d63-8bec-42b2-a1a6-01805adf1715':{date:'2027-01-23',out:['Thijs','Bart','Kaio','Mattijs']},
 'match-08152765-277a-415b-9d53-f69406fe9388':{date:'2027-02-06',out:['Lucas B','David','Lucas V','Alexander']}
});
export function lineupFor(match){
 const block=blocks[match?.id];
 // Keep the coach selection bound to its block and date; do not infer new dates.
 if(!block||match.isoDate!==block.date||match.type==='info')return null;
 return players.map(name=>({name,playing:!block.out.includes(name)}));
}
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function lineupHtml(match,selected=''){
 const lineup=lineupFor(match);if(!lineup)return '';
 const yes=lineup.filter(p=>p.playing),no=lineup.filter(p=>!p.playing),own=lineup.find(p=>p.name===selected);
 const chips=arr=>arr.map(p=>`<span class="lineupPlayer ${p.playing?'lineupIn':'lineupOut'}">${p.playing?'✓':'−'} ${escape(p.name)}<small>${p.playing?'Speelt mee':'Speelt niet mee'}</small></span>`).join('');
 return `<section class="lineup" aria-label="Spelersindeling"><div class="eyebrow">Spelersindeling · zaalblok</div>${own?`<p class="lineupOwn ${own.playing?'lineupIn':'lineupOut'}">${own.playing?'✓':'−'} ${escape(own.name)} ${own.playing?'speelt mee':'speelt niet mee'}</p>`:''}<p class="lineupCount">${yes.length} spelers ingedeeld · ${no.length} spelen niet mee</p><details class="lineupDetails"><summary>Bekijk de spelersindeling</summary><p class="lineupLabel">Spelen mee (${yes.length})</p><div class="lineupPlayers">${chips(yes)}</div><p class="lineupLabel">Spelen niet mee (${no.length})</p><div class="lineupPlayers">${chips(no)}</div><p class="dashSub">Geldt voor beide wedstrijden van dit zaalblok. De indeling staat los van de aanwezigheid die ouders doorgeven.</p></details></section>`;
}
export function initLineupPicker(select,onChange){
 for(const name of players){const option=document.createElement('option');option.value=name;option.textContent=name;select.append(option)}
 select.addEventListener('change',()=>onChange(select.value));
}
