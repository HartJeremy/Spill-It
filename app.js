'use strict';
const VERSION='v2.6.8';
const E=Spill, app=document.getElementById('app'), KEY='spill-v2-settings', SESSION='spill-v2-session';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const freshSetup=load(KEY,null)===null&&load('spillOn',null)===null;
const oldNames=load('spill',[]), oldPacks=load('spillOn',['Warmup']), oldCustom=load('spillCards',[]);
let cfg=load(KEY,{players:oldNames.filter((x,i,a)=>a.findIndex(y=>y.toLowerCase()===x.toLowerCase())===i).map((name,i)=>({id:'p'+i,name})),packs:oldPacks,levels:['Chill','Party'],limit:60,mode:'classic',custom:oldCustom,favorites:[],excluded:[],favoritesOnly:false});
cfg={players:[],packs:['Warmup'],levels:['Chill','Party'],limit:60,mode:'classic',custom:[],favorites:[],excluded:[],favoritesOnly:false,recent:[],...cfg};
// The v2.4 default is Classic Party. Existing competitive settings remain.
if(!cfg.outcomeVersion){cfg.mode=cfg.mode==='points'?'points':'classic';cfg.outcomeVersion=1;cfg.penalties={}}
cfg.improvDifficulty??='all';cfg.format??='party';cfg.maxDepth??=2;if(cfg.format==='party'&&cfg.packs.some(p=>E.icePacks.includes(p)||p===E.connectionPack))cfg.format='mixed';if(cfg.format==='deep'&&cfg.maxDepth<2)cfg.maxDepth=2;if(cfg.format==='connection'&&cfg.maxDepth>3)cfg.maxDepth=3;cfg.flow??='quick';cfg.penalties??={};if(!E.modes[cfg.mode])cfg.mode='classic';
// Replace retired pack selections on upgrade; active games keep their original deck.
const replacementPacks=['Around the USA','Around the World','Travel & Adventure'];
if(cfg.packs.includes('New England')){
 cfg.packs=[...new Set(cfg.packs.flatMap(p=>p==='New England'?replacementPacks:[p]))];
}
for(const key of ['favorites','excluded','recent'])cfg[key]=[...new Set(cfg[key].filter(id=>!id.startsWith('New England:')).map(id=>E.revisedIds[id]||id))];
save(KEY,cfg);
let session=load(SESSION,null), screen=session?.version===2?(session.finished&&!session.pendingOutcomes?.length?'summary':'resume'):'setup', error='', tick=null;
let reportingRule=null, missionView=null, holdCleanup=null, openGroups=new Set(['Party starters']), gameToolsOpen=false, setupAdvanced=false, resultEditing=false, endFrom='game', playerDraft='', showAllRules=false, showMissions=false;
// Upgrade old timed rules to one group rule; retain personal rules if already scoped.
if(session?.version===2){
 E.initOutcomes(session);session.settings.penalties??={};session.settings.flow??='quick';
 const scoped=new Map();
 for(const rule of session.rules||[])scoped.set(rule.target??null,{id:rule.id,text:rule.text,target:rule.target??null});
 session.rules=[...scoped.values()];
 if(screen==='resume'){E.pauseSession(session);protectPrivateRound()}
 save(SESSION,session);
}
const phaseNames=['','Discovery','Understanding','Connection'];
function cardTone(c){if(c.improv)return 'improv';return c.depth?(c.pack===E.connectionPack?'connection': ['','casual','personal','deep','unfiltered'][c.depth]):'party'}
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
 if(cfg.format==='improv')return pack==='Improv Night';
 if(cfg.format==='connection')return connection;
 if(cfg.format==='icebreakers')return ice;
 if(cfg.format==='deep')return ice&&pack!==E.icePacks[0];
 if(cfg.format==='party')return !ice&&!connection;
 return true
}
function cardEligible(c,requireSelected=true){return packAllowed(c.pack)&&(!requireSelected||cfg.packs.includes(c.pack))&&(c.depth?c.depth<=cfg.maxDepth:!conversational()&&cfg.levels.includes(c.level))&&(!c.improv||cfg.improvDifficulty==='all'||c.improv.tier===cfg.improvDifficulty)&&E.playerEligible(c,cfg.players.length)&&!cfg.excluded.includes(c.id)&&(!cfg.favoritesOnly||cfg.favorites.includes(c.id))&&(cfg.mode!=='casual'||!(c.type==='J'&&(/bonus point|shield/.test(c.text))))}
function available(){return catalog().filter(c=>cardEligible(c))}
const quick=()=>session?.settings?.flow!=='tracked';
const who=id=>E.player(session,id)?.name||'Player';
function reset(){if(holdCleanup){holdCleanup();holdCleanup=null}app.replaceChildren();clearInterval(tick);tick=null}
function render(){reset();app.className='screen-'+screen;if(screen==='setup')setup();else if(screen==='resume')resume();else if(screen==='end-confirm')endConfirm();else if(screen==='summary')finishScreen();else game()}
const quickPacks=['Warmup','Hot Takes','Random','Would You Rather','Story Time','Fill the Blank','How Well Do You Know Me?','Plot Twist'];
const formats={
 party:{name:'Party',desc:'Funny questions and challenges',symbol:'✦'},
 icebreakers:{name:'Icebreakers',desc:'Easy conversation starters',symbol:'☀'},
 deep:{name:'Deep Dive',desc:'Meaningful conversations',symbol:'◐'},
 connection:{name:'Closer Connections',desc:'Get to know each other better',symbol:'♡'},
 mixed:{name:'Mixed',desc:'A little bit of everything',symbol:'⤨'},
 improv:{name:'Improv Night',desc:'Scenes, characters & creative games',symbol:'✷'}
};
const formatKeys=['packs','levels','limit','mode','penalties','flow','maxDepth','favoritesOnly','improvDifficulty'];
function formatDefaults(format){return {
 packs:format==='improv'?['Improv Night']:format==='connection'?[E.connectionPack]:format==='icebreakers'?[...E.icePacks]:format==='deep'?E.icePacks.slice(1):format==='mixed'?[...quickPacks,...E.icePacks]:[...quickPacks],
 levels:['Chill','Party'],limit:format==='connection'?18:30,mode:['connection','icebreakers','deep','improv'].includes(format)?'casual':'classic',penalties:{},flow:'quick',maxDepth:['deep','connection'].includes(format)?3:2,favoritesOnly:false,improvDifficulty:'all'
}}
function formatPrefs(){return Object.fromEntries(formatKeys.map(k=>[k,E.clone(cfg[k])]))}
function rememberFormat(){cfg.formatPreferences??={};cfg.formatPreferences[cfg.format]=formatPrefs()}
function applyFormat(format,reset=false){
 if(!formats[format]||(!reset&&cfg.format===format))return;
 if(!reset)rememberFormat();
 const defaults=formatDefaults(format),saved=cfg.formatPreferences?.[format];
 Object.assign(cfg,defaults,!reset&&saved?E.clone(saved):{},{format});
 if(format==='improv')openGroups.add('Party games');else if(format!=='party')openGroups.add('Icebreakers & connections');
 rememberFormat();
}
const groups={'Icebreakers & connections':[...E.icePacks,E.connectionPack],'Party starters':['Warmup','Random','Chaos','Plot Twist','Unhinged'],'Conversation':['Hot Takes','Story Time','How Well Do You Know Me?','Confessions','Raw','Spicy','Couples','Adulting'],'Party games':['Fill the Blank','Would You Rather','Improv Night'],'Themes':['Theatre','Food','Movies & TV','Music'],'Places & Travel':replacementPacks,'Decades':['70s','80s','90s','2000s','2010s'],'Your cards':['Custom']};
const modeLabels={classic:'Classic · optional sips',dare:'Lighthearted dares',points:'Competition · points',random:'Random mini-challenges',casual:'None · no scoring'};
function labeledSelect(label,values,value,on){
 const n=select(values,value,on);n.setAttribute('aria-label',label);
 return box('setting-row',el('label','',label),n);
}
function setPressed(b,pressed){b.setAttribute('aria-pressed',String(pressed));return b}
function setup(){
 const cards=catalog(),ready=available(),mixedIncomplete=cfg.format==='mixed'&&ready.length>0&&(!ready.some(c=>c.depth)||!ready.some(c=>!c.depth));
 const playablePacks=new Set(ready.map(c=>c.pack));
 const selectedPacks=cfg.packs.filter(packAllowed).length;
 add(app,box('setup-header',box('row between',el('h1','wordmark','Spill It'),versionTag()),text('Good questions. Bad answers. Better stories.','tagline'),text('Adults · Drinking optional · Pass anytime','tiny')));
 const name=input('Player name');name.maxLength=24;name.autocomplete='off';name.enterKeyHint='next';name.value=playerDraft;
 const playerError=el('p','error','');playerError.setAttribute('role','alert');
 const addPlayer=()=>{let n=name.value.trim();if(!n){playerError.textContent='Enter a player name.';name.focus?.();return}if(cfg.players.some(p=>p.name.toLowerCase()===n.toLowerCase())){playerError.textContent='That name is already in the game.';name.focus?.();return}playerDraft='';change(()=>cfg.players.push({id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:n}));app.querySelector?.('input')?.focus({preventScroll:true})};
 name.oninput=()=>{playerDraft=name.value;playerError.textContent=''};
 name.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault?.();addPlayer()}};
 const playerChips=cfg.players.map(p=>{const b=button(p.name+' ×',()=>change(()=>cfg.players=cfg.players.filter(x=>x.id!==p.id)),'chip player-chip');b.setAttribute('aria-label','Remove '+p.name);return b});
 add(app,box('panel players-panel',box('row between',heading('Players'),el('span','selection-count',cfg.players.length+' added · min 2')),playerChips.length?box('row',playerChips):null,box('row player-entry',box('grow',name),button('Add',addPlayer,'secondary')),playerError));
 const formatGrid=box('format-grid');
 for(const [id,f] of Object.entries(formats)){const active=cfg.format===id;const b=button('',()=>change(()=>applyFormat(id)),'format-card '+(active?'active':''));
  add(b,el('span','format-symbol',f.symbol),box('format-copy',el('strong','',f.name),el('span','format-description',f.desc)),active?el('span','format-check','✓'):null);b.setAttribute('aria-label',f.name);setPressed(b,active);add(formatGrid,b)}
 add(app,box('setup-section',heading('What are we playing?'),formatGrid));
 const lengthOptions=cfg.format==='connection'?[['18','18 cards · Short'],['36','36 cards · Full'],['0','All available']]:[['18','18 cards · Short'],['30','30 cards · Quick'],['36','36 cards'],['60','60 cards · Standard'],['100','100 cards · Long'],['0','All available']];
 add(app,box('panel setup-settings',labeledSelect('Game length',lengthOptions,String(cfg.limit),v=>change(()=>cfg.limit=+v)),labeledSelect(conversational()?'Optional alternative':'Consequences',Object.entries(modeLabels),cfg.mode,v=>change(()=>{cfg.mode=v;cfg.penalties={}})),cfg.mode!=='casual'?text(conversational()?'Pass freely. Optional: '+E.consequences[E.policy(cfg,'minor')].label:'Minor: '+E.consequences[E.policy(cfg,'minor')].label+' · Major: '+E.consequences[E.policy(cfg,'major')].label,'tiny'):null));
 const extra=button(setupAdvanced?'Hide customization':'Customize packs & settings',()=>{setupAdvanced=!setupAdvanced;render()},'group-toggle customize-toggle');extra.setAttribute('aria-expanded',String(setupAdvanced));
 add(app,box('customize-summary',extra,text(playablePacks.size+' playable / '+selectedPacks+' selected packs'+(!['party','improv'].includes(cfg.format)?' · Up to '+E.depthNames[cfg.maxDepth]:''),'tiny')));
 if(setupAdvanced){
  if(!['party','improv'].includes(cfg.format))add(app,box('panel',labeledSelect('Maximum conversation depth',[[1,'Casual'],[2,'Getting Personal'],[3,'Deep Connections'],[4,'Unfiltered']].filter(([n])=>(cfg.format!=='connection'||n<=3)&&(cfg.format!=='deep'||n>=2)).map(([n,l])=>[String(n),l]),String(cfg.maxDepth),v=>change(()=>cfg.maxDepth=+v))));
  let packs=box('panel',box('row between',heading('Card packs'),el('span','selection-count',playablePacks.size+' playable / '+selectedPacks+' selected')),box('row',button('Reset format',()=>change(()=>applyFormat(cfg.format,true)),'secondary chip'),button('Select all',()=>change(()=>cfg.packs=Object.keys(P).concat(cfg.custom.length?['Custom']:[]).filter(packAllowed)),'chip'),button('Clear',()=>change(()=>cfg.packs=[]),'chip')));
  for(const [g,items] of Object.entries(groups)){
    const list=items.filter(k=>(k!=='Custom'||cfg.custom.length)&&packAllowed(k));if(!list.length)continue;
    const count=list.filter(k=>cfg.packs.includes(k)).length;
    const toggle=button(g+' · '+count+'/'+list.length+(openGroups.has(g)?'  −':'  +'),()=>{openGroups.has(g)?openGroups.delete(g):openGroups.add(g);render()},'group-toggle');toggle.setAttribute('aria-expanded',String(openGroups.has(g)));add(packs,toggle);
    if(openGroups.has(g))add(packs,box('row pack-options',list.map(k=>{
      const total=cards.filter(c=>c.pack===k).length,eligible=cards.filter(c=>c.pack===k&&cardEligible(c,false)).length,selected=cfg.packs.includes(k);
      const b=button(k+' · '+(eligible===total?total:eligible+'/'+total),()=>change(()=>cfg.packs=selected?cfg.packs.filter(x=>x!==k):[...cfg.packs,k]),'chip '+(selected?'selected':'')+(eligible===0?' unavailable-pack':''));setPressed(b,selected);b.setAttribute('aria-label',k+', '+eligible+' playable of '+total+' cards');return b
    })));
  }
  add(packs,text('Cards needing more players are automatically excluded. Counts also reflect your other filters.','tiny'));add(app,packs);
  if(conversational()&&ready.length){const plan=E.conversationPlan(ready,cfg.limit,cfg.format);add(app,box('conversation-plan',text('Conversation path','tiny'),box('row',plan.filter(p=>p.count).map(p=>el('span','phase-tag',(cfg.format==='connection'?['','Discovery','Understanding','Connection'][p.depth]:E.depthNames[p.depth])+' · '+p.count)))))}
  if(cfg.packs.includes('Improv Night')&&packAllowed('Improv Night'))add(app,box('panel',labeledSelect('Improv difficulty',[['all','All levels'],['Warm-Up','Warm-Up'],['Scene Work','Scene Work'],['Unscripted','Unscripted']],cfg.improvDifficulty,v=>change(()=>cfg.improvDifficulty=v))));
  const levels=['Chill','Party','Spicy','Unfiltered','Deep'];
  if(!conversational())add(app,box('panel',heading('Intensity'),box('row',levels.map(l=>setPressed(button(l,()=>change(()=>cfg.levels=cfg.levels.includes(l)?cfg.levels.filter(x=>x!==l):[...cfg.levels,l]),'chip '+(cfg.levels.includes(l)?'selected':'')),cfg.levels.includes(l)))),labeledSelect('Play style',[['quick','Quick · talk and tap'],['tracked','Tracked · detailed rounds']],cfg.flow,v=>change(()=>cfg.flow=v))));
  if(cfg.mode!=='casual'){
    const settings=box('panel',heading('Customize consequences'));
    for(const kind of conversational()?['minor']:['minor','major'])add(settings,labeledSelect(kind==='minor'?'Minor consequence':'Major consequence',[['','Mode default'],...E.choicesForPenalty(kind).map(k=>[k,E.consequences[k].label])],cfg.penalties[kind]||'',v=>change(()=>{if(v)cfg.penalties[kind]=v;else delete cfg.penalties[kind]})));
    add(app,settings);
  }
  const favorite=button('Favorites only ('+cfg.favorites.length+')',()=>change(()=>cfg.favoritesOnly=!cfg.favoritesOnly),cfg.favoritesOnly?'selected':'');setPressed(favorite,cfg.favoritesOnly);
  const custom=input('Write a custom question');
  add(app,box('panel',favorite,cfg.excluded.length?button('Restore excluded cards ('+cfg.excluded.length+')',()=>change(()=>cfg.excluded=[]),'ghost'):null,!conversational()?heading('Custom cards'):null,!conversational()?box('row',box('grow',custom),button('Add custom card',()=>{let v=custom.value.trim();if(v&&!cfg.custom.some(q=>E.norm(q)===E.norm(v)))change(()=>{cfg.custom.push(v);if(!cfg.packs.includes('Custom'))cfg.packs.push('Custom')})},'secondary')):null,!conversational()?box('stack',cfg.custom.map((q,i)=>box('row',box('grow',text(q,'')),button('Remove',()=>change(()=>cfg.custom.splice(i,1)),'chip')))):null));
 }
 const canStart=cfg.players.length>=2&&ready.length>0&&!mixedIncomplete;
 const reason=cfg.players.length<2?'Add at least two players.':mixedIncomplete?'Mixed needs at least one playable conversation pack and one party pack.':!ready.length?'No playable cards for this group size and selected settings. Choose another pack or add players.':'';
 const sizeExcluded=cfg.players.length>=2?cards.filter(c=>cfg.packs.includes(c.pack)&&packAllowed(c.pack)&&!E.playerEligible(c,cfg.players.length)).length:0;
 const feedback=el('p',canStart?'tiny':'error',reason||ready.length+' available · '+Math.min(cfg.limit||ready.length,ready.length)+' cards this game'+(sizeExcluded?' · '+sizeExcluded+' require more players':''));feedback.setAttribute('aria-live','polite');
 add(app,box('setup-action stack',feedback,button('Start game',()=>{if(!canStart)return;rememberFormat();session=E.start(cfg.players,ready,{limit:cfg.limit,mode:cfg.mode,flow:conversational()?'quick':cfg.flow,format:cfg.format,maxDepth:cfg.maxDepth,penalties:{...cfg.penalties},recent:cfg.recent.slice(-150)});E.draw(session);screen='game';commit();render();window.scrollTo(0,0);focusPrompt()},'primary',!canStart)));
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
function closeOverlays(){gameToolsOpen=false;reportingRule=null;resultEditing=false;missionView=null;showAllRules=false;showMissions=false}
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
function complete(winners=[],rule=false,mission=false,extra={}){gameToolsOpen=false;reportingRule=null;resultEditing=false;refresh(()=>{E.finish(session,{winners,rule,mission,...extra});settle()});window.scrollTo(0,0);focusPrompt()}
function fail(ids,winners=[]){complete(winners,false,false,{failed:ids})}
function affected(ids){complete([],false,false,{affected:ids})}
function skip(){gameToolsOpen=false;reportingRule=null;resultEditing=false;refresh(()=>E.finish(session,{skip:true}));window.scrollTo(0,0);focusPrompt()}
function finishScreen(){
 const scored=E.rewardEnabled(session.settings),best=Math.max(...session.players.map(p=>session.scores[p.id])),leaders=session.players.filter(p=>session.scores[p.id]===best);
 const leader=(!scored||!session.played||session.players.every(p=>session.scores[p.id]===0))?null:box('final-leader',text(leaders.length===1?'Top score':'Tied for top score'),heading(leaders.map(p=>p.name).join(', ')),text(best+' point'+(best===1?'':'s')));
 add(app,brand(),!session.endedEarly&&quick()&&!session.unconfirmedDiscarded?quickResult():null,box('finish stack',el('h2','',session.endedEarly?'Game ended':'Game complete'),box('final-stats',box('final-stat',el('strong','',String(session.played)),text('Completed')),box('final-stat',el('strong','',String(session.skipped)),text('Skipped')),box('final-stat',el('strong','',String(session.players.length)),text('Players'))),session.unconfirmedDiscarded?text('Unconfirmed consequences were not counted.'):null,leader,scored?scores('Final scoreboard'):box('panel',heading('Players'),text(session.players.map(p=>p.name).join(' · '),'')),button('Return to setup',()=>change(()=>{session=null;closeOverlays();screen='setup'}),'primary'),!session.endedEarly&&!session.unconfirmedDiscarded&&session.undo.length?button('Previous card',()=>refresh(()=>{session=E.undo(session);screen='game'}),'ghost'):null))
}
function scores(title='Scoreboard'){return box('panel',heading(title),[...session.players].sort((a,b)=>session.scores[b.id]-session.scores[a.id]).map(p=>box('score',el('span','',p.name),el('strong','',String(session.scores[p.id])))))}
function focusPrompt(){app.querySelector?.('.prompt')?.focus?.({preventScroll:true})}
function gameFooter(){return box('game-footer',button('Undo',()=>refresh(()=>session=E.undo(session)),'ghost',!session.undo.length),button('Skip card',skip,'ghost'))}
function dock(...items){add(app,box('action-dock',...items,gameFooter()))}
function activeRuleList(){
 if(!session.rules.length)return null;
 const rules=box('active-rules'),all=[...session.rules].sort((a,b)=>Number(a.target!=null)-Number(b.target!=null));
 const visible=showAllRules?all:all.filter(r=>r.target==null||r.id===reportingRule);
 if(!visible.length)visible.push(all[0]);
 for(const r of visible){
   const label=r.target==null?'Everyone':who(r.target);
   const slip=button('Slip',()=>{if(quick()&&r.target!=null)refresh(()=>{E.reportSlip(session,r.id,r.target);resultEditing=false;settle()});else{reportingRule=reportingRule===r.id?null:r.id;render()}},'chip');slip.setAttribute('aria-label','Report first slip: '+label);
   add(rules,box('rule-summary',box('grow',el('strong','','Rule · '+label),text(r.text,'rule-text'),text('First slip ends the rule.','rule-guide')),slip));
   if(reportingRule===r.id){const ids=r.target==null?session.order:[r.target];add(rules,box('panel slip-picker',heading('Who broke the rule first?'),box('row',ids.map(id=>button(who(id),()=>refresh(()=>{E.reportSlip(session,r.id,id);resultEditing=false;settle();reportingRule=null}),'chip'))),button('Cancel',()=>{reportingRule=null;render()},'ghost'),button('Remove rule without a slip',()=>refresh(()=>{session.rules=session.rules.filter(x=>x.id!==r.id);reportingRule=null}),'ghost')))}
 }
 if(all.length>1){const b=button(showAllRules?'Hide other rules':'Show all rules ('+all.length+')',()=>{showAllRules=!showAllRules;render()},'ghost compact-link');b.setAttribute('aria-expanded',String(showAllRules));add(rules,b)}
 return rules
}
function missionList(){
 const ids=Object.keys(session.missions||{});if(!ids.length)return null;
 if(!quick())return box('panel',heading('Pending secret missions'),ids.map(id=>box('row between',text(who(id)+' · before end of next turn'),button('Private mission',()=>{missionView={id,ready:false};render()},'chip'))));
 const b=button((showMissions?'Hide':'Show')+' secret missions ('+ids.length+')',()=>{showMissions=!showMissions;render()},'ghost compact-link');b.setAttribute('aria-expanded',String(showMissions));
 return box('mission-strip',b,showMissions?box('row',ids.map(id=>button(who(id)+' · secret mission',()=>{missionView={id,ready:false};render()},'chip'))):null)
}
function game(){
 if(session.pendingOutcomes?.length){if(quick()){settle();commit()}else{outcomeScreen();return}}
 if(session.finished){screen='summary';commit();render();return}const c=session.current;if(!c||!E.playerEligible(c,session.players.length)){E.draw(session);commit();if(!session.current){screen='summary';render();return}}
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
 if(gameToolsOpen){const menu=box('panel game-menu',heading('Game menu'),button('Exclude this card',()=>{if(confirm('Remove this card from future games and skip it now?')){const id=E.revisedIds[card.id]||card.id;if(!cfg.excluded.includes(id))cfg.excluded.push(id);skip()}},'ghost'));
 if(E.rewardEnabled(session.settings))add(menu,scores());add(app,menu)}
 const potential=session.played+1+E.availableCards(session).length;const max=session.settings.limit?Math.min(session.settings.limit,potential):potential;
 const progress=box('progress',box(''));progress.firstChild.style.width=Math.min(100,session.played/max*100)+'%';progress.setAttribute('role','progressbar');progress.setAttribute('aria-label','Game progress');progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax',String(max));progress.setAttribute('aria-valuenow',String(session.played));
 const phase=card.depth?(card.pack===E.connectionPack?phaseNames[card.depth]:E.depthNames[card.depth]):'';
 add(app,box('row between progress-label',text('Card '+(session.played+1)+' / '+max),text(phase||'Turn: '+who(card.p),'turn-name')),progress);
 if(!quick()&&session.lastSlip)add(app,box('panel slip-result',box('row between',heading('Rule ended · '+who(session.lastSlip.playerId)),button('Dismiss',()=>refresh(()=>session.lastSlip=null),'ghost chip')),text('First slip recorded.')));
 const fid=E.revisedIds[card.id]||card.id;
 const favorite=button(cfg.favorites.includes(fid)?'★':'☆',()=>change(()=>cfg.favorites=cfg.favorites.includes(fid)?cfg.favorites.filter(x=>x!==fid):[...cfg.favorites,fid]),'chip favorite-button');favorite.setAttribute('aria-label',cfg.favorites.includes(fid)?'Remove favorite':'Favorite this card');setPressed(favorite,cfg.favorites.includes(fid));
 const prompt=el('p','prompt',formatPrompt(card));prompt.tabIndex=-1;
 const showGuide=card.stage==='prompt';
 const showChallenge=!!challengeSpec(card)&&['C','F','D','X','A'].includes(card.type);
 const guide=cardGuide(card);
 const cardbox=box('gamecard tone-'+cardTone(card)+(card.depth?' conversation-card':''),box('row between',el('span','tag',card.pack),favorite),card.depth||card.pack===E.titles[card.type]?null:el('h2','mechanic-title',card.improv?card.improv.style+' · '+card.improv.tier:E.titles[card.type]),showGuide?el('p','guide-role',guide[0]):null,prompt,showGuide?guideBody(card):showChallenge?challengeDetails(card,false):null,card.depth?null:outcomePreview(card));
 add(app,cardbox);
 if(quick())add(app,quickResult());else if(session.lastRewards?.length||session.lastShields?.length)add(app,rewardSummary());
 add(app,activeRuleList());
 if(session.shields?.[card.p])add(app,box('shield-note',text(who(card.p)+' has a shield for their next penalty.','')));
 if(session.passes[card.p]>0&&card.stage==='prompt'){
   let choices=[...new Set(E.availableCards(session).map(x=>x.pack))];
   if(choices.length){let sel=select(choices.map(p=>[p,p]),choices[0],()=>{});sel.setAttribute('aria-label','Wildcard pack');add(app,box('panel wildcard-panel',heading('Saved wildcard'),sel,button('Use wildcard',()=>refresh(()=>E.useWildcard(session,sel.value)),'secondary')))}
 }
 add(app,missionList());
 if(card.depth){
   const key=E.policy(session.settings,'minor');
   if(card.stage==='ice-alternative'){
     card.altDraft??=[...(card.optedIn||[])];
     add(app,box('panel',heading('Optional alternative'),text(E.consequences[key].label+' · Passing is always free.'),text('Only select players who choose it. Finish the conversation before tapping Everyone finished · Next card.'),box('row',session.order.map(id=>setPressed(button(who(id),()=>refresh(()=>card.altDraft=card.altDraft.includes(id)?card.altDraft.filter(x=>x!==id):[...card.altDraft,id]),'chip '+(card.altDraft.includes(id)?'selected':'')),card.altDraft.includes(id)))),button('Done',()=>{refresh(()=>{card.optedIn=[...card.altDraft];delete card.altDraft;card.stage='prompt'})},'primary'),button('Cancel',()=>refresh(()=>{delete card.altDraft;card.stage='prompt'}),'ghost')));
     return;
   }
   const opted=card.optedIn||[];
   dock(button('Everyone finished · Next card',()=>opted.length?affected(opted):complete(),'primary'),key!=='none'?button(opted.length?'Edit chosen alternatives ('+opted.length+')':'Choose an alternative (optional)',()=>begin(card,'ice-alternative',{altDraft:[...opted]}),'ghost compact-link'):null);
   return;
 }
 if(['T','S','E'].includes(card.type)){dock(button(card.type==='E'?'Everyone finished · Next card':'Answer finished · Next card',()=>complete(),'primary'));return}
 if(interaction(card))return;
 add(app,gameFooter());
}
function quickResult(){
 const events=session.lastOutcomes||[], rewards=session.lastRewards||[], shields=session.lastShields||[];
 if(!events.length&&!rewards.length&&!shields.length&&!session.lastSlip)return null;
 const lines=[...events.map(e=>who(e.playerId)+' · '+E.consequences[e.key].label+(['question','group','dare','slogan','impression'].includes(e.key)?' — '+E.consequences[e.key].description:'')),...rewards.map(id=>who(id)+' +1 point'),...shields.map(id=>who(id)+' · shield used')];
 if(session.lastSlip)lines.unshift('Rule ended · '+who(session.lastSlip.playerId));
 const b=box('quick-result',box('row between',box('grow',text(lines.join(' · '),'result-line')),events.length?button(resultEditing?'Done':'Edit consequence',()=>{resultEditing=!resultEditing;render()},'ghost chip'):null));
 if(resultEditing)for(const e of events){const sel=select(E.choicesForPenalty(e.kind).map(k=>[k,E.consequences[k].label]),e.key,v=>refresh(()=>E.reviseLastOutcome(session,e.id,v)));sel.setAttribute('aria-label','Consequence for '+who(e.playerId));add(b,box('row',box('grow',text(who(e.playerId)),text(E.consequences[e.key].description),sel),button('Pass',()=>refresh(()=>E.reviseLastOutcome(session,e.id,'none')),'chip')))}
 return b
}
function outcomePreview(c){if(['group','pair'].includes(challengeSpec(c)?.kind)&&c.type==='X')return box('outcome-preview',text('No points or penalties for this shared challenge.','outcome-line'));const lines=E.preview(c,session.settings).filter(line=>!(/no penalty|no scoring|no automatic consequence|no automatic penalty|no consequence/i.test(line)&&c.type!=='R'));return lines.length?box('outcome-preview',lines.map(line=>text(line,'outcome-line'))):null}
function rewardSummary(){
 const rows=[];
 for(const id of session.lastRewards||[])rows.push(text(who(id)+' · +1 point','reward-line'));
 for(const id of session.lastShields||[])rows.push(text(who(id)+' · shield protected them','reward-line'));
 return box('reward-summary',rows);
}
function outcomeScreen(){
 add(app,gameToolbar(),text(E.modes[session.settings.mode]||'Classic Party','tiny'),heading('Review consequences'),text('Choose or decline each consequence, then apply them and continue.'));
 if(session.lastRewards?.length||session.lastShields?.length)add(app,rewardSummary());
 for(const event of session.pendingOutcomes){
  const actual=E.consequences[event.key],origin=E.consequences[event.original];
  const opts=E.choicesForPenalty(event.kind);
  const controls=select(opts.map(k=>[k,E.consequences[k].label]),event.key,v=>refresh(()=>E.replaceOutcome(session,event.id,v)));controls.setAttribute('aria-label','Consequence for '+who(event.playerId));
  add(app,box('panel outcome-event',box('row between',heading(who(event.playerId)),el('span','tag',event.kind==='major'?'Major':'Minor')),text(event.reason),el('h2','',actual.label),text(actual.description),el('label','','Replace consequence'),controls,event.key!==event.original?button('Restore '+origin.label,()=>refresh(()=>E.replaceOutcome(session,event.id,event.original)),'ghost chip'):null,button('Pass — no consequence',()=>refresh(()=>E.replaceOutcome(session,event.id,'none')),'ghost')));
 }
 add(app,box('action-dock',button('Apply consequences & continue',()=>{refresh(()=>E.resolveOutcomes(session));window.scrollTo(0,0)},'primary'),button('Undo result',()=>refresh(()=>session=E.undo(session)),'ghost',!session.undo.length)));
}
// The guide describes the actual existing action; it does not create a new stage.
// Keep the question intact and avoid one-size-fits-all "everyone answers" labels.
function groupChallenge(c){return /^(Everyone|Group challenge|Pretend the floor)/i.test(c.text)}
function plotAction(c){return c.text.startsWith('Lucky escape:')?'shieldSelf':c.text.startsWith('Save a friend:')?'shieldOther':c.text.startsWith('Water break:')?'water':c.text.startsWith('Reverse')?'reverse':c.text.startsWith('Choose who')?'next':c.text.startsWith('Choose the next')?'pack':c.text.startsWith('Trade')?'swap':c.text.startsWith('Choose another')?'joint':c.text.startsWith('Bank')?'pass':c.text.startsWith('Choose any')?'bonus':c.text.startsWith('Wildcard challenge:')?'challenge':'kindness'}
function nhieTrack(c){const key=E.policy(session.settings,'minor');return key!=='none'&&(!quick()||!['sip1','sip2'].includes(key)||Object.keys(session.shields||{}).length>0||c.stage==='record-players')}
function plotGuide(c){
 const p=who(c.p),action=plotAction(c);
 const guides={
  shieldSelf:[p+' gets a shield','Save it now. It automatically cancels your next penalty.','Tap Save shield. The next card appears.'],
  shieldOther:[p+' chooses a player','Give another player a shield against their next penalty.','Tap their name to give the shield and continue.'],
  water:['Everyone takes a break','Pause for a moment, hydrate or relax.','Tap Continue when ready.'],
  reverse:['Everyone changes direction','The turn order will reverse.','Tap Reverse order to apply it and continue.'],
  next:[p+' chooses the next reader','Choose who leads the next card.','Tap their name to give them the next turn.'],
  pack:[p+' chooses a pack','Choose a pack that still has undrawn cards.','Tap a pack to draw the next card from it.'],
  swap:[p+' chooses a player','Trade your place in the turn order with another player.','Tap their name. The turn order updates.'],
  joint:[p+' chooses a partner','Choose someone to answer your next Truth or Story Time card with you.','Tap their name to save the partner for later.'],
  pass:[p+' gets a wildcard','Save a wildcard to replace a future card with one from a pack you choose.','Tap Save wildcard to bank it and continue.'],
  bonus:[p+' chooses a player',E.rewardEnabled(session.settings)?'Choose any player, including yourself, to receive a point.':'Scoring is off in this game. Choose a player to recognize.','Tap their name and continue.'],
  challenge:[p+' tries a challenge','Invent and attempt a harmless challenge you are comfortable doing.','Tap Completed if you finish, or Pass to continue without a penalty.'],
  kindness:['Everyone participates','Go around the group and share something good about someone else.','Tap Share and continue when everyone is done.']
 };
 return guides[action];
}
function cardGuide(c){
 const p=who(c.p),q=who(c.q),two=session.players.length===2,tracked=!quick()||c.forceDetailed,scored=E.rewardEnabled(session.settings),minor=E.policy(session.settings,'minor'),major=E.policy(session.settings,'major');
 const after=minor==='none'?'No penalty is recorded.':tracked?'Review any consequence before continuing.':'Any consequence appears on the next card and can be changed.';
 const finish='Tap Next card when everyone is done. Anyone may pass.';
 if(c.improv){const g=c.improv;
 const role=g.style==='Guessing'?p+' performs · '+(two?q+' guesses':'everyone else guesses'):g.kind==='group'?(two?p+' and '+q+' build together · '+p+' starts':'Willing players · '+p+' starts'):g.kind==='pair'?p+' and '+q+' improvise together':g.kind==='duel'?p+' first · '+q+' second · '+(two?'agree or tie':'others judge'):p+' performs · '+(two?q+' judges':'others judge');
 const next=g.kind==='duel'?'Tap the winner’s name or Tie / no winner. '+after:g.kind==='personal'?'Tap Completed, Attempted but failed, or Pass. '+after:'Tap Succeeded or Not completed. Anyone may pass.';
 return [role,fillChallenge(g.rules,c),next];}

 if(c.depth)return ['Everyone answers aloud',p+' answers first, then go around the group. No typing. Anyone can pass.',minor==='none'?'Tap Everyone finished · Next card when everyone has answered or passed.':'When everyone has answered or passed, tap Everyone finished · Next card. Any chosen alternatives are applied then.'];
 switch(c.type){
  case 'T':case 'S':return [p+(c.partners?.length?' and '+c.partners.map(who).join(', ')+' answer aloud':c.type==='S'?' tells the story':' answers aloud'),c.type==='S'?'Tell the story to the group.':'Say your answer to the group.','Tap Answer finished · Next card after answering or passing.'];
  case 'E':{
    const t=c.text;
    if(/^Youngest player/.test(t))return ['Youngest player starts','Choose a topic and let the group talk. If tied, either willing player may start.','Tap Everyone finished · Next card when the conversation is done.'];
    if(/^Tallest player/.test(t))return ['Tallest player answers aloud','Tell the group your answer, or pass. If tied, either willing player may answer.','Tap Everyone finished · Next card when done.'];
    if(/^Anyone who has/.test(t))return ['Players who match the prompt','Only those who have the experience share a story if they want.','Tap Everyone finished · Next card when done.'];
    if(/^Raise your hand if/.test(t))return ['Everyone responds','Raise your hand only if the statement applies to you.','Tap Everyone finished · Next card when done. No penalty.'];
    if(/^Who has the lowest/.test(t))return ['Everyone compares','Compare phone battery levels aloud.','Tap Everyone finished · Next card when you have an answer.'];
    if(/^Who remembers/.test(t))return ['Everyone responds','Share if the prompt applies to you.','Tap Everyone finished · Next card when done.'];
    return ['Everyone participates','Follow the prompt together. If it names a starter, let that person lead.','Tap Everyone finished · Next card when everyone is done or has passed.']
  }
  case 'N':return ['Everyone responds','Read the statement; raise your hand if you have done it.',minor==='none'?finish:nhieTrack(c)?'Tap only players who choose the consequence, then '+(tracked?'Review consequences.':'Apply & next card.'):'Anyone who chooses the optional sip may take it at their own pace. Tap Next card when done; record players only if you want.'];
  case 'C':return ['Everyone takes turns',p+' starts. Name a new item in the category in 10 seconds; no repeats.',tracked?'Choose aloud or typed play, then start each turn. Accept each answer or end the round.':'Tap Start aloud when ready. Accept each answer, or end the round. Passing is free.'];
  case 'V':if(two)return ['Both choose', 'On three, each points to the player who fits best. Only a shared choice counts; if you disagree or either passes, call a tie.',minor==='none'?finish:'Tap the agreed name or Tie / no consensus. '+after];return ['Everyone votes',tracked?'Point to your pick on three if voting aloud, or choose privately.':'On three, point to your pick.',tracked?'Choose how to vote, then reveal the result. '+after:minor==='none'?'Decide the result aloud, then tap Next card.':'Tap the player with the most votes, or Tie / no consensus. '+after];
  case 'W':case 'O':return ['Everyone chooses',tracked?'Choose your preference: vote aloud or privately. Explain afterward if you want.':c.type==='W'?'Say which option you prefer aloud, then explain if you want.':'Say whether it is overrated or underrated aloud, then explain if you want.',tracked?'Vote together or privately; then reveal the result and move on.':finish];
  case 'D':return [p+' and '+q+' compete','Try the challenge; everyone else judges (the pair can agree if there are only two).','Tap the winner’s name or Tie / no winner. '+after];
  case 'A':return [p+' and '+q+' debate',p+' argues in favor; '+q+' argues against.',(two?'Agree on a winner or tie. ':'The other players choose the winner. ')+(tracked?'Start the first argument, then follow the timers.':'Tap the winner’s name or Tie / next card.')];
  case 'M':return [p+' and '+q+' answer',tracked?'If playing aloud, count to three and say one answer at the same time. For private play, enter answers independently.':'Count to three and say one answer at the same time.',tracked?'Choose aloud or private answers; after both answer, tap Match or No match.':'Tap Match if the answers mean the same thing; otherwise tap No match.'];
  case 'B':return ['Everyone except '+p+' answers',tracked?'Choose a private answer card to fill the blank. '+p+' is the judge.':'Make up a funny answer aloud. '+p+' listens and judges.','The judge picks '+(tracked?'the favorite anonymous answer, then continues.':'the funniest player, or No winner / next card.')];
  case 'Q':if(two)return [q+' predicts '+p+'’s answer',tracked?p+' enters the real answer privately; '+q+' enters a guess. Then compare.':p+' thinks of the answer privately; '+q+' guesses and '+p+' reveals.', 'Only award a point if '+p+' agrees the guess matches or is reasonably close. Otherwise choose no match.'];return ['Everyone else guesses '+p+'’s answer',tracked?p+' enters the real answer first, then everyone else enters their prediction privately.':p+' thinks of the real answer without saying it. Everyone else guesses aloud; then '+p+' reveals the answer.','Tap the player with the closest guess, or continue with no winner.'];
  case 'I':return ['Everyone chooses one option',tracked?'Choose privately. Only one player choosing an option makes it unique.':'On three, say your choice at the same time. An answer is unique if only one person chose it.',tracked?'Reveal all answers, then continue.':scored?'Select everyone with a unique answer, then tap Confirm winners & next.':finish];
  case 'Y':if(two)return [p+' tells · '+q+' guesses',tracked?'Privately enter two true statements and one invented statement. The other player guesses the invented one.':'Say two truths and one lie in any order. The other player guesses before you reveal the lie.',scored?'Mark correct or incorrect; only a correct guess earns a point.':finish];return [p+' tells; everyone else guesses',tracked?'Enter two true statements and one lie privately, then mark the lie.':'Say two true statements and one lie aloud, in any order. Others guess which is the lie.','Reveal the lie. '+(tracked?'Show the results after everyone votes.':scored?'Select everyone who guessed correctly, then tap Confirm winners & next.':finish)];
  case 'H':if(two)return ['Both build the story',p+' starts. Alternate one sentence each for two turns per person, then end the story.',tracked?'Choose aloud or written play, then follow four turns.':finish];return ['Everyone adds to the story',p+' starts with one sentence. Each player adds one sentence in turn.',tracked?'Choose aloud or written play, then follow each storyteller.':finish];
  case 'L':return ['Everyone ranks the items','Discuss the order from most to least important. '+p+' can lead.',tracked?'Tap each item in ranked order, then explain and continue.':finish];
  case 'F':return [p+' answers against the clock','Name what the prompt asks for within five seconds. The group listens.','Tap Start 5 seconds, then mark completed, failed or pass.'];
  case 'R':return [c.scope==='player'?p+' follows the rule':'Everyone follows the rule','If you agree, activate the rule. It replaces the existing '+(c.scope==='player'?'rule for this player.':'group rule.'),'Tap Activate rule. Later, tap Slip on the active rule to identify the first slip; the rule then ends.'];
  case 'X':if(challengeSpec(c)?.kind==='pair')return [p+' and '+q+' try together','Try the shared challenge.','Tap Succeeded or Not completed; no penalty or score.'];return groupChallenge(c)?['Everyone tries the challenge','Follow the prompt together, or pass. There is no group penalty or score.',finish]:[p+' leads the challenge','Perform the challenge; other players help or judge if the prompt asks. Continue any ongoing action until the stated time.','Tap Completed, Attempted but failed, or Pass. '+after];
  case 'J':return plotGuide(c);
  case 'Z':return [p+' receives a private mission','Only the named player sees the task. Hold to view, release to hide.','Accept it to continue. Complete it by the end of your next turn, then claim it privately.'];
  default:return [p+' leads','Follow the prompt aloud.','Tap Next card when done or skip.'];
 }
}
function challengeSpec(c){
 let raw=c.improv||CHALLENGE_RULES[E.revisedIds[c.id]||c.id]||null;if(!raw||c.improv)return raw;
 if(c.type==='B')raw={...raw,rules:(session?.order.length-1>Math.floor(ANSWERS.length/5)?'Invent one short funny answer aloud or privately; the named player judges.':raw.rules)+' At least two players must submit answers for a fair result.',failure:'Fewer than two submissions, a pass or no clear favorite: no winner.'};
 if(c.type==='I')raw={...raw,rules:raw.rules+' At least three players must choose for a scored result.',failure:'With fewer than three choices, nobody wins. With at least three, shared choices and passes earn no point; only unique choices do.'};
 if(session?.players.length!==2)return raw;
 if(c.type==='H')return {...raw,rules:'Read the opening. {p} starts; then {q} adds one sentence. Alternate for two sentences each, ending on the fourth. Either may pass.',success:'A four-sentence story with a closing beat; passes are welcome.',failure:'Stop whenever both are ready. No penalty.'};
 if(c.type==='Q')return {...raw,rules:'{p} privately thinks of the answer (or types it first). {q} gives one prediction; then {p} reveals the real answer.',success:'{p} agrees the guess matches or is reasonably close; reward if scoring is enabled.',failure:'Wrong guess, uncertainty or either passes: no winner and no penalty.'};
 if(c.type==='Y')return {...raw,rules:'{p} tells two true statements and one made-up statement. {q} guesses which is invented before {p} reveals it.',success:'The guess is correct.',failure:'The guess is wrong or either passes; no penalty.'};
 if(c.type==='A'||c.type==='D')return {...raw,rules:raw.rules+' With two players, agree on the result; if you cannot agree or either passes, choose tie/no winner.'};
 if(c.type==='M')return {...raw,success:'Both answers match in meaning, as agreed by the two players. Both earn a point if scoring.'};
 if((E.revisedIds[c.id]||c.id)==='Plot Twist:1to2hrf')return {...raw,rules:'Silently choose a dessert before asking the other player about their favorite dessert naturally. Do not reveal your choice or mission.',success:'The other player independently names the dessert you chose.',failure:'No match by the end of your next turn: do not claim the mission.'};
 return raw;
}
function fillChallenge(s,c){return s.replace(/\{p\}/g,()=>who(c.p)).replace(/\{q\}/g,()=>who(c.q))}
function challengeDetails(c,includeNext=true){
 const spec=challengeSpec(c);if(!spec||c.type==='Z')return null;
 const labels=c.type==='R'?['Rule holds','First slip']:c.type==='J'?['Effect','If skipped']:['E','H','L'].includes(c.type)?['Done','If unfinished']:['Success','If not completed'];
 const result=(label,value)=>box('challenge-result',el('strong','challenge-label',label+': '),text(fillChallenge(value,c),'challenge-value'));
 const next=c.type==='X'&&['group','pair'].includes(spec.kind)?'Tap Succeeded or Not completed. Either moves on; anyone may pass.':cardGuide(c)[2];
 return box('card-guide challenge-guide',text(fillChallenge(spec.rules,c),'guide-action'),result(labels[0],spec.success),result(labels[1],spec.failure),includeNext?text(next,'guide-next'):null);
}
function guideBody(c){const [,action,next]=cardGuide(c);return challengeDetails(c)||box('card-guide',text(action,'guide-action'),text(next,'guide-next'))}
function missionSecret(c){const spec=challengeSpec(c);return spec?((E.revisedIds[c.id]||c.id)==='Plot Twist:1to2hrf'&&session.players.length===2?'By the end of your next turn, see if the other player independently names your secretly chosen dessert.':c.text.replace(/^Before your next turn,/i,'By the end of your next turn,'))+'\n\nRules: '+fillChallenge(spec.rules,c)+'\nSuccess: '+fillChallenge(spec.success,c)+'\nIf unfinished: '+fillChallenge(spec.failure,c):c.text}
function privateEntryGuide(c,id){
 const p=who(c.p);
 if(c.type==='Q')return id===c.p?['Your real answer','Enter your own honest answer. Other players will guess it.']:['Guess '+p+'’s answer','Enter what you think '+p+' would say. Their real answer is hidden.'];
 if(c.type==='B')return ['Fill in the blank',session.order.length-1>Math.floor(ANSWERS.length/5)?'Invent a short funny answer. The judge will not see your name.':'Choose the answer card you think is funniest. The judge will not see your name.'];
 if(c.type==='Y')return ['Which statement is the lie?','Choose the one you think '+p+' invented.'];
 if(c.type==='I')return ['Choose one option','Try to pick an answer nobody else chooses.'];
 if(c.type==='M')return ['Your short answer','Type one answer without showing the other player.'];
 if(c.type==='V')return ['Who is most likely?','Tap the player who best fits the prompt.'];
 if(c.type==='W'||c.type==='O')return ['Your choice','Tap the option you prefer.'];
 return ['Your private answer','Choose or enter your answer.'];
}
function formatPrompt(card){
 const spec=challengeSpec(card);let prompt=spec?.prompt?fillChallenge(spec.prompt,card):card.text;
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
 add(app,box('panel',heading('Private mission · '+who(id)),holdToView(missionSecret({...mission,id:mission.id||catalog().find(c=>c.type==='Z'&&c.text===mission.text)?.id,p:id,q:id})),button('Mark complete',()=>refresh(()=>{E.claimMission(session,id);missionView=null}),'primary'),button('Hide and return',()=>{missionView=null;render()},'ghost')));
}
function panel(...items){add(app,box('panel mechanic-panel',...items))}
function begin(c,stage,extra={}){refresh(()=>Object.assign(c,{stage,...extra}));window.scrollTo(0,0)}
function choicesFor(c){
 if(c.type==='W'){let i=c.text.indexOf(' or ');return i<0?[c.text,'Neither']:[c.text.slice(0,i),c.text.slice(i+4)]}
 if(c.type==='O')return ['Overrated','Underrated'];
 if(c.type==='V')return session.players.map(p=>p.id);
 return [];
}
function privateFlow(c,ids,opts,placeholder='Your answer'){
 if(c.stage==='prompt'){panel(button('Begin private round',()=>begin(c,'handoff',{voters:ids}),'primary'));return}
 const remaining=c.voters.filter(id=>!Object.hasOwn(c.entries,id));
 if(!remaining.length){
   if(c.stage==='reveal'||c.stage==='blank-winner'){reveal(c);return}
   const judge=['B','Q'].includes(c.type)?who(c.p):'the group';
   passScreen(judge,'All answers are in. Nothing is shown until you reveal the results.',()=>begin(c,'reveal'),'Show results');return;
 }
 const id=remaining[0];
 if(c.stage==='handoff'){passScreen(who(id),(c.voters.length-remaining.length)+' of '+c.voters.length+' submitted. '+(c.type==='Q'?(id===c.p?'You enter your real answer.':'You enter your guess.'):'Only you can see the next screen.'),()=>begin(c,'answer'));return}
 const options=typeof opts==='function'?opts(id):opts;
 const [entryTitle,entryInstruction]=privateEntryGuide(c,id);
 const submit=v=>{if(!E.submit(session,id,v))return;refresh(()=>c.stage=c.voters.every(v=>Object.hasOwn(c.entries,v))?'reveal-handoff':'handoff');window.scrollTo(0,0)};
 if(options?.length){panel(heading(who(id)+' · '+entryTitle),text(entryInstruction+' Tap a choice to save and hide it.'),options.map(v=>button(c.type==='V'?who(v):v,()=>submit(v),'choice')),button('Pass',()=>submit('— passed —'),'ghost'))}
 else{let a=el('textarea');a.placeholder=placeholder;a.setAttribute('aria-label',placeholder);a.maxLength=300;panel(heading(who(id)+' · '+entryTitle),text(entryInstruction),a,button('Submit & hide',()=>{if(a.value.trim())submit(a.value)},'primary'),button('Pass',()=>submit('— passed —'),'ghost'))}
}
function reveal(c){
 if(['V','W','O'].includes(c.type)){
   let r=E.voteResult(c.entries);if(c.type==='V'&&session.players.length===2&&Object.values(r.counts).reduce((sum,n)=>sum+n,0)!==2)r.winners=[];panel(heading('The votes are in'),Object.entries(r.counts).sort((a,b)=>b[1]-a[1]).map(([k,n])=>text((c.type==='V'?who(k):k)+' · '+n+' vote'+(n===1?'':'s'),'')),text(!r.winners.length?(Object.keys(r.counts).length?'No consensus.':'No votes submitted.'):r.winners.length>1?'It’s a tie.':'Most voted: '+(c.type==='V'?who(r.winners[0]):r.winners[0])),button('Next card',()=>c.type==='V'&&r.winners.length===1?affected(r.winners):complete(),'primary'));return;
 }
 if(c.type==='I'){const r=E.voteResult(c.entries);const winners=Object.values(r.counts).reduce((sum,n)=>sum+n,0)>=3?Object.keys(c.entries).filter(id=>r.counts[c.entries[id]]===1):[];panel(heading('Odd one out'),Object.entries(c.entries).map(([id,v])=>text(who(id)+': '+v,'')),text(winners.length?'Unique answers: '+winners.map(who).join(', '):'No unique answers.'),button('Confirm result & next',()=>complete(winners),'primary'));return}
 if(c.type==='Y'){const winners=Object.keys(c.entries).filter(id=>c.entries[id]===c.lie);panel(heading('The lie was…'),text(c.lie,''),Object.entries(c.entries).map(([id,v])=>text(who(id)+': '+v,'')),text(winners.length?'Correct guesses: '+winners.map(who).join(', '):'Nobody guessed correctly.'),button('Confirm result & next',()=>complete(winners),'primary'));return}
 if(c.type==='M'){let a=c.entries[c.p],b=c.entries[c.q],match=E.norm(a)===E.norm(b)&&a!=='— passed —';panel(heading(match?'Mind meld!':'Reveal'),text(who(c.p)+': '+a,''),text(who(c.q)+': '+b,''),text('The room can decide whether differently worded answers match.'),button('Match',()=>complete([c.p,c.q]),'primary',a==='— passed —'||b==='— passed —'),button('No match',()=>complete(),'secondary'));return}
 if(c.type==='B'){
   if(c.stage==='blank-winner'){panel(heading(c.blankWinner?who(c.blankWinner)+' wins!':'No winner'),c.blankWinner?text(c.entries[c.blankWinner],''):null,button('Next card',()=>complete(c.blankWinner?[c.blankWinner]:[]),'primary'));return}
   if(!c.judgeOrder){c.judgeOrder=E.shuffle(c.voters.filter(id=>id!==c.p&&c.entries[id]!=='— passed —'));commit()}
   if(c.judgeOrder.length<2){panel(heading('Not enough answers'),text('At least two submissions are needed for a fair choice.'),button('No winner',()=>begin(c,'blank-winner',{blankWinner:null}),'ghost'));return}
   panel(heading('Judge: '+who(c.p)),text('Pick the funniest answer. Player names are hidden.'),c.judgeOrder.map((id,i)=>button((i+1)+'. '+c.entries[id],()=>begin(c,'blank-winner',{blankWinner:id}),'choice')),button('No winner',()=>begin(c,'blank-winner',{blankWinner:null}),'ghost'));return
 }
 if(c.type==='Q'){
  if(c.entries[c.p]==='— passed —'){panel(heading(who(c.p)+' passed'),text('No prediction result this round.'),button('Next card',()=>complete(),'primary'));return}
  if(session.players.length===2){
   const answer=c.entries[c.q];panel(heading('Did '+who(c.q)+' match the answer?'),text(who(c.p)+'’s real answer: '+c.entries[c.p],''),text(who(c.q)+' guessed: '+answer,''),button('Correct / close enough',()=>complete([c.q]),'primary',!answer||answer==='— passed —'),button('No match / next card',()=>complete(),'secondary'));return;
  }
  panel(heading(c.type==='Q'?'Who guessed closest?':'Judge: '+who(c.p)),c.type==='Q'?text(who(c.p)+'’s real answer: '+c.entries[c.p],''):null,
   text('Tap the player with the closest answer, or continue with no winner.'),c.voters.filter(id=>id!==c.p).map(id=>button(who(id)+': '+c.entries[id],()=>complete([id]),'choice',c.entries[id]==='— passed —')),button('No winner / continue',()=>complete(),'ghost'));return;
 }
}
function timerUI(c,seconds,onExpire,restart=false){
 const label=el('div','timer','');const update=(allowExpire=true)=>{let n=E.timerLeft(c);label.textContent=n===null?seconds+'s':n===0?'Time’s up!':n+'s';if(allowExpire&&n===0&&c.deadline!==null){c.deadline=null;c.remaining=0;commit();if(onExpire)onExpire()}};
 const controls=box('row',label,button(c.deadline!==null?'Pause':c.remaining>0?'Resume':'Start',()=>refresh(()=>{if(c.deadline!==null)E.timerPause(c);else if(c.remaining>0)E.timerResume(c);else E.timerStart(c,seconds)}),'secondary'),button(restart?'Restart '+seconds+' seconds':'Reset',()=>refresh(()=>{if(restart)E.timerStart(c,seconds);else{c.deadline=null;c.remaining=null}}),'ghost'));update(false);tick=setInterval(update,150);return controls;
}
function challengeTimer(c,seconds,label='Start '+seconds+' seconds'){
 if(!seconds)return null;
 if(!c.challengeTimerStarted&&c.deadline===null&&c.remaining===null)return button(label,()=>refresh(()=>{c.challengeTimerStarted=true;E.timerStart(c,seconds)}),'ghost compact-link');
 return box('optional-timer',timerUI(c,seconds,null,c.improv?.kind==='duel'));
}
function storyOrder(c){const order=E.orderFrom(session,c.p);return order.length===2?[...order,...order]:order}
function interaction(c){
 const two=session.players.length===2;
 const type=c.type;
 if(quick()&&!c.forceDetailed&&c.stage==='prompt'&&['V','W','O','M','Q','B','I','Y','H','L','N','A'].includes(type)){
   const next=()=>complete();
   const controls=box('quick-actions');
   const more=(label,fn)=>button(label,fn,'ghost chip');
   const pickWinner=(ids,fn)=>box('choice-grid',ids.map(id=>button(who(id),()=>fn(id),'choice')));
   const multi=(label,ids,fn)=>{c.quickSelected??=[];return [box('row',ids.map(id=>setPressed(button(who(id),()=>refresh(()=>c.quickSelected=c.quickSelected.includes(id)?c.quickSelected.filter(x=>x!==id):[...c.quickSelected,id]),'chip '+(c.quickSelected.includes(id)?'selected':'')),c.quickSelected.includes(id)))),button(c.quickSelected.length?label:'None · next card',()=>fn(c.quickSelected),'primary')]};
   if(type==='V')add(controls,E.policy(session.settings,'minor')==='none'?button('Next card',next,'primary'):[heading(two?'Which player did you both choose?':'Who received the most votes?'),pickWinner(session.order,id=>affected([id])),button('Tie / no consensus',next,'secondary')],more('Private vote',()=>begin(c,'handoff',{voters:E.orderFrom(session,c.p)})));
   if(type==='W'||type==='O')add(controls,button('Next card',next,'primary'),more('Private vote',()=>begin(c,'handoff',{voters:E.orderFrom(session,c.p)})));
   if(type==='M')add(controls,heading('Did the answers match?'),box('choice-grid',button('Match',()=>complete([c.p,c.q]),'primary'),button('No match',next,'secondary')),more('Private answers',()=>begin(c,'handoff',{voters:[c.p,c.q]})));
   if(type==='Q'&&two)add(controls,heading('Did '+who(c.q)+' match the answer?'),button('Correct / close enough',()=>complete([c.q]),'primary'),button('No match / next card',next,'secondary'),more('Private predictions',()=>begin(c,'handoff',{voters:E.orderFrom(session,c.p)})));
   else if(type==='Q'||type==='B')add(controls,heading(type==='Q'?'Who guessed closest?':'Who had the funniest answer?'),type==='B'?text('Choose a winner only if at least two players gave an answer.','tiny'):null,pickWinner(session.order.filter(id=>id!==c.p),id=>complete([id])),button('No winner / next card',next,'secondary'),more(type==='Q'?'Private predictions':'Private answer cards',()=>begin(c,'handoff',{voters:E.orderFrom(session,c.p).filter(id=>type==='Q'||id!==c.p)})));
   if(type==='Y'&&two&&E.rewardEnabled(session.settings))add(controls,heading('Did '+who(c.q)+' guess the lie?'),button('Correct guess',()=>complete([c.q]),'primary'),button('Incorrect / pass',next,'secondary'),more('Private round',()=>begin(c,'detailed')));
   else if(type==='I'||type==='Y')add(controls,type==='I'?text('At least three players must choose for a scored result.','tiny'):null,E.rewardEnabled(session.settings)?heading(type==='I'?'Who chose a unique answer?':'Who guessed the lie?'):null,E.rewardEnabled(session.settings)?multi('Confirm winners & next',session.order.filter(id=>type!=='Y'||id!==c.p),ids=>complete(ids)):button('Next card',next,'primary'),more('Private round',()=>type==='I'?begin(c,'handoff',{voters:E.orderFrom(session,c.p)}):begin(c,'detailed')));
   if(type==='H'||type==='L')add(controls,button('Next card',next,'primary'),more(type==='H'?'Write story':'Rank on phone',()=>type==='H'?begin(c,'story',{storyMode:'typed',story:[],storyIndex:0,storyOrder:storyOrder(c)}):begin(c,'rank')));
   if(type==='N'){
     const key=E.policy(session.settings,'minor'), track=nhieTrack(c);
     add(controls,track?heading('Who chose the consequence?'):null,track?multi('Apply & next card',session.order,ids=>affected(ids)):button('Next card',next,'primary'));
     if(!track&&key!=='none')add(controls,more('Record who opted in',()=>begin(c,'record-players')));
   }
   if(type==='A')add(controls,heading(two?'Agree on a winner or tie':'Who made the better argument?'),pickWinner([c.p,c.q],id=>complete([id])),button('Tie / next card',next,'secondary'),more('Timed debate',()=>begin(c,'debate-first',{deadline:Date.now()+20000,remaining:null})));
   const compact=['W','O','H','L'].includes(type)||(type==='V'&&E.policy(session.settings,'minor')==='none')||(['I','Y'].includes(type)&&!E.rewardEnabled(session.settings))||(type==='N'&&!nhieTrack(c));
   add(app,box(compact?'action-dock quick-dock':'quick-round-actions',controls,gameFooter()));return true;
 }
 if(c.stage==='detailed'){c.stage='prompt';c.forceDetailed=true;commit()}
 if(type==='Z'){
   if(c.stage==='prompt'){passScreen(who(c.p),'A secret mission is waiting. Only you should see the next screen. Hold to reveal the task, then accept to continue.',()=>begin(c,'mission-ready'));add(app,button('Skip mission',skip,'ghost'));return}
   const accept=button('Accept and hide',()=>complete([],false,true),'primary',true);
   panel(heading('Secret mission · '+who(c.p)),outcomePreview(c),text('Hold to read, then release to hide. Complete the task by the end of your next turn. Tap Accept and hide; later open Show secret missions to claim it privately.'),holdToView(missionSecret(c),()=>accept.disabled=false),accept,button('Skip mission',skip,'ghost'));return
 }
 if(type==='I'){const options=c.text.slice(c.text.indexOf(':')+1).replace(/\.$/,'').split(/, or |, | or /).map(x=>x.trim());privateFlow(c,E.orderFrom(session,c.p),options);return}
 if(type==='Y'){
   if(c.stage==='prompt'){passScreen(who(c.p),'Enter two true statements and one lie. Only you should see them before the vote.',()=>begin(c,'lie-entry'));return}
   if(c.stage==='lie-handoff'){passScreen(who(c.p),'Choose the lie privately.',()=>begin(c,'lie-select'));return}
   if(c.stage==='lie-entry'){let inputs=[input('Statement 1'),input('Statement 2'),input('Statement 3')],msg=el('p','error','');panel(heading('Enter two truths and one lie'),text('Put one statement in each box; do not show the other players.'),inputs,msg,button('Choose the lie',()=>{let values=inputs.map(x=>x.value.trim());if(values.every(Boolean)&&new Set(values.map(E.norm)).size===3)begin(c,'lie-select',{statements:E.shuffle(values)});else msg.textContent='Enter three different, non-empty statements.'},'primary'));return}
   if(c.stage==='lie-select'){panel(heading('Mark the lie privately'),text('Tap the statement you made up. The group will guess afterward.'),c.statements.map(v=>button(v,()=>begin(c,'handoff',{lie:v,voters:E.orderFrom(session,c.p).filter(id=>id!==c.p)}),'choice')));return}
   privateFlow(c,E.orderFrom(session,c.p).filter(id=>id!==c.p),c.statements);return;
 }
 if(['V','W','O'].includes(type)){
  if(c.stage==='prompt'){panel(button('Vote together',()=>begin(c,'public-vote'),'primary'),button('Private vote',()=>begin(c,'handoff',{voters:E.orderFrom(session,c.p)}),'secondary'));return}
  if(c.stage==='public-vote'){const opts=choicesFor(c);panel(heading(two&&type==='V'?'Which player did you both choose?':'What did the group choose?'),opts.map(v=>button(type==='V'?who(v):v,()=>begin(c,'public-result',{publicWinner:v}),'choice')),button('Tie / no consensus',()=>begin(c,'public-result',{publicWinner:null}),'secondary'));return}
  if(c.stage==='public-result'){panel(heading(c.publicWinner==null?'It’s a tie / no consensus':(type==='V'?who(c.publicWinner):c.publicWinner)),button('Next card',()=>type==='V'&&c.publicWinner!=null?affected([c.publicWinner]):complete(),'primary'));return}
  privateFlow(c,E.orderFrom(session,c.p),choicesFor(c));return
 }
 if(type==='M'){
  if(c.stage==='prompt'){panel(button('Play aloud',()=>begin(c,'meld-aloud'),'primary'),button('Private answers',()=>begin(c,'handoff',{voters:[c.p,c.q]}),'secondary'));return}
  if(c.stage==='meld-aloud'){panel(heading('Did your answers match?'),button('Match',()=>complete([c.p,c.q]),'primary'),button('No match',()=>complete(),'secondary'));return}
  privateFlow(c,[c.p,c.q],null,'One short answer');return
 }
 if(type==='Q'){privateFlow(c,E.orderFrom(session,c.p),null,'Your answer / prediction');return}
 if(type==='B'){
   if(session.order.length-1>Math.floor(ANSWERS.length/5)){privateFlow(c,E.orderFrom(session,c.p).filter(i=>i!==c.p),null,'Your funny answer');return}
   if(!c.hands){c.hands={};let pool=E.shuffle(ANSWERS);const ids=session.order.filter(i=>i!==c.p);for(let i=0;i<ids.length;i++)c.hands[ids[i]]=Array.from({length:5},(_,j)=>pool[(i*5+j)%pool.length]);commit()}
   privateFlow(c,E.orderFrom(session,c.p).filter(i=>i!==c.p),id=>c.hands[id]);return;
 }
 if(type==='C'){
  const setupCategory=mode=>begin(c,'category-ready',{categoryMode:mode,categoryOrder:E.orderFrom(session,c.p),answers:[],categoryIndex:0,deadline:null,remaining:null});
  if(c.stage==='prompt'){panel(button(quick()?'Start aloud · 10 seconds':'Play aloud',()=>quick()?begin(c,'category',{categoryMode:'spoken',categoryOrder:E.orderFrom(session,c.p),answers:[],categoryIndex:0,deadline:Date.now()+10000,remaining:null}):setupCategory('spoken'),'primary'),button('Type answers instead',()=>setupCategory('typed'),'secondary'));return}
  let id=c.categoryOrder[c.categoryIndex%c.categoryOrder.length];let a=input('New answer');let msg=el('p','error','');
  const advance=answer=>refresh(()=>{c.answers.push({id,answer});c.categoryIndex++;c.stage=quick()&&c.categoryMode==='spoken'?'category':'category-ready';c.deadline=c.stage==='category'?Date.now()+10000:null;c.remaining=null});
  let submit=()=>{if(!a.value.trim()||E.timerLeft(c)===0)return;if(c.answers.some(x=>E.norm(x.answer||'')===E.norm(a.value))){if(quick())fail([id],c.categoryIndex?[c.categoryOrder[(c.categoryIndex-1)%c.categoryOrder.length]]:[]);else begin(c,'category-ended',{categoryFailed:true,categoryReason:'repeat'});return}advance(a.value.trim())};
  const end=(failed=false)=>quick()?(failed?fail([id],c.categoryIndex?[c.categoryOrder[(c.categoryIndex-1)%c.categoryOrder.length]]:[]):complete()):begin(c,'category-ended',{categoryFailed:failed});
  if(c.stage==='category-ended'){panel(heading(who(id)+' ended the round'),text(c.categoryReason==='repeat'?'Repeated answer · '+c.answers.length+' accepted answers':c.answers.length+' accepted answers'),button('Next card',()=>c.categoryFailed?fail([id],c.categoryIndex?[c.categoryOrder[(c.categoryIndex-1)%c.categoryOrder.length]]:[]):complete(),'primary'));return}
  if(c.stage==='category-ready'){panel(heading(who(id)+' is next'),text(c.categoryMode==='spoken'?'Say the answer aloud; the group checks for repeats.':'Type a new answer. Exact repeats are checked by the app; the group judges whether it fits.'),button('Start 10 seconds',()=>{begin(c,'category',{deadline:Date.now()+10000,remaining:null})},'primary'),button('End round',()=>end(false),'ghost'));return}
  a.onkeydown=e=>{if(e.key==='Enter')submit()};
  if(c.stage==='category-timeup'){panel(heading('Time’s up!'),text('Did '+who(id)+' answer before the buzzer?'),button('Answer accepted · Next player',()=>advance(null),'primary'),button('Invalid / repeat / stuck · End round',()=>end(true),'secondary'),button('Pass / end without penalty',()=>end(false),'ghost'));return}
  const time=timerUI(c,10,()=>c.categoryMode==='spoken'?begin(c,'category-timeup',{deadline:null,remaining:0}):end(true));
  const oral=c.categoryMode==='spoken';
  panel(heading(who(id)+' — '+(oral?'say your answer aloud':'type a new answer')),time,oral?button('Answer accepted · Next player',()=>{if(E.timerLeft(c)!==0)advance(null)},'primary'):box('row',box('grow',a),button('Submit',submit,'primary')),msg,text(oral?c.answers.length+' accepted':'Used: '+(c.answers.map(x=>x.answer).join(' · ')||'None')),button('Invalid / repeat / stuck · End round',()=>end(true),'secondary'),button('Pass / end without penalty',()=>end(false),'ghost'));return
 }
 if(type==='F'){
   if(c.stage==='prompt'){panel(button('Start 5 seconds',()=>begin(c,'five-running',{deadline:Date.now()+5000,remaining:null}),'primary'));return}
   if(c.stage==='five-expired'){panel(heading('Time’s up!'),text('Did '+who(c.p)+' finish before the buzzer?'),button('Yes · completed',()=>complete([c.p]),'primary'),button('Failed attempt',()=>fail([c.p]),'secondary'),button('Pass',()=>complete(),'ghost'));return}
   panel(heading(who(c.p)+' — answer aloud'),timerUI(c,5,()=>begin(c,'five-expired')),button('Challenge completed',()=>complete([c.p]),'primary'),button('Failed attempt',()=>fail([c.p]),'secondary'),button('Pass',()=>complete(),'ghost'));return
 }
 if(type==='A'){
   if(c.stage==='prompt'){panel(button('Start '+who(c.p),()=>begin(c,'debate-first',{deadline:Date.now()+20000,remaining:null}),'primary'));return}
   if(c.stage==='debate-first'||c.stage==='debate-second'){
      const first=c.stage==='debate-first',next=()=>begin(c,first?'debate-next':'debate-judge',{deadline:null,remaining:null});
      panel(heading(who(first?c.p:c.q)+(first?' · in favor':' · against')),timerUI(c,20,next),button(first?'Finish first argument':'Finish second argument',next,'primary'));return
   }
   if(c.stage==='debate-next'){panel(heading(who(c.q)+' · against'),button('Start 20 seconds',()=>begin(c,'debate-second',{deadline:Date.now()+20000,remaining:null}),'primary'));return}
   panel(heading(two?'Agree on a winner or tie':'The room chooses the better argument'),box('choice-grid',button(who(c.p),()=>complete([c.p]),'primary'),button(who(c.q),()=>complete([c.q]),'primary')),button('Tie / no winner',()=>complete(),'ghost'));return
 }
 if(type==='D'){
   panel(heading(two?'Agree on a winner or tie':c.improv?'Audience chooses the winner':'Who won the challenge?'),box('choice-grid',button(who(c.p),()=>complete([c.p]),'primary'),button(who(c.q),()=>complete([c.q]),'primary')),button('Tie / no winner',()=>complete(),'ghost'),challengeTimer(c,challengeSpec(c)?.seconds||20,challengeSpec(c)?.seconds?'Start '+challengeSpec(c).seconds+' seconds':'Optional timer'));return
 }
 if(type==='H'){
  const start=mode=>begin(c,'story',{storyMode:mode,story:[],storyIndex:0,storyOrder:storyOrder(c)});
  if(c.stage==='prompt'){panel(button('Tell story aloud',()=>start('spoken'),'primary'),button('Write story',()=>start('typed'),'secondary'));return}
  if(c.storyIndex>=c.storyOrder.length){panel(heading('Your story'),c.storyMode==='spoken'?text('Everyone has added a turn.'):text(c.text,''),c.story.map(x=>text(who(x.id)+': '+x.line,'')),button('Next card',()=>complete(),'primary'));return}
  const id=c.storyOrder[c.storyIndex];
  if(c.storyMode==='spoken'){panel(heading(who(id)+' continues'),text((c.storyIndex+1)+' of '+c.storyOrder.length+' turns'),button('Done · next storyteller',()=>refresh(()=>c.storyIndex++),'primary'),button('Pass turn',()=>refresh(()=>c.storyIndex++),'ghost'));return}
  const a=el('textarea');a.placeholder='Add one sentence';a.maxLength=300;a.setAttribute('aria-label','Add one sentence');
  panel(heading(who(id)+' continues'),text(c.story.map(x=>x.line).join(' ')||c.text,''),a,button('Add sentence',()=>{if(a.value.trim())refresh(()=>{c.story.push({id,line:a.value.trim()});c.storyIndex++})},'primary'),button('Pass turn',()=>refresh(()=>c.storyIndex++),'ghost'));return
 }
 if(type==='L'){
  const options=c.text.split(',').map(x=>x.trim());c.rank??=[];panel(heading('Rank from most to least important'),text(c.rank.length?c.rank.map((x,i)=>(i+1)+'. '+x).join(' · '):'Select first choice'),options.filter(x=>!c.rank.includes(x)).map(v=>button(v,()=>refresh(()=>c.rank.push(v)),'choice')),c.rank.length===options.length?button('Explain and continue',()=>complete(),'primary'):null,button('Undo last selection',()=>refresh(()=>c.rank.pop()),'ghost',!c.rank.length),button('Reset ranking',()=>refresh(()=>c.rank=[]),'ghost'));return;
 }
 if(type==='R'){panel(button('Activate rule',()=>complete([],true),'primary'),button('Do not activate',()=>complete(),'ghost'));return}
 if(type==='J'){
  if(c.text.startsWith('Wildcard challenge:')){panel(text('Choose a harmless challenge you are comfortable doing.'),button('Completed',()=>complete([c.p]),'primary'),button('Pass',()=>complete(),'ghost'));return}
  let action=plotAction(c);
  let targets=action==='pack'?[...new Set(E.availableCards(session).map(x=>x.pack))]:['next','swap','joint','bonus','shieldOther'].includes(action)?session.order.filter(x=>!['swap','joint','shieldOther'].includes(action)||x!==c.p):[];
  if(targets.length)panel(heading(action==='pack'?'Which pack?':action==='next'?'Who reads next?':action==='swap'?'Trade places with whom?':action==='joint'?'Who is your partner?':action==='shieldOther'?'Who gets the shield?':(E.rewardEnabled(session.settings)?'Who gets the point?':'Who do you recognize?')),targets.map(t=>button(action==='pack'?t:who(t),()=>{refresh(()=>E.setEffect(session,action,t));window.scrollTo(0,0)},'choice')));
  else if(action==='pack')panel(text('No undrawn packs remain.'),button('Continue',()=>complete(),'primary'));
  else panel(button(({kindness:'Share and continue',water:'Continue when ready',reverse:'Reverse order',pass:'Save wildcard',shieldSelf:'Save shield'}[action]||'Continue'),()=>{refresh(()=>E.setEffect(session,action));window.scrollTo(0,0)},'primary'));
  return;
 }
 if(type==='N'){
   if(E.policy(session.settings,'minor')==='none'){panel(button('Next card',()=>complete(),'primary'));return}
   c.affected??=[];panel(heading('Who chose the consequence?'),text('Select only players who choose it. Everyone else passes freely.'),box('row',E.orderFrom(session,c.p).map(id=>{const b=button(who(id),()=>refresh(()=>c.affected=c.affected.includes(id)?c.affected.filter(x=>x!==id):[...c.affected,id]),'chip '+(c.affected.includes(id)?'selected':''));b.setAttribute('aria-pressed',String(c.affected.includes(id)));return b})),button(c.affected.length?(quick()?'Apply & next card':'Review consequences'):'No consequence · next card',()=>affected(c.affected),'primary'));return
 }
 if(type==='X'){
   const spec=challengeSpec(c),shared=spec&&['group','pair'].includes(spec.kind);
   // Shared tasks remain neutral; record the result with one tap.
   if(shared){panel(challengeTimer(c,spec.seconds),button('Succeeded · Next card',()=>complete([],false,false,{challengeResult:'success'}),'primary'),button('Not completed · Next card',()=>complete([],false,false,{challengeResult:'not-completed'}),'secondary'),c.improv?button('Pass',()=>complete(),'ghost'):null);return}
   if(groupChallenge(c)){panel(button('Next card',()=>complete(),'primary'));return}
   panel(challengeTimer(c,spec?.seconds),button('Completed',()=>complete([c.p]),'primary'),button('Attempted but failed',()=>fail([c.p]),'secondary'),button('Pass',()=>complete(),'ghost'));return
 }
 panel(text(type==='T'||type==='S'?'Share your answer, or pass.':'Complete the prompt, or pass.'),button('Next card',()=>complete(),'primary'));
}
if(freshSetup){Object.assign(cfg,formatDefaults('party'));save(KEY,cfg)}
render();
// Lock private screens and freeze a running timer when the app goes into the background.
document.addEventListener?.('visibilitychange',()=>{if(document.hidden)pauseGame()});
window.addEventListener?.('pagehide',pauseGame);
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
