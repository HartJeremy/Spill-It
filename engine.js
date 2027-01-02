/* Spill It 2 — deterministic state transitions, no DOM dependencies. */
((root)=>{
const titles={N:'Never Have I Ever',C:'Category',V:'Most Likely To',T:'Truth',D:'Duel',E:'Everyone',R:'Rule',G:'Power',X:'Random',B:'Fill the Blank',W:'Would You Rather',O:'Overrated / Underrated',A:'Debate Club',L:'Rank It',S:'Story Time',Q:'Know Me',M:'Mind Meld',H:'Finish the Story',F:'Five Second Rule',J:'Plot Twist',Y:'Two Truths and a Lie',I:'Odd One Out',Z:'Secret Mission'};
const levels={'Raw':'Deep','Spicy':'Spicy','Confessions':'Spicy','Couples':'Spicy','Unhinged':'Unfiltered','Chaos':'Party','Random':'Party','Plot Twist':'Party','Story Time':'Chill','Hot Takes':'Party','How Well Do You Know Me?':'Chill'};
const icePacks=['Icebreakers · Casual','Icebreakers · Getting Personal','Icebreakers · Deep Connections','Icebreakers · Unfiltered'];
const connectionPack='Closer Connections';
const depthNames=['','Casual','Getting Personal','Deep Connections','Unfiltered'];
const depthLevels=['','Chill','Party','Deep','Unfiltered'];
function conversationDepth(pack,index){return pack===connectionPack?Math.min(3,1+Math.floor(index/12)):icePacks.includes(pack)?icePacks.indexOf(pack)+1:0}
const clone=x=>JSON.parse(JSON.stringify(x));
const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a};
const norm=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function neutral(s){
 return s.replace(/\bAnswer, or sip to pass\.?/gi,'Share if you want.')
 .replace(/\b(?:answer|tell it|tell|confess|defend it|share it) or (?:take )?(?:a sip|\d+ sips?|sip twice|sip)\.?/gi,'Share if you want.')
 .replace(/\bor (?:take )?(?:a sip|\d+ sips?|sip twice|sip)\b/gi,'')
 .replace(/\b(?:take|takes|give out|gives out|hand out) (?:a sip|\d+ sips?|one sip|sip twice)\b/gi,'gets a point')
 .replace(/\b(?:take|takes) (?:a drink|a sip)\b/gi,'gets a point')
 .replace(/\b(?:both|all|others|everyone|room|quietest|loser|stumble|blink|move|talk|one|flop|seated|miss|they|guesser|you|people) sips?\b/gi,m=>m.replace(/sips?$/i,'gets a point'))
 .replace(/\b(?:sip twice|sips twice|sip once for each miss|sips?|drinks?)\b/gi,m=>/drinks?/i.test(m)?'refreshment':'pass')
 .replace(/ +([.,?!])/g,'$1').replace(/\s{2,}/g,' ').trim();
}
function cleanLegacy(type,s,pack){
 if(type==='G') return null; // old drink assignment powers replaced by real Plot Twist actions
 if(type==='R'){
   if(/Drink with|sipping|saying “drink”/i.test(s))return null;
   return s;
 }
 if(type==='X'&&/immune|pass your next penalty|swaps a sip|heads or tails|high-five everyone/.test(s)) return null;
 if(type==='E'&&/water|cheers/i.test(s))return s.replace(/Everybody drinks some water\. Yes, really\./,'Everyone takes a water break.').replace(/Everyone takes one sip\./,'Everyone adds a word to the toast.');
 if(type==='E'&&/^Drink if /i.test(s))return 'Raise your hand if '+s.slice(9).replace(/\. Show a photo to give out a sip\./,'. Share a pet story if you like.');
 const fixes={
 'Everyone strike a statue pose. The first to move sips.':'Everyone strike a statue pose. Last person to move wins.',
 'Everyone freeze. The first to talk sips.':'Everyone freeze. Last person to speak wins.',
 'Whoever has the lowest phone battery sips twice.':'Who has the lowest phone battery? Compare battery levels.',
 'Anyone who has said “um” in the last minute sips.':'Who remembers saying “um” in the last minute?',
 '{p} and {q}: compliment battle. First to blush sips.':'{p} and {q}: compliment battle. Keep going until someone smiles.',
 '{p} and {q}: best pickup line. The room picks the loser.':'{p} and {q}: deliver your best fictional pickup lines. The room chooses a winner.',
 '{p}, do your best evil laugh. No applause, take a sip.':'{p}, deliver your best evil laugh.',
 'Last to touch their nose takes 2 sips.':'Everyone touch your nose. Who was first?',
 'Anyone who has run lights or sound gives out a sip.':'Anyone who has run lights or sound: share a backstage memory.',
 'Youngest player gives out 2 sips.':'Youngest player chooses a topic for a quick conversation.',
 'Tallest player takes a sip.':'Tallest player tells the group about the most inconvenient part of being tall.',
 'Everyone swap seats. Last one seated sips.':'Everyone who wants to may swap seats. Keep the phone turn order unchanged.',
 '{p}, do five jumping jacks or take a sip.':'{p}, invent a seated dance move and teach it to the room.',
 'Pretend the floor is lava. Last one with feet up sips.':'Pretend the floor is lava. Describe your escape route without moving.'
 };
 if(fixes[s])return fixes[s];
 if(type==='T'||type==='D'||type==='X'||type==='E'){
   s=s.replace(/(?:,|\.)?\s*(?:The (?:others|room)|Everyone|Last one|Loser|First blink|First stumble|First to laugh|First to move|First to talk|the quietest|Tallest player|Youngest player|the other|a flop|the room picks who|If (?:nobody|no one)|If people cheer|Overlap and all|or both|or all|If it’s guessed|Nail it and|First correct guesser|The room picks the loser)[^.]*\b(?:sip|sips)\b[^.]*\.?/gi,'')
      .replace(/(?:,|\.)?\s*(?:or|and) (?:take|give out|hand out) \d+ sips?\.?/gi,'')
      .replace(/(?:,|\.)?\s*(?:or|and) (?:take|give out) a sip\.?/gi,'');
   return neutral(s).replace(/\bgets a point\b/g,'can share a story').replace(/\b(?:pass twice|pass once|pass)\b(?=\.?$)/g,'').replace(/[,;:]\s*$/,'').replace(/\s+\./g,'.').replace(/\b(?:Tell|Confess)\s*$/,'').trim();
 }
 return s;
}
// One authoritative size policy. Card-specific exceptions reflect the actual task,
 // not just the mechanic label. All built-in cards have either a 2 or 3 player minimum.
const threePlayerCards=new Set(['Plot Twist:eljb5d','Plot Twist:vj329k','Random:1qoc22y','Spicy:gg44xr','Raw:mfpluw']);
function requiredPlayers(c){
 const id=revisedIds[c.id]||c.id;
 const builtInMin=threePlayerCards.has(id)||['B','I'].includes(c.type)?3:2;
 // Preserve explicit stricter minimums, except obsolete H/Y defaults in older saved games.
 const savedMin=['H','Y'].includes(c.type)&&c.min===3?2:(Number(c.min)||2);
 return Math.max(builtInMin,savedMin,Number(c.improv?.min)||2);
}
function playerEligible(c,count){return count>=requiredPlayers(c)}
function availableCards(s){return s.cards.filter(c=>!s.used.includes(c.id)&&playerEligible(c,s.players.length))}
function catalog(packs){
 const seen=new Set(), out=[];
 for(const [pack,raw] of Object.entries(packs)){
  const lines=typeof raw==='string'?raw.split('\n'):raw.map(s=>'T|'+s);
  lines.forEach((line,i)=>{
   const j=line.indexOf('|');if(j<1)return;
   const type=line.slice(0,j), original=line.slice(j+1).trim();
   if(!titles[type]||!original)return;
   const text=cleanLegacy(type,original,pack);if(!text||text.length<5)return;
   const key=norm(text.replace(/\{[pq]\}/g,''));if(seen.has(key))return;seen.add(key);
   const improv=pack==='Improv Night'&&typeof IMPROV_CARDS!=='undefined'&&IMPROV_CARDS[i]?.title===original?IMPROV_CARDS[i]:null;
   
   const depth=conversationDepth(pack,i);const level=improv?(improv.tier==='Warm-Up'?'Chill':'Party'):depth?depthLevels[depth]:levels[pack]||(['D','R','X','J','F','V','A'].includes(type)?'Party':'Chill');
   let hash=2166136261; for(const ch of key){hash=Math.imul(hash^ch.charCodeAt(0),16777619)}
   const scope=type==='R'&&text.startsWith('{p}:')?'player':type==='R'?'everyone':null;
   const row={id:improv?.id||pack+':'+(hash>>>0).toString(36),pack,type,text,min:2,level,...(depth?{depth}:{}),...(scope?{scope}:{}),...(improv?{improv:clone(improv)}:{})};row.min=requiredPlayers(row);out.push(row);
  });
 }
 return out;
}
// Content-based variety guard: lexical terms plus broad answer themes.
const themePatterns={
 care:/\b(help|support|care|kindness|favor|encourage|advice|comfort|reassur)\w*/i,
 relationships:/\b(friend|relationship|partner|closeness|connection|companionship|together|reconnect)\w*/i,
 trust:/\b(trust|confidence|promise|honest|loyal|secret|confiden)\w*/i,
 conflict:/\b(disagree|argument|conflict|apolog|misunderstand|tension|fairness)\w*/i,
 identity:/\b(identity|personality|character|worth|approval|judg|recognition|status|self)\w*/i,
 routine:/\b(habit|routine|ritual|everyday|schedule|ordinary|weekday)\w*/i,
 choices:/\b(decision|choice|choose|priorit|commitment|obligation|permission)\w*/i,
 change:/\b(change|growth|progress|evolv|outgrown|future|ambition|opportunit)\w*/i,
 memory:/\b(childhood|memory|remember|past|grew up|generation|ancestor)\w*/i,
 food:/\b(food|meal|restaurant|snack|cook|recipe|dish|flavor|cafe|café)\w*/i,
 creativity:/\b(invent|imagin|design|create|fictional|story|museum|art)\w*/i,
 work:/\b(work|job|career|skill|project|responsibil|task|learn)\w*/i,
 social:/\b(group|guest|gathering|event|community|neighbor|celebrat|host|visit)\w*/i,
 travel:/\b(travel|trip|journey|vacation|hometown|place|destination)\w*/i
};
const themes=s=>Object.entries(themePatterns).filter(([,re])=>re.test(s)).map(([k])=>k);
const fillerWords=new Set(['what','would','your','thing','someone','have','with','ever','from','name','most','here','something','that','were','about','could','which','their','everyone','person','people','feel','kind','sort','share','want']);
const words=s=>new Set(norm(s).split(' ').filter(w=>w.length>3&&!fillerWords.has(w)));
function pick(deck,history,preferred,r=Math.random){
 let pool=deck.filter(c=>!preferred||c.pack===preferred);if(!pool.length)pool=deck;
 const recent=history.slice(-7).map(h=>({...h,words:words(h.text),themes:themes(h.text)}));
 let best=null,bestScore=Infinity;
 for(const c of pool){
  let penalty=0;const a=words(c.text),tags=themes(c.text);
  recent.forEach((h,i)=>{
   const weight=(i+1)/recent.length;
   if(h.type===c.type)penalty+=3*weight;
   if(h.pack===c.pack)penalty+=2*weight;
   if(c.improv&&h.improvStyle===c.improv.style)penalty+=8*weight;
   const overlap=[...a].filter(w=>h.words.has(w)).length;
   if(overlap>=2)penalty+=10*overlap/Math.max(1,Math.min(a.size,h.words.size))*weight;
   if(c.depth||h.depth){
    const related=tags.filter(t=>h.themes.includes(t)).length;
    penalty+=Math.min(2,related)*1.15*weight;
   }
  });
  const score=penalty+r()*2;if(score<bestScore){best=c;bestScore=score}
 }
 return best
}
function conversationPlan(cards,limit,format){
 const depths=[...new Set(cards.map(c=>c.depth).filter(Boolean))].sort((a,b)=>a-b);
 const caps=depths.map(d=>cards.filter(c=>c.depth===d).length);
 const total=Math.min(limit||cards.length,caps.reduce((a,b)=>a+b,0));
 const weights=depths.map(d=>format==='connection'?1:[0,40,30,20,10][d]||1);
 const weightSum=weights.reduce((a,b)=>a+b,0);
 const ideals=weights.map(w=>total*w/weightSum), counts=ideals.map((n,i)=>Math.min(caps[i],Math.floor(n)));
 let remaining=total-counts.reduce((a,b)=>a+b,0);
 while(remaining>0){
  let best=-1,deficit=-Infinity;
  for(let i=0;i<counts.length;i++)if(counts[i]<caps[i]&&ideals[i]-counts[i]>deficit){best=i;deficit=ideals[i]-counts[i]}
  if(best<0)break;counts[best]++;remaining--;
 }
 return depths.map((depth,i)=>({depth,count:counts[i]}))
}
// Consequence configuration is independent of the 22 card mechanics.
const modes={classic:'Classic Party',dare:'Dares',points:'Competition',random:'Random',casual:'Casual'};
const consequences={
 none:{label:'No consequence',description:'Pass or continue.',delta:0},
 sip1:{label:'1 optional sip',description:'A small sip of any beverage, including water; or pass.',delta:0},
 sip2:{label:'2 optional sips',description:'Two small sips of any beverage at your own pace; or pass.',delta:0},
 point1:{label:'Lose 1 point',description:'Subtract one point from your score.',delta:-1},
 point2:{label:'Lose 2 points',description:'Subtract two points from your score.',delta:-2},
 joke:{label:'Tell a joke',description:'Tell a joke; the group can help.',delta:0},
 impression:{label:'Do an impression',description:'Do a harmless impression of a fictional character.',delta:0},
 question:{label:'Bonus question',description:'What fictional place would you visit for a day?',delta:0},
 compliment:{label:'Give a compliment',description:'Share a genuine compliment with another player.',delta:0},
 slogan:{label:'Invent a slogan',description:'Invent a slogan for the group in five words or fewer.',delta:0},
 dare:{label:'Choose a lighthearted dare',description:'The player chooses a harmless action, such as a dramatic bow or a three-word toast.',delta:0},
 group:{label:'Group challenge',description:'Invite the group to invent a silly handshake; anyone may pass.',delta:0},
 randomMinor:{label:'Surprise mini-challenge',description:'A randomly selected harmless challenge.',delta:0},
 randomMajor:{label:'Surprise group challenge',description:'A randomly selected longer or group challenge.',delta:0}
};
const presets={classic:{minor:'sip1',major:'sip2'},dare:{minor:'dare',major:'group'},points:{minor:'point1',major:'point2'},random:{minor:'randomMinor',major:'randomMajor'},casual:{minor:'none',major:'none'}};
const alternatives=['none','sip1','point1','joke','impression','question','compliment','slogan','dare','group'];
function choicesForPenalty(kind){return [...alternatives,...(kind==='major'?['sip2','point2']:[])]}
function policy(settings,kind){
 const mode=modes[settings?.mode]?settings.mode:'classic';
 if(mode==='casual')return 'none';
 const custom=settings?.penalties?.[kind];
 return choicesForPenalty(kind).includes(custom)||['randomMinor','randomMajor'].includes(custom)?custom:presets[mode][kind]
}
function resolveChoice(key,r=Math.random){
 if(key==='randomMinor')return shuffle(['joke','impression','question','compliment','slogan','dare'],r)[0];
 if(key==='randomMajor')return shuffle(['group','dare','impression','slogan'],r)[0];
 return consequences[key]?key:'none'
}
function rewardEnabled(settings){return settings?.mode!=='casual'}
function preview(card,settings){
 const minor=consequences[policy(settings,'minor')].label,major=consequences[policy(settings,'major')].label,reward=rewardEnabled(settings)?'+1 point':'No scoring';
 if(card.depth)return ['Everyone answers aloud · pass anytime',...(policy(settings,'minor')==='none'?[]:['Optional alternative: '+minor])];
 const list={
 N:['Anyone who has: '+minor],C:['First failed turn: '+minor,'Last accepted answer: '+reward],
 V:['Most voted (no tie): '+minor],T:['Conversation — no penalty'],D:['Winner: '+reward,'Loser: '+minor],
 E:['Group prompt — no penalty'],R:['First slip: '+major+'; rule ends'],X:(['group','pair'].includes(card.improv?.kind)||/^(Everyone|Group challenge|Pretend the floor)/i.test(card.text))?['Group challenge — no penalty']:['Completed challenge: '+reward,'Attempted but failed: '+minor],
 B:['Judge’s favorite: '+reward],W:['Discussion — no penalty'],O:['Discussion — no penalty'],A:['Best argument: '+reward],
 L:['Explain your ranking — no penalty'],S:['Share a story — no penalty'],Q:['Best prediction: '+reward],M:['Both match: '+reward+' each'],
 H:['Group story — no penalty'],F:['Completed: '+reward,'Failed attempt: '+minor],J:card.text.startsWith('Lucky escape:')||card.text.startsWith('Save a friend:')?['Shield: cancels one future penalty']:card.text.startsWith('Wildcard challenge:')?['Completed: '+reward,'Pass: no penalty']:card.text.startsWith('Choose any player')?['Chosen player: '+reward]:['Follow the wildcard’s effect; no automatic penalty'],
 Y:['Correct guess: '+reward],I:['Unique choice: '+reward],Z:['Mission completed: '+reward,'Unfinished or declined: no penalty']
 };
 return list[card.type]||['No automatic consequence']
}
function initOutcomes(s){s.pendingOutcomes??=[];s.lastOutcomes??=[];s.lastRewards??=[];s.lastShields??=[];s.shields??={}}
function validIds(s,ids){return [...new Set(ids||[])].filter(id=>s.order.includes(id))}
function rewardPlayers(s,ids){if(!rewardEnabled(s.settings))return;for(const id of validIds(s,ids)){s.scores[id]++;s.lastRewards.push(id)}}
function queuePenalty(s,id,kind,reason,r=Math.random){
 initOutcomes(s);
 if(!s.order.includes(id)||policy(s.settings,kind)==='none')return;
 if(s.shields[id]>0){delete s.shields[id];s.lastShields.push(id);return}
 const key=resolveChoice(policy(s.settings,kind),r);
 if(key==='none')return;
 if(!s.pendingOutcomes.some(x=>x.playerId===id&&x.kind===kind))s.pendingOutcomes.push({id:'penalty-'+s.played+'-'+id+'-'+kind,playerId:id,kind,reason,key,original:key});
}
function applyCardOutcome(s,c,result){
 initOutcomes(s);s.lastRewards=[];s.lastShields=[];
 const winnerTypes=new Set(['C','D','X','B','A','Q','M','F','Y','I','J']);
 const groupX=c.type==='X'&&(['group','pair'].includes(c.improv?.kind)||/^(Everyone|Group challenge|Pretend the floor)/i.test(c.text));
 let winners=winnerTypes.has(c.type)&&!groupX?validIds(s,result.winners):[];
 if(c.improv?.kind==='personal')winners=winners.filter(id=>id===c.p);
 if(c.improv?.kind==='duel'){winners=winners.filter(id=>id===c.p||id===c.q);if(winners.length!==1)winners=[]}
 rewardPlayers(s,winners);
 let losers=[];
 if(c.type==='N'||(c.type==='E'&&c.depth))losers=validIds(s,result.affected);
 if(c.type==='V'){const voted=validIds(s,result.affected);if(voted.length===1)losers=voted}
 if(c.type==='C'||c.type==='F'||(c.type==='X'&&!groupX))losers=validIds(s,result.failed);
 if(c.type==='D'&&winners.length===1&&[c.p,c.q].includes(winners[0]))losers=[c.p,c.q].filter(id=>id!==winners[0]);
 // An explicit pass, tie, skip, or neutral response never generates a penalty.
 if(c.improv?.kind==='personal')losers=losers.filter(id=>id===c.p);
 for(const id of losers.filter(id=>!winners.includes(id)))queuePenalty(s,id,'minor',titles[c.type]);
}
function replaceOutcome(s,id,key){
 if(s.paused)return false;const event=s.pendingOutcomes?.find(e=>e.id===id);
 if(!event||!choicesForPenalty(event.kind).includes(key))return false;
 event.key=key;return true
}
function resolveOutcomes(s){
 initOutcomes(s);if(s.paused||!s.pendingOutcomes.length)return false;
 for(const event of s.pendingOutcomes){const delta=consequences[event.key]?.delta||0;if(delta&&Object.hasOwn(s.scores,event.playerId))s.scores[event.playerId]+=delta}
 s.lastOutcomes=clone(s.pendingOutcomes);s.pendingOutcomes=[];return true
}
function reviseLastOutcome(s,id,key){
 if(s.paused||s.endedEarly)return false;const e=s.lastOutcomes?.find(x=>x.id===id);if(!e||!choicesForPenalty(e.kind).includes(key))return false;
 const delta=(consequences[key]?.delta||0)-(consequences[e.key]?.delta||0);if(Object.hasOwn(s.scores,e.playerId))s.scores[e.playerId]+=delta;e.key=key;return true
}
function start(players,cards,settings){
 cards=cards.filter(c=>playerEligible(c,players.length));
 if(players.length<2||!cards.length)throw Error('Need two players and a playable deck.');
 if(new Set(players.map(p=>p.name.toLowerCase().trim())).size!==players.length)throw Error('Player names must be unique.');
 if(new Set(players.map(p=>p.id)).size!==players.length)throw Error('Player IDs must be unique.');
 return {version:2,paused:false,resumeTimer:false,endedEarly:false,players:clone(players),order:players.map(p=>p.id),cards:clone(cards),used:[],history:[],rules:[],lastSlip:null,pendingOutcomes:[],lastRewards:[],lastShields:[],shields:{},scores:Object.fromEntries(players.map(p=>[p.id,0])),index:0,direction:1,played:0,skipped:0,settings:clone(settings),missions:{},current:null,finished:false,preferred:null,pendingNext:null,joint:{},passes:{},undo:[]};
}
function player(s,id){return s.players.find(p=>p.id===id)}
function participants(s){return s.order.map(id=>player(s,id))}
function turn(s){return s.order[s.index]}
function orderFrom(s,id){const start=s.order.indexOf(id),len=s.order.length;if(start<0)return [...s.order];return Array.from({length:len},(_,i)=>s.order[(start+i*(s.direction===-1?-1:1)+len)%len])}
function snapshot(s){const {cards,players,settings,undo,...rest}=s;return clone(rest)}
function checkpoint(s){const copy=snapshot(s);s.undo.push(copy);if(s.undo.length>20)s.undo.shift()}
// Prefer players with fewer named improv roles; avoid the same pairing when equally fair.
function improvPartner(s,p,r){
 const candidates=shuffle(s.order.filter(id=>id!==p),r);
 const completed=s.history.filter(h=>!h.skipped&&h.improvLead);
 const metrics=id=>{
   let named=0,partners=0,pairs=0,recent=-1;
   completed.forEach((h,i)=>{
     if(h.improvLead===id||h.improvPartner===id){named++;recent=i}
     if(h.improvPartner===id)partners++;
     if((h.improvLead===p&&h.improvPartner===id)||(h.improvLead===id&&h.improvPartner===p))pairs++;
   });
   return [named,partners,pairs,recent];
 };
 const compare=(a,b)=>{const aa=metrics(a),bb=metrics(b);for(let i=0;i<aa.length;i++)if(aa[i]!==bb[i])return aa[i]-bb[i];return 0};
 return candidates.sort(compare)[0];
}
function draw(s,r=Math.random){
 if(s.finished||s.paused)return s.current;
 // Older saves may contain a card that was legal under the old count rule.
 // Remove it without a penalty, completed turn, or extra prompt.
 if(s.current&&!playerEligible(s.current,s.players.length)){
   if(!s.used.includes(s.current.id))s.used.push(s.current.id);
   s.current=null;s.resumeTimer=false;
 }
 if(s.current)return s.current;
 if((s.settings.limit&&s.played>=s.settings.limit)){s.finished=true;return null}
 let eligible=availableCards(s);
 // Explicit wildcard pack choice wins over normal variety/cadence.
 const preferred=eligible.filter(c=>c.pack===s.preferred);
 if(s.preferred&&preferred.length)eligible=preferred;
 else if(['icebreakers','deep','connection'].includes(s.settings.format)){
   const plan=conversationPlan(s.cards,s.settings.limit,s.settings.format);
   const priorDepth=s.history.at(-1)?.depth||s.cards.find(c=>c.id===s.history.at(-1)?.id)?.depth||0;
   const targetTotal=plan.reduce((sum,p)=>sum+p.count,0);
   let cumulative=0,target=null;
   for(const phase of plan){
     cumulative+=phase.count;
     if(phase.depth<priorDepth)continue;
     const stage=eligible.filter(c=>c.depth===phase.depth);
     if(!stage.length)continue;
     const later=eligible.filter(c=>c.depth>phase.depth).length;
     // Extend the current phase if deeper eligible cards cannot fill the remaining rounds.
     if(s.played<cumulative||later<targetTotal-s.played){target=phase.depth;break}
   }
   if(target==null){const next=eligible.filter(c=>c.depth>=priorDepth);target=next.length?Math.min(...next.map(c=>c.depth)):null}
   eligible=target==null?[]:eligible.filter(c=>c.depth===target);
 }else if(s.settings.format==='improv'&&s.played<2){
   const warmups=eligible.filter(c=>c.improv?.tier==='Warm-Up');if(warmups.length)eligible=warmups;
 }else if(s.settings.format==='mixed'){
   // Open with an icebreaker; thereafter roughly one conversation per three completed rounds.
   const conversation=eligible.filter(c=>c.depth),party=eligible.filter(c=>!c.depth);
   if(conversation.length&&party.length){
     if(s.played%3===0){
       const tiers=[...new Set(s.cards.map(c=>c.depth).filter(Boolean))].sort((a,b)=>a-b);
       const total=Math.min(s.settings.limit||s.cards.length,s.cards.length);
       const cap=tiers[Math.min(tiers.length-1,Math.floor(s.played/Math.max(1,total)*tiers.length))];
       const lighter=conversation.filter(c=>c.depth<=cap);eligible=lighter.length?lighter:conversation;
     }else eligible=party;
   }
 }
 const unseen=eligible.filter(c=>!(s.settings.recent||[]).includes(c.id));
 let pool=unseen.length?unseen:eligible;
 // In an improv-only draw, never repeat an adjacent style if another style is available.
 if(pool.length&&pool.every(c=>c.improv)){
   const last=s.history.filter(h=>!h.skipped&&h.improvStyle).at(-1);
   const varied=pool.filter(c=>c.improv.style!==last?.improvStyle);
   if(varied.length)pool=varied;
 }
 const c=pick(pool,s.history,null,r);
 if(!c){s.finished=true;return null}
 s.preferred=null;const p=turn(s),q=['pair','duel'].includes(c.improv?.kind)?improvPartner(s,p,r):shuffle(s.order.filter(id=>id!==p),r)[0];
 s.used.push(c.id);
 const text=(c.type==='R'?c.text.replace(/^(?:Everyone|\{p\}):\s*/, ''):c.text).replace(/\{p\}/g,player(s,p).name).replace(/\{q\}/g,player(s,q).name);
 const partners=s.joint[p]? [s.joint[p]]:[];
 
 s.current={...c,p,q,text,partners:['T','S'].includes(c.type)?partners:[],stage:'prompt',entries:{},voters:[],choice:null,deadline:null,remaining:null,result:null};
 return s.current;
}
function finish(s,{skip=false,winners=[],affected=[],failed=[],rule=false,mission=false,challengeResult=null}={}){
 initOutcomes(s);if(!s.current||s.finished||s.paused||s.pendingOutcomes.length)return;
 if(!playerEligible(s.current,s.players.length)){draw(s);return}
 checkpoint(s); const c=s.current;s.lastOutcomes=[];s.lastSlip=null;
 s.history.push({id:c.id,type:c.type,pack:c.pack,text:c.text,depth:c.depth||0,skipped:skip,...(c.improv?{improvStyle:c.improv.style,improvTier:c.improv.tier,...(!skip&&(c.improv.kind!=='group'||c.improv.style==='Guessing')?{improvLead:c.p}:{}),...(!skip&&['pair','duel'].includes(c.improv.kind)?{improvPartner:c.q}:{})}:{}),...(!skip&&['success','not-completed'].includes(challengeResult)?{challengeResult}:{})});
 if(skip){s.skipped++;s.lastRewards=[];s.lastShields=[]}else{
   s.played++;
   if(c.partners?.length&&['T','S'].includes(c.type))delete s.joint[c.p];
   applyCardOutcome(s,c,{winners,affected,failed});
   if(rule){
     const target=c.scope==='player'?c.p:null;
     s.rules=s.rules.filter(x=>(x.target??null)!==target);
     s.rules.push({id:c.id,text:c.text,target});
   }
   s.missions??={};
   if(s.missions[c.p])delete s.missions[c.p];
   if(mission)s.missions[c.p]={text:c.text,id:c.id};
   if(s.pendingNext!==null){s.index=s.order.indexOf(s.pendingNext);s.pendingNext=null}
   else s.index=(s.order.indexOf(c.p)+s.direction+s.order.length)%s.order.length;
 }
 s.current=null;draw(s);
}
function undo(s){if(s.paused||s.endedEarly||!s.undo.length)return s;const prev=s.undo.pop();return {...prev,cards:s.cards,players:s.players,settings:s.settings,undo:s.undo}}
function setEffect(s,action,target){
 const c=s.current;if(s.paused||s.finished||!c||c.type!=='J'||s.pendingOutcomes?.length||!playerEligible(c,s.players.length))return false;
 if(['next','swap','joint','bonus','shieldOther'].includes(action)&&!s.order.includes(target))return false;
 if(['swap','joint','shieldOther'].includes(action)&&target===c.p)return false;
 if(['reverse','swap'].includes(action)&&s.players.length<3&&threePlayerCards.has(revisedIds[c.id]||c.id))return false;
 if(action==='pack'&&!availableCards(s).some(x=>x.pack===target))return false;
 // Effects are checkpointed before mutation; finish suppresses its duplicate checkpoint.
 const before=snapshot(s);
 switch(action){
 case 'reverse':s.direction*=-1;break;
 case 'next':s.pendingNext=target;break;
 case 'swap':{const a=s.order.indexOf(c.p),b=s.order.indexOf(target);[s.order[a],s.order[b]]=[s.order[b],s.order[a]];break}
 case 'joint':s.joint[c.p]=target;break;
 case 'pass':s.passes[c.p]=(s.passes[c.p]||0)+1;break;
 case 'pack':s.preferred=target;break;
 case 'bonus':break;
 case 'shieldSelf':initOutcomes(s);s.shields[c.p]=1;break;
 case 'shieldOther':initOutcomes(s);s.shields[target]=1;break;
 case 'water':break;
 case 'kindness':break;
 default:return false;
 }
 finish(s,{winners:action==='bonus'?[target]:[]});s.undo[s.undo.length-1]=before;return true;
}
function useWildcard(s,pack){const c=s.current;if(s.paused||s.finished||!c||s.pendingOutcomes?.length||!playerEligible(c,s.players.length)||!(s.passes[c.p]>0)||!availableCards(s).some(x=>x.pack===pack))return false;const before=snapshot(s);s.passes[c.p]--;s.preferred=pack;finish(s,{skip:true});s.undo[s.undo.length-1]=before;return true}
function reportSlip(s,ruleId,playerId){
 const rule=s.rules.find(r=>r.id===ruleId);
 if(s.paused||s.finished||s.pendingOutcomes?.length||!rule||!s.order.includes(playerId)||(rule.target!=null&&rule.target!==playerId))return false;
 checkpoint(s);initOutcomes(s);s.lastOutcomes=[];s.lastSlip=null;s.lastRewards=[];s.lastShields=[];s.rules=s.rules.filter(r=>r.id!==ruleId);s.lastSlip={playerId,rule:rule.text};queuePenalty(s,playerId,'major','First rule slip');return true;
}
function claimMission(s,id){if(s.paused||s.finished||!s.missions?.[id]||s.pendingOutcomes?.length)return false;checkpoint(s);initOutcomes(s);s.lastOutcomes=[];s.lastSlip=null;s.lastRewards=[];s.lastShields=[];delete s.missions[id];rewardPlayers(s,[id]);return true}
function voteResult(entries){const counts={};for(const v of Object.values(entries))if(v!=='— passed —')counts[v]=(counts[v]||0)+1;const max=Math.max(0,...Object.values(counts));return {counts,winners:Object.keys(counts).filter(k=>counts[k]===max)}}
function submit(s,id,value){const c=s.current;if(s.paused||s.finished||!c||!s.order.includes(id)||Object.hasOwn(c.entries,id)||typeof value!=='string'||!value.trim())return false;c.entries[id]=value.trim().slice(0,300);return true}
// Freeze only a running round timer. A timer manually paused before the game
// is paused must remain paused when the game resumes.
function pauseSession(s,now=Date.now()){
 if(s.paused||(s.finished&&!s.pendingOutcomes?.length))return false;
 const c=s.current;s.paused=true;s.resumeTimer=!!(c&&c.deadline!=null);
 if(s.resumeTimer)timerPause(c,now);return true
}
function resumeSession(s,now=Date.now()){
 if(!s.paused)return false;
 if(s.resumeTimer&&s.current&&s.current.remaining!=null)timerResume(s.current,now);
 s.paused=false;s.resumeTimer=false;return true
}
function endSession(s){
 if(s.finished&&!s.pendingOutcomes?.length)return false;
 // A partially played card and unconfirmed consequences are not final results.
 s.endedEarly=!s.finished;s.unconfirmedDiscarded=s.pendingOutcomes?.length||0;
 s.pendingOutcomes=[];s.current=null;s.rules=[];s.missions={};
 s.paused=false;s.resumeTimer=false;s.finished=true;return true
}
function timerStart(c,seconds,now=Date.now()){c.deadline=now+seconds*1000;c.remaining=null}
function timerPause(c,now=Date.now()){if(c.deadline!==null){c.remaining=Math.max(0,c.deadline-now);c.deadline=null}}
function timerResume(c,now=Date.now()){if(c.remaining!==null){c.deadline=now+c.remaining;c.remaining=null}}
function timerLeft(c,now=Date.now()){return c.deadline!==null?Math.max(0,Math.ceil((c.deadline-now)/1000)):c.remaining!==null?Math.ceil(c.remaining/1000):null}
const revisedIds={"Warmup:1lo3u2r":"Warmup:quu4sd","Spicy:3jje4m":"Spicy:13v0aio","Chaos:s9cgui":"Chaos:pqkbj1","Chaos:dhxn87":"Chaos:9tjzey","Chaos:1p591au":"Chaos:uqhar5","Random:azi4is":"Random:bobk1p","Fill the Blank:14t9az9":"Fill the Blank:7wmsrd","70s:fbtyc1":"70s:19cw8wm","80s:zqhcty":"80s:3j4thu","2000s:1pt08uj":"2000s:14mpnfo","2000s:j8nmnr":"2000s:1k6v510","Food:z0qxn6":"Food:1ygpw30","Movies & TV:g7fma7":"Movies & TV:1ljrnw5","Story Time:19nbyfu":"Story Time:1o5b3h9","Adulting:39yw75":"Adulting:1y9a9n4","Icebreakers · Casual:uzti3i":"Icebreakers · Casual:h9zb5x","Icebreakers · Casual:26ebkq":"Icebreakers · Casual:1u1db60","Icebreakers · Casual:11lo3yo":"Icebreakers · Casual:1xaqyhl","Icebreakers · Casual:195t3r0":"Icebreakers · Casual:1l20nww","Icebreakers · Casual:12c5yak":"Icebreakers · Casual:1c8mdf6","Icebreakers · Casual:1x1i2dc":"Icebreakers · Casual:1n0w39v","Icebreakers · Casual:10ul52i":"Icebreakers · Casual:1e9brqr","Icebreakers · Casual:10j8rhx":"Icebreakers · Casual:11u4bnm","Icebreakers · Casual:cakgka":"Icebreakers · Casual:g4ol6w","Icebreakers · Casual:1xarkfh":"Icebreakers · Casual:1ex85jg","Icebreakers · Getting Personal:1gijuwv":"Icebreakers · Getting Personal:1u20i4a","Icebreakers · Getting Personal:67103t":"Icebreakers · Getting Personal:1m6u3ub","Icebreakers · Getting Personal:1l0qt0x":"Icebreakers · Getting Personal:8sglry","Icebreakers · Getting Personal:49lw0d":"Icebreakers · Getting Personal:1vv01ek","Icebreakers · Getting Personal:76fnc5":"Icebreakers · Getting Personal:7xhtga","Icebreakers · Getting Personal:v4rhlu":"Icebreakers · Getting Personal:10c0o9m","Icebreakers · Getting Personal:hk4ud":"Icebreakers · Getting Personal:1kaimjo","Icebreakers · Getting Personal:8o8chr":"Icebreakers · Getting Personal:1ceche2","Icebreakers · Getting Personal:1m0twac":"Icebreakers · Getting Personal:uuyatn","Icebreakers · Getting Personal:1nn52j9":"Icebreakers · Getting Personal:1hppegp","Icebreakers · Getting Personal:ya9iqn":"Icebreakers · Getting Personal:knun4k","Icebreakers · Getting Personal:lcgc29":"Icebreakers · Getting Personal:8b1zyx","Icebreakers · Getting Personal:8chm8r":"Icebreakers · Getting Personal:1pjio17","Icebreakers · Getting Personal:1wwuh0l":"Icebreakers · Getting Personal:1bqy6vm","Icebreakers · Getting Personal:1wdujx6":"Icebreakers · Getting Personal:kd2g7w","Icebreakers · Getting Personal:ivowc9":"Icebreakers · Getting Personal:1gthqyu","Icebreakers · Getting Personal:11v0sdh":"Icebreakers · Getting Personal:18ywrw1","Icebreakers · Getting Personal:cdfzhk":"Icebreakers · Getting Personal:ym4x10","Icebreakers · Deep Connections:1kfi9ns":"Icebreakers · Deep Connections:1gfechq","Icebreakers · Deep Connections:1ase54z":"Icebreakers · Deep Connections:k41xt","Icebreakers · Deep Connections:18jwm0b":"Icebreakers · Deep Connections:11evho6","Icebreakers · Deep Connections:1lmtyyb":"Icebreakers · Deep Connections:1cutyyv","Icebreakers · Deep Connections:pshvmi":"Icebreakers · Deep Connections:1psw7gv","Icebreakers · Deep Connections:1gl59as":"Icebreakers · Deep Connections:qp93vn","Icebreakers · Deep Connections:14c36pt":"Icebreakers · Deep Connections:18w5ww7","Icebreakers · Deep Connections:bgkg79":"Icebreakers · Deep Connections:1282yc0","Icebreakers · Deep Connections:1oaxaxl":"Icebreakers · Deep Connections:amp5yr","Icebreakers · Deep Connections:1e7llq1":"Icebreakers · Deep Connections:legt4v","Icebreakers · Deep Connections:1hqy7qx":"Icebreakers · Deep Connections:1xqd3qu","Icebreakers · Deep Connections:1ay9clj":"Icebreakers · Deep Connections:15jrcbh","Icebreakers · Deep Connections:1nb5pl1":"Icebreakers · Deep Connections:p0hv7w","Icebreakers · Deep Connections:zta6y6":"Icebreakers · Deep Connections:1me7j8e","Icebreakers · Deep Connections:qa5s9d":"Icebreakers · Deep Connections:15tw7pa","Icebreakers · Deep Connections:cnzd5q":"Icebreakers · Deep Connections:ve8ny7","Icebreakers · Deep Connections:4wj4dv":"Icebreakers · Deep Connections:3ztgd9","Icebreakers · Deep Connections:p6043n":"Icebreakers · Deep Connections:16dlrxo","Icebreakers · Deep Connections:mlg9hv":"Icebreakers · Deep Connections:1ly78p3","Icebreakers · Deep Connections:btqs4i":"Icebreakers · Deep Connections:ijkioa","Icebreakers · Deep Connections:1h40tgu":"Icebreakers · Deep Connections:rwtogv","Icebreakers · Deep Connections:1seavzi":"Icebreakers · Deep Connections:1fv6bdq","Icebreakers · Deep Connections:1p2ddij":"Icebreakers · Deep Connections:1saaqfj","Icebreakers · Deep Connections:153829r":"Icebreakers · Deep Connections:t85el1","Icebreakers · Deep Connections:1rajyg8":"Icebreakers · Deep Connections:ky1due","Icebreakers · Deep Connections:15zrmqn":"Icebreakers · Deep Connections:7aoknc","Icebreakers · Deep Connections:1tdwc5j":"Icebreakers · Deep Connections:av9wgc","Icebreakers · Deep Connections:1lnc8vk":"Icebreakers · Deep Connections:19xlxcq","Icebreakers · Unfiltered:npm69b":"Icebreakers · Unfiltered:ncwmu2","Icebreakers · Unfiltered:5rsnef":"Icebreakers · Unfiltered:1bc0xai","Icebreakers · Unfiltered:1nhy4ap":"Icebreakers · Unfiltered:1btl8tt","Icebreakers · Unfiltered:1oi6u31":"Icebreakers · Unfiltered:1v3c6qu","Icebreakers · Unfiltered:y16iw3":"Icebreakers · Unfiltered:co6r29","Icebreakers · Unfiltered:8cajtg":"Icebreakers · Unfiltered:k48s3","Icebreakers · Unfiltered:73c0h1":"Icebreakers · Unfiltered:16el4o2","Icebreakers · Unfiltered:1ipg3wk":"Icebreakers · Unfiltered:unasr0","Icebreakers · Unfiltered:1nsiel":"Icebreakers · Unfiltered:g54q41","Icebreakers · Unfiltered:1x7d3dh":"Icebreakers · Unfiltered:domsc2","Icebreakers · Unfiltered:gtkm29":"Icebreakers · Unfiltered:1mta8tl","Icebreakers · Unfiltered:14znvbj":"Icebreakers · Unfiltered:9axg20","Icebreakers · Unfiltered:149vtt0":"Icebreakers · Unfiltered:127a4s0","Icebreakers · Unfiltered:diwfew":"Icebreakers · Unfiltered:1gs1r1n","Icebreakers · Unfiltered:17u1npz":"Icebreakers · Unfiltered:1274e8k","Icebreakers · Unfiltered:vntu92":"Icebreakers · Unfiltered:1uthy26","Icebreakers · Unfiltered:1x7pghv":"Icebreakers · Unfiltered:73d8gn","Icebreakers · Unfiltered:niis94":"Icebreakers · Unfiltered:1p2m810","Icebreakers · Unfiltered:1io2ykn":"Icebreakers · Unfiltered:i4nrzs","Icebreakers · Unfiltered:wpqerh":"Icebreakers · Unfiltered:m6zq5w","Icebreakers · Unfiltered:cowszz":"Icebreakers · Unfiltered:1tx6ctl","Icebreakers · Unfiltered:b05axw":"Icebreakers · Unfiltered:nb296c","Icebreakers · Unfiltered:tiwe6":"Icebreakers · Unfiltered:ys2isy","Icebreakers · Unfiltered:1r85rcb":"Icebreakers · Unfiltered:s7l2s7","Icebreakers · Unfiltered:1d4dp49":"Icebreakers · Unfiltered:23vw2a","Icebreakers · Unfiltered:s24ma6":"Icebreakers · Unfiltered:1mreto4","Icebreakers · Unfiltered:2krdma":"Icebreakers · Unfiltered:1m93f0n","Icebreakers · Unfiltered:3zeoyv":"Icebreakers · Unfiltered:6luzao","Icebreakers · Unfiltered:18xlcc8":"Icebreakers · Unfiltered:yxqno8","Icebreakers · Unfiltered:4crkdb":"Icebreakers · Unfiltered:pi7fns","Icebreakers · Unfiltered:14plj83":"Icebreakers · Unfiltered:gr5oh8","Icebreakers · Unfiltered:97u4mj":"Icebreakers · Unfiltered:sfabtk","Closer Connections:1tc0syf":"Closer Connections:1wra7b2","Closer Connections:16wzdzp":"Closer Connections:104veo","Closer Connections:1f35dx":"Closer Connections:1r5wgtx","Closer Connections:yh9km7":"Closer Connections:1dhj6i9","Closer Connections:y5v3iw":"Closer Connections:121197r","Closer Connections:130otst":"Closer Connections:6svafm","Closer Connections:1kj2pud":"Closer Connections:puuk4k","Closer Connections:11yj0hb":"Closer Connections:4wlcw4","Closer Connections:kp7k9p":"Closer Connections:1icxd8j","Closer Connections:15eepe8":"Closer Connections:1bituty","Closer Connections:147hmgq":"Closer Connections:1ul31i8","Closer Connections:uwjtfw":"Closer Connections:lqlr0q","Closer Connections:1bh1v7":"Closer Connections:1r2cef0","Closer Connections:6wwt5u":"Closer Connections:1ldhaea","Closer Connections:1pub0yv":"Closer Connections:ocrmhu","Closer Connections:nrtqkr":"Closer Connections:bw5agw","Closer Connections:5immxc":"Closer Connections:17szsxu","Closer Connections:68ah1i":"Closer Connections:qv3tgh","Closer Connections:iccr99":"Closer Connections:b9c3db","Closer Connections:12cjaz9":"Closer Connections:35m9h","Closer Connections:1v16o5s":"Closer Connections:1j689cn","Closer Connections:of8c5c":"Closer Connections:shiwno","Closer Connections:167nppd":"Closer Connections:adoya4","Closer Connections:pwmysc":"Closer Connections:zgfxa9","Closer Connections:13anq4d":"Closer Connections:1egieo7","Closer Connections:dtrpxn":"Closer Connections:13j9kyv","Closer Connections:13megq":"Closer Connections:1lbjs28","Closer Connections:3g0vg0":"Closer Connections:k7s88w","Closer Connections:13ho71x":"Closer Connections:erkab4","Icebreakers · Casual:1ykol3":"Icebreakers · Casual:1rhc8dv","Icebreakers · Casual:qjobnp":"Icebreakers · Casual:zyid9u","Icebreakers · Casual:18fyj2p":"Icebreakers · Casual:1sl3el5","Icebreakers · Casual:1ovxcil":"Icebreakers · Casual:52gxk4","Icebreakers · Casual:22hvzt":"Icebreakers · Casual:6211as","Icebreakers · Casual:1tnzx77":"Icebreakers · Casual:1d9064u","Icebreakers · Casual:38g831":"Icebreakers · Casual:1jlkulv","Icebreakers · Casual:pxy01j":"Icebreakers · Casual:xilype","Icebreakers · Casual:1mk7l2n":"Icebreakers · Casual:ny2ef3","Icebreakers · Casual:ml6491":"Icebreakers · Casual:b9kp4y","Icebreakers · Casual:1qoe7zk":"Icebreakers · Casual:o8nqft","Icebreakers · Casual:1dbw3qy":"Icebreakers · Casual:sv5tm9","Icebreakers · Casual:1w09jeg":"Icebreakers · Casual:1sy4qla","Icebreakers · Casual:1d6uqxm":"Icebreakers · Casual:1yy0apw","Icebreakers · Casual:1o9inn5":"Icebreakers · Casual:1xz6gzy","Icebreakers · Casual:k5ovid":"Icebreakers · Casual:h9zb5x","Icebreakers · Casual:lejk1v":"Icebreakers · Casual:b7053h","Icebreakers · Casual:1jtaogy":"Icebreakers · Casual:9sqxr7","Icebreakers · Casual:zrx7h2":"Icebreakers · Casual:sbjcgu","Icebreakers · Casual:1yicdhp":"Icebreakers · Casual:1u1db60","Icebreakers · Casual:7yhtk6":"Icebreakers · Casual:1rglac0","Icebreakers · Casual:1gsxnb6":"Icebreakers · Casual:pfoerd","Icebreakers · Casual:de6gh9":"Icebreakers · Casual:1xaqyhl","Icebreakers · Casual:1r3yx6n":"Icebreakers · Casual:15sonxn","Icebreakers · Casual:14qr0tn":"Icebreakers · Casual:1l20nww","Icebreakers · Casual:1b35loe":"Icebreakers · Casual:1hp5jkw","Icebreakers · Casual:1fojtj4":"Icebreakers · Casual:1w3al4r","Icebreakers · Casual:15tfvyw":"Icebreakers · Casual:6y7pag","Icebreakers · Casual:9f7351":"Icebreakers · Casual:1whxz80","Icebreakers · Casual:21z9l0":"Icebreakers · Casual:1vthsfk","Icebreakers · Casual:csnbr3":"Icebreakers · Casual:1ui6n3y","Icebreakers · Casual:mdw9av":"Icebreakers · Casual:1nin7sp","Icebreakers · Casual:qbtud9":"Icebreakers · Casual:1wj8002","Icebreakers · Casual:1i8dp2z":"Icebreakers · Casual:1udkh5g","Icebreakers · Casual:1stpmah":"Icebreakers · Casual:1c8mdf6","Icebreakers · Casual:13qp9ww":"Icebreakers · Casual:6lhag0","Icebreakers · Casual:fav1m3":"Icebreakers · Casual:1n0w39v","Icebreakers · Casual:1k9qbis":"Icebreakers · Casual:1e9brqr","Icebreakers · Casual:mhxhgy":"Icebreakers · Casual:s6ru69","Icebreakers · Casual:16qh7ib":"Icebreakers · Casual:rsefru","Icebreakers · Casual:pgd8uh":"Icebreakers · Casual:b35mky","Icebreakers · Casual:1qpcbwe":"Icebreakers · Casual:11u4bnm","Icebreakers · Casual:vuch8b":"Icebreakers · Casual:g4ol6w","Icebreakers · Casual:1xfdbhf":"Icebreakers · Casual:rlm92u","Icebreakers · Casual:hvgkku":"Icebreakers · Casual:1ex85jg","Icebreakers · Casual:1inilxy":"Icebreakers · Casual:1b2m0ka","Icebreakers · Casual:17aani3":"Icebreakers · Casual:1f1pyw","Icebreakers · Getting Personal:lnn8s7":"Icebreakers · Getting Personal:1k8o6zy","Icebreakers · Getting Personal:1spmisy":"Icebreakers · Getting Personal:1u20i4a","Icebreakers · Getting Personal:1xnbyj":"Icebreakers · Getting Personal:e91gr7","Icebreakers · Getting Personal:60997u":"Icebreakers · Getting Personal:1m6u3ub","Icebreakers · Getting Personal:1jpjshc":"Icebreakers · Getting Personal:1myu7st","Icebreakers · Getting Personal:1y3rm3x":"Icebreakers · Getting Personal:5wj249","Icebreakers · Getting Personal:4159vk":"Icebreakers · Getting Personal:1ax1fn1","Icebreakers · Getting Personal:15lecol":"Icebreakers · Getting Personal:bh1zh7","Icebreakers · Getting Personal:181d76m":"Icebreakers · Getting Personal:8sglry","Icebreakers · Getting Personal:1ctre0z":"Icebreakers · Getting Personal:1vv01ek","Icebreakers · Getting Personal:1he7wc0":"Icebreakers · Getting Personal:7xhtga","Icebreakers · Getting Personal:kn4la4":"Icebreakers · Getting Personal:1ti6cc0","Icebreakers · Getting Personal:60hd1b":"Icebreakers · Getting Personal:1dvzprc","Icebreakers · Getting Personal:hwd2hi":"Icebreakers · Getting Personal:1gxkqh1","Icebreakers · Getting Personal:1mdq3o6":"Icebreakers · Getting Personal:ustnxv","Icebreakers · Getting Personal:ogcypo":"Icebreakers · Getting Personal:65pgzc","Icebreakers · Getting Personal:9qaxx1":"Icebreakers · Getting Personal:1vhek3v","Icebreakers · Getting Personal:1us8z2l":"Icebreakers · Getting Personal:f95r0v","Icebreakers · Getting Personal:1whj13o":"Icebreakers · Getting Personal:14lpja5","Icebreakers · Getting Personal:kmvp3w":"Icebreakers · Getting Personal:10c0o9m","Icebreakers · Getting Personal:qwzcqs":"Icebreakers · Getting Personal:1h07w66","Icebreakers · Getting Personal:10km9x7":"Icebreakers · Getting Personal:1631p6p","Icebreakers · Getting Personal:1vdnegm":"Icebreakers · Getting Personal:1nbr58g","Icebreakers · Getting Personal:1r76eix":"Icebreakers · Getting Personal:a7inw2","Icebreakers · Getting Personal:8wwwyt":"Icebreakers · Getting Personal:1kaimjo","Icebreakers · Getting Personal:ndci0g":"Icebreakers · Getting Personal:1ceche2","Icebreakers · Getting Personal:1n2jli9":"Icebreakers · Getting Personal:1adjzvr","Icebreakers · Getting Personal:1njg4ib":"Icebreakers · Getting Personal:1d4yk3c","Icebreakers · Getting Personal:h3oq87":"Icebreakers · Getting Personal:15w6mw6","Icebreakers · Getting Personal:11d2tja":"Icebreakers · Getting Personal:uuyatn","Icebreakers · Getting Personal:1nf11pg":"Icebreakers · Getting Personal:1hppegp","Icebreakers · Getting Personal:1qwrzfm":"Icebreakers · Getting Personal:101368a","Icebreakers · Getting Personal:g10d77":"Icebreakers · Getting Personal:knun4k","Icebreakers · Getting Personal:1qmzfsi":"Icebreakers · Getting Personal:1z091zw","Icebreakers · Getting Personal:1qf2dh7":"Icebreakers · Getting Personal:8b1zyx","Icebreakers · Getting Personal:12c26hm":"Icebreakers · Getting Personal:nf3twj","Icebreakers · Getting Personal:15gb614":"Icebreakers · Getting Personal:al3nw7","Icebreakers · Getting Personal:tamh05":"Icebreakers · Getting Personal:180d377","Icebreakers · Getting Personal:i10zuj":"Icebreakers · Getting Personal:prnvp8","Icebreakers · Getting Personal:16uo3v1":"Icebreakers · Getting Personal:1pjio17","Icebreakers · Getting Personal:i57qiq":"Icebreakers · Getting Personal:18c82vf","Icebreakers · Getting Personal:mjbrs3":"Icebreakers · Getting Personal:115ga7g","Icebreakers · Getting Personal:rhemzp":"Icebreakers · Getting Personal:1bqy6vm","Icebreakers · Getting Personal:1i8nwl5":"Icebreakers · Getting Personal:kd2g7w","Icebreakers · Getting Personal:des306":"Icebreakers · Getting Personal:k9non","Icebreakers · Getting Personal:i6t4ki":"Icebreakers · Getting Personal:1gthqyu","Icebreakers · Getting Personal:14e23tk":"Icebreakers · Getting Personal:5zpz6s","Icebreakers · Getting Personal:102xbew":"Icebreakers · Getting Personal:18ywrw1","Icebreakers · Getting Personal:12ycdwl":"Icebreakers · Getting Personal:1azhp4l","Icebreakers · Getting Personal:jmzqvp":"Icebreakers · Getting Personal:ym4x10","Icebreakers · Deep Connections:cq7wry":"Icebreakers · Deep Connections:1gfechq","Icebreakers · Deep Connections:1cowq4":"Icebreakers · Deep Connections:1amzcer","Icebreakers · Deep Connections:y1j7n8":"Icebreakers · Deep Connections:1r3unpq","Icebreakers · Deep Connections:1wov8ov":"Icebreakers · Deep Connections:k41xt","Icebreakers · Deep Connections:1hk47vw":"Icebreakers · Deep Connections:19yka4v","Icebreakers · Deep Connections:c56a57":"Icebreakers · Deep Connections:11evho6","Icebreakers · Deep Connections:4l5l1c":"Icebreakers · Deep Connections:1n1m95m","Icebreakers · Deep Connections:avsz0u":"Icebreakers · Deep Connections:1qgxwdi","Icebreakers · Deep Connections:iakzld":"Icebreakers · Deep Connections:1cutyyv","Icebreakers · Deep Connections:1xfmeqe":"Icebreakers · Deep Connections:1psw7gv","Icebreakers · Deep Connections:1mvtwci":"Icebreakers · Deep Connections:1czdzht","Icebreakers · Deep Connections:gmcc8g":"Icebreakers · Deep Connections:1vulvoq","Icebreakers · Deep Connections:6ux7j4":"Icebreakers · Deep Connections:qp93vn","Icebreakers · Deep Connections:1sfpwqq":"Icebreakers · Deep Connections:18w5ww7","Icebreakers · Deep Connections:baoleh":"Icebreakers · Deep Connections:1282yc0","Icebreakers · Deep Connections:1ag0wyk":"Icebreakers · Deep Connections:amp5yr","Icebreakers · Deep Connections:rw0tyg":"Icebreakers · Deep Connections:legt4v","Icebreakers · Deep Connections:9306tp":"Icebreakers · Deep Connections:1xqd3qu","Icebreakers · Deep Connections:10znhg0":"Icebreakers · Deep Connections:14du8cw","Icebreakers · Deep Connections:iwz3ht":"Icebreakers · Deep Connections:15q3vxp","Icebreakers · Deep Connections:1eozwmm":"Icebreakers · Deep Connections:15jrcbh","Icebreakers · Deep Connections:1k4qwbh":"Icebreakers · Deep Connections:17ozma8","Icebreakers · Deep Connections:1ss6xkn":"Icebreakers · Deep Connections:p0hv7w","Icebreakers · Deep Connections:1shgep6":"Icebreakers · Deep Connections:1ifmt5n","Icebreakers · Deep Connections:o0ya30":"Icebreakers · Deep Connections:1r8mkal","Icebreakers · Deep Connections:19dk8oh":"Icebreakers · Deep Connections:wv6wx3","Icebreakers · Deep Connections:16euonn":"Icebreakers · Deep Connections:10gtfsc","Icebreakers · Deep Connections:4wr2bp":"Icebreakers · Deep Connections:1me7j8e","Icebreakers · Deep Connections:1qumjfg":"Icebreakers · Deep Connections:15tw7pa","Icebreakers · Deep Connections:1lv6uz6":"Icebreakers · Deep Connections:ve8ny7","Icebreakers · Deep Connections:11xrbda":"Icebreakers · Deep Connections:1kwn2qy","Icebreakers · Deep Connections:y16spl":"Icebreakers · Deep Connections:3ztgd9","Icebreakers · Deep Connections:147vewl":"Icebreakers · Deep Connections:bhcc5h","Icebreakers · Deep Connections:stu05t":"Icebreakers · Deep Connections:16dlrxo","Icebreakers · Deep Connections:1o3tyq9":"Icebreakers · Deep Connections:1ey1fzx","Icebreakers · Deep Connections:1bqwfzb":"Icebreakers · Deep Connections:1ly78p3","Icebreakers · Deep Connections:3gr70i":"Icebreakers · Deep Connections:ijkioa","Icebreakers · Deep Connections:1dhm2m9":"Icebreakers · Deep Connections:1t80qia","Icebreakers · Deep Connections:1cgbtc9":"Icebreakers · Deep Connections:rwtogv","Icebreakers · Deep Connections:1e81jyf":"Icebreakers · Deep Connections:gmlo66","Icebreakers · Deep Connections:10b9jwo":"Icebreakers · Deep Connections:a1wavy","Icebreakers · Deep Connections:1h3mdlk":"Icebreakers · Deep Connections:1fv6bdq","Icebreakers · Deep Connections:gf7jvs":"Icebreakers · Deep Connections:1saaqfj","Icebreakers · Deep Connections:fs88t5":"Icebreakers · Deep Connections:t85el1","Icebreakers · Deep Connections:rc3fcz":"Icebreakers · Deep Connections:j61hxr","Icebreakers · Deep Connections:2x9go0":"Icebreakers · Deep Connections:1a3o6ku","Icebreakers · Deep Connections:1dtxx4u":"Icebreakers · Deep Connections:ky1due","Icebreakers · Deep Connections:mbph6p":"Icebreakers · Deep Connections:7aoknc","Icebreakers · Deep Connections:3o2jue":"Icebreakers · Deep Connections:av9wgc","Icebreakers · Deep Connections:vv4u7s":"Icebreakers · Deep Connections:19xlxcq","Icebreakers · Unfiltered:t4irrb":"Icebreakers · Unfiltered:ncwmu2","Icebreakers · Unfiltered:1fe63ds":"Icebreakers · Unfiltered:1i4khjt","Icebreakers · Unfiltered:10e2u7n":"Icebreakers · Unfiltered:10oub89","Icebreakers · Unfiltered:1696smt":"Icebreakers · Unfiltered:v341xu","Icebreakers · Unfiltered:1yh6krr":"Icebreakers · Unfiltered:1bc0xai","Icebreakers · Unfiltered:1rffaqz":"Icebreakers · Unfiltered:kgluhx","Icebreakers · Unfiltered:1pq7k0j":"Icebreakers · Unfiltered:1x8ps3","Icebreakers · Unfiltered:hc5k13":"Icebreakers · Unfiltered:1btl8tt","Icebreakers · Unfiltered:dtmjzc":"Icebreakers · Unfiltered:1v3c6qu","Icebreakers · Unfiltered:58iv7p":"Icebreakers · Unfiltered:co6r29","Icebreakers · Unfiltered:6grb8g":"Icebreakers · Unfiltered:9ui7k2","Icebreakers · Unfiltered:ixvole":"Icebreakers · Unfiltered:k48s3","Icebreakers · Unfiltered:1jl8ygu":"Icebreakers · Unfiltered:d0mjs5","Icebreakers · Unfiltered:1g51kxe":"Icebreakers · Unfiltered:16el4o2","Icebreakers · Unfiltered:ke9wlj":"Icebreakers · Unfiltered:1at3m9x","Icebreakers · Unfiltered:frpqhm":"Icebreakers · Unfiltered:unasr0","Icebreakers · Unfiltered:12xfwqe":"Icebreakers · Unfiltered:1b1b7si","Icebreakers · Unfiltered:qa6470":"Icebreakers · Unfiltered:g54q41","Icebreakers · Unfiltered:5ldz39":"Icebreakers · Unfiltered:744jo1","Icebreakers · Unfiltered:10b66ty":"Icebreakers · Unfiltered:domsc2","Icebreakers · Unfiltered:a48tfh":"Icebreakers · Unfiltered:1mta8tl","Icebreakers · Unfiltered:19ei8ss":"Icebreakers · Unfiltered:9axg20","Icebreakers · Unfiltered:1riuquv":"Icebreakers · Unfiltered:127a4s0","Icebreakers · Unfiltered:13d63go":"Icebreakers · Unfiltered:1gs1r1n","Icebreakers · Unfiltered:g4sk46":"Icebreakers · Unfiltered:1x3d4zx","Icebreakers · Unfiltered:iwfn2e":"Icebreakers · Unfiltered:1274e8k","Icebreakers · Unfiltered:11wlbpd":"Icebreakers · Unfiltered:1uthy26","Icebreakers · Unfiltered:1dfqs60":"Icebreakers · Unfiltered:73d8gn","Icebreakers · Unfiltered:rglxiw":"Icebreakers · Unfiltered:1p2m810","Icebreakers · Unfiltered:djjg2t":"Icebreakers · Unfiltered:i4nrzs","Icebreakers · Unfiltered:1uz9bgu":"Icebreakers · Unfiltered:16x54o6","Icebreakers · Unfiltered:1c4cj72":"Icebreakers · Unfiltered:m6zq5w","Icebreakers · Unfiltered:1v5kywv":"Icebreakers · Unfiltered:1tx6ctl","Icebreakers · Unfiltered:26tkbe":"Icebreakers · Unfiltered:nb296c","Icebreakers · Unfiltered:1c5tk9e":"Icebreakers · Unfiltered:ys2isy","Icebreakers · Unfiltered:ugpb6w":"Icebreakers · Unfiltered:1mk0mu0","Icebreakers · Unfiltered:ilql3p":"Icebreakers · Unfiltered:1gulk6w","Icebreakers · Unfiltered:e58o8r":"Icebreakers · Unfiltered:s7l2s7","Icebreakers · Unfiltered:1oom25q":"Icebreakers · Unfiltered:zys1ba","Icebreakers · Unfiltered:1kakf98":"Icebreakers · Unfiltered:23vw2a","Icebreakers · Unfiltered:16y4bn3":"Icebreakers · Unfiltered:1mreto4","Icebreakers · Unfiltered:jv1nqy":"Icebreakers · Unfiltered:br0o1v","Icebreakers · Unfiltered:xhtfwf":"Icebreakers · Unfiltered:1m93f0n","Icebreakers · Unfiltered:sceekm":"Icebreakers · Unfiltered:6luzao","Icebreakers · Unfiltered:1l9rq3y":"Icebreakers · Unfiltered:1wbz1fv","Icebreakers · Unfiltered:iznoog":"Icebreakers · Unfiltered:5vfik9","Icebreakers · Unfiltered:w2o6rv":"Icebreakers · Unfiltered:yxqno8","Icebreakers · Unfiltered:bjuef5":"Icebreakers · Unfiltered:pi7fns","Icebreakers · Unfiltered:1ej9m6o":"Icebreakers · Unfiltered:gr5oh8","Icebreakers · Unfiltered:5ole73":"Icebreakers · Unfiltered:sfabtk","Closer Connections:3ib0lf":"Closer Connections:1wra7b2","Closer Connections:57ch94":"Closer Connections:104veo","Closer Connections:rodtgc":"Closer Connections:1r5wgtx","Closer Connections:1yp3430":"Closer Connections:qh1j0o","Closer Connections:1yxi0kr":"Closer Connections:1dhj6i9","Closer Connections:15wux8x":"Closer Connections:121197r","Closer Connections:ucid8c":"Closer Connections:6svafm","Closer Connections:1tm9xqb":"Closer Connections:1e55adm","Closer Connections:oj2219":"Closer Connections:qj7rkt","Closer Connections:13fknpj":"Closer Connections:puuk4k","Closer Connections:1jmexpc":"Closer Connections:1hroow7","Closer Connections:91soj3":"Closer Connections:4wlcw4","Closer Connections:86agrr":"Closer Connections:1icxd8j","Closer Connections:1sxmurm":"Closer Connections:1x7srqr","Closer Connections:7pbob1":"Closer Connections:1bituty","Closer Connections:1u7eq49":"Closer Connections:1ul31i8","Closer Connections:1n1iap1":"Closer Connections:lqlr0q","Closer Connections:1lvif38":"Closer Connections:3957iy","Closer Connections:m5tb5d":"Closer Connections:1r2cef0","Closer Connections:1tgf99d":"Closer Connections:1ldhaea","Closer Connections:hktxer":"Closer Connections:ocrmhu","Closer Connections:ppnehl":"Closer Connections:14skdt2","Closer Connections:1i1n4ku":"Closer Connections:bw5agw","Closer Connections:88gw6o":"Closer Connections:17szsxu","Closer Connections:v3rmwm":"Closer Connections:qv3tgh","Closer Connections:12x40es":"Closer Connections:b9c3db","Closer Connections:egeghv":"Closer Connections:35m9h","Closer Connections:obrnc1":"Closer Connections:1j689cn","Closer Connections:p3pwzd":"Closer Connections:shiwno","Closer Connections:1c72w4e":"Closer Connections:adoya4","Closer Connections:1fz0sci":"Closer Connections:zgfxa9","Closer Connections:kqrro4":"Closer Connections:1egieo7","Closer Connections:13sjxk5":"Closer Connections:13j9kyv","Closer Connections:1b6j720":"Closer Connections:1lbjs28","Closer Connections:1ubjzgo":"Closer Connections:k7s88w","Closer Connections:ivaofc":"Closer Connections:erkab4"};
root.Spill={revisedIds,titles,levels,requiredPlayers,playerEligible,availableCards,icePacks,connectionPack,depthNames,conversationPlan,modes,consequences,presets,policy,preview,choicesForPenalty,rewardEnabled,applyCardOutcome,replaceOutcome,resolveOutcomes,reviseLastOutcome,initOutcomes,clone,shuffle,norm,catalog,pick,start,player,participants,turn,orderFrom,draw,finish,undo,setEffect,useWildcard,reportSlip,claimMission,voteResult,submit,pauseSession,resumeSession,endSession,timerStart,timerPause,timerResume,timerLeft};
})(typeof module!=='undefined'?module.exports:globalThis);
