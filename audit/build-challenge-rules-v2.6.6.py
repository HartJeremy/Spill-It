import json,csv,collections,pathlib
cards=json.load(open('audit/catalog-after.json'))
specs={}
def set_(i,r,s,f,prompt=None,seconds=None,kind=None):
 c=cards[i]; a={'rules':r,'success':s,'failure':f,'kind':kind or c['type']}
 if prompt:a['prompt']=prompt
 if seconds:a['seconds']=seconds
 specs[c['id']]=a
def x(i,r,s,f,p=None,t=None,g=False):
 set_(i,r,s,f,p,t,'group' if g else 'personal')
# Each individual Random challenge: bounded, observable, no delayed judgement.
x(121,'{q} chooses a fictional character voice. {p} orders at least one imaginary dish in that voice.','Finish one recognizable order in the chosen voice.','Cannot finish or drops the voice before the order ends.','Order an imaginary meal in a character voice.')
x(122,'Read aloud three ordinary grocery items as though delivering a tragic speech.','Name all three items in character.','Stop early or do not name three items.')
x(201,'Give a short award acceptance speech for the nearest lamp; name what it won and thank one imaginary person.','Include both the award and a thank-you.','Stop before both details are included.')
x(202,'Move an imaginary spoon across an imaginary table. Narrate it like a sports commentator for 10 seconds.','Keep the commentary going until the crossing ends.','Stop before finishing the crossing.',t=10)
x(203,'Say one complete sentence at exaggerated slow-motion speed; keep every word understandable.','Finish the sentence slowly.','Give up or speak normally before the sentence ends.','Talk in slow motion for one sentence.')
x(204,'Everyone who wants to play holds a comfortable statue pose for 10 seconds. No contact or unsafe positions.','Everyone participating stays still until time is up.','Anyone moves before time is up; end or try once more.','Statue challenge: freeze together.',10,True)
x(205,'The group asks you three simple questions. Respond to each with another question.','Give three responses that are all questions.','Any response is not a question, or you stop early.','Answer three questions with questions.')
x(206,'Do three exaggerated robot-like movements while seated or standing in a clear space. No walking required.','Complete all three movements.','Stop before three movements.','Do three robot-like movements.')
x(207,'Go around the group; each willing player makes one animal sound.','All participating players make one sound.','The group stops before everyone participating has had a turn.','Everyone make an animal noise.',g=True)
x(208,'Describe a harmless imaginary or actual action by {q} like a nature-show narrator for 10 seconds.','Keep the narration going for 10 seconds.','Stop early; no personal insults.',t=10)
x(209,'Give a short acceptance speech for a spoon. Mention the award and thank someone before time ends.','Both details are included within 20 seconds.','Time expires before both details are included.',t=20)
x(210,'Invent a three-move handshake with {q}; use gestures in the air if either prefers no contact.','Both demonstrate the same three moves.','Cannot agree on or finish the three moves.')
x(211,'Pick a nearby object. Give it an imaginary product name and one absurd selling point.','Include a name and selling point.','Stop before including both.')
x(212,'Invent a sport and explain one way to score and one rule within 15 seconds.','Both scoring method and rule are explained.','Time expires before both are explained.',t=15)
x(213,'Trace a cat in the air using your elbow. {q} judges whether the shape is recognizable.','{q} agrees it looks like a cat.','{q} does not recognize a cat.')
x(214,'Make a mock train announcement. Include a destination, a reason for delay and a new departure time.','Include all three details.','Omit a detail or stop early.')
x(215,'Invent and perform three different celebratory gestures; seated gestures are fine.','All three gestures are shown in order.','Stop before all three.')
x(216,'Say the letters from J back to A in reverse order, without help.','Reach A in the correct order.','Miss, repeat or reorder a letter, or stop.', 'Say the alphabet backward from J to A.')
x(217,'Choose a light, unbreakable object. Seated, balance it on your open palm for five seconds.','Keep the object balanced for five seconds.','Object falls or you stop. Pass if no safe object is available.','Balance a safe object on your palm.',5)
x(218,'Give a one- or two-word fictional forecast for each of the four seasons. Use no more than six forecast words total; season labels do not count.','All four seasons covered in six forecast words or fewer.','Miss a season or exceed six forecast words.')
x(219,'Mime opening an imaginary empty birthday gift and silently show your reaction for five seconds.','Finish the mime without speaking.','Speak or stop before finishing.',t=5)
x(220,'Act like a cat for 15 seconds. Others may mime petting the air, without touching.','Stay in character for 15 seconds.','Stop before 15 seconds.','Stay in character as a cat.',15)
x(221,'Try to make {q} laugh within 15 seconds using words or gestures only.','{q} laughs before time runs out.','No laugh within 15 seconds; no touching or insults.',t=15)
x(222,'Introduce {q} as an imaginary cooking contestant. Give them a fictional contestant name and specialty dish.','Include both details.','Stop before both details are included.')
x(223,'Say one complete, original sentence in an exaggerated operatic voice.','Finish the sentence in character.','Stop or switch to normal speech before finishing.','Deliver one sentence in an operatic voice.')
x(224,'Invent a short sound effect for an imaginary doorway; demonstrate it once so others can copy.','Create and demonstrate a sound for the group to try.','No sound is demonstrated.')
x(225,'Mime three different steps in your morning routine without speaking. Let the group guess for 20 seconds.','The group correctly guesses at least two steps.','Fewer than two correct guesses when time expires.',t=20)
x(226,'Make up a friendly fictional nickname for {q}, then use it in one sentence addressed to them.','Name and sentence are completed.','Stop before using the nickname. Pass if they dislike it.','Invent a friendly nickname and use it in a sentence.')
x(227,'Describe a bicycle in two sentences without using wheels, pedals or ride (including their singular or plural forms).','Finish both sentences without a forbidden word.','Use a forbidden word or stop early.')
x(228,'Each willing player describes how they would escape imaginary lava from their current spot. Stay seated or still.','Everyone participating shares one imagined route.','The group stops before everyone participating has shared.','The floor is imaginary lava: plan an escape.',g=True)
x(229,'Everyone who wants to play closes their eyes if comfortable. Without speaking or counting, try to raise one hand together. Try twice at most.','The group agrees all raised hands within roughly one second of each other.','Two attempts end without a match.','Raise your hands at the same time.',g=True)
x(230,'Pick one nearby object without pointing at it. Give two clues without saying its color, shape or name. Let {q} guess once.','{q} identifies the object from the clues.','Wrong guess, forbidden clue or no guess.')
x(231,'Anyone may say the next number. No assigned order, signals or countdowns. If two voices overlap or a number is wrong, restart at 1. Stop after two errors or 45 seconds.','Reach 20 in order with no voices overlapping.','A second error (overlap or wrong number), or time runs out.','Count to 20 without overlapping.',45,True)
x(232,'Go around the group naming one animal at a time. No repeats. Start the 20-second timer when ready.','Name 15 different animals before time runs out.','Fewer than 15 valid names at time expiry, or the group stops. Repeated names do not count.','Name 15 different animals in 20 seconds.',20,True)
x(233,'Make up a slogan of exactly three words. Say it once; other willing players repeat it in their own style.','A three-word slogan is demonstrated.','The slogan is not exactly three words, or you stop.')
x(234,'{p} silently picks an integer from 1 to 10. {q} guesses once; {p} reveals the number immediately.','{q} guesses the number exactly.','The guess is wrong. No changes to the chosen number.','Pick a number; see if your partner guesses it.')
x(235,'Name five distinct objects you can see that have a round part or shape. Stay where you are.','Name five fitting objects within 10 seconds.','Time expires before five valid objects are named; repeats do not count.',t=10)
x(236,'{p} and {q} silently choose an object they can see. Count to three, then both point at their chosen object (or say its name simultaneously).','Both choose the same object.','Different objects, or someone changes their choice.','Choose the same object without planning.')
x(237,'Tell one short, original or remembered joke with a setup and punchline; keep it friendly.','Finish the joke. Laughter is not required.','Stop before the punchline.')
x(636,'Create a short original pattern of three to six claps or taps. Repeat once, then let the group copy.','Demonstrate the same pattern twice.','Cannot reproduce your own pattern or stop early.')
# Duels: turn-taking, judging criterion, tie; optional timing aids.
def d(i,r,s,f,p=None,t=None):set_(i,r,s,f,p,t,'duel')
d(60,'Both say rock, paper, scissors, shoot. Show one gesture at shoot. Rock beats scissors; scissors beats paper; paper beats rock. Replay a tie once.','Winning gesture wins the duel.','Same gesture twice: tie, no penalty.')
d(61,'Face each other comfortably. Start together and try not to blink for up to ten seconds; stop immediately if uncomfortable.','First person to blink loses; the other wins.','Both blink together or both reach ten seconds: tie. Anyone can pass.',t=10)
d(62,'Only if both agree, gently clasp hands and try to hold the other thumb down for a count of three within 15 seconds. Stop if uncomfortable.','First comfortable three-count pin wins.','No pin within 15 seconds or both stop: tie/pass. No force.',t=15)
d(63,'Each makes up a three-word password using unrelated words. Say one password each. The room judges memorability.','The group picks the more memorable valid password.','No clear favorite: tie. If someone passes, no winner.')
d(111,'Each performs a short imaginary breakup scene between two objects, taking one turn each. No props required.','The group picks the funniest completed scene.','No clear favorite or a pass: tie/no winner.')
d(112,'Group chooses the same simple tongue twister for both. Each tries to say it three times clearly, once per attempt.','Most correct repetitions wins.','Same number correct: tie. Pass freely.')
d(113,'Each leads three slow seated or standing gestures while the other mirrors them. Swap roles; group judges how closely each mirrored.','The group picks the closer mirror performance.','No clear winner: tie. No touching or unsafe movements.')
d(158,'Each gives one fictional pickup line for an imaginary character. Keep it light and non-personal.','Group picks the funnier line.','Tie or pass: no winner.')
d(159,'Take turns giving genuine, friendly compliments to each other, up to three turns each. No touching.','First person to make the other smile wins.','Both smile together or neither smiles after three turns: tie.','Compliment duel: make each other smile.')
d(162,'Group invents the same harmless baffling text for both. Each says or writes one imaginary reply.','Group picks the funniest reply.','No clear favorite: tie.','Invent competing replies to a baffling text.')
d(200,'Each invents and hums a short original tune, one turn each. No need to reproduce an existing song.','Group picks the more memorable original tune.','Tie or pass: no winner.','Hum your own short original tune.')
d(386,'Each invents one title for an imaginary disco album. Take turns; group judges.','Group picks the more creative title.','Tie or pass: no winner.')
d(596,'Each pitches a musical adaptation of an everyday chore. Include a title and premise, up to 20 seconds each; reset the timer between speakers.','Group picks the more entertaining pitch.','Tie or pass: no winner.',t=20)
d(738,'Each gives a short campaign speech for mayor of the sofa. Include one promise, up to 20 seconds each; reset the timer between speakers.','Group picks the funnier campaign.','Tie or pass: no winner.',t=20)
d(739,'Each invents a fictional cereal mascot plus a deliberately terrible catchphrase. Take turns.','Group picks the funniest complete mascot and phrase.','Tie or pass: no winner.')
d(788,'Each proposes a secret club name and one club rule. Take turns.','Group picks the club with the more memorable name.','Tie or pass: no winner.')
d(789,'Each has 20 seconds to invent a holiday name and one celebration idea. Take turns; reset the timer between speakers.','Group picks the more entertaining completed pitch.','Tie or pass: no winner.',t=20)
d(820,'Each proposes one imaginary thermostat compromise and one humorous clause. Take turns.','Group picks the more creative peace treaty.','Tie or pass: no winner.')
d(821,'Each invents one fictional anniversary tradition and explains how it works. Take turns.','Group picks the more original tradition.','Tie or pass: no winner.')
d(914,'Each invents a mascot for a US state, giving a name and why it fits. Take turns.','Group picks the more entertaining mascot.','Tie or pass: no winner.')
d(954,'Each names three destinations in different countries and an order to visit them in one week. Assume imaginary travel plans.','Group picks the more appealing three-stop itinerary.','Tie or pass: no winner.')
d(995,'Each invents one imaginary trail sign and reads it aloud. Take turns.','Group picks the funniest sign.','Tie or pass: no winner.')
# Category-specific disambiguations, on top of the same distinct-item timed rule.
creative={11,163,164,167,168,177,178,179,180,181,194,195,196,843,911,969,970,971,972,973}
titles={82,372,438,598,614,617,889}
cat_override={
11:('Invented superheroes','Invent an original superhero name and power.'),
13:('Things people collect in sets','Name one kind of collectable typically gathered in a set.'),
41:('Places named after people','Name a real geographic place and its namesake if challenged.'),
99:('Silent characters in plays','Name a character or silent stage role, not an actor.'),
104:('Stage directions','Name one actual or commonly used direction for performers or crew.'),
164:('Things you would hate to find in a lost-and-found bin','Name one plausible or funny item.'),
178:('Invented superhero hometown names','Invent one original place name each turn.'),
180:('Ridiculous hotel pool rules','Invent one humorous, non-dangerous rule.'),
373:('1970s films set outside the United States','Name a film released in 1970–1979 whose story takes place outside the US.'),
374:('Foods at a 1970s potluck','Name a dish plausibly served at a 1970s potluck; group decides.'),
390:('Things in a 1970s record store other than records','Name a plausible object other than a record.'),
391:('Things that were avocado green or harvest gold','Name a household item plausibly sold in one of those colors.'),
414:('1980s music videos with memorable visuals','Name a music video title or song title, not lyrics or music.'),
455:('1990s films about unlikely friendships','Name a film from 1990–1999; explain the friendship if challenged.'),
493:('2000s films with memorable fictional vehicles','Name a film from 2000–2009 that features a distinctive fictional vehicle.'),
511:('2000s ringtones or mobile phone brands','Name either a ringtone title/type or phone brand, not a repeat.'),
534:('Foods that change texture when frozen','Name one food and describe the change if challenged.'),
552:('Foods that taste better cold','Name any food you prefer cold; group accepts plausible answers.'),
612:('Singers known by a single name','Name a performer known professionally by one name.'),
616:('Band names containing an animal name','Name a real band whose name contains an animal name.'),
632:('Songs people enjoy at karaoke','Name a song title, without singing. No group agreement on taste required.'),
865:('2010s songs associated with a dance challenge','Name a song title associated with a 2010–2019 dance challenge.'),
890:('US states with an ocean coastline','Name a state bordering the Atlantic, Pacific, Arctic or Gulf of Mexico. Great Lakes alone do not count.'),
892:('American landmarks that are not buildings','Name a real US landmark that is not a building.'),
928:('Countries that include islands','Name a real country with territory on at least one island.'),
932:('Nonverbal greetings around the world','Name or describe a greeting gesture; do not need to demonstrate it.'),
969:('Things people leave behind in hotel rooms','Name a plausible item, even if you never left one.'),
970:('Activities that do not require a reservation','Name an activity that can typically be done without booking.'),
971:('Ways to travel without flying','Name a distinct non-air transport method.'),
973:('Things you might see on a coastal hike','Name a plausible object, landform, animal or plant.'),
}
# Rules: specific slip condition is captured in active rule alongside text.
rslip={
69:'Say another player’s name during conversation; reading a card does not count.',
70:'Point with your index finger.',
71:'If you agreed to this rule, pass the phone with your dominant hand. Comfort overrides the rule.',
72:'Say “okay” aloud.',
73:'Answer an outside-the-game question from the named player.',
118:'Say “show” without a small bow, if comfortable.',
119:'Begin a spoken answer without “Ladies and gentlemen”.',
120:'Address the player to your left without calling them “Director”.',
160:'Finish a spoken answer without “if you know what I mean”.',
161:'Start your turn without a dramatic nod to the named player.',
189:'Laugh out loud.',
190:'Finish a spoken answer without a playful drumroll sound.',
191:'Give a spoken answer without whispering after agreeing to the rule; comfort overrides it.',
192:'Say “no” aloud.',
193:'Start a spoken answer without clapping once, if comfortable.',
782:'Answer an ordinary conversation question without saying “Objection!” first.',
783:'Fail to give a tiny wave when someone says your name, if comfortable.',
784:'Start your turn without a three-word weather report.',
785:'Start a spoken response without “On the record”.',
786:'Pass the phone without giving the next player a fictional title.',
787:'Hear “actually” and do not silently point at the ceiling, if comfortable.'
}
e_rules={
64:('Raise your hand if you checked your phone in the last five minutes.','Everyone responds honestly or passes.'),
65:('Raise your hand if wearing black.','Everyone responds or passes.'),
66:('Raise your hand if you have a pet; those who want to can share one story.','Each willing respondent has a chance to share.'),
67:('On three, touch your own nose if comfortable. Group calls the first visible participant; ties are fine.','Identify the first participant (or tie).'),
68:('Each willing person proposes exactly two words for a nickname for this gathering.','Everyone who wants to has offered one nickname.'),
116:('Only people with lights or sound experience share one brief memory if they wish.','All willing storytellers have had a turn.'),
117:('Everyone who wants to gives a small bow, seated or standing.','Each willing participant has bowed.'),
182:('Anyone who wants to may swap seats with agreement; no change to the app turn order.','All willing seat swaps finish safely.'),
183:('The youngest willing player chooses one discussion topic. Everyone may contribute briefly.','A topic is chosen and discussed.'),
184:('The tallest willing player shares one inconvenient aspect of being tall; no measuring required.','A willing player shares or declines.'),
185:('Everyone who wants to checks their battery percentage. Compare; lowest wins bragging rights, tied percentages tie.','Identify the lowest reported percentage or tie.'),
186:('The named player starts a toast; each willing person adds one word, then read the toast aloud. No beverage required.','The willing group finishes the toast.'),
187:('On three, each willing person silently holds up one to five fingers or says a number if needed. Tally matching numbers.','Find the most common number or a tie.'),
188:('Raise a hand if you remember saying “um” in the last minute; no need to prove it.','Everyone has a chance to respond.'),
397:('Each willing player describes a 1970s invention using two clues without naming it; others may guess.','Each willing player offers clues and reveals the invention.'),
437:('Each willing person picks a modern object and gives one imaginary 1980s advertising line.','Everyone willing offers one line.'),
477:('Each willing player invents a 1990s mall hangout name and one attraction.','Every willing participant offers the two details.'),
517:('Each willing player describes an imaginary 2000s flip-phone game and how to play it.','Every willing participant shares an idea.')
}
# Plot twists: check what actually persists, no fictional rewards.
j_rules={
74:('Choose any player, yourself included.','Tap the name; they receive one point if scoring is enabled.','No choice/pass: no bonus.'),
75:('Choose someone other than yourself.','Tap their name; they join your next Truth or Story Time question.','Skip: no partner is saved.'),
772:('Tap Reverse order once.','The app reverses turn direction immediately.','Skip: direction stays unchanged.'),
773:('Choose any player to lead the next card.','Chosen player gets the next turn.','Skip: normal turn order continues.'),
774:('Choose a pack with undrawn cards.','Next card is drawn from that pack.','If none remain or you pass, normal game continues.'),
775:('Choose another player. Swap places in the app turn order, not necessarily physical seats.','The selected positions exchange immediately.','Skip: positions unchanged.'),
776:('Tap Save wildcard. On a later turn, choose a pack and tap Use wildcard.','A saved wildcard replaces one future card from the selected available pack.','Skip: no wildcard; unused token has no penalty.'),
777:('Each willing player shares one genuine, friendly good thing about another player.','Everyone willing has shared; continue.','Anyone may pass; no penalty or score.'),
778:('Tap Save shield.','Shield automatically cancels your next penalty, if any.','Skip: no shield. Unused shield has no penalty.'),
779:('Choose another player to receive a shield.','Their shield cancels their next penalty.','Skip: no shield given.'),
780:('State one harmless, observable task you can complete now. Group agrees what counts before attempting.','Complete the agreed task and mark Completed.','If incomplete or declined, tap Pass; no penalty.'),
781:('Take a brief break if you want. Hydration is optional; no timed consumption.','Tap Continue when ready.','No failure or penalty; anyone can pass.')
}
z_details={
796:('By the end of your next turn, steer conversation so another player says “banana” aloud. Do not ask them directly to say that word.','Another player says “banana” naturally.','If nobody says it by the end of your next turn, do not claim the mission.'),
797:('By the end of your next turn, introduce dinosaurs into ordinary conversation without announcing the mission.','Another player responds to the dinosaur topic.','If no one responds by the end of your next turn, do not claim.'),
798:('By the end of your next turn, invite one willing player to give a high-five; no pressure, and do not reveal the mission.','A willing player gives a high-five.','If none occurs by the end of your next turn, do not claim.'),
799:('By the end of your next turn, ask players about desserts naturally without revealing the mission.','Two other players independently name the same dessert. With only two players, silently choose your own dessert first and see if the other player names it.','If no match occurs by the end of your next turn, do not claim.')
}
# Fill out every other challenge/action entry with an explicit and consistent criterion.
for i,c in enumerate(cards):
 t=c['type']; raw=c['text']
 if c['id'] in specs:continue
 if t=='C':
  title,criterion=cat_override.get(i,(None,None))
  if not criterion:
   criterion=('Invent one original fitting example; group accepts reasonable ideas.' if i in creative else 'Give one distinct real or plausible example that fits the named category and era, if specified.')
   if i in titles:criterion='Name a distinct song or show title that fits. No performance needed.'
  set_(i,criterion+' Start with the named player; take turns, 10 seconds each.','One valid answer before time expires; next player goes.','Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.',title,kind='category')
 elif t=='F':
  set_(i,'When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.','Three different valid answers before the buzzer.','Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.',kind='five')
 elif t=='R':
  set_(i,'Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.','Rule stays active until a first slip or removal.',rslip[i]+' The rule ends once. Decline activation or remove without a slip if preferred.',kind='rule')
 elif t=='J':
  set_(i,*j_rules[i],kind='effect')
 elif t=='Z':
  set_(i,*z_details[i],kind='secret')
 elif t=='A':
  set_(i,'First player argues for the claim; second argues against it. Give each an equal turn (20 seconds each if timed). Group judges.','Group selects the more persuasive or entertaining argument.','No clear winner or either passes: tie/no winner. No loser penalty.',kind='debate')
 elif t=='M':
  set_(i,'Both named players silently think of one answer; on three say it together or enter it privately. No signaling.','Same answer or meaning, as agreed by the group. Both earn a point if scoring.','Different answers or a pass: no match, no penalty.',kind='match')
 elif t=='B':
  assert raw.count('___')==1
  set_(i,'Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.','Judge picks one funniest answer; that player earns a point if scoring.','The judge may select no winner if all pass or no favorite; no penalty.',kind='judge')
 elif t=='Q':
  count='three items' if i==695 else 'three words' if i==716 else 'one short answer'
  set_(i,'Named player thinks of '+count+' before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.','Named player picks the closest guess; a point if scoring.','No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.',kind='prediction')
 elif t=='I':
  set_(i,'Everyone picks exactly one listed option silently. Say choices on three or vote privately. Group compares exact options.','Each option chosen by exactly one player is unique; that player earns a point if scoring.','Shared option or pass is not unique; no penalty. If nobody is unique, no winner.',kind='unique')
 elif t=='Y':
  set_(i,'Named player tells two true statements and one invented statement about the prompt, in any order. Others each guess one lie before reveal.','Every correct guess earns a point if scoring.','Incorrect guess or pass earns no point and no penalty.',kind='guess')
 elif t=='H':
  set_(i,'Read the opening aloud. Starting with the named player, each willing player adds exactly one sentence continuing the story.','Everyone has added a sentence or passed; read/finish the story and continue.','No losing condition. Stop when the group is done; no penalty.',kind='story')
 elif t=='L':
  set_(i,'Discuss the listed items and agree on a ranking from most to least important (no ties within the proposed ordering). Explain one choice.','Group shares a complete order, even if not everyone agrees.','No consensus or pass: move on without penalty or score.',kind='rank')
 elif t=='E' and not c.get('depth'):
  r,s=e_rules[i];set_(i,r,s,'If someone passes or the group stops, continue. No penalty or score.',kind='social')
for i in [234,236]:specs[cards[i]['id']]['kind']='pair'
scope=[c for c in cards if c['type'] in list('CDXAFJRZMHLIYBQ') or c['type']=='E' and not c.get('depth')]
assert len(scope)==386 and len(specs)==len(scope),(len(scope),len(specs))
assert all(c['id'] in specs for c in scope)
# Validate that all group classifications match the original game engine.
for c in scope:
 if c['type']=='X':
  group=c['text'].startswith(('Everyone','Group challenge','Pretend the floor'))
  assert (specs[c['id']]['kind']=='group')==group,c
pathlib.Path('challenge-rules.js').write_text('// v2.6.6 card-specific gameplay overlay, keyed by unchanged canonical ID.\nconst CHALLENGE_RULES = '+json.dumps(specs,ensure_ascii=False,indent=2)+';\n')
with open('audit/challenge-review-v2.6.6.csv','w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f);w.writerow(['Card number','Pack','Mechanic','ID','Original prompt','Displayed prompt override','Rules','Success','Failure / no result','Consequence policy','Timer seconds','Status'])
 for i,c in enumerate(cards):
  a=specs.get(c['id'])
  if not a:w.writerow([i+1,c['pack'],c['type'],c['id'],c['text'],'','','','','Social / conversation; existing mode policy','','Not a challenge']);continue
  policy={'pair':'No shared penalty or points; record result','group':'No group penalty or points; record group result','personal':'Completed: reward if enabled; failed: configured minor; free pass','duel':'Winner reward; other player configured minor; tie/pass neutral','category':'First failure minor; last accepted player reward if scoring; pass neutral','five':'Reward on success; minor on attempted failure; pass neutral','rule':'First slip configured major, rule ends; declined rule neutral','secret':'Claim success reward; unfinished/pass no penalty','effect':'Apply existing effect only; no automatic penalty','judge':'Favorite reward only','prediction':'Closest guess reward only','debate':'Winner reward only','match':'Both match reward only','unique':'Unique players reward only','guess':'Correct guesses reward only','story':'No penalty or score','rank':'No penalty or score','social':'No penalty or score'}[a['kind']]
  w.writerow([i+1,c['pack'],c['type'],c['id'],c['text'],a.get('prompt',''),a['rules'],a['success'],a['failure'],policy,a.get('seconds',''),'Reviewed'])
print('Coverage:',len(specs),collections.Counter(c['type'] for c in scope),'prompt overrides',sum('prompt' in a for a in specs.values()))
