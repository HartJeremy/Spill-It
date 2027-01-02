# Spill It v2.6.5 — gameplay clarity

The core game and all 1,232 catalog cards, 32 packs, 22 mechanics and IDs are
unchanged. This release adds a short instruction hierarchy to each starting
card, not new screens or mandatory clicks:
1. WHO participates (named player, everyone, pair, judge, or private recipient).
2. WHAT to do (speak, point, choose, perform, rank, or enter privately).
3. WHAT NEXT (the action to tap after the group interaction).

The original prompt remains visually dominant. Follow-up stages display
stage-specific instructions instead of repeating the initial guide. Relevant
configured stakes remain visible. Individual passes are free; Skip card skips
the entire round. In quick play consequences are shown after the result and
can be edited or declined; tracked play uses its existing confirmation screen.

| Mechanic | Who | What to do | Next action in quick play |
|---|---|---|---|
| Never Have I Ever | Everyone | Raise a hand if the statement applies | Next card; only record volunteers when required/chosen |
| Category | Everyone, lead player first | Name a distinct item in 10 seconds each | Start, accept each answer or end round; pass free |
| Most Likely To | Everyone | Point on three | Tap most-voted name or tie; Casual next card |
| Truth | Named player, plus saved partner if present | Answer aloud | Answer finished · Next card |
| Duel | Named pair | Compete, group judges or pair agrees | Tap winner or tie |
| Everyone | Everyone or prompt-specified subset | Follow prompt together; conversation tiers go around the group | Everyone finished · Next card |
| Rule | Everyone or named player | Agree to follow rule | Activate or decline; first-slip control ends rule later |
| Random | Lead player or group | Attempt prompt; other players assist as named | Completed, failed, pass; group prompt Next card |
| Fill the Blank | Everyone except judge | Make up an answer aloud | Judge taps funniest player's name or no winner |
| Would You Rather | Everyone | Say preference and discuss | Next card |
| Overrated / Underrated | Everyone | Say overrated or underrated and discuss | Next card |
| Debate Club | Named pair | One argues in favor, one against | Tap best argument or tie; optional timers |
| Rank It | Everyone | Discuss order of items | Next card |
| Story Time | Named player and any saved partner | Tell story aloud | Answer finished · Next card |
| Know Me | Other players guess named person's answer | Named player thinks silently, others guess, then reveal | Tap closest guess or no winner |
| Mind Meld | Named pair | Answer simultaneously on three | Match or No match |
| Finish the Story | Everyone | Each adds a sentence starting with the named player | Next card |
| Five Second Rule | Named player | Answer within five seconds | Start; completed, failed or pass |
| Plot Twist | Named player or group | Apply the stated effect | Explicit action label or target; no extra confirmation |
| Two Truths and a Lie | Named player tells, others guess | Say two truths and one lie, reveal after guessing | Select correct guesses then confirm; Casual next card |
| Odd One Out | Everyone | Choose on three; unique means only one person chose an option | Select unique answers then confirm; Casual next card |
| Secret Mission | Named recipient | Hold privately to view, release to hide | Accept or skip; private claim before end of next turn |

## Highlights
- Conversation cards make clear that everyone answers aloud, first named
  player starts, no typing needed, anybody can pass. Opt-in alternatives can
  still be chosen before advancing, never automatically imposed on a pass.
- Special Everyone prompts identify youngest/tallest player, qualifying
  participants and battery comparison as appropriate.
- Selection controls ask a direct question (e.g., Who received the most
  votes? Who guessed closest? Who chose the consequence?).
- Tracked rounds explain the private/typed option rather than instructing
  players to speak their answer before choosing private play. Private entry
  names the current recipient and describes whether they are entering the real
  answer, predicting, choosing a lie, voting, or selecting an answer card.
  Handoff screens do not reveal the prompt or earlier answers. Private
  submission explicitly says Submit & hide, and the group reveals only after
  everyone has submitted or passed.
- Plot Twist uses action-specific descriptions and labels, such as Reverse
  order, Save shield or Save wildcard. Rule slip, expiration and secret
  mission directions are explicit.
- Consequence controls use human-readable Apply consequences & continue and
  Edit consequence. Setup preferences, pause/end, undo, timings and scoring
  logic are unchanged.

## Verification
All card data and engine code are byte-identical to v2.6.4. Automated engine
and simulated UI flows include quick and tracked modes, every mechanic,
private answer roles, exact single-tap completion actions, and 12,320 guide
combinations (1,232 cards × five consequence modes × two play styles).
This ensures guide coverage and event/state behavior; it does not certify
visual rendering or naturalness in a live group. The local browser executable
is still missing, so physical phone/Safari testing remains outstanding.
