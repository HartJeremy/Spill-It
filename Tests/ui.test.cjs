// Lightweight DOM test harness: tests event handlers/state/render paths without a browser binary.
const assert=require('node:assert/strict'),vm=require('vm'),fs=require('fs'),path=require('path');
class Node {
 constructor(tag){this.tagName=tag;this.children=[];this.style={};this.attrs={};this.events={};this.value='';this.textContent='';this.disabled=false;}
 append(...nodes){this.children.push(...nodes)}
 get firstChild(){return this.children[0]}
 replaceChildren(...n){this.children=n}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,f){this.events[k]=f}
 click(){assert.ok(!this.disabled);this.events.click?.()}
}
const app=new Node('main'),store=new Map(),doc={getElementById:()=>app,createElement:t=>new Node(t)};
const ctx={document:doc,localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},navigator:{},window:{scrollTo(){}},location:{protocol:'file:'},confirm:()=>true,setInterval:()=>0,clearInterval(){},console};
store.set('spill-v2-settings',JSON.stringify({packs:['Warmup','New England'],favorites:['New England:old'],excluded:['New England:retired']}));
vm.createContext(ctx);for(const f of ['cards.js','new-packs.js','engine.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx);
const get=()=>JSON.parse(store.get('spill-v2-session'));
function flatten(n){return [n,...n.children.flatMap(flatten)]}
function btn(t){let n=flatten(app).find(n=>n.tagName==='button'&&n.textContent===t);if(!n){const variants={'Next card':['Everyone finished · Next card','Answer finished · Next card'],'Continue':['Next card','Confirm result & next'],'Submit':['Submit & hide'],'Activate':['Reverse order','Save shield','Save wildcard']};const labels=variants[t]||[];const matches=flatten(app).filter(n=>n.tagName==='button'&&labels.includes(n.textContent));assert.ok(matches.length<=1,'Ambiguous contextual action: '+t);n=matches[0]}assert.ok(n,'Missing button: '+t);n.click()}
function nodes(t){return flatten(app).filter(n=>n.tagName===t)}
function field(t,value){let n=flatten(app).find(n=>n.attrs['aria-label']===t);assert.ok(n,'Missing input: '+t);n.value=value}
function seen(t){assert.ok(flatten(app).some(n=>n.textContent===t),'Missing text: '+t)}
function unseen(t){assert.ok(!flatten(app).some(n=>n.textContent.includes(t)),'Private text leaked: '+t)}
function chooseFormat(name){const n=nodes('button').find(n=>n.attrs['aria-label']===name&&n.className.includes('format-card'));assert.ok(n,'Missing format: '+name);n.click()}
function inject(type,text,scope='everyone'){vm.runInContext(`session.current={id:${JSON.stringify(type+text)},pack:'Test',scope:${JSON.stringify(scope)},type:${JSON.stringify(type)},text:${JSON.stringify(text)},p:session.players[0].id,q:session.players[1].id,partners:[],stage:'prompt',entries:{},voters:[],deadline:null,remaining:null};session.finished=false;commit();render()`,ctx)}
assert.ok(!nodes('button').some(n=>n.textContent.startsWith('Places & Travel')));btn('Customize packs & settings');btn('Places & Travel · 3/3  +');
const migrated=JSON.parse(store.get('spill-v2-settings'));
assert.deepEqual(migrated.packs,['Warmup','Around the USA','Around the World','Travel & Adventure']);
assert.equal(migrated.favorites.length,0);assert.equal(migrated.excluded.length,0);assert.equal(migrated.mode,'classic');assert.equal(migrated.flow,'quick');
for(const pack of ['Around the USA','Around the World','Travel & Adventure']){
 const found=nodes('button').find(n=>n.attrs['aria-label']===pack+', 0 playable of 40 cards');
 assert.ok(found,pack+' should be visible with 40 cards');
 assert.ok(found.className.includes('selected'));
}
assert.ok(!nodes('button').some(n=>n.textContent.startsWith('New England')));
console.log('PASS geographic pack selector and migration');
for(const name of ['Jeremy','Julie','Alex']){field('Player name',name);btn('Add')}
vm.runInContext("cfg.flow='tracked';commit();render()",ctx);btn('Start game');seen('Turn: Jeremy');const first=get().current.id;btn('Skip card');assert.notEqual(get().current.id,first);seen('Turn: Jeremy');btn('Undo');assert.equal(get().current.id,first);
inject('V','become mayor');btn('Private vote');seen('Pass the phone to Jeremy');unseen('become mayor');btn('I’m Jeremy');btn('Julie');seen('Pass the phone to Julie');unseen('become mayor');btn('I’m Julie');btn('Jeremy');btn('I’m Alex');btn('Julie');seen('Pass the phone to the group');unseen('Most voted: Julie');btn('Show results');seen('Most voted: Julie');btn('Continue');seen('Review consequences');seen('1 optional sip');assert.equal(get().pendingOutcomes.length,1);const replacement=nodes('select').find(n=>n.attrs['aria-label']==='Consequence for Julie');replacement.value='joke';replacement.onchange();seen('Tell a joke');btn('Apply consequences & continue');
inject('B','This is ___.');btn('Begin private round');btn('I’m Julie');nodes('button').find(n=>n.className==='choice').click();btn('I’m Alex');nodes('button').find(n=>n.className==='choice').click();btn('Show results');seen('Judge: Jeremy');assert.ok(!nodes('button').filter(n=>n.className==='choice').some(n=>n.textContent.includes('Julie:')||n.textContent.includes('Alex:')));nodes('button').find(n=>n.className==='choice').click();btn('Next card');
inject('C','ice cream flavors');btn('Type answers instead');btn('Start 10 seconds');field('New answer','Vanilla');btn('Submit');seen('Julie is next');btn('Start 10 seconds');field('New answer','vanilla');btn('Submit');seen('Repeated answer · 1 accepted answers');btn('Next card');seen('1 optional sip');btn('Apply consequences & continue');
inject('C','animals');btn('Play aloud');btn('Start 10 seconds');btn('Answer accepted · Next player');seen('Julie is next');btn('End round');btn('Next card');
inject('M','Name a snack');btn('Private answers');btn('I’m Jeremy');field('One short answer','chips');btn('Submit');btn('I’m Julie');field('One short answer','Chips');btn('Submit');unseen('chips');btn('Show results');seen('Mind meld!');btn('Match');
inject('R','No saying names.');btn('Activate rule');seen('Rule · Everyone');
inject('R','No pointing.');btn('Activate rule');seen('Rule · Everyone');assert.equal(get().rules.length,1);assert.equal(get().rules[0].text,'No pointing.');
btn('Slip');btn('Julie');seen('2 optional sips');assert.equal(get().rules.length,0);btn('Apply consequences & continue');btn('Dismiss');
inject('R','Say Ahoy.','player');seen('Jeremy follows the rule');btn('Activate rule');seen('Rule · Jeremy');btn('Slip');btn('Jeremy');seen('2 optional sips');assert.equal(get().rules.length,0);btn('Pass — no consequence');seen('No consequence');btn('Apply consequences & continue');btn('Dismiss');
inject('Q','What is Jeremy’s favorite food?');btn('Begin private round');for(const [name,a] of [['Jeremy','Pizza'],['Julie','Pizza'],['Alex','Soup']]){btn('I’m '+name);field('Your answer / prediction',a);btn('Submit');unseen(a)}btn('Show results');seen('Jeremy’s real answer: Pizza');btn('Julie: Pizza');
inject('F','Name three snacks');btn('Start 5 seconds');btn('Pause');btn('Resume');btn('Challenge completed');
inject('H','A mysterious box arrives');btn('Write story');for(let i=0;i<3;i++){nodes('textarea')[0].value='sentence '+i;btn('Add sentence')}seen('Your story');btn('Next card');
inject('L','A, B, C');btn('B');btn('C');btn('A');btn('Explain and continue');
inject('O','Voice messages');btn('Private vote');for(const n of ['Jeremy','Julie','Alex']){btn('I’m '+n);btn('Overrated')}btn('Show results');seen('Most voted: Overrated');btn('Continue');
inject('J','Reverse the turn order.');btn('Activate');assert.equal(get().direction,-1);
inject('Y','Two truths and a lie about holidays');btn('I’m Jeremy');field('Statement 1','I went to Maine');field('Statement 2','I went to Boston');field('Statement 3','I went to Mars');btn('Choose the lie');btn('I went to Mars');btn('I’m Alex');btn('I went to Boston');btn('I’m Julie');btn('I went to Mars');btn('Show results');seen('The lie was…');seen('Correct guesses: Julie');btn('Continue');
inject('I','Choose a snack: chips, cheese, or cookies.');btn('Begin private round');for(const [n,a] of [['Jeremy','chips'],['Alex','chips'],['Julie','cheese']]){btn('I’m '+n);btn(a)}btn('Show results');seen('Odd one out');seen('Unique answers: Julie');btn('Continue');
inject('Z','Get someone to say banana.');seen('Pass the phone to Jeremy');unseen('Get someone to say banana.');btn('I’m Jeremy');unseen('Get someone to say banana.');
const hold=nodes('button').find(n=>n.textContent==='Hold to view');assert.ok(hold);hold.events.pointerdown({button:0});seen('Get someone to say banana.');hold.events.pointerup();unseen('Get someone to say banana.');hold.events.keydown({key:' ',preventDefault(){}});seen('Get someone to say banana.');hold.events.keyup({key:' ',preventDefault(){}});unseen('Get someone to say banana.');
btn('Accept and hide');seen('Pending secret missions');unseen('Get someone to say banana.');btn('Private mission');seen('Pass the phone to Jeremy');unseen('Get someone to say banana.');btn('I’m Jeremy');unseen('Get someone to say banana.');btn('Mark complete');assert.equal(Object.keys(get().missions).length,0);
inject('N','gone camping');btn('Jeremy');btn('Julie');btn('Review consequences');assert.equal(get().pendingOutcomes.length,2);btn('Apply consequences & continue');
for(const [type,text] of [['T','What is your favorite snack?'],['S','Tell a story'],['E','Everyone waves']]){inject(type,text);btn('Next card')}
inject('X','Invent a hand signal');btn('Completed');
inject('X','Invent a hand signal');btn('Attempted but failed');seen('1 optional sip');btn('Apply consequences & continue');
inject('W','fly or teleport');btn('Vote together');btn('teleport');seen('teleport');btn('Next card');
inject('V','win a contest');btn('Vote together');btn('Alex');seen('Alex');btn('Next card');seen('1 optional sip');btn('Apply consequences & continue');
inject('O','Morning workouts');btn('Vote together');btn('Overrated');seen('Overrated');btn('Next card');
inject('M','Name a snack');btn('Play aloud');btn('Match');
inject('H','A mysterious box arrives');btn('Tell story aloud');seen('Jeremy continues');btn('Done · next storyteller');seen('Alex continues');btn('Done · next storyteller');seen('Julie continues');btn('Done · next storyteller');btn('Next card');
inject('D','Jeremy versus Julie: rock paper scissors');btn('Julie');seen('1 optional sip');btn('Apply consequences & continue');
inject('A','Convince the room that cats are better than dogs');btn('Start Jeremy');seen('Jeremy · in favor');btn('Finish first argument');btn('Start 20 seconds');seen('Julie · against');btn('Finish second argument');btn('Julie');
inject('F','Name three snacks');btn('Start 5 seconds');btn('Failed attempt');seen('1 optional sip');btn('Apply consequences & continue');
inject('F','Name three snacks');btn('Start 5 seconds');btn('Pass');assert.equal(get().pendingOutcomes.length,0);
inject('J','Lucky escape: bank a shield that cancels your next penalty.');btn('Activate');assert.equal(get().shields[get().players[0].id],1);
inject('F','Name three snacks');btn('Start 5 seconds');btn('Failed attempt');assert.equal(get().pendingOutcomes.length,0);assert.equal(get().shields[get().players[0].id],undefined);
inject('J','Save a friend: give another player a shield that cancels their next penalty.');btn('Julie');assert.equal(get().shields[get().players[1].id],1);
inject('J','Wildcard challenge: invent a harmless challenge for yourself and earn a reward if completed.');btn('Completed');
inject('J','Water break: everyone may take a moment to hydrate or relax. No penalty.');btn('Continue when ready');assert.equal(get().pendingOutcomes.length,0);
console.log('PASS all 22 mechanics, private handoffs, spoken and typed categories, quick votes, both story modes, debate, anonymous judging, timers, rules and mission privacy');

// Quick play: one-tap result paths, optional tracked detail, automatic consequence settlement.
vm.runInContext("session.settings.flow='quick';session.settings.mode='classic';session.settings.penalties={};session.shields={};commit();render()",ctx);
const played=()=>get().played;
let before=played();
inject('V','win a contest');btn('Alex');assert.equal(played(),before+1);assert.equal(get().pendingOutcomes.length,0);assert.equal(get().lastOutcomes[0].playerId,get().players[2].id);assert.equal(get().lastOutcomes[0].key,'sip1');
inject('T','What is your favorite snack?');btn('Edit consequence');let choice=nodes('select').find(n=>n.attrs['aria-label']==='Consequence for Alex');choice.value='point1';const score=get().scores[get().players[2].id];choice.onchange();assert.equal(get().scores[get().players[2].id],score-1);btn('Pass');assert.equal(get().scores[get().players[2].id],score);btn('Done');
for(const [type,prompt,action] of [['W','fly or teleport','Next card'],['O','Morning workouts','Next card'],['H','A story begins','Next card'],['L','A, B, C','Next card'],['M','Name a snack','Match'],['Q','What is Jeremy’s favorite food?','Julie'],['B','This is ___.','Julie'],['A','Argue cats vs dogs','Julie'],['N','gone camping','Next card']]){before=played();inject(type,prompt);btn(action);assert.equal(played(),before+1,type+' should advance in one tap');assert.equal(get().pendingOutcomes.length,0)}
inject('F','Name three snacks');btn('Start 5 seconds');btn('Failed attempt');assert.equal(get().lastOutcomes[0].key,'sip1');assert.equal(get().pendingOutcomes.length,0);
inject('C','animals');btn('Start aloud · 10 seconds');btn('Answer accepted · Next player');assert.equal(get().current.stage,'category');assert.ok(get().current.deadline>Date.now());btn('Stuck or repeated · End round');assert.equal(get().pendingOutcomes.length,0);assert.equal(get().lastOutcomes[0].key,'sip1');
inject('R','Say Ahoy.','player');btn('Activate rule');btn('Slip');assert.equal(get().rules.length,0);assert.equal(get().pendingOutcomes.length,0);assert.equal(get().lastOutcomes[0].key,'sip2');
inject('Q','What is Jeremy’s favorite food?');btn('Private predictions');seen('Pass the phone to Jeremy');unseen('favorite food');btn('I’m Jeremy');field('Your answer / prediction','Pizza');btn('Submit');unseen('Pizza');btn('Skip card');
inject('H','A story begins');btn('Write story');seen('Jeremy continues');btn('Skip card');
inject('Y','Two truths and a lie about holidays');btn('Private round');seen('Pass the phone to Jeremy');btn('I’m Jeremy');seen('Enter two truths and one lie');btn('Skip card');
inject('I','Choose a snack: chips, cheese, or cookies.');btn('Alex');btn('Confirm winners & next');assert.equal(get().lastRewards[0],get().players[2].id);
console.log('PASS Quick play: one-tap rounds, editable automatic consequences, uninterrupted category timer, personal rule slip and private opt-ins');

// v2.6.5 direct session controls, persistence and final summary.
seen('v2.6.5');
inject('F','Name three snacks');btn('Start 5 seconds');const activeId=get().current.id;btn('Pause game');seen('Game paused');seen('v2.6.5');unseen('Name three snacks');const remaining=get().current.remaining;assert.ok(remaining>0);assert.equal(get().current.deadline,null);assert.ok(get().paused);
btn('End game');seen('End this game?');btn('Keep paused');seen('Game paused');assert.equal(get().current.remaining,remaining);
btn('Resume game');assert.equal(get().current.id,activeId);assert.ok(get().current.deadline>Date.now());assert.equal(get().paused,false);
btn('End game');seen('End this game?');assert.ok(get().paused);btn('Keep playing');assert.equal(get().current.id,activeId);assert.ok(get().current.deadline>Date.now());
inject('V','become mayor');btn('Private vote');btn('I’m Jeremy');btn('Julie');const nextPrivate=get().players.find(p=>p.id===get().current.voters[1]).name;btn('I’m '+nextPrivate);btn('Pause game');unseen('become mayor');btn('Resume game');seen('Pass the phone to '+nextPrivate);unseen('become mayor');assert.equal(get().current.entries[get().players[0].id],get().players[1].id);
btn('Skip card');
inject('Z','Secret banana phrase');btn('I’m Jeremy');const secretButton=nodes('button').find(n=>n.textContent==='Hold to view');secretButton.events.pointerdown({button:0});seen('Secret banana phrase');btn('Pause game');unseen('Secret banana phrase');btn('Resume game');seen('Pass the phone to Jeremy');unseen('Secret banana phrase');btn('Skip mission');
inject('T','Unfinished answer');const completed=get().played;
btn('End game');seen('End this game?');unseen('Unfinished answer');btn('End & view results');seen('Game ended');seen('Final scoreboard');seen('v2.6.5');assert.equal(get().played,completed);assert.equal(get().current,null);assert.equal(get().finished,true);
// Reopen the stored session in a new JS context: summary must remain the landing screen.
const reopened={...ctx};vm.createContext(reopened);for(const f of ['cards.js','new-packs.js','engine.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),reopened);
seen('Game ended');seen('Final scoreboard');btn('Return to setup');seen('v2.6.5');assert.equal(store.has('spill-v2-session'),false);
// Natural completion in Casual mode shows player summary without competitive points.
vm.runInContext("cfg.mode='casual';cfg.flow='quick';cfg.limit=1;commit();render()",reopened);btn('Start game');
vm.runInContext("session.current={id:'natural',pack:'Test',type:'T',text:'Favorite color?',p:session.players[0].id,q:session.players[1].id,partners:[],stage:'prompt',entries:{},voters:[],deadline:null,remaining:null};commit();render()",reopened);
btn('Next card');seen('Game complete');seen('Players');unseen('Final scoreboard');btn('Previous card');seen('Favorite color?');
console.log('PASS v2.6.5 pause, timer freeze/resume, cancel end, private handoffs, early end, persisted final summary and natural casual completion');

btn('End game');btn('End & view results');btn('Return to setup');
chooseFormat('Closer Connections');
assert.equal(JSON.parse(store.get('spill-v2-settings')).mode,'casual');
const savedCfg=JSON.parse(store.get('spill-v2-settings'));assert.equal(savedCfg.limit,18);assert.equal(savedCfg.maxDepth,3);assert.deepEqual(savedCfg.packs,['Closer Connections']);
btn('Start game');assert.equal(get().cards.length,36);seen('Everyone answers aloud');assert.equal(get().current.depth,1);let rounds=get().played;btn('Next card');assert.equal(get().played,rounds+1);assert.equal(get().pendingOutcomes.length,0);
btn('End game');btn('End & view results');btn('Return to setup');
chooseFormat('Icebreakers');vm.runInContext("cfg.mode='points';commit();render()",reopened);
btn('Start game');assert.equal(get().cards.length,100);assert.ok(get().cards.every(c=>c.depth<=2));btn('Choose an alternative (optional)');btn('Alex');const beforeAlternative=get().played;btn('Done');assert.equal(get().played,beforeAlternative);assert.equal(get().scores[get().players[2].id],0);seen('Edit chosen alternatives (1)');btn('Next card');assert.equal(get().scores[get().players[2].id],-1);assert.equal(get().pendingOutcomes.length,0);
console.log('PASS conversation formats, 18-question default, depth cap, one-tap group play and optional alternatives');

// Format presets do not silently switch game modes or include incompatible packs.
btn('End game');btn('End & view results');btn('Return to setup');
chooseFormat('Deep Dive');btn('Customize packs & settings');btn('Select all');
let deepCfg=JSON.parse(store.get('spill-v2-settings'));assert.equal(deepCfg.format,'deep');assert.equal(deepCfg.packs.length,3);assert.ok(!deepCfg.packs.includes('Icebreakers · Casual'));btn('Reset format');assert.equal(JSON.parse(store.get('spill-v2-settings')).format,'deep');
btn('Start game');assert.ok(get().cards.every(c=>c.depth>=2&&c.depth<=3));seen('Getting Personal');btn('Next card');btn('End game');btn('End & view results');btn('Return to setup');
chooseFormat('Party');btn('Select all');assert.ok(!JSON.parse(store.get('spill-v2-settings')).packs.some(p=>p.startsWith('Icebreakers')||p==='Closer Connections'));assert.ok(!nodes('select').some(n=>n.attrs['aria-label']==='Maximum conversation depth'));
chooseFormat('Mixed');btn('Start game');assert.equal(get().current.depth,1);btn('Next card');assert.ok(!get().current.depth);assert.equal(get().settings.format,'mixed');
console.log('PASS format-specific pack selection, reset, depth labels, and Mixed opening cadence');

btn('End game');btn('End & view results');btn('Return to setup');vm.runInContext("cfg.packs=['Warmup'];commit();render()",reopened);seen('Mixed needs at least one playable conversation pack and one party pack.');assert.ok(nodes('button').find(n=>n.textContent==='Start game').disabled);
chooseFormat('Closer Connections');btn('Alex ×');btn('Start game');assert.equal(get().players.length,2);assert.equal(get().cards.length,36);seen('Discovery');btn('Next card');assert.equal(get().played,1);
console.log('PASS incomplete Mixed guard and two-player Closer Connections');

// v2.6.5: settings persistence, compact game controls and every quick default path.
btn('End game');btn('End & view results');btn('Return to setup');
const len=nodes('select').find(n=>n.attrs['aria-label']==='Game length');len.value='36';len.onchange();
chooseFormat('Party');chooseFormat('Closer Connections');
assert.equal(JSON.parse(store.get('spill-v2-settings')).limit,36);
assert.equal(JSON.parse(store.get('spill-v2-settings')).mode,'casual');
chooseFormat('Icebreakers');
assert.equal(JSON.parse(store.get('spill-v2-settings')).mode,'points'); // previous explicit choice restored
chooseFormat('Party');
vm.runInContext("cfg.mode='classic';cfg.flow='quick';cfg.limit=0;cfg.packs=['Warmup','Chaos'];cfg.levels=['Chill','Party'];commit();render()",reopened);
btn('Start game');
const qinject=(type,text,scope='everyone')=>vm.runInContext(`session.current={id:${JSON.stringify(type+text)},pack:'Test',scope:${JSON.stringify(scope)},type:${JSON.stringify(type)},text:${JSON.stringify(text)},p:session.players[0].id,q:session.players[1].id,partners:[],stage:'prompt',entries:{},voters:[],deadline:null,remaining:null};session.finished=false;commit();render()`,reopened);
const qround=(type,prompt,clicks)=>{qinject(type,prompt);const before=get().played;for(const b of clicks)btn(b);assert.equal(get().played,before+1,type+' did not complete exactly once')};
for(const [type,prompt] of [['T','What do you like?'],['S','Tell a story'],['E','Everyone answers'],['W','fly or teleport'],['O','Morning walks'],['H','A story begins'],['L','A, B, C'],['N','ridden a bike']])qround(type,prompt,['Next card']);
for(const [type,prompt] of [['V','win a contest'],['Q','Guess their favorite food'],['B','The answer is ___.'],['D','Challenge each other'],['A','Argue for cats']])qround(type,prompt,['Julie']);
qround('M','Name a snack',['Match']);
qround('I','Pick a snack: chips, cheese, or cookies.',['Julie','Confirm winners & next']);
qround('Y','Two truths and a lie',['Julie','Confirm winners & next']);
qround('X','Invent a hand signal',['Completed']);
qround('F','Name three snacks',['Start 5 seconds','Challenge completed']);
qround('J','Reverse the turn order.',['Reverse order']);
qround('R','No saying names.',['Activate rule']);
qinject('R','Say Ahoy.','player');btn('Activate rule');seen('Rule · Everyone');unseen('Rule · Jeremy');btn('Show all rules (2)');seen('Rule · Jeremy');btn('Hide other rules');unseen('Rule · Jeremy');
qinject('C','animals');btn('Start aloud · 10 seconds');
vm.runInContext("session.current.deadline=null;session.current.remaining=0;session.current.stage='category-timeup';commit();render()",reopened);
const oldIndex=get().current.categoryIndex;btn('Answer accepted · Next player');assert.equal(get().current.categoryIndex,oldIndex+1);assert.ok(get().current.deadline>Date.now());
const beforeCategory=get().played;btn('Stuck or repeated · End round');assert.equal(get().played,beforeCategory+1);
qinject('Z','Secret phrase banana');btn('I’m Jeremy');unseen('Secret phrase banana');const h=nodes('button').find(n=>n.textContent==='Hold to view');h.events.pointerdown({button:0});seen('Secret phrase banana');h.events.pointerup();btn('Accept and hide');unseen('Secret phrase banana');btn('Show secret missions (1)');btn('Jeremy · secret mission');btn('I’m Jeremy');btn('Hide and return');
qinject('D','Try a challenge');btn('Optional timer');assert.ok(get().current.deadline>Date.now());btn('Pause');assert.equal(get().current.deadline,null);btn('Julie');
vm.runInContext("session.settings.mode='casual';commit();render()",reopened);
for(const [type,prompt] of [['V','win a contest'],['I','Pick a snack: chips, cheese, or cookies.'],['Y','Two truths and a lie']])qround(type,prompt,['Next card']);
console.log('PASS v2.6.5 remembered format settings, all 22 quick interaction paths, collapsed rules and missions, optional duel timer, fair spoken timer expiry and one-tap casual group cards');

// v2.6.5: verify the guide for every catalog card in every consequence mode
// and both play styles; check visible role, task, next-step and private wording.
const guideCount=vm.runInContext(`(()=>{
 const original=E.clone(session.settings),shields=E.clone(session.shields);session.shields={};
 let count=0;const all=catalog();
 for(const mode of Object.keys(E.modes))for(const flow of ['quick','tracked']){
  session.settings={...original,mode,flow,penalties:{}};
  for(const raw of all){
   const c={...raw,p:session.players[0].id,q:session.players[1].id,stage:'prompt',partners:[],text:raw.text.replace(/\\{p\\}/g,session.players[0].name).replace(/\\{q\\}/g,session.players[1].name)};
   const guide=cardGuide(c);
   if(!Array.isArray(guide)||guide.length!==3||guide.some(t=>typeof t!=='string'||!t.trim()||/undefined|\\{[pq]\\}/.test(t)))throw Error('Invalid guide '+raw.id+' '+JSON.stringify(guide));
   count++;
  }
 }
 session.settings=original;session.shields=shields;return count;
})()`,reopened);
assert.equal(guideCount,1232*5*2);
const exact=t=>{const matches=nodes('button').filter(n=>n.textContent===t);assert.equal(matches.length,1,'Missing or duplicate exact action: '+t);matches[0].click()};
const guidesVisible=()=>{for(const cls of ['guide-role','guide-action','guide-next'])assert.ok(flatten(app).some(n=>n.className===cls&&n.textContent.length>0),'Missing '+cls)};
vm.runInContext("session.settings.mode='classic';session.settings.flow='quick';commit();render()",reopened);
for(const [type,prompt,role] of [
 ['T','Favorite snack?','Jeremy answers aloud'],['S','Tell a story','Jeremy tells the story'],['E','Everyone waves','Everyone participates'],
 ['N','gone hiking','Everyone responds'],['V','become mayor','Everyone votes'],['W','fly or teleport','Everyone chooses'],['O','Morning walks','Everyone chooses'],
 ['C','Animals','Everyone takes turns'],['D','Compete','Jeremy and Julie compete'],['A','Defend a claim','Jeremy and Julie debate'],['M','Name a snack','Jeremy and Julie answer'],
 ['B','The answer is ___.','Everyone except Jeremy answers'],['Q','What is Jeremy’s favorite food?','Everyone else guesses Jeremy’s answer'],
 ['I','Pick one: apple, banana, or carrot','Everyone chooses one option'],['Y','Two truths and a lie','Jeremy tells; everyone else guesses'],
 ['L','A, B, C','Everyone ranks the items'],['H','A story begins','Everyone adds to the story'],['F','Name three things','Jeremy answers against the clock'],
 ['R','No pointing.','Everyone follows the rule'],['X','Everyone does a dance','Everyone tries the challenge'],['J','Reverse the turn order.','Everyone changes direction']
]){qinject(type,prompt);guidesVisible();seen(role)}
qinject('T','A question');exact('Answer finished · Next card');
qinject('E','Everyone shares');exact('Everyone finished · Next card');
qinject('V','become mayor');seen('Who received the most votes?');const beforeVote=get().played;exact('Julie');assert.equal(get().played,beforeVote+1);
qinject('Q','What is Jeremy’s favorite food?');exact('Private predictions');unseen('favorite food');exact('I’m Jeremy');seen('Jeremy · Your real answer');field('Your answer / prediction','Private pizza');exact('Submit & hide');unseen('Private pizza');exact('I’m Julie');seen('Julie · Guess Jeremy’s answer');unseen('Private pizza');exact('Skip card');
qinject('Z','Secret task: say the word frog');unseen('Secret task: say the word frog');exact('I’m Jeremy');unseen('Secret task: say the word frog');const revealMission=nodes('button').find(n=>n.textContent==='Hold to view');revealMission.events.pointerdown({button:0});seen('Secret task: say the word frog');revealMission.events.pointerup();unseen('Secret task: say the word frog');exact('Skip mission');
qinject('E','Personal conversation question');vm.runInContext("session.current.depth=2;session.current.pack='Icebreakers · Getting Personal';commit();render()",reopened);guidesVisible();seen('Everyone answers aloud');seen('Jeremy answers first, then go around the group. No typing. Anyone can pass.');const beforeGroup=get().played;exact('Everyone finished · Next card');assert.equal(get().played,beforeGroup+1);
console.log('PASS v2.6.5 '+guideCount+' card/setting guides, all 22 visible instruction paths, exact one-tap result labels and protected private answer roles');
