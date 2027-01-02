'use strict';
const VERSION='v2.6.3';
const E=Spill, app=document.getElementById('app'), KEY='spill-v2-settings', SESSION='spill-v2-session';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const oldNames=load('spill',[]), oldPacks=load('spillOn',['Warmup']), oldCustom=load('spillCards',[]);
let cfg=load(KEY,{players:oldNames.filter((x,i,a)=>a.findIndex(y=>y.toLowerCase()===x.toLowerCase())===i).map((name,i)=>({id:'p'+i,name})),packs:oldPacks,levels:['Chill','Party'],limit:60,mode:'classic',custom:oldCustom,favorites:[],excluded:[],favoritesOnly:false});
cfg={players:[],packs:['Warmup'],levels:['Chill','Party'],limit:60,mode:'classic',custom:[],favorites:[],excluded:[],favoritesOnly:false,recent:[],...cfg};
// The v2.4 default is Classic Party. Existing competitive settings remain.
if(!cfg.outcomeVersion){cfg.mode=cfg.mode==='points'?'points':'classic';cfg.outcomeVersion=1;cfg.penalties={}}
cfg.format??='party';cfg.maxDepth??=2;if(cfg.format==='party'&&cfg.packs.some(p=>E.icePacks.includes(p)||p===E.connectionPack))cfg.format='mixed';if(cfg.format==='deep'&&cfg.maxDepth<2)cfg.maxDepth=2;if(cfg.format==='connection'&&cfg.maxDepth>3)cfg.maxDepth=3;cfg.flow??='quick';cfg.penalties??={};if(!E.modes[cfg.mode])cfg.mode='classic';
// Replace retired pack selections on upgrade; active games keep their original deck.
const replacementPacks=['Around the USA','Around the World','Travel & Adventure'];
if(cfg.packs.includes('New England')){
 cfg.packs=[...new Set(cfg.packs.flatMap(p=>p==='New England'?replacementPacks:[p]))];
}
for(const key of ['favorites','excluded','recent'])cfg[key]=[...new Set(cfg[key].filter(id=>!id.startsWith('New England:')).map(id=>E.revisedIds[id]||id))];
save(KEY,cfg);
let session=load(SESSION,null), screen=session?.version===2?(session.finished&&!session.pendingOutcomes?.length?'summary':'resume'):'setup', error='', tick=null;
let reportingRule=null, missionView=null, holdCleanup=null, openGroups=new Set(['Party starters']), gameToolsOpen=false, setupAdvanced=false, resultEditing=false, endFrom='game';
// Upgrade old timed rules to one group rule; retain personal rules if already scoped.
if(session?.version===2){
 E.initOutcomes(session);session.settings.penalties??={};session.settings.flow??='quick';
 const scoped=new Map();
 for(const rule of session.rules||[])scoped.set(rule.target??null,{id:rule.id,text:rule.text,target:rule.target??null});
 session.rules=[...scoped.values()];
 if(screen==='resume'){E.pauseSession(session);protectPrivateRound()}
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
const commit=()=>{if(session?.used){cfg.recent=[...new Set([...(cfg.recent||[]),...session.used.map(id=>E.revisedIds[id]||id)])].slice(-150)}save(KEY,cfg);if(session)save(SESSION,session);else try{localStorage.removeItem(SESSION)}catch{}};
function change(fn){fn();error='';commit();render()}
function catalog(){return E.catalog({...P,Custom:cfg.custom})}
const conversational=()=>['icebreakers','deep','connection'].includes(cfg.format);
function packAllowed(pack){const ice=E.icePacks.includes(pack),connection=pack===E.connectionPack;
 if(cfg.format==='connection')return connection;
 if(cfg.format==='icebreakers')return ice;
 if(cfg.format==='deep')return ice&&pack!==E.icePacks[0];
 if(cfg.format==='party')return !ice&&!connection;
 return true
}
function available(){return catalog().filter(c=>packAllowed(c.pack)&&cfg.packs.includes(c.pack)&&(c.depth?c.depth<=cfg.maxDepth:!conversational()&&cfg.levels.includes(c.level))&&c.min<=cfg.players.length&&!cfg.excluded.includes(c.id)&&(!cfg.favoritesOnly||cfg.favorites.includes(c.id))&&(cfg.mode!=='casual'||!(c.type==='J'&&(/bonus point|shield/.test(c.text)))))}
const quick=()=>session?.settings?.flow!=='tracked';
const who=id=>E.player(session,id)?.name||'Player';
function reset(){if(holdCleanup){holdCleanup();holdCleanup=null}app.replaceChildren();clearInterval(tick);tick=null}
function render(){reset();app.className='screen-'+screen;if(screen==='setup')setup();else if(screen==='resume')resume();else if(screen==='end-confirm')endConfirm();else if(screen==='summary')finishScreen();else game()}
const quickPacks=['Warmup','Hot Takes','Random','Would You Rather','Story Time','Fill the Blank','How Well Do You Know Me?','Plot Twist'];
const formatNames={party:'Party',icebreakers:'Icebreakers',deep:'Deep Dive',connection:'Closer Connections',mixed:'Mixed'};
function applyFormat(format){cfg.format=format;cfg.levels=['Chill','Party'];cfg.favoritesOnly=false;cfg.maxDepth=format==='deep'||format==='connection'?3:2;cfg.limit=format==='connection'?18:30;cfg.packs=format==='connection'?[E.connectionPack]:format==='icebreakers'?[...E.icePacks]:format==='deep'?E.icePacks.slice(1):format==='mixed'?[...quickPacks,...E.icePacks]:[...quickPacks];if(format!=='party')openGroups.add('Icebreakers & connections')}
const groups={'Icebreakers & connections':[...E.icePacks,E.connectionPack],'Party starters':['Warmup','Random','Chaos','Plot Twist','Unhinged'],'Conversation':['Hot Takes','Story Time','How Well Do You Know Me?','Confessions','Raw','Spicy','Couples','Adulting'],'Party games':['Fill the Blank','Would You Rather'],'Themes':['Theatre','Food','Movies & TV','Music'],'Places & Travel':replacementPacks,'Decades':['70s','80s','90s','2000s','2010s'],'Your cards':['Custom']};
function setup(){
 const cards=catalog(),ready=available(),mixedIncomplete=cfg.format==='mixed'&&ready.length>0&&(!ready.some(c=>c.depth)||!ready.some(c=>!c.depth));
 add(app,box('setup-header',box('row between',el('h1','wordmark','Spill It'),versionTag()),text('Good questions. Bad answers. Better stories.','tagline'),text('Adults · Drinking optional · Pass anytime','tiny')));
 const name=input('Player name');name.maxLength=24;name.autocomplete='off';
 const addPlayer=()=>{let n=name.value.trim();if(!n)return;if(cfg.players.some(p=>p.name.toLowerCase()===n.toLowerCase())){error='Choose a unique player name.';render();return}change(()=>cfg.players.push({id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:n}));app.querySelector?.('input')?.focus({preventScroll:true})};
 name.onkeydown=e=>{if(e.key==='Enter')addPlayer()};
 add(app,box('panel',heading('Players'),box('row',box('grow',name),button('Add',addPlayer,'primary')),box('row',cfg.players.map(p=>button(p.name+' ×',()=>change(()=>cfg.players=cfg.players.filter(x=>x.id!==p.id)),'chip'))),text(cfg.players.length+' added · at least 2 required')));
 const fmt=select(Object.entries(formatNames),cfg.format,v=>change(()=>applyFormat(v)));fmt.setAttribute('aria-label','Game format');
 const depth=select([[1,'Casual'],[2,'Getting Personal'],[3,'Deep Connections'],[4,'Unfiltered']].filter(([n])=>(cfg.format!=='connection'||n<=3)&&(cfg.format!=='deep'||n>=2)).map(([n,l])=>[String(n),l]),String(cfg.maxDepth),v=>change(()=>cfg.maxDepth=+v));depth.setAttribute('aria-label','Maximum conversation depth');
 add(app,box('panel',heading('Game format'),fmt,cfg.format==='connection'?text('18 questions by default; choose 36 for the full deck. Both players, or everyone in a group, answer aloud.'):cfg.format==='icebreakers'||cfg.format==='deep'?text('Start lighter and move gradually toward your selected depth. Everyone answers aloud.'):cfg.format==='mixed'?text('Start with an icebreaker, then alternate conversation with party challenges.'):text('Traditional party cards and challenges.'),cfg.format!=='party'?el('label','','Maximum conversation depth'):null,cfg.format!=='party'?depth:null,cfg.format!=='party'?text('Personal questions are always optional.'):null)); 
 let packs=box('panel',box('row between',heading('Card packs'),el('span','selection-count',cfg.packs.filter(packAllowed).length+' selected')),box('row',button(cfg.format==='party'?'Quick mix':'Reset format',()=>change(()=>applyFormat(cfg.format)),'secondary chip'),button('Select all',()=>change(()=>cfg.packs=Object.keys(P).concat(cfg.custom.length?['Custom']:[]).filter(packAllowed)),'chip'),button('Clear',()=>change(()=>cfg.packs=[]),'chip')));
 for(const [g,items] of Object.entries(groups)){
   const list=items.filter(k=>(k!=='Custom'||cfg.custom.length)&&packAllowed(k));if(!list.length)continue;
   const count=list.filter(k=>cfg.packs.includes(k)).length;
   const toggle=button(g+' · '+count+'/'+list.length+(openGroups.has(g)?'  −':'  +'),()=>{openGroups.has(g)?openGroups.delete(g):openGroups.add(g);render()},'group-toggle');
   toggle.setAttribute('aria-expanded',String(openGroups.has(g)));add(packs,toggle);
   if(openGroups.has(g))add(packs,box('row pack-options',list.map(k=>{const total=cards.filter(c=>c.pack===k).length, permitted=cards.filter(c=>c.pack===k&&(!c.depth||c.depth<=cfg.maxDepth)).length;const b=button(k+' · '+(permitted===total?total:permitted+'/'+total),()=>change(()=>cfg.packs=cfg.packs.includes(k)?cfg.packs.filter(x=>x!==k):[...cfg.packs,k]),'chip '+(cfg.packs.includes(k)?'selected':''));b.setAttribute('aria-pressed',String(cfg.packs.includes(k)));return b})));
 }
 if(cfg.format!=='party')add(packs,text('Pack counts reflect the selected maximum conversation depth.','tiny'));
 add(app,packs);
 if(conversational()&&ready.length){const plan=E.conversationPlan(ready,cfg.limit,cfg.format);add(app,box('conversation-plan',text('Conversation path','tiny'),box('row',plan.filter(p=>p.count).map(p=>el('span','phase-tag',(cfg.format==='connection'?['','Discovery','Understanding','Connection'][p.depth]:E.depthNames[p.depth])+' · '+p.count)))))}
 const levels=['Chill','Party','Spicy','Unfiltered','Deep'];
 if(!conversational())add(app,box('panel compact-panel',heading('Intensity'),box('row',levels.map(l=>{const b=button(l,()=>change(()=>cfg.levels=cfg.levels.includes(l)?cfg.levels.filter(x=>x!==l):[...cfg.levels,l]),'chip '+(cfg.levels.includes(l)?'selected':''));b.setAttribute('aria-pressed',String(cfg.levels.includes(l)));return b})),text('Chill and Party by default. Adult and personal topics are opt-in.')));
 add(app,box('panel',heading('Game settings'),el('label','','Length'),select(cfg.format==='connection'?[['18','Short connection · 18 cards'],['36','Full connection · 36 cards'],['0','All available cards']]:[['18','Short · 18 cards'],['30','Quick · 30 cards'],['36','36 cards'],['60','Standard · 60 cards'],['100','Long · 100 cards'],['0','Until the deck is exhausted']],String(cfg.limit),v=>change(()=>cfg.limit=+v)),!conversational()?el('label','','Play style'):null,!conversational()?select([['quick','Quick play · talk and tap'],['tracked','Tracked play · detailed rounds']],cfg.flow,v=>change(()=>cfg.flow=v)):text('Everyone answers aloud; no typing or separate voting.'),el('label','',conversational()?'Optional alternative':'Penalty system'),select(Object.entries(E.modes),cfg.mode,v=>change(()=>{cfg.mode=v;cfg.penalties={}})),text(cfg.mode==='casual'?'No penalties or scoring.':conversational()?'Optional: '+E.consequences[E.policy(cfg,'minor')].label+' · Passing is always free.':'Minor: '+E.consequences[E.policy(cfg,'minor')].label+' · Major: '+E.consequences[E.policy(cfg,'major')].label),cfg.mode!=='casual'?button('Customize consequences',()=>{setupAdvanced=!setupAdvanced;render()},'secondary'):null));
 const custom=input('Write a custom question');
 let customPanel=box('panel',heading('Custom cards'),box('row',box('grow',custom),button('Add',()=>{let v=custom.value.trim();if(v&&!cfg.custom.some(q=>E.norm(q)===E.norm(v)))change(()=>{cfg.custom.push(v);if(!cfg.packs.includes('Custom'))cfg.packs.push('Custom')})},'secondary')),box('stack',cfg.custom.map((q,i)=>box('row',box('grow',text(q,'')),button('Remove',()=>change(()=>cfg.custom.splice(i,1)),'chip')))));
 if(cfg.excluded.length)add(customPanel,button('Restore excluded cards ('+cfg.excluded.length+')',()=>change(()=>cfg.excluded=[]),'ghost'));
 const extra=button((setupAdvanced?'Hide':'More')+' options',()=>{setupAdvanced=!setupAdvanced;render()},'group-toggle');extra.setAttribute('aria-expanded',String(setupAdvanced));add(app,extra);
 if(setupAdvanced&&cfg.mode!=='casual'){
  const settings=box('panel',heading('Replace default consequences'),text('Select your preferred consequence for minor and major outcomes. Players can always decline or choose an alternative.'));
  for(const kind of conversational()?['minor']:['minor','major'])add(settings,el('label','',kind==='minor'?'Minor penalty':'Major penalty'),select([['','Mode default'],...E.choicesForPenalty(kind).map(k=>[k,E.consequences[k].label])],cfg.penalties[kind]||'',v=>change(()=>{if(v)cfg.penalties[kind]=v;else delete cfg.penalties[kind]})));
  add(app,settings);
 }
 if(setupAdvanced)add(app,box('panel',button(cfg.favoritesOnly?'✓ Favorites only':'Favorites only ('+cfg.favorites.length+')',()=>change(()=>cfg.favoritesOnly=!cfg.favoritesOnly),cfg.favoritesOnly?'selected':'')),!conversational()?customPanel:null);
 add(app,box('setup-action stack',text(ready.length+' playable · '+cfg.players.length+' players'+(ready.length?' · '+Math.min(cfg.limit||ready.length,ready.length)+' cards this game':'')),mixedIncomplete?text('Mixed needs at least one playable conversation pack and one party pack.','error'):null,error?text(error,'error'):null,button('Start game',()=>{if(mixedIncomplete){error='Choose both kinds of packs, or switch game format.';render();return}if(cfg.players.length<2||!ready.length){error='Add at least two players and choose playable packs and intensities.';render();return}session=E.start(cfg.players,ready,{limit:cfg.limit,mode:cfg.mode,flow:conversational()?'quick':cfg.flow,format:cfg.format,maxDepth:cfg.maxDepth,penalties:{...cfg.penalties},recent:cfg.recent.slice(-150)});E.draw(session);screen='game';commit();render();window.scrollTo(0,0)},'primary')));
}
function versionTag(){return el('span','version-label',VERSION)}
function brand(){return box('brand-lockup',el('span','logo-small','Spill It'),versionTag())}
function protectPrivateRound(){
 const c=session?.current;if(!c)return;
 if(c.stage==='answer')c.stage='handoff';
 if(c.type==='Y'&&c.stage==='lie-select')c.stage='lie-handoff';
 if(c.type==='Y'&&c.stage==='lie-entry')c.stage='prompt';
 if(c.type==='Z')c.stage='prompt';
}
function closeOverlays(){gameToolsOpen=false;reportingRule=null;resultEditing=false;missionView=null}
function pauseGame(){if(!session||screen!=='game'||(session.finished&&!session.pendingOutcomes?.length))return;change(()=>{E.pauseSession(session);protectPrivateRound();closeOverlays();screen='resume'});window.scrollTo(0,0)}
function resumeGame(){change(()=>{E.resumeSession(session);screen='game'});window.scrollTo(0,0)}
function requestEnd(){
 if(!session)return;endFrom=screen;
 change(()=>{if(screen==='game'){E.pauseSession(session);protectPrivateRound()}closeOverlays();screen='end-confirm'});window.scrollTo(0,0)
}
function cancelEnd(){if(endFrom==='resume'){change(()=>screen='resume')}else resumeGame()}
function finalEnd(){change(()=>{E.endSession(session);closeOverlays();screen='summary'});window.scrollTo(0,0)}
function resume(){add(app,brand(),box('session-view',heading('Game paused'),text(session.played+' cards completed · '+session.players.length+' players'),text('Your game is saved. Any running timer is frozen.'),button('Resume game',resumeGame,'primary'),button('End game',requestEnd,'ghost danger')))}
function endConfirm(){add(app,brand(),box('session-view',heading('End this game?'),text(session.played+' cards completed · '+session.skipped+' skipped'),text('You’ll see your final results. The current unfinished card and any unconfirmed penalties will not count.'),button('End & view results',finalEnd,'primary'),button(endFrom==='resume'?'Keep paused':'Keep playing',cancelEnd,'secondary')))}
function gameToolbar(menu=false){
 const tools=box('session-tools',button('Pause game',pauseGame,'session-control'),button('End game',requestEnd,'session-control end-control'));
 if(menu){const b=button(gameToolsOpen?'×':'⋯',()=>{gameToolsOpen=!gameToolsOpen;render()},'menu-control');b.setAttribute('aria-label',gameToolsOpen?'Close game menu':'Game menu');b.setAttribute('aria-expanded',String(gameToolsOpen));add(tools,b)}
 return box('game-toolbar',brand(),tools)
}
function refresh(fn){fn();commit();render()}
function settle(){if(quick()&&session.pendingOutcomes?.length)E.resolveOutcomes(session)}
function complete(winners=[],rule=false,mission=false,extra={}){gameToolsOpen=false;reportingRule=null;resultEditing=false;refresh(()=>{E.finish(session,{winners,rule,mission,...extra});settle()});window.scrollTo(0,0)}
function fail(ids,winners=[]){complete(winners,false,false,{failed:ids})}
function affected(ids){complete([],false,false,{affected:ids})}
function skip(){gameToolsOpen=false;reportingRule=null;resultEditing=false;refresh(()=>E.finish(session,{skip:true}));window.scrollTo(0,0)}
function finishScreen(){
 const scored=E.rewardEnabled(session.settings),best=Math.max(...session.players.map(p=>session.scores[p.id])),leaders=session.players.filter(p=>session.scores[p.id]===best);
 const leader=(!scored||!session.played||session.players.every(p=>session.scores[p.id]===0))?null:box('final-leader',text(leaders.length===1?'Top score':'Tied for top score'),heading(leaders.map(p=>p.name).join(', ')),text(best+' point'+(best===1?'':'s')));
 add(app,brand(),!session.endedEarly&&quick()&&!session.unconfirmedDiscarded?quickResult():null,box('finish stack',el('h2','',session.endedEarly?'Game ended':'Game complete'),box('final-stats',box('final-stat',el('strong','',String(session.played)),text('Completed')),box('final-stat',el('strong','',String(session.skipped)),text('Skipped')),box('final-stat',el('strong','',String(session.players.length)),text('Players'))),session.unconfirmedDiscarded?text('Unconfirmed consequences were not counted.'):null,leader,scored?scores('Final scoreboard'):box('panel',heading('Players'),text(session.players.map(p=>p.name).join(' · '),'')),button('Return to setup',()=>change(()=>{session=null;closeOverlays();screen='setup'}),'primary'),!session.endedEarly&&!session.unconfirmedDiscarded&&session.undo.length?button('Previous card',()=>refresh(()=>{session=E.undo(session);screen='game'}),'ghost'):null))
}
function scores(title='Scoreboard'){return box('panel',heading(title),[...session.players].sort((a,b)=>session.scores[b.id]-session.scores[a.id]).map(p=>box('score',el('span','',p.name),el('strong','',String(session.scores[p.id])))))}
function game(){
 if(session.pendingOutcomes?.length){if(quick()){settle();commit()}else{outcomeScreen();return}}
 if(session.finished){screen='summary';commit();render();return}const c=session.current;if(!c){E.draw(session);commit();if(!session.current){render();return}}
 const card=session.current;
 if(missionView){add(app,gameToolbar());pendingMissionScreen();return}
 // Private handoffs replace the entire game screen; no previous answer or card controls remain.
 if(card.type==='Z'||['handoff','answer','reveal-handoff','lie-entry','lie-select','lie-handoff'].includes(card.stage)){
   add(app,gameToolbar(),text('Private round · '+(session.played+1),'tiny'));
   if(card.stage==='answer'||card.stage==='lie-entry'||card.stage==='lie-select')add(app,box('private-prompt',el('span','tag',card.pack),heading(E.titles[card.type]),text(formatPrompt(card),''),outcomePreview(card)));
   if(quick()&&card.stage==='prompt')add(app,quickResult());
   interaction(card);
   if(card.type!=='Z')add(app,button('Skip card',skip,'ghost'));
   return;
 }
 add(app,gameToolbar(true));
 if(gameToolsOpen){const menu=box('panel game-menu',heading('Game menu'),button('Exclude this card',()=>{if(confirm('Remove this card from future games and skip it now?'))refresh(()=>{if(!cfg.excluded.includes(card.id))cfg.excluded.push(card.id);E.finish(session,{skip:true});gameToolsOpen=false})},'ghost'));
 if(E.rewardEnabled(session.settings))add(menu,scores());add(app,menu)}
 const max=session.settings.limit?Math.min(session.settings.limit,session.cards.length):session.cards.length;
 const progress=box('progress',box(''));progress.firstChild.style.width=Math.min(100,session.played/max*100)+'%';
 add(app,box('row between',text('Card '+(session.played+1)+' / '+max),text('Turn: '+who(card.p),'turn-name')),progress);
 if(!quick()&&session.lastSlip)add(app,box('panel slip-result',box('row between',heading('Rule ended · '+who(session.lastSlip.playerId)),button('Dismiss',()=>refresh(()=>session.lastSlip=null),'ghost chip')),text('First slip recorded.')));
 if(quick())add(app,quickResult());else if(session.lastRewards?.length||session.lastShields?.length)add(app,rewardSummary());
 if(session.rules.length){
   const rules=box('active-rules');
   for(const r of session.rules){
     const label=r.target==null?'Everyone':who(r.target);
     add(rules,box('rule-summary',box('grow',el('strong','','Rule · '+label),text(r.text,'rule-text')),button('Slip',()=>{if(quick()&&r.target!=null)refresh(()=>{E.reportSlip(session,r.id,r.target);resultEditing=false;settle()});else{reportingRule=reportingRule===r.id?null:r.id;render()}},'chip')));
     if(reportingRule===r.id){const ids=r.target==null?session.order:[r.target];add(rules,box('panel slip-picker',heading('Who slipped first?'),box('row',ids.map(id=>button(who(id),()=>refresh(()=>{E.reportSlip(session,r.id,id);resultEditing=false;settle();reportingRule=null}),'chip'))),button('Cancel',()=>{reportingRule=null;render()},'ghost'),button('Remove rule without a slip',()=>refresh(()=>{session.rules=session.rules.filter(x=>x.id!==r.id);reportingRule=null}),'ghost')))}
   }
   add(app,rules);
 }
 let prompt=formatPrompt(card);
 let cardbox=box('gamecard',box('row between',el('span','tag',card.pack),button(cfg.favorites.includes(card.id)?'★':'☆',()=>change(()=>cfg.favorites=cfg.favorites.includes(card.id)?cfg.favorites.filter(x=>x!==card.id):[...cfg.favorites,card.id]),'chip')),box('row between',el('h2','mechanic-title',(card.depth?'Everyone answers':E.titles[card.type])),el('span','scope-label',card.depth?(card.pack===E.connectionPack?['','Discovery','Understanding','Connection'][card.depth]:E.depthNames[card.depth]):card.type==='R'?(card.scope==='player'?who(card.p):'Everyone'):roleFor(card))),el('p','prompt',prompt),outcomePreview(card),card.partners.length?text('Answer together with '+card.partners.map(who).join(', '),''):null);
 cardbox.style.background=palette[session.used.length%palette.length];add(app,cardbox);
 if(session.shields?.[card.p])add(app,box('shield-note',text(who(card.p)+' has a shield for their next penalty.','')));
 if(session.passes[card.p]>0&&card.stage==='prompt'){
   let choices=[...new Set(session.cards.filter(x=>!session.used.includes(x.id)).map(x=>x.pack))];
   if(choices.length){let sel=select(choices.map(p=>[p,p]),choices[0],()=>{});add(app,box('panel',heading('Saved wildcard'),text('Replace this card with a card from a chosen pack.'),sel,button('Use wildcard',()=>refresh(()=>E.useWildcard(session,sel.value)),'secondary')))}
 }
 if(Object.keys(session.missions||{}).length)add(app,quick()?box('row',Object.keys(session.missions).map(id=>button(who(id)+' · secret mission',()=>{missionView={id,ready:false};render()},'chip'))):box('panel',heading('Pending secret missions'),Object.keys(session.missions).map(id=>box('row between',text(who(id)+' · before end of next turn'),button('Private mission',()=>{missionView={id,ready:false};render()},'chip')))));
 if(card.depth){
   const key=E.policy(session.settings,'minor');
   add(app,box('quick-note',text('Start with '+who(card.p)+', then go around the group. Answer, listen, or pass freely.')));
   if(card.stage==='ice-alternative'){
     card.optedIn??=[];
     add(app,box('panel',text('Select only players who actively choose the optional alternative.'),box('row',session.order.map(id=>button(who(id),()=>refresh(()=>card.optedIn=card.optedIn.includes(id)?card.optedIn.filter(x=>x!==id):[...card.optedIn,id]),'chip '+(card.optedIn.includes(id)?'selected':'')))),button('Record alternatives',()=>affected(card.optedIn),'primary',!card.optedIn.length),button('Back',()=>begin(card,'prompt'),'ghost')));
   }else add(app,box('action-dock',button('Next card',()=>complete(),'primary'),key!=='none'?button('Choose optional alternative',()=>begin(card,'ice-alternative'),'ghost chip'):null,box('game-footer',button('Undo',()=>refresh(()=>session=E.undo(session)),'ghost',!session.undo.length),button('Skip',skip,'ghost'))));
   return
 }
 if(['T','S','E'].includes(card.type)){
   add(app,box('quick-note',text(card.type==='N'?'Raise a hand if you have. Share a story if you want.':card.type==='T'||card.type==='S'?'Share an answer, or pass.':'Complete the prompt together, or pass.')));
   add(app,box('action-dock',button('Next card',()=>complete(),'primary'),box('game-footer',button('Undo',()=>refresh(()=>session=E.undo(session)),'ghost',!session.undo.length),button('Skip',skip,'ghost'))));return;
 }
 interaction(card);
 add(app,box('game-footer',button('Undo',()=>refresh(()=>session=E.undo(session)),'ghost',!session.undo.length),button('Skip',skip,'ghost')));


}
function quickResult(){
 const events=session.lastOutcomes||[], rewards=session.lastRewards||[], shields=session.lastShields||[];
 if(!events.length&&!rewards.length&&!shields.length&&!session.lastSlip)return null;
 const lines=[...events.map(e=>who(e.playerId)+' · '+E.consequences[e.key].label+(['question','group','dare','slogan','impression'].includes(e.key)?' — '+E.consequences[e.key].description:'')),...rewards.map(id=>who(id)+' +1 point'),...shields.map(id=>who(id)+' · shield used')];
 if(session.lastSlip)lines.unshift('Rule ended · '+who(session.lastSlip.playerId));
 const b=box('quick-result',box('row between',box('grow',text(lines.join(' · '),'result-line')),events.length?button(resultEditing?'Done':'Change',()=>{resultEditing=!resultEditing;render()},'ghost chip'):null));
 if(resultEditing)for(const e of events){const sel=select(E.choicesForPenalty(e.kind).map(k=>[k,E.consequences[k].label]),e.key,v=>refresh(()=>E.reviseLastOutcome(session,e.id,v)));sel.setAttribute('aria-label','Consequence for '+who(e.playerId));add(b,box('row',box('grow',text(who(e.playerId)),text(E.consequences[e.key].description),sel),button('Pass',()=>refresh(()=>E.reviseLastOutcome(session,e.id,'none')),'chip')))}
 return b
}
function outcomePreview(c){return box('outcome-preview',E.preview(c,session.settings).map(line=>text(line,'outcome-line')))}
function rewardSummary(){
 const rows=[];
 for(const id of session.lastRewards||[])rows.push(text(who(id)+' · +1 point','reward-line'));
 for(const id of session.lastShields||[])rows.push(text(who(id)+' · shield protected them','reward-line'));
 return box('reward-summary',rows);
}
function outcomeScreen(){
 add(app,gameToolbar(),text(E.modes[session.settings.mode]||'Classic Party','tiny'),heading('Round outcome'));
 if(session.lastRewards?.length||session.lastShields?.length)add(app,rewardSummary());
 for(const event of session.pendingOutcomes){
  const actual=E.consequences[event.key],origin=E.consequences[event.original];
  const opts=E.choicesForPenalty(event.kind);
  const controls=select(opts.map(k=>[k,E.consequences[k].label]),event.key,v=>refresh(()=>E.replaceOutcome(session,event.id,v)));controls.setAttribute('aria-label','Consequence for '+who(event.playerId));
  add(app,box('panel outcome-event',box('row between',heading(who(event.playerId)),el('span','tag',event.kind==='major'?'Major':'Minor')),text(event.reason),el('h2','',actual.label),text(actual.description),el('label','','Replace consequence'),controls,event.key!==event.original?button('Restore '+origin.label,()=>refresh(()=>E.replaceOutcome(session,event.id,event.original)),'ghost chip'):null,button('Pass — no consequence',()=>refresh(()=>E.replaceOutcome(session,event.id,'none')),'ghost')));
 }
 add(app,box('action-dock',button('Confirm & continue',()=>{refresh(()=>E.resolveOutcomes(session));window.scrollTo(0,0)},'primary'),button('Undo result',()=>refresh(()=>session=E.undo(session)),'ghost',!session.undo.length)));
}
function roleFor(c){if(['N','E','V','W','O','I','H','C'].includes(c.type))return 'Everyone';if(['D','A','M'].includes(c.type))return who(c.p)+' & '+who(c.q);if(c.type==='B')return 'Judge: '+who(c.p);return who(c.p)}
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
 for(const event of ['pointerup','pointercancel','lostpointercapture','pointerleave','blur'])hold.addEventListener(event,hide);hold.addEventListener('contextmenu',e=>{e.preventDefault?.();hide()});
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
 if(!ready){passScreen(who(id),'Only this player should view the mission.',()=>{missionView.ready=true;render()});add(app,button('Back',()=>{missionView=null;render()},'ghost'));return}
 add(app,box('panel',heading('Private mission · '+who(id)),holdToView(mission.text),button('Mark complete',()=>refresh(()=>{E.claimMission(session,id);missionView=null}),'primary'),button('Hide and return',()=>{missionView=null;render()},'ghost')));
}
function panel(...items){add(app,box('panel',...items))}
function begin(c,stage,extra={}){refresh(()=>Object.assign(c,{stage,...extra}));window.scrollTo(0,0)}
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
   if(c.stage==='reveal'||c.stage==='blank-winner'){reveal(c);return}
   const judge=['B','Q'].includes(c.type)?who(c.p):'the group';
   passScreen(judge,'All answers are in. Nothing is shown until you reveal the results.',()=>begin(c,'reveal'),'Show results');return;
 }
 const id=remaining[0];
 if(c.stage==='handoff'){passScreen(who(id),(c.voters.length-remaining.length)+' of '+c.voters.length+' submitted. No answers are visible.',()=>begin(c,'answer'));return}
 const options=typeof opts==='function'?opts(id):opts;
 const submit=v=>{if(!E.submit(session,id,v))return;refresh(()=>c.stage=c.voters.every(v=>Object.hasOwn(c.entries,v))?'reveal-handoff':'handoff');window.scrollTo(0,0)};
 if(options?.length){panel(heading(who(id)+' — choose privately'),options.map(v=>button(c.type==='V'?who(v):v,()=>submit(v),'choice')),button('Pass',()=>submit('— passed —'),'ghost'))}
 else{let a=el('textarea');a.placeholder=placeholder;a.setAttribute('aria-label',placeholder);a.maxLength=300;panel(heading(who(id)+' — enter privately'),a,button('Submit',()=>{if(a.value.trim())submit(a.value)},'primary'),button('Pass',()=>submit('— passed —'),'ghost'))}
}
function reveal(c){
 if(['V','W','O'].includes(c.type)){
   let r=E.voteResult(c.entries);panel(heading('The votes are in'),Object.entries(r.counts).sort((a,b)=>b[1]-a[1]).map(([k,n])=>text((c.type==='V'?who(k):k)+' · '+n+' vote'+(n===1?'':'s'),'')),text(!r.winners.length?'No votes submitted.':r.winners.length>1?'It’s a tie.':'Most voted: '+(c.type==='V'?who(r.winners[0]):r.winners[0])),button('Continue',()=>c.type==='V'&&r.winners.length===1?affected(r.winners):complete(),'primary'));return;
 }
 if(c.type==='I'){const r=E.voteResult(c.entries);const winners=Object.keys(c.entries).filter(id=>r.counts[c.entries[id]]===1);panel(heading('Odd one out'),Object.entries(c.entries).map(([id,v])=>text(who(id)+': '+v,'')),text(winners.length?'Unique answers: '+winners.map(who).join(', '):'No unique answers.'),button('Continue',()=>complete(winners),'primary'));return}
 if(c.type==='Y'){const winners=Object.keys(c.entries).filter(id=>c.entries[id]===c.lie);panel(heading('The lie was…'),text(c.lie,''),Object.entries(c.entries).map(([id,v])=>text(who(id)+': '+v,'')),text(winners.length?'Correct guesses: '+winners.map(who).join(', '):'Nobody guessed correctly.'),button('Continue',()=>complete(winners),'primary'));return}
 if(c.type==='M'){let a=c.entries[c.p],b=c.entries[c.q],match=E.norm(a)===E.norm(b)&&a!=='— passed —';panel(heading(match?'Mind meld!':'Reveal'),text(who(c.p)+': '+a,''),text(who(c.q)+': '+b,''),text('The room can decide whether differently worded answers match.'),button('Match',()=>complete([c.p,c.q]),'primary',a==='— passed —'||b==='— passed —'),button('No match',()=>complete(),'secondary'));return}
 if(c.type==='B'){
   if(c.stage==='blank-winner'){panel(heading(c.blankWinner?who(c.blankWinner)+' wins!':'No winner'),c.blankWinner?text(c.entries[c.blankWinner],''):null,button('Next card',()=>complete(c.blankWinner?[c.blankWinner]:[]),'primary'));return}
   if(!c.judgeOrder){c.judgeOrder=E.shuffle(c.voters.filter(id=>id!==c.p&&c.entries[id]!=='— passed —'));commit()}
   panel(heading('Judge: '+who(c.p)),text('Pick the funniest answer. Player names are hidden.'),c.judgeOrder.map((id,i)=>button((i+1)+'. '+c.entries[id],()=>begin(c,'blank-winner',{blankWinner:id}),'choice')),button('No winner',()=>begin(c,'blank-winner',{blankWinner:null}),'ghost'));return
 }
 if(c.type==='Q'){
  if(c.entries[c.p]==='— passed —'){panel(heading(who(c.p)+' passed'),text('No prediction result this round.'),button('Next card',()=>complete(),'primary'));return}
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
 if(quick()&&!c.forceDetailed&&c.stage==='prompt'&&['V','W','O','M','Q','B','I','Y','H','L','N','A'].includes(type)){
   const next=()=>complete();
   const controls=box('quick-actions');
   const more=(label,fn)=>button(label,fn,'ghost chip');
   const pickWinner=(ids,fn)=>box('choice-grid',ids.map(id=>button(who(id),()=>fn(id),'choice')));
   const multi=(label,ids,fn)=>{c.quickSelected??=[];return [box('row',ids.map(id=>button(who(id),()=>refresh(()=>c.quickSelected=c.quickSelected.includes(id)?c.quickSelected.filter(x=>x!==id):[...c.quickSelected,id]),'chip '+(c.quickSelected.includes(id)?'selected':'')))),button(c.quickSelected.length?label:'No result · next card',()=>fn(c.quickSelected),'primary')]};
   if(type==='V')add(controls,text('On three, point to your pick. Tap the most voted player.'),pickWinner(session.order,id=>affected([id])),button('Tie / no consensus',next,'secondary'),more('Private vote',()=>begin(c,'handoff',{voters:E.orderFrom(session,c.p)})));
   if(type==='W'||type==='O')add(controls,text('Say your choice aloud together.'),button('Next card',next,'primary'),more('Private vote',()=>begin(c,'handoff',{voters:E.orderFrom(session,c.p)})));
   if(type==='M')add(controls,text(who(c.p)+' and '+who(c.q)+': answer together on three.'),box('choice-grid',button('Match',()=>complete([c.p,c.q]),'primary'),button('No match',next,'secondary')),more('Private answers',()=>begin(c,'handoff',{voters:[c.p,c.q]})));
   if(type==='Q'||type==='B')add(controls,text(type==='Q'?'Everyone guesses aloud; '+who(c.p)+' reveals their answer and picks the closest.':'Make up a funny answer aloud; '+who(c.p)+' picks the favorite.'),pickWinner(session.order.filter(id=>id!==c.p),id=>complete([id])),button('No winner / next card',next,'secondary'),more(type==='Q'?'Private predictions':'Private answer cards',()=>begin(c,'handoff',{voters:E.orderFrom(session,c.p).filter(id=>type==='Q'||id!==c.p)})));
   if(type==='I'||type==='Y')add(controls,text(type==='I'?'Say your choices at the same time. Select anyone with a unique answer.':who(c.p)+' says two truths and a lie. Select everyone who guessed the lie.'),multi('Record winners',session.order.filter(id=>type!=='Y'||id!==c.p),ids=>complete(ids)),more('Private round',()=>type==='I'?begin(c,'handoff',{voters:E.orderFrom(session,c.p)}):begin(c,'detailed')));
   if(type==='H'||type==='L')add(controls,text(type==='H'?'Go around the group, adding a sentence each.':'Discuss your rankings aloud.'),button('Next card',next,'primary'),more(type==='H'?'Write story':'Rank on phone',()=>type==='H'?begin(c,'story',{storyMode:'typed',story:[],storyIndex:0,storyOrder:E.orderFrom(session,c.p)}):begin(c,'rank')));
   if(type==='N'){
     const key=E.policy(session.settings,'minor'), track=!['none','sip1','sip2'].includes(key)||Object.keys(session.shields||{}).length;
     add(controls,text(track?'Raise your hand if you have. Only select players who opt in.':key==='none'?'Raise your hand if you have. Share a story.':'Raise your hand if you have. Optional sip of any beverage; anyone can pass.'),track?multi('Record players',session.order,ids=>affected(ids)):button('Next card',next,'primary'));
     if(!track&&key!=='none')add(controls,more('Record players',()=>begin(c,'record-players')));
   }
   if(type==='A')add(controls,text(who(c.p)+' argues in favor; '+who(c.q)+' argues against. Let the room choose.'),pickWinner([c.p,c.q],id=>complete([id])),button('Tie / next card',next,'secondary'),more('Timed debate',()=>begin(c,'debate-first',{deadline:Date.now()+20000,remaining:null})));
   add(app,controls);return;
 }
 if(c.stage==='detailed'){c.stage='prompt';c.forceDetailed=true;commit()}
 if(type==='Z'){
   if(c.stage==='prompt'){passScreen(who(c.p),'A secret mission is waiting. Do not show the screen to the group.',()=>begin(c,'mission-ready'));add(app,button('Skip mission',skip,'ghost'));return}
   const accept=button('Accept and hide',()=>complete([],false,true),'primary',true);
   panel(heading('Secret mission · '+who(c.p)),outcomePreview(c),text('Release the button to hide the task. Claim it privately when completed.'),holdToView(c.text,()=>accept.disabled=false),accept,button('Skip mission',skip,'ghost'));return
 }
 if(type==='I'){const options=c.text.slice(c.text.indexOf(':')+1).replace(/\.$/,'').split(/, or |, | or /).map(x=>x.trim());privateFlow(c,E.orderFrom(session,c.p),options);return}
 if(type==='Y'){
   if(c.stage==='prompt'){passScreen(who(c.p),'Only this player should see the next screen.',()=>begin(c,'lie-entry'));return}
   if(c.stage==='lie-handoff'){passScreen(who(c.p),'Choose the lie privately.',()=>begin(c,'lie-select'));return}
   if(c.stage==='lie-entry'){let inputs=[input('Statement 1'),input('Statement 2'),input('Statement 3')],msg=el('p','error','');panel(heading('Enter two truths and one lie'),inputs,msg,button('Choose the lie',()=>{let values=inputs.map(x=>x.value.trim());if(values.every(Boolean)&&new Set(values.map(E.norm)).size===3)begin(c,'lie-select',{statements:E.shuffle(values)});else msg.textContent='Enter three different, non-empty statements.'},'primary'));return}
   if(c.stage==='lie-select'){panel(heading('Mark the lie privately'),c.statements.map(v=>button(v,()=>begin(c,'handoff',{lie:v,voters:E.orderFrom(session,c.p).filter(id=>id!==c.p)}),'choice')));return}
   privateFlow(c,E.orderFrom(session,c.p).filter(id=>id!==c.p),c.statements);return;
 }
 if(['V','W','O'].includes(type)){
  if(c.stage==='prompt'){panel(text(type==='V'?'On three, point to your pick.':'On three, say your choice aloud.'),button('Vote together',()=>begin(c,'public-vote'),'primary'),button('Private vote',()=>begin(c,'handoff',{voters:E.orderFrom(session,c.p)}),'secondary'));return}
  if(c.stage==='public-vote'){const opts=choicesFor(c);panel(heading('What did the group choose?'),opts.map(v=>button(type==='V'?who(v):v,()=>begin(c,'public-result',{publicWinner:v}),'choice')),button('Tie / no consensus',()=>begin(c,'public-result',{publicWinner:null}),'secondary'));return}
  if(c.stage==='public-result'){panel(heading(c.publicWinner==null?'It’s a tie / no consensus':(type==='V'?who(c.publicWinner):c.publicWinner)),button('Next card',()=>type==='V'&&c.publicWinner!=null?affected([c.publicWinner]):complete(),'primary'));return}
  privateFlow(c,E.orderFrom(session,c.p),choicesFor(c));return
 }
 if(type==='M'){
  if(c.stage==='prompt'){panel(text(who(c.p)+' and '+who(c.q)+': say your answer at the same time on the count of three.'),button('Play aloud',()=>begin(c,'meld-aloud'),'primary'),button('Private answers',()=>begin(c,'handoff',{voters:[c.p,c.q]}),'secondary'));return}
  if(c.stage==='meld-aloud'){panel(heading('Did your answers match?'),button('Match',()=>complete([c.p,c.q]),'primary'),button('No match',()=>complete(),'secondary'));return}
  privateFlow(c,[c.p,c.q],null,'One short answer');return
 }
 if(type==='Q'){privateFlow(c,E.orderFrom(session,c.p),null,'Your answer / prediction');return}
 if(type==='B'){
   if(!c.hands){c.hands={};let pool=E.shuffle(ANSWERS);const ids=session.order.filter(i=>i!==c.p);for(let i=0;i<ids.length;i++)c.hands[ids[i]]=Array.from({length:5},(_,j)=>pool[(i*5+j)%pool.length]);commit()}
   privateFlow(c,E.orderFrom(session,c.p).filter(i=>i!==c.p),id=>c.hands[id]);return;
 }
 if(type==='C'){
  const setupCategory=mode=>begin(c,'category-ready',{categoryMode:mode,categoryOrder:E.orderFrom(session,c.p),answers:[],categoryIndex:0,deadline:null,remaining:null});
  if(c.stage==='prompt'){panel(text('Take turns naming an answer. No repeats. 10 seconds each.'),button(quick()?'Start aloud · 10 seconds':'Play aloud',()=>quick()?begin(c,'category',{categoryMode:'spoken',categoryOrder:E.orderFrom(session,c.p),answers:[],categoryIndex:0,deadline:Date.now()+10000,remaining:null}):setupCategory('spoken'),'primary'),button('Type answers instead',()=>setupCategory('typed'),'secondary'));return}
  let id=c.categoryOrder[c.categoryIndex%c.categoryOrder.length];let a=input('New answer');let msg=el('p','error','');
  const advance=answer=>refresh(()=>{c.answers.push({id,answer});c.categoryIndex++;c.stage=quick()&&c.categoryMode==='spoken'?'category':'category-ready';c.deadline=c.stage==='category'?Date.now()+10000:null;c.remaining=null});
  let submit=()=>{if(!a.value.trim()||E.timerLeft(c)===0)return;if(c.answers.some(x=>E.norm(x.answer||'')===E.norm(a.value))){if(quick())fail([id],c.categoryIndex?[c.categoryOrder[(c.categoryIndex-1)%c.categoryOrder.length]]:[]);else begin(c,'category-ended',{categoryFailed:true,categoryReason:'repeat'});return}advance(a.value.trim())};
  const end=(failed=false)=>quick()?(failed?fail([id],c.categoryIndex?[c.categoryOrder[(c.categoryIndex-1)%c.categoryOrder.length]]:[]):complete()):begin(c,'category-ended',{categoryFailed:failed});
  if(c.stage==='category-ended'){panel(heading(who(id)+' ended the round'),text(c.categoryReason==='repeat'?'Repeated answer · '+c.answers.length+' accepted answers':c.answers.length+' accepted answers'),button('Next card',()=>c.categoryFailed?fail([id],c.categoryIndex?[c.categoryOrder[(c.categoryIndex-1)%c.categoryOrder.length]]:[]):complete(),'primary'));return}
  if(c.stage==='category-ready'){panel(heading(who(id)+' is next'),text(c.categoryMode==='spoken'?'Say the answer aloud; the group checks for repeats.':'Type a new answer. Repeats are checked automatically.'),button('Start 10 seconds',()=>{begin(c,'category',{deadline:Date.now()+10000,remaining:null})},'primary'),button('End round',()=>end(false),'ghost'));return}
  a.onkeydown=e=>{if(e.key==='Enter')submit()};
  const time=timerUI(c,10,()=>end(true));
  const oral=c.categoryMode==='spoken';
  panel(heading(who(id)+' — your answer'),time,oral?button('Accepted · next player',()=>{if(E.timerLeft(c)!==0)advance(null)},'primary'):box('row',box('grow',a),button('Submit',submit,'primary')),msg,text(oral?c.answers.length+' accepted':'Used: '+(c.answers.map(x=>x.answer).join(' · ')||'None')),button('Stuck / repeat · end round',()=>end(true),'secondary'),button('Pass / end without penalty',()=>end(false),'ghost'));return
 }
 if(type==='F'){
   if(c.stage==='prompt'){panel(text(who(c.p)+' has five seconds to answer. Start when ready.'),button('Start 5 seconds',()=>begin(c,'five-running',{deadline:Date.now()+5000,remaining:null}),'primary'));return}
   if(c.stage==='five-expired'){panel(heading('Time’s up!'),text('Did '+who(c.p)+' finish before the buzzer?'),button('Yes · completed',()=>complete([c.p]),'primary'),button('Failed attempt',()=>fail([c.p]),'secondary'),button('Pass',()=>complete(),'ghost'));return}
   panel(timerUI(c,5,()=>begin(c,'five-expired')),button('Challenge completed',()=>complete([c.p]),'primary'),button('Failed attempt',()=>fail([c.p]),'secondary'),button('Pass',()=>complete(),'ghost'));return
 }
 if(type==='A'){
   if(c.stage==='prompt'){panel(text(who(c.p)+' argues in favor. '+who(c.q)+' argues against. 20 seconds each.'),button('Start '+who(c.p),()=>begin(c,'debate-first',{deadline:Date.now()+20000,remaining:null}),'primary'));return}
   if(c.stage==='debate-first'||c.stage==='debate-second'){
      const first=c.stage==='debate-first',next=()=>begin(c,first?'debate-next':'debate-judge',{deadline:null,remaining:null});
      panel(heading(who(first?c.p:c.q)+(first?' · in favor':' · against')),timerUI(c,20,next),button(first?'Finish first argument':'Finish second argument',next,'primary'));return
   }
   if(c.stage==='debate-next'){panel(heading(who(c.q)+' · against'),button('Start 20 seconds',()=>begin(c,'debate-second',{deadline:Date.now()+20000,remaining:null}),'primary'));return}
   panel(heading('The room chooses the better argument'),box('choice-grid',button(who(c.p),()=>complete([c.p]),'primary'),button(who(c.q),()=>complete([c.q]),'primary')),button('Tie / no winner',()=>complete(),'ghost'));return
 }
 if(type==='D'){
   panel(text(who(c.p)+' versus '+who(c.q)+' · The room judges the challenge.'),heading('Choose winner'),box('choice-grid',button(who(c.p),()=>complete([c.p]),'primary'),button(who(c.q),()=>complete([c.q]),'primary')),button('Tie / no winner',()=>complete(),'ghost'),box('optional-timer',text('Optional 20-second timer'),timerUI(c,20)));return
 }
 if(type==='H'){
  const start=mode=>begin(c,'story',{storyMode:mode,story:[],storyIndex:0,storyOrder:E.orderFrom(session,c.p)});
  if(c.stage==='prompt'){panel(text('Build a story one sentence per player.'),button('Tell story aloud',()=>start('spoken'),'primary'),button('Write story',()=>start('typed'),'secondary'));return}
  if(c.storyIndex>=c.storyOrder.length){panel(heading('Your story'),c.storyMode==='spoken'?text('Everyone has added a turn.'):text(c.text,''),c.story.map(x=>text(who(x.id)+': '+x.line,'')),button('Next card',()=>complete(),'primary'));return}
  const id=c.storyOrder[c.storyIndex];
  if(c.storyMode==='spoken'){panel(heading(who(id)+' continues'),text((c.storyIndex+1)+' of '+c.storyOrder.length+' storytellers'),button('Done · next storyteller',()=>refresh(()=>c.storyIndex++),'primary'),button('Pass turn',()=>refresh(()=>c.storyIndex++),'ghost'));return}
  const a=el('textarea');a.placeholder='Add one sentence';a.maxLength=300;a.setAttribute('aria-label','Add one sentence');
  panel(heading(who(id)+' continues'),text(c.story.map(x=>x.line).join(' ')||c.text,''),a,button('Add sentence',()=>{if(a.value.trim())refresh(()=>{c.story.push({id,line:a.value.trim()});c.storyIndex++})},'primary'),button('Pass turn',()=>refresh(()=>c.storyIndex++),'ghost'));return
 }
 if(type==='L'){
  const options=c.text.split(',').map(x=>x.trim());c.rank??=[];panel(heading('Rank from most to least important'),text(c.rank.length?c.rank.map((x,i)=>(i+1)+'. '+x).join(' · '):'Select first choice'),options.filter(x=>!c.rank.includes(x)).map(v=>button(v,()=>refresh(()=>c.rank.push(v)),'choice')),c.rank.length===options.length?button('Explain and continue',()=>complete(),'primary'):null,button('Undo last selection',()=>refresh(()=>c.rank.pop()),'ghost',!c.rank.length),button('Reset ranking',()=>refresh(()=>c.rank=[]),'ghost'));return;
 }
 if(type==='R'){const target=c.scope==='player'?who(c.p):'Everyone';panel(heading(target+' — first slip ends the rule'),text('First slip: '+E.consequences[E.policy(session.settings,'major')].label+'. '+(c.scope==='player'?'Replaces any existing rule for this player.':'Replaces the current group rule.')+' No time limit.'),button('Activate rule',()=>complete([],true),'primary'),button('Do not activate',()=>complete(),'ghost'));return}
 if(type==='J'){
  if(c.text.startsWith('Wildcard challenge:')){panel(text('Choose a harmless challenge you are comfortable doing.'),button('Completed',()=>complete([c.p]),'primary'),button('Pass',()=>complete(),'ghost'));return}
  let action=c.text.startsWith('Lucky escape:')?'shieldSelf':c.text.startsWith('Save a friend:')?'shieldOther':c.text.startsWith('Water break:')?'water':c.text.startsWith('Reverse')?'reverse':c.text.startsWith('Choose who')?'next':c.text.startsWith('Choose the next')?'pack':c.text.startsWith('Trade')?'swap':c.text.startsWith('Choose another')?'joint':c.text.startsWith('Bank')?'pass':c.text.startsWith('Choose any')?'bonus':'kindness';
  let targets=action==='pack'?[...new Set(session.cards.filter(x=>!session.used.includes(x.id)).map(x=>x.pack))]:['next','swap','joint','bonus','shieldOther'].includes(action)?session.order.filter(x=>!['swap','joint','shieldOther'].includes(action)||x!==c.p):[];
  if(targets.length)panel(targets.map(t=>button(action==='pack'?t:who(t),()=>{refresh(()=>E.setEffect(session,action,t));window.scrollTo(0,0)},'choice')));
  else if(action==='pack')panel(text('No undrawn packs remain.'),button('Continue',()=>complete(),'primary'));
  else panel(button(action==='kindness'?'Share and continue':action==='water'?'Continue when ready':'Activate',()=>{refresh(()=>E.setEffect(session,action));window.scrollTo(0,0)},'primary'));
  return;
 }
 if(type==='N'){
   if(E.policy(session.settings,'minor')==='none'){panel(text('Raise a hand if you have, then share a story if you want.'),button('Next card',()=>complete(),'primary'));return}
   c.affected??=[];panel(text('Raise a hand if you have. Select only players who choose to take the consequence.'),box('row',E.orderFrom(session,c.p).map(id=>{const b=button(who(id),()=>refresh(()=>c.affected=c.affected.includes(id)?c.affected.filter(x=>x!==id):[...c.affected,id]),'chip '+(c.affected.includes(id)?'selected':''));b.setAttribute('aria-pressed',String(c.affected.includes(id)));return b})),button(c.affected.length?'Record outcome':'No consequence · next card',()=>affected(c.affected),'primary'));return
 }
 if(type==='X'){
   const group=/^(Everyone|Group challenge|Pretend the floor)/i.test(c.text);
   // Cooperative prompts aren't personal failure traps.
   if(group){panel(text('Do the challenge together or pass. No group penalty.'),button('Next card',()=>complete(),'primary'));return}
   panel(text('Attempt the challenge, or pass without consequence.'),button('Completed',()=>complete([c.p]),'primary'),button('Attempted but failed',()=>fail([c.p]),'secondary'),button('Pass',()=>complete(),'ghost'));return
 }
 panel(text(type==='T'||type==='S'?'Share your answer, or pass.':'Complete the prompt, or pass.'),button('Next card',()=>complete(),'primary'));
}
render();
// Lock private screens and freeze a running timer when the app goes into the background.
document.addEventListener?.('visibilitychange',()=>{if(document.hidden)pauseGame()});
window.addEventListener?.('pagehide',pauseGame);
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
