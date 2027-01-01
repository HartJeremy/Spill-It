const P={
Warmup:`N|gotten a parking ticket
N|broken a phone screen
N|sung loudly in the car and been seen
N|forgotten a name mid-introduction
N|returned something I already used
N|gone swimming in a lake at night
N|waved back at someone not waving at me
N|googled myself
C|candy bars
C|sea creatures
C|things at a yard sale
C|superheroes you invent
C|sandwich fillings
C|types of cheese
C|things that are sticky
C|U.S. state capitals
C|fast food chains
C|camping gear
V|become mayor
V|lose their keys today
V|win a cooking show
V|befriend a stranger in line
V|buy something from a 3 a.m. ad
V|move to a cabin forever
V|laugh at the worst moment
V|be late to their own wedding
V|go viral for something silly
V|read the manual
V|survive longest in the woods
V|forget their own birthday
V|become famous by accident
V|get lost with GPS on
V|adopt five dogs this year
V|talk their way out of a ticket
V|cry at a commercial
V|win a trivia night alone
V|sleep through a fire alarm
V|start a cult by accident
C|ice cream flavors
C|dog breeds
C|things in a glovebox
C|New Hampshire towns
C|breakfast cereals
C|board games
C|pizza toppings
C|things that float
C|car brands
C|reasons to leave a party
N|been kicked out of somewhere
N|regifted a present
N|faked a phone call to escape
N|fallen asleep at work
N|sent a text to the wrong person
N|locked myself out
N|pretended to know a song
N|eaten food off the floor
T|{p}, share your most useless talent or take 3 sips.
T|{p}, what was your worst haircut? Tell it or sip twice.
T|{p}, name your most irrational fear or take 2 sips.
T|{p}, what did you last search for? Confess or take 3 sips.
D|{p} and {q}: rock, paper, scissors. Loser takes 2 sips.
D|{p} and {q}: staring contest. First blink sips.
D|{p} and {q}: thumb war. Loser sips.
D|{p} vs {q}: longest one-foot balance. Loser sips twice.
E|Drink if you’ve checked your phone in the last five minutes.
E|Drink if you’re wearing black.
E|Drink if you have a pet. Show a photo to give out a sip.
E|Last to touch their nose takes 2 sips.
E|Everybody drinks some water. Yes, really.
R|No saying names.
R|No pointing.
R|Drink with your non-dominant hand.
R|No saying “drink”.
R|{p} is the question master. Answer their questions and you sip.
G|{p}, hand out 3 sips however you like.
G|{p}, pick a drinking buddy. When you sip, they sip.`,
Theatre:`N|whispered too loudly backstage
N|forgotten a costume piece
N|had a crush on a castmate
N|eaten a prop snack
C|songs from musicals, by title only
C|costume pieces
C|theatre superstitions
C|plays with a name in the title
V|need a prompt
V|ad-lib a whole scene
V|cry at their own monologue
V|lose half a costume mid-scene
V|become a famous director
V|talk during tech rehearsal
V|be the biggest diva
V|forget their lines on opening night
V|corpse during a death scene
V|steal a prop as a souvenir
V|direct everyone, unasked
V|miss an entrance
V|burst into song at dinner
C|musicals
C|Shakespeare characters
C|things found backstage
C|villains in plays
C|Dickens characters
C|stage directions
N|gone up on a line
N|missed a cue
N|laughed on stage when I shouldn’t
N|broken a prop
N|lied on an audition form
N|worn my costume to run errands
D|{p} and {q}, improvise a breakup between two props. The room picks who sips.
D|{p} and {q}: tongue twister duel. First stumble sips.
D|{p} and {q}: mirror each other. First to laugh sips.
T|{p}, what role would you never play again? Tell it or sip.
T|{p}, tell your worst audition story or take 3 sips.
E|Anyone who has run lights or sound gives out a sip.
E|Take a bow. Last one to bow sips.
R|Anyone who says “show” must bow.
R|Speak in a British accent.
R|Call the host “Director”.
G|{p}, order a drink in an accent {q} chooses. Nail it and give out 2 sips.
G|{p}, act out a movie silently. If it’s guessed, give out 3 sips.`,
Spicy:`N|matched with a coworker
N|pretended to like a gift from a date
N|sent a text and hidden from the reply
N|flirted to get out of trouble
V|slide into a celebrity’s DMs
V|fall in love on vacation
V|have a dating app open right now
V|send a risky text
V|get back with an ex
V|text an ex tonight
V|have a secret second account
V|kiss and tell
V|ghost someone
V|get a regrettable tattoo
V|flirt for free fries
V|have the wildest past
N|stalked an ex online
N|had a crush on a friend’s partner
N|lied about my age
N|ghosted someone
N|gone on two dates in one day
N|kissed someone whose name I didn’t know
T|{p}, who here would you call to bail you out? The others sip.
T|{p}, tell your worst date story or take 3 sips.
T|{p}, who was your most embarrassing crush? Tell or sip 3.
T|{p}, what’s your biggest dating deal breaker? Dodge and sip.
D|{p} and {q}: best pickup line. The room picks the loser.
D|{p} and {q}: compliment battle. First to blush sips.
R|Every sentence ends with “if you know what I mean”.
R|{p} and {q} must make eye contact before sipping.
G|{p}, let {q} write your next text (you approve it) and give out 3 sips.`,
Chaos:`V|get banned from a buffet
V|believe a talking parrot
V|try to pet a moose
V|run for president as a joke
V|get locked in a store overnight
C|terrible superpowers
C|names for a pet rock
C|things not to say at a funeral home gift shop
C|rejected ice cream flavors
C|worst first date spots
E|Everyone swap seats. Last one seated sips.
E|Youngest player gives out 2 sips.
E|Tallest player takes a sip.
E|Whoever has the lowest phone battery sips twice.
E|Waterfall: {p} starts, nobody stops before the person ahead. Sip water if you like.
E|Hands up! Last one takes 2 sips.
E|Anyone who has said “um” in the last minute sips.
R|No laughing.
R|Talk like a pirate.
R|Whisper only.
R|No using the word “no”.
R|Clap once before you speak.
C|things a raccoon would steal
C|bad wedding songs
C|excuses for being late
V|lose a fight to a goose
V|survive a zombie week
V|marry a stranger in Vegas
D|{p} and {q}: hum a song. The other guesses, or both sip.
G|{p}, invent a toast. If people cheer, give out 3 sips.
T|{p}, do your best impression of {q}. If nobody gets it, sip.`};
const K={V:["Vote",t=>`Point at who’s most likely to ${t}. They take 2 sips.`],C:["Category",t=>`{p} starts: name ${t}. First to stall takes 2 sips.`],N:["Never",t=>`Never have I ever ${t}. Sip if you have.`],T:["Truth"],D:["Duel"],E:["Everyone"],R:["Rule",t=>t+" Break it, take a sip."],G:["Power"]};
for(const k in P)P[k]=P[k].split("\n").map(l=>{const [c,t]=l.split("|");return [K[c][0],K[c][1]?K[c][1](t):t]});
