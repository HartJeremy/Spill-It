const assert=require('node:assert/strict'),vm=require('vm'),fs=require('fs'),path=require('path');
const ctx={};vm.createContext(ctx);for(const f of ['cards.js','new-packs.js','engine.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx);
const E=ctx.Spill,cards=vm.runInContext('Spill.catalog(P)',ctx);
const players=[{id:'a',name:'A'},{id:'b',name:'B'},{id:'c',name:'C'}];
const settings={limit:0,mode:'points'};
const mk=(cards,opts=settings)=>E.start(players,cards,opts);
function card(type,text='Test prompt',pack='Test'){return {id:type+text,type,pack,text,min:2,level:'Party'}}
let tests=0;function test(n,f){f();tests++;console.log('PASS',n)}
test('catalog: 27 packs, all cards have stable unique IDs and supported types',()=>{assert.equal(new Set(cards.map(c=>c.pack)).size,27);assert.equal(new Set(cards.map(c=>c.id)).size,cards.length);assert.ok(cards.length>=980);assert.ok(cards.every(c=>E.titles[c.type]&&c.text.length>=5));assert.equal(new Set(cards.map(c=>E.norm(c.text.replace(/\{[pq]\}/g,'')))).size,cards.length)});
test('geographic expansion has three 40-card packs and no retired regional pack',()=>{
for(const pack of ['Around the USA','Around the World','Travel & Adventure'])assert.equal(cards.filter(c=>c.pack===pack).length,40);
assert.ok(!cards.some(c=>c.pack==='New England'));
});
test('all cards draw without duplicates or undefined names; exhausts once',()=>{let s=mk(cards);E.draw(s);while(!s.finished){assert.ok(s.current);assert.ok(!s.current.text.includes('undefined'));assert.notEqual(s.current.p,s.current.q);E.finish(s)}assert.equal(s.played,cards.length);assert.equal(new Set(s.used).size,cards.length)});
test('limit stops at 30 completed, skip does not consume round or advance player',()=>{let s=mk(cards,{limit:30,mode:'casual'});E.draw(s);let p=s.current.p,id=s.current.id;E.finish(s,{skip:true});assert.equal(s.current.p,p);assert.notEqual(s.current.id,id);assert.equal(s.played,0);while(!s.finished)E.finish(s);assert.equal(s.played,30);assert.equal(s.skipped,1)});
test('under-sized deck ends without refilling',()=>{let s=mk([card('T')],{limit:60,mode:'casual'});E.draw(s);E.finish(s);assert.equal(s.finished,true);assert.equal(s.played,1)});
test('reject duplicate player names',()=>assert.throws(()=>E.start([{id:'a',name:'Joe'},{id:'b',name:'joe'}],cards,settings)));
test('rule lasts six completed cards, skips do not consume it',()=>{let s=mk([card('R'),...Array.from({length:8},(_,i)=>card('T','t'+i))]);s.preferred='Test';s.current={...s.cards[0],p:'a',q:'b'};s.used=[s.current.id];E.finish(s,{rule:true});assert.equal(s.rules[0].until,7);E.finish(s,{skip:true});assert.equal(s.rules.length,1);for(let i=0;i<5;i++)E.finish(s);assert.equal(s.rules.length,1);E.finish(s);assert.equal(s.rules.length,0)});
test('private answers resist overwrite and tally ties',()=>{let s=mk([card('V')]);E.draw(s);assert.equal(E.submit(s,'a','b'),true);assert.equal(E.submit(s,'a','c'),false);assert.equal(E.submit(s,'b','c'),true);assert.equal(E.voteResult(s.current.entries).winners.length,2)});
test('timers pause, resume, expire correctly',()=>{let c={deadline:null,remaining:null};E.timerStart(c,5,1000);assert.equal(E.timerLeft(c,2000),4);E.timerPause(c,3000);assert.equal(E.timerLeft(c,10000),3);E.timerResume(c,10000);assert.equal(E.timerLeft(c,13000),0)});
test('reverse + undo restores prior state including original turn direction',()=>{let s=mk([card('J'),card('T')]);s.current={...s.cards[0],p:'a',q:'b'};s.used=[s.current.id];assert.ok(E.setEffect(s,'reverse'));assert.equal(s.current.p,'c');assert.equal(s.direction,-1);s=E.undo(s);assert.equal(s.direction,1);assert.equal(s.current.type,'J');assert.equal(s.played,0)});
test('choose next player, pack, and swap turn order',()=>{for(const [action,target] of [['next','c'],['pack','Other'],['swap','b']]){let s=mk([card('J'),card('T','a','Other'),card('T','b','Test')]);s.current={...s.cards[0],p:'a',q:'b'};s.used=[s.current.id];assert.ok(E.setEffect(s,action,target));if(action==='next')assert.equal(s.current.p,'c');if(action==='pack')assert.equal(s.current.pack,'Other');if(action==='swap')assert.equal(s.order[0],'b')}});
test('points awarded once per winner, undo restores points',()=>{let s=mk([card('D'),card('T')]);E.draw(s);E.finish(s,{winners:['a','a','b']});assert.equal(s.scores.a,1);assert.equal(s.scores.b,1);s=E.undo(s);assert.equal(s.scores.a,0);assert.equal(s.played,0)});
test('session state JSON roundtrip and continuing game',()=>{let s=mk(cards);E.draw(s);E.finish(s);s=JSON.parse(JSON.stringify(s));let id=s.current.id;E.finish(s);assert.notEqual(s.current.id,id);assert.equal(s.played,2)});
test('balancing prefers novel mechanic and pack over repeats',()=>{let history=[card('T','same long prompt','Same'),card('T','same long prompt','Same')];let chosen=E.pick([card('T','same long prompt','Same'),card('D','novel option','Other')],history,null,()=>0.1);assert.equal(chosen.type,'D')});
console.log(tests+' passed; '+cards.length+' playable cards.');
