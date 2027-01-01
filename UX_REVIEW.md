# Spill It 2.3 — phone-first UI and mechanic review

## Review scope
Reviewed the v2.2 mobile screenshot and source and all 22 mechanic types. No
live iPhone or functioning Chromium binary was accessible in this environment.
The 992 authored prompts and 27 pack contents are unchanged. UI event tests
exercise the new flows without a browser; actual rendering, touch behavior and
keyboard behavior need an on-device smoke test.

## Main findings and revisions

| Priority | Finding | v2.3 change |
|---|---|---|
| High | The heavy wordmark uses weight 1000 and -0.09em letter-spacing; glyphs can collide in the supplied iOS screenshot. | Normal 800 weight, smaller size, modest tracking, safe-area padding. |
| High | Long setup shows all packs, categories and settings. | Compact header, expandable pack groups, quick 30-card mix, advanced options, persistent start action. |
| High | Group votes take a phone handoff plus answer per participant even when a spoken vote is more fun. | optional quick public vote, existing concealed private path remains. |
| High | Category timing includes phone passing and typing. | ready screen before each timed turn; spoken default, typed alternative. |
| High | Debates had one timer and no second-speaker stage. | two separate 20-second arguments, distinct ready and judge stages. |
| High | Fill the Blank judge could see names before choosing, leading to bias. | shuffled anonymous submissions; winner revealed only after selecting. |
| Medium | Footer included destructive exclusion and termination actions at every round. | moved into game menu; Undo and Skip remain accessible. |
| Medium | Active rules took large cards and several controls. | compact scope label and slip action, first-slip picker. |
| Medium | Four-player or longer group rounds could ignore reverse turn effects. | shared direction-aware player order. |
| Medium | Wildcard and joint answer effects were lost incorrectly on undo/skip. | atomic wildcard snapshot; joint answer consumed only after completion. |
| Medium | Small chips and form fonts could be difficult to tap and trigger Safari zoom. | 44–48px tap targets; 16px inputs; readable contrast, reduced-motion support. |
| Medium | Shared-screen privacy risks. | retained full private handoffs, private reveal gates and hold-to-view; hold also hides on context menu and focus loss. |

## All 22 mechanics
| Mechanic | Cards | Decision and phone flow |
|---|---:|---|
| Never Have I Ever | 139 | Keep verbal, single Next action; everyone raises a hand or passes. |
| Category | 145 | Ready → 10-second turn → accepted answer/repeat → next player. Spoken default; typed duplicate checking retained. Group judges spoken duplicates. |
| Most Likely To | 157 | Group pointing/vote or private voting; quick mode records a group consensus, private mode counts individual answers. |
| Truth | 204 | Identify current responder, let conversation happen, single Next or Skip. |
| Duel | 22 | Two named players; group selects winner/tie. Optional timer rather than a forced round duration. |
| Everyone | 18 | Explicit everyone scope, no needless submissions, Next. |
| Rule | 21 | Everyone or individual scope, compact active rule and Slip picker; 2 sips of any beverage or pass, then rule ends. Only one group rule and one per player. |
| Random | 40 | Follow the prompt, then Next. Physical/performance instructions remain honor-system and optional. |
| Fill the Blank | 40 | Private answer choices, judge receives anonymous shuffled answers, winner displayed after selection. |
| Would You Rather | 60 | Vote together or vote privately; show the selected choice/tie. |
| Overrated / Underrated | 19 | Quick spoken vote or private vote and group reveal. |
| Debate Club | 8 | In-favor player gets 20 seconds, opposing player gets their own ready screen and timer, room judges. |
| Rank It | 3 | Tap options in order; can undo the last selection or reset before explaining. |
| Story Time | 31 | Spotlight speaker, no forced text entry; one Next action. |
| Know Me | 27 | Actual answer first, private guesses in the proper turn order, target judges after reveal; if target passes, no winner. |
| Mind Meld | 9 | Say answers simultaneously or use concealed entries; group confirms semantic match. |
| Finish the Story | 8 | Spoken storytelling by default, or write each sentence; direction and progress shown. |
| Five Second Rule | 18 | Explicit Start, then timed challenge; after expiration judge whether answer was completed before the buzzer. |
| Plot Twist | 8 | Real turn-order, pack, choice, joint and wildcard effects. Wildcard can be undone; joint choice survives skipped questions. |
| Two Truths and a Lie | 5 | Private entry, validation for three distinct statements, shuffled order, concealed lie choice and guesses. |
| Odd One Out | 6 | Private choices, gated reveal and uniqueness tally. |
| Secret Mission | 4 | Pass to player, hold to reveal/release to conceal, private mission claim; skip always available. |

## Further recommendations
- Playtest several 30-card rounds with two, four and eight players, including
  small screens and a large system text setting. Check dark/light modes, safe-area
  insets, keyboard, and whether timers and handoffs are legible while seated.
- Measure duration per mechanic; the four most common types (Truth, Most Likely
  To, Category, Never Have I Ever) still account for 645 of 992 prompts. Consider
  a future deck cadence setting to give rare mechanics more chances to appear.
- Spoken modes trade automatic validation for better social pacing; do not
  pretend the app can hear, adjudicate or verify spoken answers.
- Keep complicated rounds optional and short rather than adding extra controls.
  Test visual or audio timer alerts in a real mobile browser before promising
  sound or haptics.
