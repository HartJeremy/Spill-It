/* Spill It 2 — deterministic state transitions, no DOM dependencies. */
((root)=>{
const titles={N:'Never Have I Ever',C:'Category',V:'Most Likely To',T:'Truth',D:'Duel',E:'Everyone',R:'Rule',G:'Power',X:'Random',B:'Fill the Blank',W:'Would You Rather',O:'Overrated / Underrated',A:'Debate Club',L:'Rank It',S:'Story Time',Q:'Know Me',M:'Mind Meld',H:'Finish the Story',F:'Five Second Rule',J:'Plot Twist',Y:'Two Truths and a Lie',I:'Odd One Out',Z:'Secret Mission'};
const levels={'Raw':'Deep','Spicy':'Spicy','Confessions':'Spicy','Couples':'Spicy','Unhinged':'Unfiltered','Chaos':'Party','Random':'Party','Plot Twist':'Party','Story Time':'Chill','Hot Takes':'Party','How Well Do You Know Me?':'Chill'};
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
   const min=['B','H','I','Y'].includes(type)?3:2;
   const level=levels[pack]||(['D','R','X','J','F','V','A'].includes(type)?'Party':'Chill');
   let hash=2166136261; for(const ch of key){hash=Math.imul(hash^ch.charCodeAt(0),16777619)}
   const scope=type==='R'&&text.startsWith('{p}:')?'player':type==='R'?'everyone':null;
   out.push({id:pack+':'+(hash>>>0).toString(36),pack,type,text,min,level,...(scope?{scope}:{})});
  });
 }
 return out;
}
function pick(deck,history,preferred,r=Math.random){
 let pool=deck.filter(c=>!preferred||c.pack===preferred);if(!pool.length)pool=deck;
 // Penalize recent mechanics, recent packs, and lexical overlap, rather than fixed alternation.
 const recent=history.slice(-7);
 const words=s=>new Set(norm(s).split(' ').filter(w=>w.length>3&&!['what','would','your','thing','someone','have','with','ever','from','name','most','here','something','that','were','about','could','which','their','everyone'].includes(w)));
 const score=c=>{
  let penalty=0; const a=words(c.text);
  recent.forEach((h,i)=>{
   const weight=(i+1)/recent.length;
   if(h.type===c.type)penalty+=3*weight;
   if(h.pack===c.pack)penalty+=2*weight;
   const b=words(h.text), overlap=[...a].filter(w=>b.has(w)).length;
   if(overlap>=2)penalty+=10*overlap/Math.max(1,Math.min(a.size,b.size))*weight;
  });return penalty+r()*2;
 };
 return pool.map(c=>[c,score(c)]).sort((a,b)=>a[1]-b[1])[0]?.[0];
}
function start(players,cards,settings){
 if(players.length<2||!cards.length)throw Error('Need two players and a playable deck.');
 if(new Set(players.map(p=>p.name.toLowerCase().trim())).size!==players.length)throw Error('Player names must be unique.');
 if(new Set(players.map(p=>p.id)).size!==players.length)throw Error('Player IDs must be unique.');
 return {version:2,players:clone(players),order:players.map(p=>p.id),cards:clone(cards),used:[],history:[],rules:[],lastSlip:null,scores:Object.fromEntries(players.map(p=>[p.id,0])),index:0,direction:1,played:0,skipped:0,settings:clone(settings),missions:{},current:null,finished:false,preferred:null,pendingNext:null,joint:{},passes:{},undo:[]};
}
function player(s,id){return s.players.find(p=>p.id===id)}
function participants(s){return s.order.map(id=>player(s,id))}
function turn(s){return s.order[s.index]}
function orderFrom(s,id){const start=s.order.indexOf(id),len=s.order.length;if(start<0)return [...s.order];return Array.from({length:len},(_,i)=>s.order[(start+i*(s.direction===-1?-1:1)+len)%len])}
function snapshot(s){const {cards,players,settings,undo,...rest}=s;return clone(rest)}
function checkpoint(s){const copy=snapshot(s);s.undo.push(copy);if(s.undo.length>20)s.undo.shift()}
function draw(s,r=Math.random){
 if(s.current||s.finished)return s.current;
 if((s.settings.limit&&s.played>=s.settings.limit)||s.used.length>=s.cards.length){s.finished=true;return null}
 let eligible=s.cards.filter(c=>!s.used.includes(c.id));
 const pool=s.preferred?eligible.filter(c=>c.pack===s.preferred):eligible;
 const unseen=pool.filter(c=>!(s.settings.recent||[]).includes(c.id));
 const c=pick(unseen.length?unseen:eligible,s.history,s.preferred,r);
 if(!c){s.finished=true;return null}
 s.preferred=null;const p=turn(s),q=shuffle(s.order.filter(id=>id!==p),r)[0];
 s.used.push(c.id);
 const text=(c.type==='R'?c.text.replace(/^(?:Everyone|\{p\}):\s*/, ''):c.text).replace(/\{p\}/g,player(s,p).name).replace(/\{q\}/g,player(s,q).name);
 const partners=s.joint[p]? [s.joint[p]]:[];
 
 s.current={...c,p,q,text,partners:['T','S'].includes(c.type)?partners:[],stage:'prompt',entries:{},voters:[],choice:null,deadline:null,remaining:null,result:null};
 return s.current;
}
function finish(s,{skip=false,winners=[],rule=false,mission=false}={}){
 if(!s.current||s.finished)return;
 checkpoint(s); const c=s.current;
 s.history.push({id:c.id,type:c.type,pack:c.pack,text:c.text});
 if(skip){s.skipped++}else{
   s.played++;
   if(c.partners?.length&&['T','S'].includes(c.type))delete s.joint[c.p];
   if(s.settings.mode==='points')for(const id of new Set(winners)){if(id in s.scores)s.scores[id]++}
   if(rule){
     const target=c.scope==='player'?c.p:null;
     s.rules=s.rules.filter(x=>(x.target??null)!==target);
     s.rules.push({id:c.id,text:c.text,target});
   }
   s.missions??={};
   if(s.missions[c.p])delete s.missions[c.p];
   if(mission)s.missions[c.p]={text:c.text};
   if(s.pendingNext!==null){s.index=s.order.indexOf(s.pendingNext);s.pendingNext=null}
   else s.index=(s.order.indexOf(c.p)+s.direction+s.order.length)%s.order.length;
 }
 s.current=null;draw(s);
}
function undo(s){if(!s.undo.length)return s;const prev=s.undo.pop();return {...prev,cards:s.cards,players:s.players,settings:s.settings,undo:s.undo}}
function setEffect(s,action,target){
 const c=s.current;if(!c||c.type!=='J')return false;
 if(['next','swap','joint','bonus'].includes(action)&&!s.order.includes(target))return false;
 if(['swap','joint'].includes(action)&&target===c.p)return false;
 if(action==='pack'&&!s.cards.some(x=>x.pack===target&&!s.used.includes(x.id)))return false;
 // Effects are checkpointed before mutation; finish suppresses its duplicate checkpoint.
 const before=snapshot(s);
 switch(action){
 case 'reverse':s.direction*=-1;break;
 case 'next':s.pendingNext=target;break;
 case 'swap':{const a=s.order.indexOf(c.p),b=s.order.indexOf(target);[s.order[a],s.order[b]]=[s.order[b],s.order[a]];break}
 case 'joint':s.joint[c.p]=target;break;
 case 'pass':s.passes[c.p]=(s.passes[c.p]||0)+1;break;
 case 'pack':s.preferred=target;break;
 case 'bonus':if(s.settings.mode==='points')s.scores[target]++;break;
 case 'kindness':break;
 default:return false;
 }
 finish(s);s.undo[s.undo.length-1]=before;return true;
}
function useWildcard(s,pack){const c=s.current;if(!c||!(s.passes[c.p]>0)||!s.cards.some(x=>x.pack===pack&&!s.used.includes(x.id)))return false;const before=snapshot(s);s.passes[c.p]--;s.preferred=pack;finish(s,{skip:true});s.undo[s.undo.length-1]=before;return true}
function reportSlip(s,ruleId,playerId){
 const rule=s.rules.find(r=>r.id===ruleId);
 if(!rule||!s.order.includes(playerId)||(rule.target!=null&&rule.target!==playerId))return false;
 checkpoint(s);s.rules=s.rules.filter(r=>r.id!==ruleId);s.lastSlip={playerId,sips:2,rule:rule.text};return true;
}
function claimMission(s,id){if(!s.missions?.[id])return false;delete s.missions[id];if(s.settings.mode==='points')s.scores[id]++;return true}
function voteResult(entries){const counts={};for(const v of Object.values(entries))if(v!=='— passed —')counts[v]=(counts[v]||0)+1;const max=Math.max(0,...Object.values(counts));return {counts,winners:Object.keys(counts).filter(k=>counts[k]===max)}}
function submit(s,id,value){const c=s.current;if(!c||!s.order.includes(id)||Object.hasOwn(c.entries,id)||typeof value!=='string'||!value.trim())return false;c.entries[id]=value.trim().slice(0,300);return true}
function timerStart(c,seconds,now=Date.now()){c.deadline=now+seconds*1000;c.remaining=null}
function timerPause(c,now=Date.now()){if(c.deadline!==null){c.remaining=Math.max(0,c.deadline-now);c.deadline=null}}
function timerResume(c,now=Date.now()){if(c.remaining!==null){c.deadline=now+c.remaining;c.remaining=null}}
function timerLeft(c,now=Date.now()){return c.deadline!==null?Math.max(0,Math.ceil((c.deadline-now)/1000)):c.remaining!==null?Math.ceil(c.remaining/1000):null}
root.Spill={titles,levels,clone,shuffle,norm,catalog,pick,start,player,participants,turn,orderFrom,draw,finish,undo,setEffect,useWildcard,reportSlip,claimMission,voteResult,submit,timerStart,timerPause,timerResume,timerLeft};
})(typeof module!=='undefined'?module.exports:globalThis);
