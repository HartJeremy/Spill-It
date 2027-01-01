# Spill It 2.4–2.5 — Consequences and rewards

## Presets

| Mode | Minor consequence | Major consequence | Reward |
|---|---|---|---|
| Classic Party (default) | 1 optional sip | 2 optional sips | +1 point |
| Dares | Choose a lighthearted dare | Group challenge | +1 point |
| Competition | Lose 1 point | Lose 2 points | +1 point |
| Random | Surprise mini-challenge | Surprise group challenge | +1 point |
| Casual | None | None | No scoring |

Sips are optional, with any beverage at the player's own pace. No forced consumption, chugging, shots, penalty stacking or punishment for passing. Choose different minor and major defaults in setup, or replace or decline an individual consequence on the result screen. In Tracked play point losses apply only on confirmation. Quick play records point changes immediately, with an editable last-result summary that reconciles score changes. Results and shields can be undone. Points reward participation and skill; a conversational prompt is not a contest.

## All 22 mechanics

| Mechanic | Reward | Consequence |
|---|---|---|
| Never Have I Ever | None | Minor for each self-identified participant |
| Category | Last accepted answer earns 1 point | Minor for first timeout, repeat or failed turn |
| Most Likely To | None | Minor for unique highest vote; no penalty for ties |
| Truth | None | None; may pass |
| Duel | Winner earns 1 point | Loser receives minor; no penalty for tie or pass |
| Everyone | None | None; group activity |
| Rule | None | First slip receives major and ends the rule |
| Random | Completed individual challenge earns 1 point | Failed individual attempt receives minor; open group activities have no penalty |
| Fill the Blank | Judge's favorite earns 1 point | None |
| Would You Rather | None | None |
| Overrated / Underrated | None | None |
| Debate Club | Best argument earns 1 point | None |
| Rank It | None | None |
| Story Time | None | None |
| Know Me | Best prediction earns 1 point | None |
| Mind Meld | Both matching players earn 1 point each | None for mismatch |
| Finish the Story | None | None |
| Five Second Rule | Completed challenge earns 1 point | Failed attempt receives minor; passing is free |
| Plot Twist | Depends on card: shield, bonus challenge, bonus point or turn/pack effect | No automatic penalty |
| Two Truths and a Lie | Correct guess earns 1 point | None |
| Odd One Out | Unique choice earns 1 point | None |
| Secret Mission | Claimed completion earns 1 point once | None for unfinished or declined |

Casual mode suppresses point rewards and consequences. Private voting and missions retain their phone handoff and hold-to-view protection. One group rule and one per player may coexist; a new rule replaces the corresponding rule, and the first reported slip ends it.

## New Plot Twist cards

- Lucky Escape: bank a single shield against the next penalty.
- Save a Friend: grant another player a single shield.
- Wildcard Challenge: choose a harmless challenge; completion earns a point.
- Water Break: pause briefly to hydrate or relax; no consequence.

Shields don't stack, cancel a single penalty, and are restored when undoing a result. The game does not automatically impose penalties for an opt-out, tie or skip. Group judging is on the honor system.

## Validation

26 engine regression tests (including the complete catalog and 22-mechanic policy), plus a simulated mobile UI harness covering all 22 mechanics. A real mobile browser and installation check remains necessary before wider release.
