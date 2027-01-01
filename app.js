'use strict';
const E=Spill, app=document.getElementById('app'), KEY='spill-v2-settings', SESSION='spill-v2-session';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const oldNames=load('spill',[]), oldPacks=load('spillOn',['Warmup']), oldCustom=load('spillCards',[]);
let cfg=load(KEY,{players:oldNames.filter((x,i,a)=>a.findIndex(y=>y.toLowerCase()===x.toLowerCase())===i).map((name,i)=>({id:'p'+i,name})),packs:oldPacks,levels:['Chill','Party'],limit:60,mode:'casual',custom:oldCustom,favorites:[],excluded:[],favoritesOnly:false});
cfg={players:[],packs:['Warmup'],levels:['Chill','Party'],limit:60,mode:'casual',custom:[],favorites:[],excluded:[],favoritesOnly:false,recent:[],...cfg};
// Replace retired pack selections on upgrade; active games keep their original deck.
const replacementPacks=['Around the USA','Around the World','Travel & Adventure'];
if(cfg.packs.includes('New England')){
 cfg.packs=[...new Set(cfg.packs.flatMap(p=>p==='New England'?replacementPacks:[p]))];
}
for(const key of ['favorites','excluded','recent'])cfg[key]=cfg[key].filter(id=>!id.startsWith('New England:'));
save(KEY,cfg);
let session=load(SESSION,null), screen=session?.version===2?'resume':'setup', error='', tick=null;
let reportingRule=null, missionView=null, holdCleanup=null;
// Upgrade old timed rules to one group rule; retain personal rules if already scoped.
if(session?.version===2){
 const scoped=new Map();
 for(const rule of session.rules||[])scoped.set(rule.target??null,{id:rule.id,text:rule.text,target:rule.target??null});
 session.rules=[...scoped.values()];
 if(session.current?.stage==='answer')session.current.stage='handoff';
 if(session.current?.type==='Y'&&session.current.stage==='lie-select')session.current.stage='lie-handoff';
 if(session.current?.type==='Y'&&session.current.stage==='lie-entry')session.current.stage='prompt';
 if(session.current?.type==='Z')session.current.stage='prompt';
 save(SESSION,session);
}
const palette=['#ffd23f','#ff8fb1','#7ee0c3','#9ecbff','#ffa552','#d8b4fe'];
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const add=(parent,...items)=>{for(const x of items.flat())if(x)parent.append(x);return parent};
const box=(cls,...items)=>add(el('div',cls),...items);
const text=(s,cls='muted')=>el('p',cls,s);
const button=(s,fn,cls='',disabled=false)=>{let b=el('button',cls,s);b.type='button';b.disabled=disabled;b.addEventListener('click',fn);return b};
const input=(placeholder,value='',type='text')=>{let n=el('input');n.type=type;n.placeholder=placeholder;n.value=value;n.setAttribute('aria-label',placeholder);return n};
const select=(values,value,on)=>{let n=el('select');for(const [v,label] of values){let o=el('option','',label);o.value=v;n.append(o)}n.value=value;n.onchange=()=>on(n.value);return n};
const heading=(s)=>el('h2','',s);
const commit=()=>{if(session?.used){cfg.recent=[...new Set([...(cfg.recent||[]),...session.used])].slice(-150)}save(KEY,cfg);if(session)save(SESSION,session);else try{localStorage.removeItem(SESSION)}catch{}};
function change(fn){fn();error='';commit();render()}
function catalog(){return E.catalog({...P,Custom:cfg.custom})}
function available(){return catalog().filter(c=>cfg.packs.includes(c.pack)&&cfg.levels.includes(c.level)&&c.min<=cfg.players.length&&!cfg.excluded.includes(c.id)&&(!cfg.favoritesOnly||cfg.favorites.includes(c.id))&&(cfg.mode==='points'||!(c.type==='J'&&c.text.includes('bonus point'))))}
const who=id=>E.player(session,id)?.name||'Player';
function reset(){if(holdCleanup){holdCleanup();holdCleanup=null}app.replaceChildren();clearInterval(tick);tick=null}
function render(){reset();if(screen==='setup')setup();else if(screen==='resume')resume();else game()}
const groups={'Party starters':['Warmup','Random','Chaos','Plot Twist','Unhinged'],'Conversation':['Hot Takes','Story Time','How Well Do You Know Me?','Confessions','Raw','Spicy','Couples','Adulting'],'Party games':['Fill the Blank','Would You Rather'],'Themes':['Theatre','Food','Movies & TV','Music'],'Places & Travel':replacementPacks,'Decades':['70s','80s','90s','2000s','2010s'],'Your cards':['Custom']};
function setup(){
 const cards=catalog(),ready=available();
 add(app,el('h1','','Spill It'),text('Good questions. Bad answers. Better stories.',''),text('For adults. Play casually, keep score, or enjoy your favorite refreshment. Anyone can pass.'));
 const name=input('Player name');name.maxLength=24;
 const addPlayer=()=>{let n=name.value.trim();if(!n)return;if(cfg.players.some(p=>p.name.toLowerCase()===n.toLowerCase())){error='Choose a unique player name.';render();return}change(()=>cfg.players.push({id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:n}))};
 name.onkeydown=e=>{if(e.key==='Enter')addPlayer()};
 add(app,box('panel',heading('Players'),box('row',box('grow',name),button('Add',addPlayer,'primary')),box('row',cfg.players.map(p=>button(p.name+' ×',()=>change(()=>cfg.players=cfg.players.filter(x=>x.id!==p.id)),'chip'))),text(cfg.players.length+' added · at least 2 required')));
 let packs=box('panel',box('row between',heading('Card packs'),button('Select all',()=>change(()=>cfg.packs=Object.keys(P).concat(cfg.custom.length?['Custom']:[])),'chip'),button('Clear',()=>change(()=>cfg.packs=[]),'chip')));
 for(const [g,items] of Object.entries(groups)){const list=items.filter(k=>k!=='Custom'||cfg.custom.length);if(!list.length)continue;add(packs,el('h3','packhead',g),box('row',list.map(k=>button(k+' · '+cards.filter(c=>c.pack===k).length,()=>change(()=>cfg.packs=cfg.packs.includes(k)?cfg.packs.filter(x=>x!==k):[...cfg.packs,k]),'chip '+(cfg.packs.includes(k)?'selected':'')))))}
 add(app,packs);
 const levels=['Chill','Party','Spicy','Unfiltered','Deep'];
 add(app,box('panel',heading('Intensity'),text('Spicy, Unfiltered and Deep are opt-in, even when all packs are selected.'),box('row',levels.map(l=>button(l,()=>change(()=>cfg.levels=cfg.levels.includes(l)?cfg.levels.filter(x=>x!==l):[...cfg.levels,l]),'chip '+(cfg.levels.includes(l)?'selected':''))))));
 add(app,box('panel',heading('Game settings'),el('label','','Length'),select([['30','Quick · 30 cards'],['60','Standard · 60 cards'],['100','Long · 100 cards'],['0','Until the deck is exhausted']],String(cfg.limit),v=>change(()=>cfg.limit=+v)),el('label','','Mode'),select([['casual','Casual · no score'],['points','Points · friendly competition']],cfg.mode,v=>change(()=>cfg.mode=v)),button(cfg.favoritesOnly?'✓ Favorites only':'Favorites only ('+cfg.favorites.length+')',()=>change(()=>cfg.favoritesOnly=!cfg.favoritesOnly),cfg.favoritesOnly?'selected':'')));
 const custom=input('Write a custom question');
 let customPanel=box('panel',heading('Custom cards'),box('row',box('grow',custom),button('Add',()=>{let v=custom.value.trim();if(v&&!cfg.custom.some(q=>E.norm(q)===E.norm(v)))change(()=>{cfg.custom.push(v);if(!cfg.packs.includes('Custom'))cfg.packs.push('Custom')})},'secondary')),box('stack',cfg.custom.map((q,i)=>box('row',box('grow',text(q,'')),button('Remove',()=>change(()=>cfg.custom.splice(i,1)),'chip')))));
 if(cfg.excluded.length)add(customPanel,button('Restore excluded cards ('+cfg.excluded.length+')',()=>change(()=>cfg.excluded=[]),'ghost'));
 add(app,customPanel);
 add(app,box('setup-action stack',text(ready.length+' playable cards'+(cfg.limit&&ready.length<cfg.limit?' · ends when your deck runs out':'')),error?text(error,'error'):null,button('Start game',()=>{if(cfg.players.length<2||!ready.length){error='Add at least two players and choose playable packs and intensities.';render();return}session=E.start(cfg.players,ready,{limit:cfg.limit,mode:cfg.mode,recent:cfg.recent.slice(-150)});E.draw(session);screen='game';commit();render();window.scrollTo(0,0)},'primary')));
}
function resume(){add(app,el('h1','','Spill It'),box('panel',heading('A game is waiting'),text(session.played+' cards completed · '+session.players.map(p=>p.name).join(', ')),button('Resume game',()=>change(()=>screen='game'),'primary'),button('Discard and start over',()=>{if(confirm('Discard the current session?'))change(()=>{session=null;screen='setup'})},'ghost')))}
function refresh(fn){fn();commit();render()}
function complete(winners=[],rule=false,mission=false){refresh(()=>E.finish(session,{winners,rule,mission}));window.scrollTo(0,0)}
function skip(){refresh(()=>E.finish(session,{skip:true}));window.scrollTo(0,0)}
function finishScreen(){add(app,box('finish stack',el('h2','','That’s the deck.'),text(session.played+' completed · '+session.skipped+' skipped'),session.settings.mode==='points'?scores():null,button('Play again',()=>change(()=>{session=null;screen='setup'}),'primary'),button('Previous card',()=>refresh(()=>session=E.undo(session)),'ghost',!session.undo.length)))}
function scores(){return box('panel',heading('Scoreboard'),[...session.players].sort((a,b)=>session.scores[b.id]-session.scores[a.id]).map(p=>box('score',el('span','',p.name),el('strong','',String(session.scores[p.id])))))}
function game(){
 if(session.finished){finishScreen();return}const c=session.current;if(!c){E.draw(session);commit();if(!session.current){render();return}}
 const card=session.current;
 if(missionView){pendingMissionScreen();return}
 // Private handoffs replace the entire game screen; no previous answer or card controls remain.
 if(card.type==='Z'||['handoff','answer','reveal-handoff','lie-entry','lie-select','lie-handoff'].includes(card.stage)){
   add(app,el('span','logo-small','Spill It'));
   if(card.stage==='answer'||card.stage==='lie-entry'||card.stage==='lie-select')add(app,box('private-prompt',el('span','tag',card.pack),heading(E.titles[card.type]),text(formatPrompt(card),'')));
   interaction(card);
   if(card.type!=='Z')add(app,button('Skip card',skip,'ghost'));
   return;
 }
 add(app,box('row between',el('span','logo-small','Spill It'),button('End game',()=>{if(confirm('End this game and return to setup?'))change(()=>{session=null;screen='setup'})},'ghost')));
 const max=session.settings.limit?Math.min(session.settings.limit,session.cards.length):session.cards.length;
 const progress=box('progress',box(''));progress.firstChild.style.width=Math.min(100,session.played/max*100)+'%';
 add(app,box('row between',text('Card '+(session.played+1)+' / '+max),text('Turn: '+who(card.p))),progress);
 if(session.lastSlip)add(app,box('panel',heading(who(session.lastSlip.playerId)+' · 2 sips'),text('First slip — rule ended. Any beverage counts, or pass.'),button('Dismiss',()=>refresh(()=>session.lastSlip=null),'ghost')));
 if(session.rules.length)add(app,box('stack',session.rules.map(r=>{
   const controls=box('stack',box('row between',button('Report slip',()=>{if(r.target!=null){refresh(()=>E.reportSlip(session,r.id,r.target));return}reportingRule=reportingRule===r.id?null:r.id;render()},'chip'),button('Remove rule',()=>refresh(()=>{session.rules=session.rules.filter(x=>x.id!==r.id);reportingRule=null}),'ghost')));
   if(reportingRule===r.id&&r.target==null)add(controls,text('Who slipped first?'),box('row',session.players.map(p=>button(p.name,()=>refresh(()=>{E.reportSlip(session,r.id,p.id);reportingRule=null}),'chip'))));
   return box('rule rule-block',box('grow',el('strong','','Active rule · '+(r.target==null?'Everyone':who(r.target))),text(r.text,'')),controls);
 })));
 let prompt=formatPrompt(card);
 let cardbox=box('gamecard',box('row between',el('span','tag',card.pack),button(cfg.favorites.includes(card.id)?'★':'☆',()=>change(()=>cfg.favorites=cfg.favorites.includes(card.id)?cfg.favorites.filter(x=>x!==card.id):[...cfg.favorites,card.id]),'chip')),el('h2','',E.titles[card.type]),card.type==='R'?el('span','tag light',card.scope==='player'?who(card.p):'Everyone'):null,el('p','prompt',prompt),card.partners.length?text('Answer together with '+card.partners.map(who).join(', '),''):null);
 cardbox.style.background=palette[session.used.length%palette.length];add(app,cardbox);
 if(session.passes[card.p]>0&&card.stage==='prompt'){
   let choices=[...new Set(session.cards.filter(x=>!session.used.includes(x.id)).map(x=>x.pack))];
   if(choices.length){let sel=select(choices.map(p=>[p,p]),choices[0],()=>{});add(app,box('panel',heading('Saved wildcard'),text('Replace this card with a card from a chosen pack.'),sel,button('Use wildcard',()=>refresh(()=>{session.passes[card.p]--;session.preferred=sel.value;E.finish(session,{skip:true})}),'secondary')))}
 }
 if(Object.keys(session.missions||{}).length)add(app,box('panel',heading('Pending secret missions'),Object.keys(session.missions).map(id=>box('row between',text(who(id)+' · before end of next turn'),button('Private mission',()=>{missionView={id,ready:false};render()},'chip')))));
 interaction(card);
 let footer=box('row between',button('Previous',()=>refresh(()=>session=E.undo(session)),'ghost',!session.undo.length),button('Skip',skip,'ghost'),button('Exclude card',()=>{if(confirm('Remove this card from future games and skip it now?'))refresh(()=>{if(!cfg.excluded.includes(card.id))cfg.excluded.push(card.id);E.finish(session,{skip:true})})},'ghost'));
 add(app,footer);
 if(session.settings.mode==='points'){let d=el('details');add(d,el('summary','','Scores'),scores());add(app,d)}
}
function formatPrompt(card){
 let prompt=card.text;
 if(card.type==='N')prompt='Never have I ever '+prompt+'.';
 if(card.type==='V')prompt='Who is most likely to '+prompt+'?';
 if(card.type==='C')prompt='Name: '+prompt;
 if(card.type==='W')prompt='Would you rather '+prompt+'?';
 if(card.type==='O')prompt=prompt+': overrated or underrated?';
 return prompt;
}
function passScreen(name,msg,action,label='I’m '+name){
 add(app,box('handoff-screen',el('span','handoff-icon','↔'),el('h2','','Pass the phone to '+name),text(msg),button(label,action,'primary')));
}
function holdToView(secret,onSeen){
 const hidden=el('p','secret-text','Task hidden. Hold the button to see it.');
 hidden.setAttribute('aria-live','off');
 const hold=button('Hold to view',()=>{},'hold-button secondary');hold.setAttribute('aria-label','Hold to view secret mission');
 let active=false;
 const show=()=>{if(active)return;active=true;hidden.textContent=secret;hidden.className='secret-text revealed';if(onSeen)onSeen()};
 const hide=()=>{active=false;hidden.textContent='Task hidden. Hold the button to see it.';hidden.className='secret-text'};
 hold.addEventListener('pointerdown',e=>{if(e?.button!==undefined&&e.button!==0)return;try{hold.setPointerCapture?.(e.pointerId)}catch{}show()});
 for(const event of ['pointerup','pointercancel','lostpointercapture','pointerleave','blur'])hold.addEventListener(event,hide);
 hold.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault?.();if(!e.repeat)show()}});
 hold.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault?.();hide()}});
 const visibility=()=>{if(document.hidden)hide()};
 window.addEventListener?.('blur',hide);document.addEventListener?.('visibilitychange',visibility);
 holdCleanup=()=>{hide();window.removeEventListener?.('blur',hide);document.removeEventListener?.('visibilitychange',visibility)};
 return box('stack',hidden,hold);
}
function pendingMissionScreen(){
 const {id,ready}=missionView, mission=session.missions?.[id];
 if(!mission){missionView=null;render();return}
 add(app,el('span','logo-small','Spill It'));
 if(!ready){passScreen(who(id),'Only this player should view the mission.',()=>{missionView.ready=true;render()});add(app,button('Back',()=>{missionView=null;render()},'ghost'));return}
 add(app,box('panel',heading('Private mission · '+who(id)),holdToView(mission.text),button('Mark complete',()=>refresh(()=>{E.claimMission(session,id);missionView=null}),'primary'),button('Hide and return',()=>{missionView=null;render()},'ghost')));
}
function panel(...items){add(app,box('panel',...items))}
function begin(c,stage,extra={}){refresh(()=>Object.assign(c,{stage,...extra}))}
function choicesFor(c){
 if(c.type==='W'){let i=c.text.indexOf(' or ');return i<0?[c.text,'Neither']:[c.text.slice(0,i),c.text.slice(i+4)]}
 if(c.type==='O')return ['Overrated','Underrated'];
 if(c.type==='V')return session.players.map(p=>p.id);
 return [];
}
function privateFlow(c,ids,opts,placeholder='Your answer'){
 if(c.stage==='prompt'){panel(text('Pass the phone privately. Answers stay hidden until everyone has submitted.'),button('Begin',()=>begin(c,'handoff',{voters:ids}),'primary'));return}
 const remaining=c.voters.filter(id=>!Object.hasOwn(c.entries,id));
 if(!remaining.length){
   if(c.stage==='reveal'){reveal(c);return}
   const judge=['B','Q'].includes(c.type)?who(c.p):'the group';
   passScreen(judge,'All answers are in. Nothing is shown until you reveal the results.',()=>begin(c,'reveal'),'Show results');return;
 }
 const id=remaining[0];
 if(c.stage==='handoff'){passScreen(who(id),(c.voters.length-remaining.length)+' of '+c.voters.length+' submitted. No answers are visible.',()=>begin(c,'answer'));return}
 const options=typeof opts==='function'?opts(id):opts;
 const submit=v=>{if(!E.submit(session,id,v))return;refresh(()=>c.stage=c.voters.every(v=>Object.hasOwn(c.entries,v))?'reveal-handoff':'handoff')};
 if(options?.length){panel(heading(who(id)+' — choose privately'),options.map(v=>button(c.type==='V'?who(v):v,()=>submit(v),'choice')),button('Pass',()=>submit('— passed —'),'ghost'))}
 else{let a=el('textarea');a.placeholder=placeholder;a.setAttribute('aria-label',placeholder);a.maxLength=300;panel(heading(who(id)+' — enter privately'),a,button('Submit',()=>{if(a.value.trim())submit(a.value)},'primary'),button('Pass',()=>submit('— passed —'),'ghost'))}
}
function reveal(c){
 if(['V','W','O'].includes(c.type)){
   let r=E.voteResult(c.entries);panel(heading('The votes are in'),Object.entries(r.counts).sort((a,b)=>b[1]-a[1]).map(([k,n])=>text((c.type==='V'?who(k):k)+' · '+n+' vote'+(n===1?'':'s'),'')),text(!r.winners.length?'No votes submitted.':r.winners.length>1?'It’s a tie.':'Most voted: '+(c.type==='V'?who(r.winners[0]):r.winners[0])),button('Continue',()=>complete(),'primary'));return;
 }
 if(c.type==='I'){const r=E.voteResult(c.entries);const winners=Object.keys(c.entries).filter(id=>r.counts[c.entries[id]]===1);panel(heading('Odd one out'),Object.entries(c.entries).map(([id,v])=>text(who(id)+': '+v,'')),text(winners.length?'Unique answers: '+winners.map(who).join(', '):'No unique answers.'),button('Continue',()=>complete(winners),'primary'));return}
 if(c.type==='Y'){const winners=Object.keys(c.entries).filter(id=>c.entries[id]===c.lie);panel(heading('The lie was…'),text(c.lie,''),Object.entries(c.entries).map(([id,v])=>text(who(id)+': '+v,'')),text(winners.length?'Correct guesses: '+winners.map(who).join(', '):'Nobody guessed correctly.'),button('Continue',()=>complete(winners),'primary'));return}
 if(c.type==='M'){let a=c.entries[c.p],b=c.entries[c.q],match=E.norm(a)===E.norm(b)&&a!=='— passed —';panel(heading(match?'Mind meld!':'Reveal'),text(who(c.p)+': '+a,''),text(who(c.q)+': '+b,''),text('The room can decide whether differently worded answers match.'),button('Match',()=>complete([c.p,c.q]),'primary',a==='— passed —'||b==='— passed —'),button('No match',()=>complete(),'secondary'));return}
 if(c.type==='Q'||c.type==='B'){
  panel(heading(c.type==='Q'?'Reveal & judge':'Judge: '+who(c.p)),c.type==='Q'?text(who(c.p)+'’s real answer: '+c.entries[c.p],''):null,
   text('Choose the best '+(c.type==='Q'?'prediction':'answer')+'.'),c.voters.filter(id=>id!==c.p).map(id=>button(who(id)+': '+c.entries[id],()=>complete([id]),'choice',c.entries[id]==='— passed —')),button('No winner / continue',()=>complete(),'ghost'));return;
 }
}
function timerUI(c,seconds,onExpire){
 const label=el('div','timer','');const update=(allowExpire=true)=>{let n=E.timerLeft(c);label.textContent=n===null?seconds+'s':n===0?'Time’s up!':n+'s';if(allowExpire&&n===0&&c.deadline!==null){c.deadline=null;c.remaining=0;commit();if(onExpire)onExpire()}};
 const controls=box('row',label,button(c.deadline!==null?'Pause':c.remaining>0?'Resume':'Start',()=>refresh(()=>{if(c.deadline!==null)E.timerPause(c);else if(c.remaining>0)E.timerResume(c);else E.timerStart(c,seconds)}),'secondary'),button('Reset',()=>refresh(()=>{c.deadline=null;c.remaining=null}),'ghost'));update(false);tick=setInterval(update,150);return controls;
}
function interaction(c){
 const type=c.type;
 if(type==='Z'){
   if(c.stage==='prompt'){passScreen(who(c.p),'A secret mission is waiting. Do not show the screen to the group.',()=>begin(c,'mission-ready'));add(app,button('Skip mission',skip,'ghost'));return}
   const accept=button('Accept and hide',()=>complete([],false,true),'primary',true);
   panel(heading('Secret mission · '+who(c.p)),text('Release the button to hide the task. Claim it privately when completed.'),holdToView(c.text,()=>accept.disabled=false),accept,button('Skip mission',skip,'ghost'));return
 }
 if(type==='I'){const options=c.text.slice(c.text.indexOf(':')+1).replace(/\.$/,'').split(/, or |, | or /).map(x=>x.trim());privateFlow(c,session.order,options);return}
 if(type==='Y'){
   if(c.stage==='prompt'){passScreen(who(c.p),'Only this player should see the next screen.',()=>begin(c,'lie-entry'));return}
   if(c.stage==='lie-handoff'){passScreen(who(c.p),'Choose the lie privately.',()=>begin(c,'lie-select'));return}
   if(c.stage==='lie-entry'){let inputs=[input('Statement 1'),input('Statement 2'),input('Statement 3')];panel(heading('Enter two truths and one lie'),inputs,button('Choose the lie',()=>{let values=inputs.map(x=>x.value.trim());if(values.every(Boolean)&&new Set(values.map(E.norm)).size===3)begin(c,'lie-select',{statements:values})},'primary'));return}
   if(c.stage==='lie-select'){panel(heading('Mark the lie privately'),c.statements.map(v=>button(v,()=>begin(c,'handoff',{lie:v,voters:session.order.filter(id=>id!==c.p)}),'choice')));return}
   privateFlow(c,session.order.filter(id=>id!==c.p),c.statements);return;
 }
 if(['V','W','O'].includes(type)){privateFlow(c,session.order,choicesFor(c));return}
 if(type==='M'){privateFlow(c,[c.p,c.q],null,'One short answer');return}
 if(type==='Q'){privateFlow(c,[c.p,...session.order.filter(x=>x!==c.p)],null,'Your answer / prediction');return}
 if(type==='B'){
   if(!c.hands){c.hands={};let pool=E.shuffle(ANSWERS);const ids=session.order.filter(i=>i!==c.p);for(let i=0;i<ids.length;i++)c.hands[ids[i]]=Array.from({length:5},(_,j)=>pool[(i*5+j)%pool.length]);commit()}
   privateFlow(c,session.order.filter(i=>i!==c.p),id=>c.hands[id]);return;
 }
 if(type==='C'){
  if(c.stage==='prompt'){panel(text('Take turns naming an answer. No repeats. 10 seconds each.'),button('Begin category',()=>begin(c,'category',{categoryOrder:[...session.order.slice(session.order.indexOf(c.p)),...session.order.slice(0,session.order.indexOf(c.p))],answers:[],categoryIndex:0,deadline:Date.now()+10000}),'primary'));return}
  let id=c.categoryOrder[c.categoryIndex%c.categoryOrder.length];let a=input('New answer');let msg=el('p','error','');
  let submit=()=>{if(!a.value.trim()||E.timerLeft(c)===0)return;if(c.answers.some(x=>E.norm(x.answer)===E.norm(a.value))){msg.textContent='Already used. Try another!';return}refresh(()=>{c.answers.push({id,answer:a.value.trim()});c.categoryIndex++;E.timerStart(c,10)})};
  a.onkeydown=e=>{if(e.key==='Enter')submit()};
  const time=timerUI(c,10,()=>refresh(()=>c.stage='category-ended'));
  if(c.stage==='category-ended'){panel(heading(who(id)+' ran out of time'),text(c.answers.length+' unique answers'),button('Continue',()=>complete(c.categoryIndex?[c.categoryOrder[(c.categoryIndex-1)%c.categoryOrder.length]]:[]),'primary'));return}
  panel(heading(who(id)+' — your answer'),time,box('row',box('grow',a),button('Submit',submit,'primary')),msg,text('Used: '+(c.answers.map(x=>x.answer).join(' · ')||'None')),button('Stuck / end round',()=>complete(c.categoryIndex?[c.categoryOrder[(c.categoryIndex-1)%c.categoryOrder.length]]:[]),'secondary'));return;
 }
 if(type==='F'){panel(text(who(c.p)+' has five seconds to answer.'),timerUI(c,5),button('Challenge completed',()=>complete([c.p]),'primary'),button('Time’s up / pass',()=>complete(),'secondary'));return}
 if(type==='D'||type==='A'){
  panel(text(who(c.p)+' versus '+who(c.q)+(type==='A'?' · Each takes a side and argues for 20 seconds.':' · The room judges the challenge.')),timerUI(c,20),heading('Choose winner'),box('choice-grid',button(who(c.p),()=>complete([c.p]),'primary'),button(who(c.q),()=>complete([c.q]),'primary')),button('Tie / no winner',()=>complete(),'ghost'));return;
 }
 if(type==='H'){
  if(c.stage==='prompt'){panel(text('Build a story one sentence per player.'),button('Start story',()=>begin(c,'story',{story:[],storyIndex:0,storyOrder:[...session.order.slice(session.order.indexOf(c.p)),...session.order.slice(0,session.order.indexOf(c.p))]}),'primary'));return}
  if(c.storyIndex>=c.storyOrder.length){panel(heading('Your story'),text(c.text,''),
  c.story.map(x=>text(who(x.id)+': '+x.line,'')),button('Continue',()=>complete(),'primary'));return}
  const id=c.storyOrder[c.storyIndex],a=el('textarea');a.placeholder='Add one sentence';a.maxLength=300;panel(heading(who(id)+' continues'),text(c.story.map(x=>x.line).join(' ')||c.text,''),a,button('Add sentence',()=>{if(a.value.trim())refresh(()=>{c.story.push({id,line:a.value.trim()});c.storyIndex++})},'primary'),button('Pass turn',()=>refresh(()=>c.storyIndex++),'ghost'));return;
 }
 if(type==='L'){
  const options=c.text.split(',').map(x=>x.trim());c.rank??=[];panel(heading('Rank from most to least important'),text(c.rank.length?c.rank.map((x,i)=>(i+1)+'. '+x).join(' · '):'Select first choice'),options.filter(x=>!c.rank.includes(x)).map(v=>button(v,()=>refresh(()=>c.rank.push(v)),'choice')),c.rank.length===options.length?button('Explain and continue',()=>complete(),'primary'):null,button('Reset ranking',()=>refresh(()=>c.rank=[]),'ghost'));return;
 }
 if(type==='R'){const target=c.scope==='player'?who(c.p):'Everyone';panel(heading(target+' — first slip ends the rule'),text('The first slip takes 2 sips of any beverage, or pass. '+(c.scope==='player'?'Replaces any existing rule for this player.':'Replaces the current group rule.')+' No time limit.'),button('Activate rule',()=>complete([],true),'primary'),button('Do not activate',()=>complete(),'ghost'));return}
 if(type==='J'){
  let action=c.text.startsWith('Reverse')?'reverse':c.text.startsWith('Choose who')?'next':c.text.startsWith('Choose the next')?'pack':c.text.startsWith('Trade')?'swap':c.text.startsWith('Choose another')?'joint':c.text.startsWith('Bank')?'pass':c.text.startsWith('Choose any')?'bonus':'kindness';
  let targets=action==='pack'?[...new Set(session.cards.filter(x=>!session.used.includes(x.id)).map(x=>x.pack))]:['next','swap','joint','bonus'].includes(action)?session.order.filter(x=>!['swap','joint'].includes(action)||x!==c.p):[];
  if(targets.length)panel(targets.map(t=>button(action==='pack'?t:who(t),()=>refresh(()=>E.setEffect(session,action,t)),'choice')));
  else if(action==='pack')panel(text('No undrawn packs remain.'),button('Continue',()=>complete(),'primary'));
  else panel(button(action==='kindness'?'Share and continue':'Activate',()=>refresh(()=>E.setEffect(session,action)),'primary'));
  return;
 }
 if(type==='N'){panel(text('Everyone who has done it raises a hand, shares a story, or passes.'),button('Continue',()=>complete(),'primary'));return}
 panel(text(type==='T'||type==='S'?'Share your answer if you want. Everyone may ask a follow-up.':'Complete the prompt as a group or pass.'),button(type==='T'||type==='S'?'Continue':'Done',()=>complete(),'primary'));
}
render();
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
