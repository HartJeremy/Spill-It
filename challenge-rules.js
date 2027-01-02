// v2.6.6 card-specific gameplay overlay, keyed by unchanged canonical ID.
const CHALLENGE_RULES = {
  "Theatre:xv4f1d": {
    "rules": "{q} chooses a fictional character voice. {p} orders at least one imaginary dish in that voice.",
    "success": "Finish one recognizable order in the chosen voice.",
    "failure": "Cannot finish or drops the voice before the order ends.",
    "kind": "personal",
    "prompt": "Order an imaginary meal in a character voice."
  },
  "Theatre:1qpbu7f": {
    "rules": "Read aloud three ordinary grocery items as though delivering a tragic speech.",
    "success": "Name all three items in character.",
    "failure": "Stop early or do not name three items.",
    "kind": "personal"
  },
  "Chaos:iqe9hl": {
    "rules": "Give a short award acceptance speech for the nearest lamp; name what it won and thank one imaginary person.",
    "success": "Include both the award and a thank-you.",
    "failure": "Stop before both details are included.",
    "kind": "personal"
  },
  "Chaos:1l4v9e6": {
    "rules": "Move an imaginary spoon across an imaginary table. Narrate it like a sports commentator for 10 seconds.",
    "success": "Keep the commentary going until the crossing ends.",
    "failure": "Stop before finishing the crossing.",
    "kind": "personal",
    "seconds": 10
  },
  "Random:1cackcy": {
    "rules": "Say one complete sentence at exaggerated slow-motion speed; keep every word understandable.",
    "success": "Finish the sentence slowly.",
    "failure": "Give up or speak normally before the sentence ends.",
    "kind": "personal",
    "prompt": "Talk in slow motion for one sentence."
  },
  "Random:1ykpxjq": {
    "rules": "Everyone who wants to play holds a comfortable statue pose for 10 seconds. No contact or unsafe positions.",
    "success": "Everyone participating stays still until time is up.",
    "failure": "Anyone moves before time is up; end or try once more.",
    "kind": "group",
    "prompt": "Statue challenge: freeze together.",
    "seconds": 10
  },
  "Random:14iexzw": {
    "rules": "The group asks you three simple questions. Respond to each with another question.",
    "success": "Give three responses that are all questions.",
    "failure": "Any response is not a question, or you stop early.",
    "kind": "personal",
    "prompt": "Answer three questions with questions."
  },
  "Random:118d4eh": {
    "rules": "Do three exaggerated robot-like movements while seated or standing in a clear space. No walking required.",
    "success": "Complete all three movements.",
    "failure": "Stop before three movements.",
    "kind": "personal",
    "prompt": "Do three robot-like movements."
  },
  "Random:1s61on5": {
    "rules": "Go around the group; each willing player makes one animal sound.",
    "success": "All participating players make one sound.",
    "failure": "The group stops before everyone participating has had a turn.",
    "kind": "group",
    "prompt": "Everyone make an animal noise."
  },
  "Random:1obeqwn": {
    "rules": "Describe a harmless imaginary or actual action by {q} like a nature-show narrator for 10 seconds.",
    "success": "Keep the narration going for 10 seconds.",
    "failure": "Stop early; no personal insults.",
    "kind": "personal",
    "seconds": 10
  },
  "Random:1nmalkf": {
    "rules": "Give a short acceptance speech for a spoon. Mention the award and thank someone before time ends.",
    "success": "Both details are included within 20 seconds.",
    "failure": "Time expires before both details are included.",
    "kind": "personal",
    "seconds": 20
  },
  "Random:2x8q6x": {
    "rules": "Invent a three-move handshake with {q}; use gestures in the air if either prefers no contact.",
    "success": "Both demonstrate the same three moves.",
    "failure": "Cannot agree on or finish the three moves.",
    "kind": "personal"
  },
  "Random:ko2p58": {
    "rules": "Pick a nearby object. Give it an imaginary product name and one absurd selling point.",
    "success": "Include a name and selling point.",
    "failure": "Stop before including both.",
    "kind": "personal"
  },
  "Random:1ohf32l": {
    "rules": "Invent a sport and explain one way to score and one rule within 15 seconds.",
    "success": "Both scoring method and rule are explained.",
    "failure": "Time expires before both are explained.",
    "kind": "personal",
    "seconds": 15
  },
  "Random:815iy4": {
    "rules": "Trace a cat in the air using your elbow. {q} judges whether the shape is recognizable.",
    "success": "{q} agrees it looks like a cat.",
    "failure": "{q} does not recognize a cat.",
    "kind": "personal"
  },
  "Random:bobk1p": {
    "rules": "Make a mock train announcement. Include a destination, a reason for delay and a new departure time.",
    "success": "Include all three details.",
    "failure": "Omit a detail or stop early.",
    "kind": "personal"
  },
  "Random:1ttipeq": {
    "rules": "Invent and perform three different celebratory gestures; seated gestures are fine.",
    "success": "All three gestures are shown in order.",
    "failure": "Stop before all three.",
    "kind": "personal"
  },
  "Random:1nvm0tb": {
    "rules": "Say the letters from J back to A in reverse order, without help.",
    "success": "Reach A in the correct order.",
    "failure": "Miss, repeat or reorder a letter, or stop.",
    "kind": "personal",
    "prompt": "Say the alphabet backward from J to A."
  },
  "Random:p981m1": {
    "rules": "Choose a light, unbreakable object. Seated, balance it on your open palm for five seconds.",
    "success": "Keep the object balanced for five seconds.",
    "failure": "Object falls or you stop. Pass if no safe object is available.",
    "kind": "personal",
    "prompt": "Balance a safe object on your palm.",
    "seconds": 5
  },
  "Random:rz8rc2": {
    "rules": "Give a one- or two-word fictional forecast for each of the four seasons. Use no more than six forecast words total; season labels do not count.",
    "success": "All four seasons covered in six forecast words or fewer.",
    "failure": "Miss a season or exceed six forecast words.",
    "kind": "personal"
  },
  "Random:1h6kmnm": {
    "rules": "Mime opening an imaginary empty birthday gift and silently show your reaction for five seconds.",
    "success": "Finish the mime without speaking.",
    "failure": "Speak or stop before finishing.",
    "kind": "personal",
    "seconds": 5
  },
  "Random:1qb38bz": {
    "rules": "Act like a cat for 15 seconds. Others may mime petting the air, without touching.",
    "success": "Stay in character for 15 seconds.",
    "failure": "Stop before 15 seconds.",
    "kind": "personal",
    "prompt": "Stay in character as a cat.",
    "seconds": 15
  },
  "Random:117n6h8": {
    "rules": "Try to make {q} laugh within 15 seconds using words or gestures only.",
    "success": "{q} laughs before time runs out.",
    "failure": "No laugh within 15 seconds; no touching or insults.",
    "kind": "personal",
    "seconds": 15
  },
  "Random:1dcq3lm": {
    "rules": "Introduce {q} as an imaginary cooking contestant. Give them a fictional contestant name and specialty dish.",
    "success": "Include both details.",
    "failure": "Stop before both details are included.",
    "kind": "personal"
  },
  "Random:3uj2pu": {
    "rules": "Say one complete, original sentence in an exaggerated operatic voice.",
    "success": "Finish the sentence in character.",
    "failure": "Stop or switch to normal speech before finishing.",
    "kind": "personal",
    "prompt": "Deliver one sentence in an operatic voice."
  },
  "Random:1funt62": {
    "rules": "Invent a short sound effect for an imaginary doorway; demonstrate it once so others can copy.",
    "success": "Create and demonstrate a sound for the group to try.",
    "failure": "No sound is demonstrated.",
    "kind": "personal"
  },
  "Random:1pgjynq": {
    "rules": "Mime three different steps in your morning routine without speaking. Let the group guess for 20 seconds.",
    "success": "The group correctly guesses at least two steps.",
    "failure": "Fewer than two correct guesses when time expires.",
    "kind": "personal",
    "seconds": 20
  },
  "Random:4oadfb": {
    "rules": "Make up a friendly fictional nickname for {q}, then use it in one sentence addressed to them.",
    "success": "Name and sentence are completed.",
    "failure": "Stop before using the nickname. Pass if they dislike it.",
    "kind": "personal",
    "prompt": "Invent a friendly nickname and use it in a sentence."
  },
  "Random:167qktw": {
    "rules": "Describe a bicycle in two sentences without using wheels, pedals or ride (including their singular or plural forms).",
    "success": "Finish both sentences without a forbidden word.",
    "failure": "Use a forbidden word or stop early.",
    "kind": "personal"
  },
  "Random:100vcus": {
    "rules": "Each willing player describes how they would escape imaginary lava from their current spot. Stay seated or still.",
    "success": "Everyone participating shares one imagined route.",
    "failure": "The group stops before everyone participating has shared.",
    "kind": "group",
    "prompt": "The floor is imaginary lava: plan an escape."
  },
  "Random:vsrt1a": {
    "rules": "Everyone who wants to play closes their eyes if comfortable. Without speaking or counting, try to raise one hand together. Try twice at most.",
    "success": "The group agrees all raised hands within roughly one second of each other.",
    "failure": "Two attempts end without a match.",
    "kind": "group",
    "prompt": "Raise your hands at the same time."
  },
  "Random:xnn2f0": {
    "rules": "Pick one nearby object without pointing at it. Give two clues without saying its color, shape or name. Let {q} guess once.",
    "success": "{q} identifies the object from the clues.",
    "failure": "Wrong guess, forbidden clue or no guess.",
    "kind": "personal"
  },
  "Random:1qoc22y": {
    "rules": "Anyone may say the next number. No assigned order, signals or countdowns. If two voices overlap or a number is wrong, restart at 1. Stop after two errors or 45 seconds.",
    "success": "Reach 20 in order with no voices overlapping.",
    "failure": "A second error (overlap or wrong number), or time runs out.",
    "kind": "group",
    "prompt": "Count to 20 without overlapping.",
    "seconds": 45
  },
  "Random:hzu9p1": {
    "rules": "Go around the group naming one animal at a time. No repeats. Start the 20-second timer when ready.",
    "success": "Name 15 different animals before time runs out.",
    "failure": "Fewer than 15 valid names at time expiry, or the group stops. Repeated names do not count.",
    "kind": "group",
    "prompt": "Name 15 different animals in 20 seconds.",
    "seconds": 20
  },
  "Random:104t5ry": {
    "rules": "Make up a slogan of exactly three words. Say it once; other willing players repeat it in their own style.",
    "success": "A three-word slogan is demonstrated.",
    "failure": "The slogan is not exactly three words, or you stop.",
    "kind": "personal"
  },
  "Random:ucx7br": {
    "rules": "{p} silently picks an integer from 1 to 10. {q} guesses once; {p} reveals the number immediately.",
    "success": "{q} guesses the number exactly.",
    "failure": "The guess is wrong. No changes to the chosen number.",
    "kind": "pair",
    "prompt": "Pick a number; see if your partner guesses it."
  },
  "Random:1r1bqdp": {
    "rules": "Name five distinct objects you can see that have a round part or shape. Stay where you are.",
    "success": "Name five fitting objects within 10 seconds.",
    "failure": "Time expires before five valid objects are named; repeats do not count.",
    "kind": "personal",
    "seconds": 10
  },
  "Random:ibd9ka": {
    "rules": "{p} and {q} silently choose an object they can see. Count to three, then both point at their chosen object (or say its name simultaneously).",
    "success": "Both choose the same object.",
    "failure": "Different objects, or someone changes their choice.",
    "kind": "pair",
    "prompt": "Choose the same object without planning."
  },
  "Random:ii7e3g": {
    "rules": "Tell one short, original or remembered joke with a setup and punchline; keep it friendly.",
    "success": "Finish the joke. Laughter is not required.",
    "failure": "Stop before the punchline.",
    "kind": "personal"
  },
  "Music:qlpsol": {
    "rules": "Create a short original pattern of three to six claps or taps. Repeat once, then let the group copy.",
    "success": "Demonstrate the same pattern twice.",
    "failure": "Cannot reproduce your own pattern or stop early.",
    "kind": "personal"
  },
  "Warmup:179przw": {
    "rules": "Both say rock, paper, scissors, shoot. Show one gesture at shoot. Rock beats scissors; scissors beats paper; paper beats rock. Replay a tie once.",
    "success": "Winning gesture wins the duel.",
    "failure": "Same gesture twice: tie, no penalty.",
    "kind": "duel"
  },
  "Warmup:1g65vd2": {
    "rules": "Face each other comfortably. Start together and try not to blink for up to ten seconds; stop immediately if uncomfortable.",
    "success": "First person to blink loses; the other wins.",
    "failure": "Both blink together or both reach ten seconds: tie. Anyone can pass.",
    "kind": "duel",
    "seconds": 10
  },
  "Warmup:2o9r0s": {
    "rules": "Only if both agree, gently clasp hands and try to hold the other thumb down for a count of three within 15 seconds. Stop if uncomfortable.",
    "success": "First comfortable three-count pin wins.",
    "failure": "No pin within 15 seconds or both stop: tie/pass. No force.",
    "kind": "duel",
    "seconds": 15
  },
  "Warmup:avql9d": {
    "rules": "Each makes up a three-word password using unrelated words. Say one password each. The room judges memorability.",
    "success": "The group picks the more memorable valid password.",
    "failure": "No clear favorite: tie. If someone passes, no winner.",
    "kind": "duel"
  },
  "Theatre:yz88tn": {
    "rules": "Each performs a short imaginary breakup scene between two objects, taking one turn each. No props required.",
    "success": "The group picks the funniest completed scene.",
    "failure": "No clear favorite or a pass: tie/no winner.",
    "kind": "duel"
  },
  "Theatre:1v2czxk": {
    "rules": "Group chooses the same simple tongue twister for both. Each tries to say it three times clearly, once per attempt.",
    "success": "Most correct repetitions wins.",
    "failure": "Same number correct: tie. Pass freely.",
    "kind": "duel"
  },
  "Theatre:zge7b4": {
    "rules": "Each leads three slow seated or standing gestures while the other mirrors them. Swap roles; group judges how closely each mirrored.",
    "success": "The group picks the closer mirror performance.",
    "failure": "No clear winner: tie. No touching or unsafe movements.",
    "kind": "duel"
  },
  "Spicy:1qmjz8i": {
    "rules": "Each gives one fictional pickup line for an imaginary character. Keep it light and non-personal.",
    "success": "Group picks the funnier line.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel"
  },
  "Spicy:1ou62ss": {
    "rules": "Take turns giving genuine, friendly compliments to each other, up to three turns each. No touching.",
    "success": "First person to make the other smile wins.",
    "failure": "Both smile together or neither smiles after three turns: tie.",
    "kind": "duel",
    "prompt": "Compliment duel: make each other smile."
  },
  "Spicy:1pxjlad": {
    "rules": "Group invents the same harmless baffling text for both. Each says or writes one imaginary reply.",
    "success": "Group picks the funniest reply.",
    "failure": "No clear favorite: tie.",
    "kind": "duel",
    "prompt": "Invent competing replies to a baffling text."
  },
  "Chaos:1bs7des": {
    "rules": "Each invents and hums a short original tune, one turn each. No need to reproduce an existing song.",
    "success": "Group picks the more memorable original tune.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel",
    "prompt": "Hum your own short original tune."
  },
  "70s:13wb01t": {
    "rules": "Each invents one title for an imaginary disco album. Take turns; group judges.",
    "success": "Group picks the more creative title.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel"
  },
  "Movies & TV:o2m4gf": {
    "rules": "Each pitches a musical adaptation of an everyday chore. Include a title and premise, up to 20 seconds each; reset the timer between speakers.",
    "success": "Group picks the more entertaining pitch.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel",
    "seconds": 20
  },
  "Unhinged:29lxv7": {
    "rules": "Each gives a short campaign speech for mayor of the sofa. Include one promise, up to 20 seconds each; reset the timer between speakers.",
    "success": "Group picks the funnier campaign.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel",
    "seconds": 20
  },
  "Unhinged:cw7rry": {
    "rules": "Each invents a fictional cereal mascot plus a deliberately terrible catchphrase. Take turns.",
    "success": "Group picks the funniest complete mascot and phrase.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel"
  },
  "Plot Twist:j7ju8n": {
    "rules": "Each proposes a secret club name and one club rule. Take turns.",
    "success": "Group picks the club with the more memorable name.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel"
  },
  "Plot Twist:1geig6p": {
    "rules": "Each has 20 seconds to invent a holiday name and one celebration idea. Take turns; reset the timer between speakers.",
    "success": "Group picks the more entertaining completed pitch.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel",
    "seconds": 20
  },
  "Couples:x6z0mx": {
    "rules": "Each proposes one imaginary thermostat compromise and one humorous clause. Take turns.",
    "success": "Group picks the more creative peace treaty.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel"
  },
  "Couples:1a0ldej": {
    "rules": "Each invents one fictional anniversary tradition and explains how it works. Take turns.",
    "success": "Group picks the more original tradition.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel"
  },
  "Around the USA:1p3xrpa": {
    "rules": "Each invents a mascot for a US state, giving a name and why it fits. Take turns.",
    "success": "Group picks the more entertaining mascot.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel"
  },
  "Around the World:ohjva": {
    "rules": "Each names three destinations in different countries and an order to visit them in one week. Assume imaginary travel plans.",
    "success": "Group picks the more appealing three-stop itinerary.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel"
  },
  "Travel & Adventure:19dptfm": {
    "rules": "Each invents one imaginary trail sign and reads it aloud. Take turns.",
    "success": "Group picks the funniest sign.",
    "failure": "Tie or pass: no winner.",
    "kind": "duel"
  },
  "Warmup:naou48": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:wfyvim": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:8cg2zt": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:hhlej5": {
    "rules": "Invent an original superhero name and power. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Invented superheroes"
  },
  "Warmup:1hxx408": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:bx8hv5": {
    "rules": "Name one kind of collectable typically gathered in a set. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Things people collect in sets"
  },
  "Warmup:18jnnbe": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:1e4xphp": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:1lifutt": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:1iudy5i": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:gajuf": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:3tpu20": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:tmiew6": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:eanwl9": {
    "rules": "Name a real geographic place and its namesake if challenged. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Places named after people"
  },
  "Warmup:1hy6pur": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:1etpk9k": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:1kmi99b": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:1bwxxdn": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:5lnnol": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:10tee1f": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Warmup:gqoi9x": {
    "rules": "Raise your hand if you checked your phone in the last five minutes.",
    "success": "Everyone responds honestly or passes.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Warmup:uffcye": {
    "rules": "Raise your hand if wearing black.",
    "success": "Everyone responds or passes.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Warmup:xckk8": {
    "rules": "Raise your hand if you have a pet; those who want to can share one story.",
    "success": "Each willing respondent has a chance to share.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Warmup:l1b6q6": {
    "rules": "On three, touch your own nose if comfortable. Group calls the first visible participant; ties are fine.",
    "success": "Identify the first participant (or tie).",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Warmup:quu4sd": {
    "rules": "Each willing person proposes exactly two words for a nickname for this gathering.",
    "success": "Everyone who wants to has offered one nickname.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Warmup:b5iu9x": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Say another player’s name during conversation; reading a card does not count. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Warmup:17c0oiy": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Point with your index finger. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Warmup:dex3nb": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "If you agreed to this rule, pass the phone with your dominant hand. Comfort overrides the rule. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Warmup:zgxmnt": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Say “okay” aloud. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Warmup:ikvisw": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Answer an outside-the-game question from the named player. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Warmup:1uylzbb": {
    "rules": "Choose any player, yourself included.",
    "success": "Tap the name; they receive one point if scoring is enabled.",
    "failure": "No choice/pass: no bonus.",
    "kind": "effect"
  },
  "Warmup:1y3y7bi": {
    "rules": "Choose someone other than yourself.",
    "success": "Tap their name; they join your next Truth or Story Time question.",
    "failure": "Skip: no partner is saved.",
    "kind": "effect"
  },
  "Theatre:ijfwb6": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:1yjgisw": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:1xkvzol": {
    "rules": "Name a distinct song or show title that fits. No performance needed. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:94uo3s": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:pueaiy": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:awcv3o": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:am6m4c": {
    "rules": "Name a character or silent stage role, not an actor. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Silent characters in plays"
  },
  "Theatre:1gvh5mr": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:e9z3pj": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:1hzxu0z": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:1xiy4rs": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Theatre:eblrrd": {
    "rules": "Name one actual or commonly used direction for performers or crew. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Stage directions"
  },
  "Theatre:d2yu3j": {
    "rules": "Only people with lights or sound experience share one brief memory if they wish.",
    "success": "All willing storytellers have had a turn.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Theatre:b2fvn5": {
    "rules": "Everyone who wants to gives a small bow, seated or standing.",
    "success": "Each willing participant has bowed.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Theatre:1kptfb2": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Say “show” without a small bow, if comfortable. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Theatre:8jjzal": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Begin a spoken answer without “Ladies and gentlemen”. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Theatre:1vjou2e": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Address the player to your left without calling them “Director”. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Spicy:1indcaf": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Finish a spoken answer without “if you know what I mean”. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Spicy:14ujvka": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Start your turn without a dramatic nod to the named player. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Chaos:1goc2mr": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Chaos:pqkbj1": {
    "rules": "Name one plausible or funny item. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Things you would hate to find in a lost-and-found bin"
  },
  "Chaos:a8lsjd": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Chaos:1fb1w5a": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Chaos:mck7o7": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Chaos:flhdvz": {
    "rules": "Invent one original place name each turn. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Invented superhero hometown names"
  },
  "Chaos:pnp9ql": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Chaos:9tjzey": {
    "rules": "Invent one humorous, non-dangerous rule. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Ridiculous hotel pool rules"
  },
  "Chaos:1xqas05": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Chaos:1ig9zi": {
    "rules": "Anyone who wants to may swap seats with agreement; no change to the app turn order.",
    "success": "All willing seat swaps finish safely.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Chaos:1gst856": {
    "rules": "The youngest willing player chooses one discussion topic. Everyone may contribute briefly.",
    "success": "A topic is chosen and discussed.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Chaos:1pytdti": {
    "rules": "The tallest willing player shares one inconvenient aspect of being tall; no measuring required.",
    "success": "A willing player shares or declines.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Chaos:5c9yv0": {
    "rules": "Everyone who wants to checks their battery percentage. Compare; lowest wins bragging rights, tied percentages tie.",
    "success": "Identify the lowest reported percentage or tie.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Chaos:1a1vrd7": {
    "rules": "The named player starts a toast; each willing person adds one word, then read the toast aloud. No beverage required.",
    "success": "The willing group finishes the toast.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Chaos:olbsaz": {
    "rules": "On three, each willing person silently holds up one to five fingers or says a number if needed. Tally matching numbers.",
    "success": "Find the most common number or a tie.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Chaos:cdno32": {
    "rules": "Raise a hand if you remember saying “um” in the last minute; no need to prove it.",
    "success": "Everyone has a chance to respond.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Chaos:fkjs0n": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Laugh out loud. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Chaos:uqhar5": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Finish a spoken answer without a playful drumroll sound. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Chaos:1l4hvfb": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Give a spoken answer without whispering after agreeing to the rule; comfort overrides it. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Chaos:nhqe6b": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Say “no” aloud. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Chaos:v7g0nc": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Start a spoken answer without clapping once, if comfortable. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Chaos:1bfs384": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Chaos:d6i73g": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Chaos:9jlxg7": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Fill the Blank:8z2nob": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:48uhzs": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:jw4dwu": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:nzpfke": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1hms7q6": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:zme106": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1f1tmw7": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1apf2gp": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:9jc068": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:qf0oug": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1l3hsl4": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1wkione": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:k7pm0j": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1ijrw5q": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1ecmyju": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1bgxlby": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:13478mj": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:yx7y8n": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1i8rorh": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:11lx4mi": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1weeqhl": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:99b7yf": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1429zhx": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:166929a": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:moqmoh": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:18p6102": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:162k0z1": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:fb92d": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:19w30e3": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:7wmsrd": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:16xgj5": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1xp3o9h": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1hvpjd4": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:hm2q66": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:h0grrw": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1cbge3v": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:pwhhet": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:6n3c7": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:14espsj": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "Fill the Blank:1kz0ae4": {
    "rules": "Everyone except the named judge offers one fitting blank answer aloud or selects one private answer card. Judge waits until all responses/pass.",
    "success": "Judge picks one funniest answer; that player earns a point if scoring.",
    "failure": "The judge may select no winner if all pass or no favorite; no penalty.",
    "kind": "judge"
  },
  "70s:1pgfxyc": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "70s:1ofr60e": {
    "rules": "Name a distinct song or show title that fits. No performance needed. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "70s:t18gs6": {
    "rules": "Name a film released in 1970–1979 whose story takes place outside the US. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "1970s films set outside the United States"
  },
  "70s:1qa8055": {
    "rules": "Name a dish plausibly served at a 1970s potluck; group decides. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Foods at a 1970s potluck"
  },
  "70s:w9889m": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "70s:12u9if0": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "70s:1e2rvob": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "70s:c6ijvk": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "70s:omqvj": {
    "rules": "Name a plausible object other than a record. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Things in a 1970s record store other than records"
  },
  "70s:1xw0iri": {
    "rules": "Name a household item plausibly sold in one of those colors. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Things that were avocado green or harvest gold"
  },
  "70s:t2uojt": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "70s:19cw8wm": {
    "rules": "Each willing player describes a 1970s invention using two clues without naming it; others may guess.",
    "success": "Each willing player offers clues and reveals the invention.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "80s:2qg01c": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "80s:eq2mxa": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "80s:dz3qxi": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "80s:qk9m4r": {
    "rules": "Name a music video title or song title, not lyrics or music. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "1980s music videos with memorable visuals"
  },
  "80s:cgxd8e": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "80s:twxei4": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "80s:4pgylp": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "80s:19kc7gn": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "80s:6ml2pb": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "80s:aq6sqp": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "80s:4tgvgh": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "80s:5xkgn": {
    "rules": "Each willing person picks a modern object and gives one imaginary 1980s advertising line.",
    "success": "Everyone willing offers one line.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "90s:1r9qsr6": {
    "rules": "Name a distinct song or show title that fits. No performance needed. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:162ako3": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:151utmi": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:4xxffm": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:12z27b3": {
    "rules": "Name a film from 1990–1999; explain the friendship if challenged. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "1990s films about unlikely friendships"
  },
  "90s:1smkely": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:kts0z0": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:13pidg9": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:1w7x56c": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:wdfs29": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:1mntfxh": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "90s:1ljhyhl": {
    "rules": "Each willing player invents a 1990s mall hangout name and one attraction.",
    "success": "Every willing participant offers the two details.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "2000s:88nnvj": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2000s:1grfx3w": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2000s:1nrk60x": {
    "rules": "Name a film from 2000–2009 that features a distinctive fictional vehicle. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "2000s films with memorable fictional vehicles"
  },
  "2000s:19ma9bj": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2000s:zynx9f": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2000s:or97c4": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2000s:13ui3aj": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "2000s:xzkk2r": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2000s:voh2bk": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2000s:pgwsoq": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2000s:12m2eyn": {
    "rules": "Name either a ringtone title/type or phone brand, not a repeat. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "2000s ringtones or mobile phone brands"
  },
  "2000s:1fp0glb": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2000s:2wi2xt": {
    "rules": "Each willing player describes an imaginary 2000s flip-phone game and how to play it.",
    "success": "Every willing participant shares an idea.",
    "failure": "If someone passes or the group stops, continue. No penalty or score.",
    "kind": "social"
  },
  "Food:11xddah": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Food:1yorow6": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Food:1tt9c6b": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Food:ae47js": {
    "rules": "Name one food and describe the change if challenged. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Foods that change texture when frozen"
  },
  "Food:1yrm75a": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Food:1ygpw30": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Food:zxfehm": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Food:eatyee": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Food:145zru2": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Food:rqqc5s": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Food:7fyg6h": {
    "rules": "Name any food you prefer cold; group accepts plausible answers. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Foods that taste better cold"
  },
  "Food:1beq8a2": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Movies & TV:jqn3on": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:1xhkj5l": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:66ijjx": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:14m0at5": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:27q2ir": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:1ir767k": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:lonrhw": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:1th8ffk": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:7enb8p": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:sr7oid": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:4q0grz": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Movies & TV:1jkq1b9": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Music:1ojwvk6": {
    "rules": "Name a distinct song or show title that fits. No performance needed. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Music:17sxnm5": {
    "rules": "Name a performer known professionally by one name. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Singers known by a single name"
  },
  "Music:vdksew": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Music:ai0ln7": {
    "rules": "Name a distinct song or show title that fits. No performance needed. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Music:1ctgdjq": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Music:fwmuaf": {
    "rules": "Name a real band whose name contains an animal name. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Band names containing an animal name"
  },
  "Music:1bmju1b": {
    "rules": "Name a distinct song or show title that fits. No performance needed. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Music:oxzyxt": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Music:nhxvg9": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Music:1b8c7nh": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Music:16tkbs9": {
    "rules": "Name a song title, without singing. No group agreement on taste required. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Songs people enjoy at karaoke"
  },
  "Music:y8tfsv": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Hot Takes:19lhokr": {
    "rules": "First player argues for the claim; second argues against it. Give each an equal turn (20 seconds each if timed). Group judges.",
    "success": "Group selects the more persuasive or entertaining argument.",
    "failure": "No clear winner or either passes: tie/no winner. No loser penalty.",
    "kind": "debate"
  },
  "Hot Takes:1xpze7y": {
    "rules": "First player argues for the claim; second argues against it. Give each an equal turn (20 seconds each if timed). Group judges.",
    "success": "Group selects the more persuasive or entertaining argument.",
    "failure": "No clear winner or either passes: tie/no winner. No loser penalty.",
    "kind": "debate"
  },
  "Hot Takes:jjsy1g": {
    "rules": "First player argues for the claim; second argues against it. Give each an equal turn (20 seconds each if timed). Group judges.",
    "success": "Group selects the more persuasive or entertaining argument.",
    "failure": "No clear winner or either passes: tie/no winner. No loser penalty.",
    "kind": "debate"
  },
  "Hot Takes:e0j21l": {
    "rules": "First player argues for the claim; second argues against it. Give each an equal turn (20 seconds each if timed). Group judges.",
    "success": "Group selects the more persuasive or entertaining argument.",
    "failure": "No clear winner or either passes: tie/no winner. No loser penalty.",
    "kind": "debate"
  },
  "Hot Takes:1wl5i2y": {
    "rules": "Discuss the listed items and agree on a ranking from most to least important (no ties within the proposed ordering). Explain one choice.",
    "success": "Group shares a complete order, even if not everyone agrees.",
    "failure": "No consensus or pass: move on without penalty or score.",
    "kind": "rank"
  },
  "Hot Takes:1o5n81s": {
    "rules": "Discuss the listed items and agree on a ranking from most to least important (no ties within the proposed ordering). Explain one choice.",
    "success": "Group shares a complete order, even if not everyone agrees.",
    "failure": "No consensus or pass: move on without penalty or score.",
    "kind": "rank"
  },
  "Hot Takes:c0yq05": {
    "rules": "Everyone picks exactly one listed option silently. Say choices on three or vote privately. Group compares exact options.",
    "success": "Each option chosen by exactly one player is unique; that player earns a point if scoring.",
    "failure": "Shared option or pass is not unique; no penalty. If nobody is unique, no winner.",
    "kind": "unique"
  },
  "Hot Takes:6ku99n": {
    "rules": "Everyone picks exactly one listed option silently. Say choices on three or vote privately. Group compares exact options.",
    "success": "Each option chosen by exactly one player is unique; that player earns a point if scoring.",
    "failure": "Shared option or pass is not unique; no penalty. If nobody is unique, no winner.",
    "kind": "unique"
  },
  "Story Time:cd5ryv": {
    "rules": "Named player tells two true statements and one invented statement about the prompt, in any order. Others each guess one lie before reveal.",
    "success": "Every correct guess earns a point if scoring.",
    "failure": "Incorrect guess or pass earns no point and no penalty.",
    "kind": "guess"
  },
  "Story Time:1836pi8": {
    "rules": "Named player tells two true statements and one invented statement about the prompt, in any order. Others each guess one lie before reveal.",
    "success": "Every correct guess earns a point if scoring.",
    "failure": "Incorrect guess or pass earns no point and no penalty.",
    "kind": "guess"
  },
  "Story Time:1403tfa": {
    "rules": "Named player tells two true statements and one invented statement about the prompt, in any order. Others each guess one lie before reveal.",
    "success": "Every correct guess earns a point if scoring.",
    "failure": "Incorrect guess or pass earns no point and no penalty.",
    "kind": "guess"
  },
  "Story Time:nc9eb0": {
    "rules": "Read the opening aloud. Starting with the named player, each willing player adds exactly one sentence continuing the story.",
    "success": "Everyone has added a sentence or passed; read/finish the story and continue.",
    "failure": "No losing condition. Stop when the group is done; no penalty.",
    "kind": "story"
  },
  "Story Time:apbhu9": {
    "rules": "Read the opening aloud. Starting with the named player, each willing player adds exactly one sentence continuing the story.",
    "success": "Everyone has added a sentence or passed; read/finish the story and continue.",
    "failure": "No losing condition. Stop when the group is done; no penalty.",
    "kind": "story"
  },
  "Story Time:xckl6o": {
    "rules": "Read the opening aloud. Starting with the named player, each willing player adds exactly one sentence continuing the story.",
    "success": "Everyone has added a sentence or passed; read/finish the story and continue.",
    "failure": "No losing condition. Stop when the group is done; no penalty.",
    "kind": "story"
  },
  "How Well Do You Know Me?:evauo9": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:ikvtn": {
    "rules": "Named player thinks of three items before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:ub7qnk": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:hans3i": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:3ppgtc": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:1n5hpuj": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:kmpbqi": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:1weo4lw": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:10gfxai": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:yket1z": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:ifomv2": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:fkjj41": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:1uhi8ek": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:f2fxen": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:1rkliv4": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:1d9kknc": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:trgnym": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:cn953k": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:1rbz64t": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:1uqc82c": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:161374k": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:1cvhatd": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:ujqy1c": {
    "rules": "Named player thinks of three words before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "How Well Do You Know Me?:u626uv": {
    "rules": "Both named players silently think of one answer; on three say it together or enter it privately. No signaling.",
    "success": "Same answer or meaning, as agreed by the group. Both earn a point if scoring.",
    "failure": "Different answers or a pass: no match, no penalty.",
    "kind": "match"
  },
  "How Well Do You Know Me?:cwilp8": {
    "rules": "Both named players silently think of one answer; on three say it together or enter it privately. No signaling.",
    "success": "Same answer or meaning, as agreed by the group. Both earn a point if scoring.",
    "failure": "Different answers or a pass: no match, no penalty.",
    "kind": "match"
  },
  "How Well Do You Know Me?:1gd2ry7": {
    "rules": "Both named players silently think of one answer; on three say it together or enter it privately. No signaling.",
    "success": "Same answer or meaning, as agreed by the group. Both earn a point if scoring.",
    "failure": "Different answers or a pass: no match, no penalty.",
    "kind": "match"
  },
  "Unhinged:jbapz7": {
    "rules": "First player argues for the claim; second argues against it. Give each an equal turn (20 seconds each if timed). Group judges.",
    "success": "Group selects the more persuasive or entertaining argument.",
    "failure": "No clear winner or either passes: tie/no winner. No loser penalty.",
    "kind": "debate"
  },
  "Unhinged:1y3e6ec": {
    "rules": "First player argues for the claim; second argues against it. Give each an equal turn (20 seconds each if timed). Group judges.",
    "success": "Group selects the more persuasive or entertaining argument.",
    "failure": "No clear winner or either passes: tie/no winner. No loser penalty.",
    "kind": "debate"
  },
  "Unhinged:ljxf3n": {
    "rules": "Both named players silently think of one answer; on three say it together or enter it privately. No signaling.",
    "success": "Same answer or meaning, as agreed by the group. Both earn a point if scoring.",
    "failure": "Different answers or a pass: no match, no penalty.",
    "kind": "match"
  },
  "Unhinged:i1cni2": {
    "rules": "Read the opening aloud. Starting with the named player, each willing player adds exactly one sentence continuing the story.",
    "success": "Everyone has added a sentence or passed; read/finish the story and continue.",
    "failure": "No losing condition. Stop when the group is done; no penalty.",
    "kind": "story"
  },
  "Unhinged:bb27ms": {
    "rules": "Read the opening aloud. Starting with the named player, each willing player adds exactly one sentence continuing the story.",
    "success": "Everyone has added a sentence or passed; read/finish the story and continue.",
    "failure": "No losing condition. Stop when the group is done; no penalty.",
    "kind": "story"
  },
  "Unhinged:t6nbx4": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Unhinged:wntljy": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Confessions:1s0xjfn": {
    "rules": "Named player tells two true statements and one invented statement about the prompt, in any order. Others each guess one lie before reveal.",
    "success": "Every correct guess earns a point if scoring.",
    "failure": "Incorrect guess or pass earns no point and no penalty.",
    "kind": "guess"
  },
  "Confessions:vfqyax": {
    "rules": "Named player tells two true statements and one invented statement about the prompt, in any order. Others each guess one lie before reveal.",
    "success": "Every correct guess earns a point if scoring.",
    "failure": "Incorrect guess or pass earns no point and no penalty.",
    "kind": "guess"
  },
  "Plot Twist:eljb5d": {
    "rules": "Tap Reverse order once.",
    "success": "The app reverses turn direction immediately.",
    "failure": "Skip: direction stays unchanged.",
    "kind": "effect"
  },
  "Plot Twist:6uxqmp": {
    "rules": "Choose any player to lead the next card.",
    "success": "Chosen player gets the next turn.",
    "failure": "Skip: normal turn order continues.",
    "kind": "effect"
  },
  "Plot Twist:5pwyp8": {
    "rules": "Choose a pack with undrawn cards.",
    "success": "Next card is drawn from that pack.",
    "failure": "If none remain or you pass, normal game continues.",
    "kind": "effect"
  },
  "Plot Twist:vj329k": {
    "rules": "Choose another player. Swap places in the app turn order, not necessarily physical seats.",
    "success": "The selected positions exchange immediately.",
    "failure": "Skip: positions unchanged.",
    "kind": "effect"
  },
  "Plot Twist:1l5pohj": {
    "rules": "Tap Save wildcard. On a later turn, choose a pack and tap Use wildcard.",
    "success": "A saved wildcard replaces one future card from the selected available pack.",
    "failure": "Skip: no wildcard; unused token has no penalty.",
    "kind": "effect"
  },
  "Plot Twist:1sqlo1x": {
    "rules": "Each willing player shares one genuine, friendly good thing about another player.",
    "success": "Everyone willing has shared; continue.",
    "failure": "Anyone may pass; no penalty or score.",
    "kind": "effect"
  },
  "Plot Twist:3qjvpr": {
    "rules": "Tap Save shield.",
    "success": "Shield automatically cancels your next penalty, if any.",
    "failure": "Skip: no shield. Unused shield has no penalty.",
    "kind": "effect"
  },
  "Plot Twist:1tjlkyk": {
    "rules": "Choose another player to receive a shield.",
    "success": "Their shield cancels their next penalty.",
    "failure": "Skip: no shield given.",
    "kind": "effect"
  },
  "Plot Twist:1ykf74o": {
    "rules": "State one harmless, observable task you can complete now. Group agrees what counts before attempting.",
    "success": "Complete the agreed task and mark Completed.",
    "failure": "If incomplete or declined, tap Pass; no penalty.",
    "kind": "effect"
  },
  "Plot Twist:jw24mq": {
    "rules": "Take a brief break if you want. Hydration is optional; no timed consumption.",
    "success": "Tap Continue when ready.",
    "failure": "No failure or penalty; anyone can pass.",
    "kind": "effect"
  },
  "Plot Twist:ol3bb7": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Answer an ordinary conversation question without saying “Objection!” first. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Plot Twist:p6etvv": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Fail to give a tiny wave when someone says your name, if comfortable. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Plot Twist:6usrgj": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Start your turn without a three-word weather report. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Plot Twist:wqcouy": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Start a spoken response without “On the record”. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Plot Twist:1kejgrz": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Pass the phone without giving the next player a fictional title. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Plot Twist:1246ryr": {
    "rules": "Activate only if you agree. Rule applies after activation; reading instructions, safety and comfort are exempt.",
    "success": "Rule stays active until a first slip or removal.",
    "failure": "Hear “actually” and do not silently point at the ceiling, if comfortable. The rule ends once. Decline activation or remove without a slip if preferred.",
    "kind": "rule"
  },
  "Plot Twist:ozljez": {
    "rules": "Read the opening aloud. Starting with the named player, each willing player adds exactly one sentence continuing the story.",
    "success": "Everyone has added a sentence or passed; read/finish the story and continue.",
    "failure": "No losing condition. Stop when the group is done; no penalty.",
    "kind": "story"
  },
  "Plot Twist:osnwc5": {
    "rules": "Read the opening aloud. Starting with the named player, each willing player adds exactly one sentence continuing the story.",
    "success": "Everyone has added a sentence or passed; read/finish the story and continue.",
    "failure": "No losing condition. Stop when the group is done; no penalty.",
    "kind": "story"
  },
  "Plot Twist:42sas2": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Plot Twist:13ogzbt": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Plot Twist:qklxlm": {
    "rules": "Both named players silently think of one answer; on three say it together or enter it privately. No signaling.",
    "success": "Same answer or meaning, as agreed by the group. Both earn a point if scoring.",
    "failure": "Different answers or a pass: no match, no penalty.",
    "kind": "match"
  },
  "Plot Twist:12ke0ic": {
    "rules": "First player argues for the claim; second argues against it. Give each an equal turn (20 seconds each if timed). Group judges.",
    "success": "Group selects the more persuasive or entertaining argument.",
    "failure": "No clear winner or either passes: tie/no winner. No loser penalty.",
    "kind": "debate"
  },
  "Plot Twist:1cyju0v": {
    "rules": "By the end of your next turn, steer conversation so another player says “banana” aloud. Do not ask them directly to say that word.",
    "success": "Another player says “banana” naturally.",
    "failure": "If nobody says it by the end of your next turn, do not claim the mission.",
    "kind": "secret"
  },
  "Plot Twist:rb2nbr": {
    "rules": "By the end of your next turn, introduce dinosaurs into ordinary conversation without announcing the mission.",
    "success": "Another player responds to the dinosaur topic.",
    "failure": "If no one responds by the end of your next turn, do not claim.",
    "kind": "secret"
  },
  "Plot Twist:m56zk": {
    "rules": "By the end of your next turn, invite one willing player to give a high-five; no pressure, and do not reveal the mission.",
    "success": "A willing player gives a high-five.",
    "failure": "If none occurs by the end of your next turn, do not claim.",
    "kind": "secret"
  },
  "Plot Twist:1to2hrf": {
    "rules": "By the end of your next turn, ask players about desserts naturally without revealing the mission.",
    "success": "Two other players independently name the same dessert. With only two players, silently choose your own dessert first and see if the other player names it.",
    "failure": "If no match occurs by the end of your next turn, do not claim.",
    "kind": "secret"
  },
  "Plot Twist:14szxbl": {
    "rules": "Everyone picks exactly one listed option silently. Say choices on three or vote privately. Group compares exact options.",
    "success": "Each option chosen by exactly one player is unique; that player earns a point if scoring.",
    "failure": "Shared option or pass is not unique; no penalty. If nobody is unique, no winner.",
    "kind": "unique"
  },
  "Plot Twist:py20q9": {
    "rules": "Everyone picks exactly one listed option silently. Say choices on three or vote privately. Group compares exact options.",
    "success": "Each option chosen by exactly one player is unique; that player earns a point if scoring.",
    "failure": "Shared option or pass is not unique; no penalty. If nobody is unique, no winner.",
    "kind": "unique"
  },
  "Couples:1n0xdoh": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "Couples:105sjmq": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "Couples:wyrod9": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "Couples:w3qe8o": {
    "rules": "Named player thinks of one short answer before guesses (or enters privately first). Everyone else guesses the same number of items. Reveal the real answer last.",
    "success": "Named player picks the closest guess; a point if scoring.",
    "failure": "No convincing match, tied closest guesses, or target passes: choose no winner. No penalty.",
    "kind": "prediction"
  },
  "Couples:m6pnyy": {
    "rules": "Both named players silently think of one answer; on three say it together or enter it privately. No signaling.",
    "success": "Same answer or meaning, as agreed by the group. Both earn a point if scoring.",
    "failure": "Different answers or a pass: no match, no penalty.",
    "kind": "match"
  },
  "Couples:591fqe": {
    "rules": "Both named players silently think of one answer; on three say it together or enter it privately. No signaling.",
    "success": "Same answer or meaning, as agreed by the group. Both earn a point if scoring.",
    "failure": "Different answers or a pass: no match, no penalty.",
    "kind": "match"
  },
  "Adulting:hsyxl0": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Adulting:1fixsb1": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Adulting:1oyx0nu": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Adulting:1qt7lgr": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Adulting:bsipz9": {
    "rules": "Discuss the listed items and agree on a ranking from most to least important (no ties within the proposed ordering). Explain one choice.",
    "success": "Group shares a complete order, even if not everyone agrees.",
    "failure": "No consensus or pass: move on without penalty or score.",
    "kind": "rank"
  },
  "2010s:11s6jwg": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2010s:ogqtaq": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2010s:uxacvl": {
    "rules": "Name a song title associated with a 2010–2019 dance challenge. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "2010s songs associated with a dance challenge"
  },
  "2010s:p615fx": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2010s:koid6w": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "2010s:1bqom60": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Around the USA:i65i30": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Around the USA:1phi0um": {
    "rules": "Name a distinct song or show title that fits. No performance needed. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Around the USA:14nk8hm": {
    "rules": "Name a state bordering the Atlantic, Pacific, Arctic or Gulf of Mexico. Great Lakes alone do not count. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "US states with an ocean coastline"
  },
  "Around the USA:1qiwu1m": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Around the USA:16o0ecy": {
    "rules": "Name a real US landmark that is not a building. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "American landmarks that are not buildings"
  },
  "Around the USA:18vqr6h": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Around the USA:glus78": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Around the USA:x15erm": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Around the USA:1hsncrf": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Around the USA:13chtmn": {
    "rules": "First player argues for the claim; second argues against it. Give each an equal turn (20 seconds each if timed). Group judges.",
    "success": "Group selects the more persuasive or entertaining argument.",
    "failure": "No clear winner or either passes: tie/no winner. No loser penalty.",
    "kind": "debate"
  },
  "Around the USA:1sitcrr": {
    "rules": "Everyone picks exactly one listed option silently. Say choices on three or vote privately. Group compares exact options.",
    "success": "Each option chosen by exactly one player is unique; that player earns a point if scoring.",
    "failure": "Shared option or pass is not unique; no penalty. If nobody is unique, no winner.",
    "kind": "unique"
  },
  "Around the World:1edw27p": {
    "rules": "Name a real country with territory on at least one island. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Countries that include islands"
  },
  "Around the World:ohoae2": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Around the World:15v7u97": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Around the World:vhwt9c": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Around the World:1uemvrh": {
    "rules": "Name or describe a greeting gesture; do not need to demonstrate it. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Nonverbal greetings around the world"
  },
  "Around the World:1a4m492": {
    "rules": "Give one distinct real or plausible example that fits the named category and era, if specified. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Around the World:1f1itny": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Around the World:ng4ipq": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Around the World:84djdn": {
    "rules": "Both named players silently think of one answer; on three say it together or enter it privately. No signaling.",
    "success": "Same answer or meaning, as agreed by the group. Both earn a point if scoring.",
    "failure": "Different answers or a pass: no match, no penalty.",
    "kind": "match"
  },
  "Around the World:d340fz": {
    "rules": "Everyone picks exactly one listed option silently. Say choices on three or vote privately. Group compares exact options.",
    "success": "Each option chosen by exactly one player is unique; that player earns a point if scoring.",
    "failure": "Shared option or pass is not unique; no penalty. If nobody is unique, no winner.",
    "kind": "unique"
  },
  "Travel & Adventure:hlnbgf": {
    "rules": "Name a plausible item, even if you never left one. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Things people leave behind in hotel rooms"
  },
  "Travel & Adventure:6rc7pj": {
    "rules": "Name an activity that can typically be done without booking. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Activities that do not require a reservation"
  },
  "Travel & Adventure:1hl5jka": {
    "rules": "Name a distinct non-air transport method. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Ways to travel without flying"
  },
  "Travel & Adventure:1pwsurd": {
    "rules": "Invent one original fitting example; group accepts reasonable ideas. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category"
  },
  "Travel & Adventure:1h2h9s9": {
    "rules": "Name a plausible object, landform, animal or plant. Start with the named player; take turns, 10 seconds each.",
    "success": "One valid answer before time expires; next player goes.",
    "failure": "Repeat, invalid answer or no answer before time ends: round ends. Passing ends it without penalty.",
    "kind": "category",
    "prompt": "Things you might see on a coastal hike"
  },
  "Travel & Adventure:18k8qad": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Travel & Adventure:evgvo1": {
    "rules": "When ready start the five-second timer. Say three distinct fitting examples aloud; the group judges reasonable answers.",
    "success": "Three different valid answers before the buzzer.",
    "failure": "Fewer than three, a repeated answer leaving fewer than three, or an invalid answer at expiry; pass freely.",
    "kind": "five"
  },
  "Travel & Adventure:12vn00z": {
    "rules": "Both named players silently think of one answer; on three say it together or enter it privately. No signaling.",
    "success": "Same answer or meaning, as agreed by the group. Both earn a point if scoring.",
    "failure": "Different answers or a pass: no match, no penalty.",
    "kind": "match"
  },
  "Travel & Adventure:1e8vt22": {
    "rules": "Read the opening aloud. Starting with the named player, each willing player adds exactly one sentence continuing the story.",
    "success": "Everyone has added a sentence or passed; read/finish the story and continue.",
    "failure": "No losing condition. Stop when the group is done; no penalty.",
    "kind": "story"
  }
};
