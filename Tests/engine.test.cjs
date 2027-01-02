const assert=require('node:assert/strict'),vm=require('vm'),fs=require('fs'),path=require('path');
const ctx={};vm.createContext(ctx);for(const f of ['cards.js','new-packs.js','improv-cards.js','engine.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx);
const E=ctx.Spill,cards=vm.runInContext('Spill.catalog(P)',ctx);
const players=[{id:'a',name:'A'},{id:'b',name:'B'},{id:'c',name:'C'}];
const settings={limit:0,mode:'points'};
const mk=(cards,opts=settings)=>E.start(players,cards,opts);
function card(type,text='Test prompt',pack='Test'){return {id:type+text,type,pack,text,min:2,level:'Party'}}
let tests=0;function test(n,f){f();tests++;console.log('PASS',n)}
test('catalog: 33 packs, all cards have stable unique IDs and supported types',()=>{assert.equal(new Set(cards.map(c=>c.pack)).size,33);assert.equal(new Set(cards.map(c=>c.id)).size,cards.length);assert.equal(cards.length,1292);assert.ok(cards.every(c=>E.titles[c.type]&&c.text.length>=5));assert.equal(new Set(cards.map(c=>E.norm(c.text.replace(/\{[pq]\}/g,'')))).size,cards.length)});
test('geographic expansion has three 40-card packs and no retired regional pack',()=>{
for(const pack of ['Around the USA','Around the World','Travel & Adventure'])assert.equal(cards.filter(c=>c.pack===pack).length,40);
assert.ok(!cards.some(c=>c.pack==='New England'));
});
test('all cards draw without duplicates or undefined names; exhausts once',()=>{let s=mk(cards);E.draw(s);while(!s.finished){assert.ok(s.current);assert.ok(!s.current.text.includes('undefined'));assert.notEqual(s.current.p,s.current.q);E.finish(s)}assert.equal(s.played,cards.length);assert.equal(new Set(s.used).size,cards.length)});
test('limit stops at 30 completed, skip does not consume round or advance player',()=>{let s=mk(cards,{limit:30,mode:'casual'});E.draw(s);let p=s.current.p,id=s.current.id;E.finish(s,{skip:true});assert.equal(s.current.p,p);assert.notEqual(s.current.id,id);assert.equal(s.played,0);while(!s.finished)E.finish(s);assert.equal(s.played,30);assert.equal(s.skipped,1)});
test('under-sized deck ends without refilling',()=>{let s=mk([card('T')],{limit:60,mode:'casual'});E.draw(s);E.finish(s);assert.equal(s.finished,true);assert.equal(s.played,1)});
test('reject duplicate player names',()=>assert.throws(()=>E.start([{id:'a',name:'Joe'},{id:'b',name:'joe'}],cards,settings)));
test('every rule has an explicit scope',()=>{const rules=cards.filter(c=>c.type==='R');assert.equal(rules.length,21);assert.ok(rules.every(c=>['everyone','player'].includes(c.scope)));assert.ok(rules.some(c=>c.scope==='player'));assert.ok(rules.some(c=>c.scope==='everyone'))});
test('rule persists until first slip, then ends exactly once',()=>{let s=mk([card('R'),...Array.from({length:9},(_,i)=>card('T','t'+i))]);s.current={...s.cards[0],scope:'everyone',p:'a',q:'b'};s.used=[s.current.id];const id=s.current.id;E.finish(s,{rule:true});E.finish(s,{skip:true});for(let i=0;i<7;i++)E.finish(s);assert.equal(s.rules.length,1);assert.equal(E.reportSlip(s,id,'b'),true);assert.equal(s.rules.length,0);assert.equal(s.lastSlip.playerId,'b');assert.equal(s.pendingOutcomes[0].key,'point2');E.resolveOutcomes(s);assert.equal(s.scores.b,-2);assert.equal(E.reportSlip(s,id,'c'),false);s=E.undo(s);assert.equal(s.rules.length,1)});
test('one group rule and one per player; new rule replaces only matching scope',()=>{let s=mk(Array.from({length:8},(_,i)=>card('T','t'+i)));function activate(id,scope,p){s.current={id,type:'R',scope,p,q:'b',text:id,pack:'Test'};E.finish(s,{rule:true})}activate('group1','everyone','a');activate('personal1','player','a');activate('personal2','player','b');activate('group2','everyone','c');assert.equal(s.rules.length,3);assert.ok(!s.rules.some(r=>r.id==='group1'));assert.ok(s.rules.some(r=>r.id==='group2'));activate('personal3','player','a');assert.equal(s.rules.length,3);assert.ok(!s.rules.some(r=>r.id==='personal1'));assert.equal(E.reportSlip(s,'personal3','b'),false);assert.equal(E.reportSlip(s,'personal3','a'),true);assert.equal(s.rules.length,2)});
test('private answers resist overwrite and tally ties',()=>{let s=mk([card('V')]);E.draw(s);assert.equal(E.submit(s,'a','b'),true);assert.equal(E.submit(s,'a','c'),false);assert.equal(E.submit(s,'b','c'),true);assert.equal(E.voteResult(s.current.entries).winners.length,2)});
test('timers pause, resume, expire correctly',()=>{let c={deadline:null,remaining:null};E.timerStart(c,5,1000);assert.equal(E.timerLeft(c,2000),4);E.timerPause(c,3000);assert.equal(E.timerLeft(c,10000),3);E.timerResume(c,10000);assert.equal(E.timerLeft(c,13000),0)});
test('reverse + undo restores prior state including original turn direction',()=>{let s=mk([card('J'),card('T')]);s.current={...s.cards[0],p:'a',q:'b'};s.used=[s.current.id];assert.ok(E.setEffect(s,'reverse'));assert.equal(s.current.p,'c');assert.equal(s.direction,-1);s=E.undo(s);assert.equal(s.direction,1);assert.equal(s.current.type,'J');assert.equal(s.played,0)});
test('choose next player, pack, and swap turn order',()=>{for(const [action,target] of [['next','c'],['pack','Other'],['swap','b']]){let s=mk([card('J'),card('T','a','Other'),card('T','b','Test')]);s.current={...s.cards[0],p:'a',q:'b'};s.used=[s.current.id];assert.ok(E.setEffect(s,action,target));if(action==='next')assert.equal(s.current.p,'c');if(action==='pack')assert.equal(s.current.pack,'Other');if(action==='swap')assert.equal(s.order[0],'b')}});
test('points awarded once per winner, undo restores points',()=>{let s=mk([card('D'),card('T')]);s.current={...s.cards[0],p:'a',q:'b'};s.used=[s.current.id];E.finish(s,{winners:['a','a','b']});assert.equal(s.scores.a,1);assert.equal(s.scores.b,1);s=E.undo(s);assert.equal(s.scores.a,0);assert.equal(s.played,0)});
test('session state JSON roundtrip and continuing game',()=>{let s=mk(cards);E.draw(s);E.finish(s);s=JSON.parse(JSON.stringify(s));let id=s.current.id;E.finish(s);assert.notEqual(s.current.id,id);assert.equal(s.played,2)});
test('balancing prefers novel mechanic and pack over repeats',()=>{let history=[card('T','same long prompt','Same'),card('T','same long prompt','Same')];let chosen=E.pick([card('T','same long prompt','Same'),card('D','novel option','Other')],history,null,()=>0.1);assert.equal(chosen.type,'D')});
test('rotating group order follows reverse direction around current player',()=>{let s=mk(cards);assert.deepEqual(Array.from(E.orderFrom(s,'b')),['b','c','a']);s.direction=-1;assert.deepEqual(Array.from(E.orderFrom(s,'b')),['b','a','c'])});
test('wildcard use and undo restore token and preferred pack',()=>{let s=mk([card('T','one','One'),card('T','two','Two'),card('T','three','Three')]);s.current={...s.cards[0],p:'a',q:'b'};s.used=[s.current.id];s.passes.a=1;assert.ok(E.useWildcard(s,'Two'));assert.equal(s.current.pack,'Two');assert.equal(s.passes.a,0);s=E.undo(s);assert.equal(s.passes.a,1);assert.equal(s.current.pack,'One')});
test('joint answer challenge is retained on skip, consumed on completion',()=>{let s=mk([card('T','one'),card('S','two'),card('T','three')]);s.joint.a='b';E.draw(s);assert.equal(s.current.partners[0],'b');E.finish(s,{skip:true});assert.equal(s.joint.a,'b');assert.equal(s.current.partners[0],'b');E.finish(s);assert.equal(s.joint.a,undefined)});
test('five mode defaults, editable overrides and casual lock',()=>{
 const expected={classic:['sip1','sip2'],dare:['dare','group'],points:['point1','point2'],random:['randomMinor','randomMajor'],casual:['none','none']};
 for(const [mode,[minor,major]] of Object.entries(expected)){assert.equal(E.policy({mode},'minor'),minor);assert.equal(E.policy({mode},'major'),major)}
 assert.equal(E.policy({mode:'classic',penalties:{minor:'joke'}},'minor'),'joke');assert.equal(E.policy({mode:'casual',penalties:{minor:'sip1'}},'minor'),'none');assert.equal(E.policy({mode:'classic',penalties:{minor:'sip2'}},'minor'),'sip1');
});
test('all 22 mechanic policies have previews and appropriate event mapping',()=>{
 const examples={N:{affected:['b']},C:{failed:['b'],winners:['a']},V:{affected:['b']},T:{},D:{winners:['a']},E:{},R:{},X:{failed:['b']},B:{winners:['a']},W:{},O:{},A:{winners:['a']},L:{},S:{},Q:{winners:['a']},M:{winners:['a','b']},H:{},F:{failed:['b']},J:{winners:['a']},Y:{winners:['a']},I:{winners:['a']},Z:{}};
 const penaltyTypes=new Set(['N','C','V','D','X','F']);const rewardTypes=new Set(['C','D','B','A','Q','M','J','Y','I']);
 for(const [type,result] of Object.entries(examples)){const c={...card(type),p:'a',q:'b'};let s=mk([c],{limit:0,mode:'classic'});s.current=c;assert.ok(E.preview(c,s.settings).length);E.finish(s,result);assert.equal(s.pendingOutcomes.length,penaltyTypes.has(type)?1:0,type);assert.equal(s.scores.a,rewardTypes.has(type)?1:0,type)}
 assert.equal(Object.keys(examples).length,22)
});
test('penalties can be replaced or declined; points apply exactly once, undo restores',()=>{
 let s=mk([card('F')],{limit:0,mode:'points'});E.draw(s);let id=s.current.p;E.finish(s,{failed:[id]});assert.equal(s.pendingOutcomes[0].key,'point1');assert.equal(s.scores[id],0);const ev=s.pendingOutcomes[0];assert.equal(E.replaceOutcome(s,ev.id,'sip2'),false);assert.equal(E.replaceOutcome(s,ev.id,'none'),true);assert.ok(E.resolveOutcomes(s));assert.equal(s.scores[id],0);assert.equal(E.resolveOutcomes(s),false);s=E.undo(s);E.finish(s,{failed:[id]});assert.ok(E.resolveOutcomes(s));assert.equal(s.scores[id],-1);s=E.undo(s);assert.equal(s.scores[id],0)
});
test('ties, passes, skips and casual do not generate penalties or scores',()=>{
 for(const [type,opts] of [['D',{winners:[]}],['V',{affected:['a','b']}],['F',{}],['F',{skip:true,failed:['a']}],['M',{}]]){let s=mk([card(type)],{limit:0,mode:'classic'});E.draw(s);E.finish(s,opts);assert.equal(s.pendingOutcomes.length,0)}
 let s=mk([card('D')],{limit:0,mode:'casual'});E.draw(s);E.finish(s,{winners:[s.current.p]});assert.equal(s.pendingOutcomes.length,0);assert.ok(Object.values(s.scores).every(x=>x===0))
});
test('shield cancels once, applies to rule slips too and is restored by undo',()=>{
 let s=mk([card('F','one'),card('F','two')],{limit:0,mode:'classic'});E.draw(s);let id=s.current.p;s.shields[id]=1;E.finish(s,{failed:[id]});assert.equal(s.pendingOutcomes.length,0);assert.equal(s.shields[id],undefined);s=E.undo(s);assert.equal(s.shields[id],1);s.rules=[{id:'r',target:id,text:'No names'}];assert.equal(E.reportSlip(s,'r',id),true);assert.equal(s.rules.length,0);assert.equal(s.pendingOutcomes.length,0);assert.equal(s.shields[id],undefined)
});
test('random outcomes use only safe non-drinking pool and persist',()=>{
 for(const kind of ['minor','major']){let s=mk([card('F')],{limit:0,mode:'random'});E.draw(s);if(kind==='minor')E.finish(s,{failed:[s.current.p]});else{s.rules=[{id:'r',target:null,text:'Rule'}];E.reportSlip(s,'r','b')}let key=s.pendingOutcomes[0].key;assert.ok(['joke','impression','question','compliment','slogan','dare','group'].includes(key));s=JSON.parse(JSON.stringify(s));assert.equal(s.pendingOutcomes[0].key,key)}
});
test('mission reward is one-time and undoable',()=>{let s=mk([card('Z'),card('T')],{limit:0,mode:'classic'});E.draw(s);s.missions.a={text:'Hidden'};assert.ok(E.claimMission(s,'a'));assert.equal(s.scores.a,1);assert.equal(E.claimMission(s,'a'),false);s=E.undo(s);assert.equal(s.scores.a,0);assert.ok(s.missions.a)});
test('pause and reload preserve card, player, progress and timer; resume restores remaining time',()=>{
 let s=mk([card('F'),card('T')]);E.draw(s);const id=s.current.id,p=s.current.p;
 E.timerStart(s.current,5,1000);assert.ok(E.pauseSession(s,3000));assert.equal(s.current.deadline,null);assert.equal(s.current.remaining,3000);assert.equal(E.pauseSession(s,4000),false);
 E.finish(s);assert.equal(s.played,0);s=JSON.parse(JSON.stringify(s));assert.ok(E.resumeSession(s,20000));assert.equal(s.current.id,id);assert.equal(s.current.p,p);assert.equal(s.current.deadline,23000);
 assert.equal(E.timerLeft(s.current,21000),2);assert.equal(E.resumeSession(s,22000),false);
});
test('manual timer pause remains paused across game pause/resume',()=>{
 let s=mk([card('F')]);E.draw(s);E.timerStart(s.current,5,1000);E.timerPause(s.current,2000);E.pauseSession(s,3000);assert.equal(s.resumeTimer,false);E.resumeSession(s,5000);assert.equal(s.current.remaining,4000);assert.equal(s.current.deadline,null);
});
test('end early leaves completed scores intact, drops unfinished card, locks session',()=>{
 let s=mk([card('T'),card('T','t2'),card('T','t3')]);E.draw(s);E.finish(s);s.scores.a=3;E.pauseSession(s);assert.ok(E.endSession(s));assert.equal(s.finished,true);assert.equal(s.endedEarly,true);assert.equal(s.played,1);assert.equal(s.skipped,0);assert.equal(s.current,null);assert.equal(s.scores.a,3);assert.equal(E.draw(s),null);assert.equal(E.undo(s),s);assert.equal(E.endSession(s),false);
});
test('end while a tracked consequence is pending does not impose unconfirmed points',()=>{
 let s=mk([card('D'),card('T')],{mode:'points',limit:0});s.current={...s.cards[0],p:'a',q:'b'};s.used=[s.current.id];E.finish(s,{winners:['a']});assert.equal(s.pendingOutcomes.length,1);assert.ok(E.pauseSession(s));assert.equal(E.resolveOutcomes(s),false);assert.ok(E.endSession(s));assert.equal(s.scores.a,1);assert.equal(s.scores.b,0);assert.equal(s.unconfirmedDiscarded,1);assert.equal(s.pendingOutcomes.length,0);
});
test('new group conversation packs have exact card counts and distinct tiers',()=>{
 for(let i=0;i<4;i++){const pack=cards.filter(c=>c.pack===E.icePacks[i]);assert.equal(pack.length,50);assert.ok(pack.every(c=>c.type==='E'&&c.depth===i+1&&c.min===2))}
 const connections=cards.filter(c=>c.pack===E.connectionPack);assert.equal(connections.length,36);for(let d=1;d<=3;d++)assert.equal(connections.filter(c=>c.depth===d).length,12)
});
test('18-question Closer Connections session advances through three six-question phases',()=>{
 const deck=cards.filter(c=>c.pack===E.connectionPack);let s=mk(deck,{limit:18,mode:'casual',format:'connection'});const depths=[];E.draw(s);while(!s.finished){depths.push(s.current.depth);E.finish(s)}assert.deepEqual(depths,[...Array(6).fill(1),...Array(6).fill(2),...Array(6).fill(3)]);
});
test('full connection session plays all 36 without repeating, icebreaker progression respects availability',()=>{
 const deck=cards.filter(c=>c.pack===E.connectionPack);let s=mk(deck,{limit:36,mode:'casual',format:'connection'});E.draw(s);const ids=[];while(!s.finished){ids.push(s.current.id);E.finish(s)}assert.equal(new Set(ids).size,36);
 s=mk(cards.filter(c=>E.icePacks.includes(c.pack)&&c.depth<=2),{limit:14,mode:'casual',format:'icebreakers'});E.draw(s);const depths=[];while(!s.finished){depths.push(s.current.depth);E.finish(s)}assert.ok(depths.every(d=>d<=2));assert.equal(depths[0],1);assert.equal(depths.at(-1),2);
});
test('conversation cards have no automatic penalty; only explicitly opted-in alternatives are recorded',()=>{
 let s=mk(cards.filter(c=>c.pack===E.icePacks[0]).slice(0,3),{mode:'points',limit:0,format:'icebreakers'});E.draw(s);E.finish(s);assert.equal(s.pendingOutcomes.length,0);E.finish(s,{affected:['b']});assert.equal(s.pendingOutcomes.length,1);assert.equal(s.pendingOutcomes[0].playerId,'b');E.resolveOutcomes(s);assert.equal(s.scores.b,-1)
});
test('capacity-aware conversation plan never asks for unavailable cards',()=>{
 const deck=[...cards.filter(c=>c.depth===1).slice(0,20),...cards.filter(c=>c.depth===2).slice(0,1),...cards.filter(c=>c.depth===3).slice(0,2)];
 const plan=E.conversationPlan(deck,18,'connection');assert.equal(plan.reduce((n,p)=>n+p.count,0),18);assert.ok(plan.find(p=>p.depth===2).count<=1);assert.ok(plan.find(p=>p.depth===3).count<=2);
 let s=mk(deck,{limit:18,mode:'casual',format:'connection'});E.draw(s);let depths=[];while(!s.finished){depths.push(s.current.depth);E.finish(s)}assert.equal(s.played,18);assert.ok(depths.every((d,i)=>i===0||d>=depths[i-1]));
});
test('skipped tiers advance without backtracking',()=>{
 const deck=cards.filter(c=>c.pack===E.connectionPack);let s=mk(deck,{limit:18,mode:'casual',format:'connection'});E.draw(s);const depths=[];while(!s.finished){depths.push(s.current.depth);E.finish(s,{skip:s.current.depth===1})}assert.equal(s.skipped,12);assert.equal(s.played,18);assert.ok(depths.every((d,i)=>i===0||d>=depths[i-1]));
});
test('Mixed uses one conversation then two party cards when available',()=>{
 let deck=[...cards.filter(c=>c.depth&&c.depth<=2),...cards.filter(c=>!c.depth&&c.pack==='Warmup')];let s=mk(deck,{limit:30,mode:'casual',format:'mixed'});E.draw(s);let kinds=[];while(!s.finished){kinds.push(Boolean(s.current.depth));E.finish(s)}assert.equal(kinds.length,30);assert.ok(kinds.every((x,i)=>x===(i%3===0)));assert.equal(s.history[0].depth,1)
});
test('Mixed honors explicitly requested wildcard pack',()=>{
 let s=mk([card('J','Choose next pack','Plot Twist'),...cards.filter(c=>c.pack===E.icePacks[0]).slice(0,5),...cards.filter(c=>c.pack==='Food').slice(0,5)],{limit:10,mode:'casual',format:'mixed'});s.current={...s.cards[0],p:'a',q:'b'};s.used=[s.current.id];assert.ok(E.setEffect(s,'pack',E.icePacks[0]));assert.equal(s.current.pack,E.icePacks[0])
});
test('all historical IDs resolve directly to valid final catalog cards',()=>{const ids=new Set(cards.map(c=>c.id));assert.equal(Object.keys(E.revisedIds).length,365);assert.ok(Object.entries(E.revisedIds).every(([old,id])=>old!==id&&ids.has(id)&&!E.revisedIds[id]));const previous=JSON.parse(fs.readFileSync(path.join(__dirname,'../audit/catalog-before.json')));for(let i=0;i<previous.length;i++){const old=previous[i];if(old.id!==cards[i].id)assert.equal(E.revisedIds[old.id],cards[i].id)}}); 
test('editorial update preserves all 996 other cards, five conversation pack sizes, and phase order',()=>{const before=JSON.parse(fs.readFileSync(path.join(__dirname,'../audit/catalog-before.json')));assert.equal(JSON.stringify(cards.slice(0,996).map(({min,...c})=>c)),JSON.stringify(before.slice(0,996).map(({min,...c})=>c)));assert.equal(cards.slice(996,1232).length,236);for(let i=996;i<1232;i++){assert.equal(cards[i].pack,before[i].pack);assert.equal(cards[i].depth,before[i].depth);assert.equal(cards[i].type,'E');assert.ok(cards[i].text.length<=160)}});
test('Improv Night adds 60 original cards without modifying any v2.6.6 catalog row',()=>{
 const base=JSON.parse(fs.readFileSync(path.join(__dirname,'../audit/catalog-after.json')));
 assert.equal(JSON.stringify(cards.slice(0,1232).map(({min,...c})=>c)),JSON.stringify(base.map(({min,...c})=>c)));
 const improv=cards.filter(c=>c.pack==='Improv Night');
 assert.equal(improv.length,60);
 for(const tier of ['Warm-Up','Scene Work','Unscripted'])assert.equal(improv.filter(c=>c.improv.tier===tier).length,20);
 for(const style of ['Character','Duo Scenes','Yes, And','Guessing','Dialogue Games','Improv Duels'])assert.equal(improv.filter(c=>c.improv.style===style).length,10);
 assert.ok(improv.every(c=>c.improv.rules&&c.improv.success&&c.improv.failure&&c.type===(c.improv.kind==='duel'?'D':'X')&&c.min>=2));
 assert.equal(new Set(improv.map(c=>E.norm(c.improv.rules))).size,60);
});
test('Improv solo format opens with two warmups, separates styles, and exhausts only eligible cards',()=>{
 const improv=cards.filter(c=>c.improv),s=E.start(players.slice(0,2),improv,{limit:0,mode:'casual',format:'improv'});
 assert.equal(s.cards.length,60);assert.ok(s.cards.every(c=>c.min===2));
 E.draw(s,()=>0.37);assert.equal(s.current.improv.tier,'Warm-Up');const first=s.current.improv.style;
 E.finish(s);assert.equal(s.current.improv.tier,'Warm-Up');assert.notEqual(s.current.improv.style,first);
 while(!s.finished)E.finish(s);assert.equal(s.played,60);assert.equal(new Set(s.used).size,60);
 const hard=improv.filter(c=>c.improv.tier==='Unscripted'),hardSession=E.start(players,hard,{limit:0,format:'improv',mode:'points'});
 E.draw(hardSession);assert.equal(hardSession.current.improv.tier,'Unscripted');
});
test('Improv outcomes are neutral for group/pair, scoped for solo, and fair for duels in every mode',()=>{
 const i=cards.filter(c=>c.improv);
 for(const mode of Object.keys(E.modes))for(const kind of ['personal','pair','group','duel']){
  const c=i.find(c=>c.improv.kind===kind),s=E.start(players,[c],{mode,flow:'quick',limit:0});
  E.draw(s,()=>0.4);
  const p=s.current.p,q=s.current.q,other=s.order.find(id=>id!==p&&id!==q);
  if(kind==='personal'){
    E.finish(s,{winners:[p,other],failed:[q]});assert.equal(s.scores[p],mode==='casual'?0:1);assert.equal(s.scores[other],0);assert.equal(s.pendingOutcomes.length,0);
  }else if(kind==='duel'){
    E.finish(s,{winners:[p,other]});assert.equal(s.scores[p],mode==='casual'?0:1);assert.equal(s.pendingOutcomes.length,mode==='casual'?0:1);if(mode!=='casual')assert.equal(s.pendingOutcomes[0].playerId,q);
  }else{
    E.finish(s,{winners:[p,q],failed:[p],challengeResult:'not-completed'});assert.ok(Object.values(s.scores).every(v=>v===0));assert.equal(s.pendingOutcomes.length,0);assert.equal(s.history[0].challengeResult,'not-completed');
  }
 }
});
test('All 60 revised improv cards preserve their v2.6.7 IDs and are eligible for two players',()=>{
 const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,'../audit/improv-baseline.json')));
 const current=cards.filter(c=>c.improv);
 assert.deepEqual(Array.from(current,c=>c.id),baseline.map(c=>c.id));
 assert.ok(current.every(c=>c.min===2&&c.improv.min===2));
 assert.ok(current.filter(c=>c.improv.style==='Yes, And').every(c=>c.improv.seconds===0));
});
test('Full-deck improv play for 2, 3, 4, 6 and 8 players: no repeated cards, balanced co-performer selection and non-repeating styles while alternatives exist',()=>{
 for(const n of [2,3,4,6,8]){
  const group=Array.from({length:n},(_,i)=>({id:'g'+i,name:'Player '+(i+1)}));
  const s=E.start(group,cards.filter(c=>c.improv),{format:'improv',mode:'casual',limit:0});
  E.draw(s);
  let priorStyle;
  while(!s.finished){
   const c=s.current;assert.ok(c&&c.improv&&c.min===2);
   assert.equal(c.p,group[s.played%n].id);assert.notEqual(c.p,c.q);assert.ok(group.some(p=>p.id===c.p)&&group.some(p=>p.id===c.q));
   let alternatives=s.cards.filter(x=>!s.used.includes(x.id)&&x.improv.style!==priorStyle);
   if(s.played<2)alternatives=alternatives.filter(x=>x.improv.tier==='Warm-Up');
   if(alternatives.length&&priorStyle)assert.notEqual(c.improv.style,priorStyle);
   if(['pair','duel'].includes(c.improv.kind)){
    const appearance=id=>s.history.filter(h=>!h.skipped&&(h.improvLead===id||h.improvPartner===id)).length;
    const minimum=Math.min(...s.order.filter(id=>id!==c.p).map(appearance));assert.equal(appearance(c.q),minimum);
   }
   priorStyle=c.improv.style;E.finish(s);
  }
  assert.equal(s.played,60);assert.equal(new Set(s.used).size,60);
 }
});
test('All 1292 built-in cards have reviewed minima; 1241 pair cards and 51 group-only cards',()=>{
 assert.equal(cards.length,1292);
 const counts=Object.fromEntries([2,3,4,6,8,12].map(n=>[n,cards.filter(c=>E.playerEligible(c,n)).length]));
 assert.deepEqual(counts,{2:1241,3:1292,4:1292,6:1292,8:1292,12:1292});
 assert.ok(cards.every(c=>c.min===E.requiredPlayers(c)&&[2,3].includes(c.min)));
 assert.equal(cards.filter(c=>c.type==='B'&&c.min===3).length,40);
 assert.equal(cards.filter(c=>c.type==='I'&&c.min===3).length,6);
 assert.equal(cards.filter(c=>c.type==='H'&&c.min===2).length,8);
 assert.equal(cards.filter(c=>c.type==='Y'&&c.min===2).length,5);
 assert.equal(cards.filter(c=>c.type==='J'&&c.min===3).length,2);
});
test('Every built-in card is engine-started/drawn or automatically rejected at 2, 3 and 8 players',()=>{
 let checked=0;
 for(const n of [2,3,8]){
  const g=Array.from({length:n},(_,i)=>({id:'u'+i,name:'User '+i}));
  for(const c of cards){
   if(c.min>n){assert.throws(()=>E.start(g,[c],{limit:1,mode:'casual'}));checked++;continue}
   const s=E.start(g,[c],{limit:1,mode:'casual'});E.draw(s);
   assert.equal(s.current.id,c.id);assert.notEqual(s.current.p,s.current.q);
   assert.ok(!/\{[pq]\}|undefined/.test(s.current.text));E.finish(s);assert.equal(s.played,1);assert.ok(s.finished);checked++;
  }
 }
 assert.equal(checked,3876);
});
test('Old saved decks, wildcards, pack choices and stale current cards cannot bypass player count',()=>{
 const pair=players.slice(0,2),forbidden=cards.find(c=>c.id==='Plot Twist:eljb5d'),wild=cards.find(c=>c.id==='Plot Twist:5pwyp8'),blank=cards.find(c=>c.type==='B'),warm=cards.find(c=>c.pack==='Warmup'&&c.type==='T');
 const s=E.start(pair,[wild,warm,forbidden,blank],{limit:0,mode:'points'});
 assert.equal(s.cards.length,2);
 // Inject an old saved deck carrying pre-audit minima.
 s.cards.push({...forbidden,min:2},{...blank,min:2});s.current={...wild,p:'a',q:'b'};s.used=[wild.id];s.passes.a=1;
 assert.ok(!E.availableCards(s).some(c=>[forbidden.id,blank.id].includes(c.id)));
 assert.equal(E.setEffect(s,'pack',blank.pack),false);assert.equal(E.useWildcard(s,blank.pack),false);assert.equal(s.passes.a,1);
 assert.equal(E.setEffect(s,'pack',warm.pack),true);assert.equal(s.current.id,warm.id);
 E.finish(s);assert.ok(s.finished);assert.equal(s.played,2);
 const old=E.start(pair,[warm],{limit:0,mode:'points'});old.cards.push({...forbidden,min:2});old.current={...forbidden,min:2,p:'a',q:'b'};old.used=[forbidden.id];
 E.finish(old,{winners:['a'],failed:['b']});assert.equal(old.played,0);assert.equal(old.current.id,warm.id);assert.equal(old.pendingOutcomes.length,0);assert.equal(old.scores.a,0);
 E.finish(old);assert.ok(old.finished);
});
console.log(tests+' passed; '+cards.length+' playable cards.');
