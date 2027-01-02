# Spill It v2.6.4 — phone-first release

## Scope
All 1,232 card prompts, 32 packs, 22 mechanics, answer cards, IDs and engine
rules are preserved byte-for-byte in cards.js, new-packs.js and engine.js.
The original v2.6.3 editorial audit remains intact.

## Setup
- Four main decisions: players, game format, game length, consequence mode.
- Five format buttons with brief descriptions; pack and advanced options
  are collapsed by default. The start action stays visible on phones, except
  during text entry when it returns to normal document flow.
- Start is unavailable until two unique players and a compatible deck exist.
  Player name errors appear beside the field.
- The count distinguishes selected packs from playable packs; each pack's
  available/total count includes current player count, depth, intensity,
  consequence restrictions, exclusions and favorites.
- Per-format settings are remembered locally, including depth, packs, length,
  play style, consequence options and intensity. Explicit Reset format resets
  only the selected format. Previously saved current format and its choices
  are preserved. Fresh setup uses a 30-card quick party mix. Newly selected
  dedicated conversation formats default to Casual (no consequence or score);
  previous explicit settings are restored on return.
- All advanced customization remains available. Mixed cadence and conversation
  phases remain engine-controlled.

## Game screen
- Question-led cards, with depth/format-specific colors rather than random
  color cycling. A single scope line identifies who starts or answers.
- Conversation cards show no irrelevant scoring preview; actual challenge
  stakes appear when useful. Favorite and progress controls have accessible
  labels and progress values. Quick decisions and footer share an action dock
  where compact; large player selectors and private forms remain scrollable.
- Pause and End remain directly available, and pause protects private data.
- A current group rule remains visible; additional personal rules are behind
  a compact toggle (or the first personal rule is visible if no group rule).
  The first slip still ends only that rule. Pending secret missions are
  collapsed during quick play; the private handoff and hold-to-view behavior
  is unchanged. Tracked play retains detailed control.
- Conversation alternatives are selected and saved without completing the
  card; only Next card applies them. Cancel, Skip, or End do not prematurely
  record a consequence. The consequence is displayed before opting in.
- Spoken Category expiry asks whether an answer was accepted before the
  buzzer or the round failed. No automatic penalty for a late button tap.
  Typed answers still use the engine's timed validation. Duel timer is
  optional and starts with one tap.

## Quick-play interaction budget
Clicks are per card or action after the prompt appears. Speaking, performances,
and optional private tracking are excluded; the group adjudicates aloud.
The numbers are intended interaction counts, not measured timing.

| Mechanic | Normal quick path | Taps |
|---|---|---:|
| Never Have I Ever | Discuss, Next; optional participant recording when required/chosen | 1 or participant selections + 1 |
| Category | Start, accepted per turn, stop/fail/pass; expiry allows human confirmation | 1 start + 1 per result |
| Most Likely To | Point, select player or tie; Casual: Next | 1 |
| Truth | Answer aloud, Next | 1 |
| Duel | Select winner/tie; timer optional | 1 |
| Everyone | Answer aloud, Next | 1 |
| Rule | Activate/decline; report slip separately | 1; 1–2 for slip |
| Random | Complete/fail/pass | 1 |
| Fill the Blank | Verbal answers, select winner/no winner | 1 |
| Would You Rather | Discuss, Next | 1 |
| Overrated / Underrated | Discuss, Next | 1 |
| Debate Club | Argue, select judge result; timer optional | 1 |
| Rank It | Discuss, Next | 1 |
| Story Time | Speak, Next | 1 |
| Know Me | Guess aloud, select winner/no winner | 1 |
| Mind Meld | Answer together, Match/No match | 1 |
| Finish the Story | Tell aloud, Next | 1 |
| Five Second Rule | Start, then record result | 2 |
| Plot Twist | Activate/choose target | 1 |
| Two Truths and a Lie | Speak, select correct guesses, record; Casual: Next | selections + 1 or 1 |
| Odd One Out | Speak, select unique players, record; Casual: Next | selections + 1 or 1 |
| Secret Mission | Private handoff, hold, accept; claim privately later | intentionally multi-step |

Detailed modes retain private handoffs, private voting, typed answers,
anonymous judging and explicit consequence confirmation. The privacy and
timer requirements deliberately take priority over one-tap behavior.

## Validation
- 40 engine tests, including complete deck exhaustion without repeated IDs.
- Simulated UI tests cover all 22 mechanics, quick paths, tracked paths,
  state persistence, format switching, incomplete deck guard, optional
  alternatives, no premature settlement, timer expiry, compact controls,
  consent/pass, and private handoffs.
- Exact source and parsed catalog comparison to v2.6.3.
- Actual phone rendering remains unverified: local Playwright's Chromium
  launcher points to a missing browser binary. Test on physical iOS Safari
  (including 320/375/390px widths, keyboard, large system text and PWA
  installation) before considering the design visually certified.
