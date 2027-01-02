# Spill It 2.6.6 — challenge-card clarity

## Scope
All 1,232 built-in cards were classified for this pass. 386 action, competition,
creative, rule and group cards received explicit card-level rules, success and
failure/neutral conditions. The other 846 cards (including 236 conversation
cards) retain their existing answer guidance. All 32 packs, 22 mechanics and
canonical card IDs are preserved. 50 challenge prompts have display clarifications
via challenge-rules.js, not new IDs. The full audit is in
audit/challenge-review-v2.6.6.csv. The original catalog remains the baseline for
favorites, exclusions, deduplication and saved games.

| Mechanic | Cards reviewed |
| --- | ---: |
| Category | 145 |
| Random challenge | 40 |
| Fill in the blank | 40 |
| Prediction | 27 |
| Duel | 22 |
| Rule | 21 |
| Five seconds | 18 |
| Group prompt (non-conversation) | 18 |
| Plot twist | 12 |
| Mind meld | 9 |
| Debate | 8 |
| Group story | 8 |
| Odd one out | 6 |
| Two truths and a lie | 5 |
| Secret mission | 4 |
| Ranking | 3 |
| Total | 386 |

## Play rules
- Each challenge shows its rules, observable success and failure/neutral
  condition. The result controls remain on the same screen. In quick play
  the usual result completes the card with one tap.
- Shared Random challenges and the two luck-based pair challenges have
  Succeeded / Not completed buttons. Neither changes points nor assigns
  a group penalty. The result is recorded in history; Undo restores it.
- Personal Random and five-second challenges reward completion if scoring
  is enabled. An attempted failure applies the configured minor consequence;
  passing is free. Duels reward the winner and apply the configured minor
  consequence to the other player; a tie/pass is neutral.
- Categories accept one distinct fitting response per turn in ten seconds;
  a repeat, invalid response or missed deadline ends the round. A genuine
  spoken answer before the buzzer can still be accepted. Passing is free.
- The first slip of an active rule ends it, applying the configured major
  consequence; activating a new rule for the same scope replaces the old.
- Creative and social games without a meaningful loser are neutral apart
  from explicitly scored winners. Secret missions can earn a point if
  claimed by the end of the next turn. The task and criteria stay hidden
  behind the existing private handoff and hold-to-view screen.
- Optional challenge timers are aids to group judgment, not automatic
  penalties. Start a timer only if needed; pause/reset remain available.
  All participation and beverage choices are voluntary.

## Verification
Node engine regression: 40 passed, 1,232 playable cards.
Simulated DOM UI regression: all 22 mechanics; 12,320 card/mode/flow guide
checks, 386 challenge metadata checks and real-card shared result, timer,
configured personal consequence, pass and mission privacy paths.
A real mobile-browser run was blocked by the installed Chromium wrapper's
missing executable. Physical iPhone/Safari validation remains outstanding.
This is a local release archive, not a deployment.
