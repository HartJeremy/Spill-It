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
function btn(t){let n=flatten(app).find(n=>n.tagName==='button'&&n.textContent===t);assert.ok(n,'Missing button: '+t);n.click()}
function nodes(t){return flatten(app).filter(n=>n.tagName===t)}
function field(t,value){let n=flatten(app).find(n=>n.attrs['aria-label']===t);assert.ok(n,'Missing input: '+t);n.value=value}
function seen(t){assert.ok(flatten(app).some(n=>n.textContent===t),'Missing text: '+t)}
function unseen(t){assert.ok(!flatten(app).some(n=>n.textContent.includes(t)),'Private text leaked: '+t)}
function inject(type,text,scope='everyone'){vm.runInContext(`session.current={id:${JSON.stringify(type+text)},pack:'Test',scope:${JSON.stringify(scope)},type:${JSON.stringify(type)},text:${JSON.stringify(text)},p:session.players[0].id,q:session.players[1].id,partners:[],stage:'prompt',entries:{},voters:[],deadline:null,remaining:null};session.finished=false;commit();render()`,ctx)}
seen('Places & Travel');
const migrated=JSON.parse(store.get('spill-v2-settings'));
assert.deepEqual(migrated.packs,['Warmup','Around the USA','Around the World','Travel & Adventure']);
assert.equal(migrated.favorites.length,0);assert.equal(migrated.excluded.length,0);
for(const pack of ['Around the USA','Around the World','Travel & Adventure']){
 const found=nodes('button').find(n=>n.textContent===pack+' · 40');
 assert.ok(found,pack+' should be visible with 40 cards');
 assert.ok(found.className.includes('selected'));
}
assert.ok(!nodes('button').some(n=>n.textContent.startsWith('New England')));
console.log('PASS geographic pack selector and migration');
for(const name of ['Jeremy','Julie','Alex']){field('Player name',name);btn('Add')}
btn('Start game');seen('Turn: Jeremy');const first=get().current.id;btn('Skip');assert.notEqual(get().current.id,first);seen('Turn: Jeremy');btn('Previous');assert.equal(get().current.id,first);
inject('V','become mayor');btn('Begin');seen('Pass the phone to Jeremy');unseen('become mayor');btn('I’m Jeremy');btn('Julie');seen('Pass the phone to Julie');unseen('become mayor');btn('I’m Julie');btn('Jeremy');btn('I’m Alex');btn('Julie');seen('Pass the phone to the group');unseen('Most voted: Julie');btn('Show results');seen('Most voted: Julie');btn('Continue');
inject('B','This is ___.');btn('Begin');btn('I’m Julie');nodes('button').find(n=>n.className==='choice').click();btn('I’m Alex');nodes('button').find(n=>n.className==='choice').click();btn('Show results');seen('Judge: Jeremy');nodes('button').find(n=>n.className==='choice').click();
inject('C','ice cream flavors');btn('Begin category');field('New answer','Vanilla');btn('Submit');field('New answer','vanilla');btn('Submit');seen('Already used. Try another!');btn('Stuck / end round');
inject('M','Name a snack');btn('Begin');btn('I’m Jeremy');field('One short answer','chips');btn('Submit');btn('I’m Julie');field('One short answer','Chips');btn('Submit');unseen('chips');btn('Show results');seen('Mind meld!');btn('Match');
inject('R','No saying names.');btn('Activate rule');seen('Active rule · Everyone');
inject('R','No pointing.');btn('Activate rule');seen('Active rule · Everyone');assert.equal(get().rules.length,1);assert.equal(get().rules[0].text,'No pointing.');
btn('Report slip');btn('Julie');seen('Julie · 2 sips');assert.equal(get().rules.length,0);btn('Dismiss');
inject('R','Say Ahoy.','player');seen('Jeremy — first slip ends the rule');btn('Activate rule');seen('Active rule · Jeremy');btn('Report slip');seen('Jeremy · 2 sips');assert.equal(get().rules.length,0);btn('Dismiss');
inject('Q','What is Jeremy’s favorite food?');btn('Begin');for(const [name,a] of [['Jeremy','Pizza'],['Julie','Pizza'],['Alex','Soup']]){btn('I’m '+name);field('Your answer / prediction',a);btn('Submit');unseen(a)}btn('Show results');seen('Jeremy’s real answer: Pizza');btn('Julie: Pizza');
inject('F','Name three snacks');btn('Start');btn('Pause');btn('Resume');btn('Challenge completed');
inject('H','A mysterious box arrives');btn('Start story');for(let i=0;i<3;i++){nodes('textarea')[0].value='sentence '+i;btn('Add sentence')}seen('Your story');btn('Continue');
inject('L','A, B, C');btn('B');btn('C');btn('A');btn('Explain and continue');
inject('O','Voice messages');btn('Begin');for(const n of ['Jeremy','Julie','Alex']){btn('I’m '+n);btn('Overrated')}btn('Show results');seen('Most voted: Overrated');btn('Continue');
inject('J','Reverse the turn order.');btn('Activate');assert.equal(get().direction,-1);
inject('Y','Two truths and a lie about holidays');btn('I’m Jeremy');field('Statement 1','I went to Maine');field('Statement 2','I went to Boston');field('Statement 3','I went to Mars');btn('Choose the lie');btn('I went to Mars');btn('I’m Julie');btn('I went to Mars');btn('I’m Alex');btn('I went to Boston');btn('Show results');seen('The lie was…');seen('Correct guesses: Julie');btn('Continue');
inject('I','Choose a snack: chips, cheese, or cookies.');btn('Begin');for(const [n,a] of [['Jeremy','chips'],['Julie','cheese'],['Alex','chips']]){btn('I’m '+n);btn(a)}btn('Show results');seen('Odd one out');seen('Unique answers: Julie');btn('Continue');
inject('Z','Get someone to say banana.');seen('Pass the phone to Jeremy');unseen('Get someone to say banana.');btn('I’m Jeremy');unseen('Get someone to say banana.');
const hold=nodes('button').find(n=>n.textContent==='Hold to view');assert.ok(hold);hold.events.pointerdown({button:0});seen('Get someone to say banana.');hold.events.pointerup();unseen('Get someone to say banana.');hold.events.keydown({key:' ',preventDefault(){}});seen('Get someone to say banana.');hold.events.keyup({key:' ',preventDefault(){}});unseen('Get someone to say banana.');
btn('Accept and hide');seen('Pending secret missions');unseen('Get someone to say banana.');btn('Private mission');seen('Pass the phone to Jeremy');unseen('Get someone to say banana.');btn('I’m Jeremy');unseen('Get someone to say banana.');btn('Mark complete');assert.equal(Object.keys(get().missions).length,0);
console.log('PASS UI event/state harness: setup, skip/undo, private vote, fill blank, category duplicate rejection, mind meld, rule, prediction, timer, story, rank, hot take, reverse');
