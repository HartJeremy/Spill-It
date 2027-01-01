# Quick play (default in 2.5)

The game is intended to be played with people, not administered on the phone.
Choose Quick play in setup for aloud-first rounds. Tracked play preserves the
more involved v2.4 workflows. Both use the same 996 cards and 22 mechanic types.

- Conversation, Would You Rather, Overrated/Underrated, spoken stories and
  rankings: one Next card tap.
- Most Likely To, Mind Meld, Duel, spoken Know Me, spoken Fill the Blank and
  untimed Debate: identify a winner or match directly without a second screen.
- Odd One Out / Two Truths and a Lie: select the winners after talking aloud,
  then record once. No need to enter each player's answer.
- Category: one initial start, then one tap per accepted spoken answer
  automatically starts the next player's timer. Typed play also remains.
- Five Second Rule: start the timer and record completion, failure or pass.
- Never Have I Ever: with optional sips and no active shields, the group can
  self-manage and move on. Optional Record players, or automatic selection
  controls if a tracked consequence or shield is present.
- Rule: activate once; personal rule slips take one tap, group slips take
  selection of the affected player. First slip ends the rule.
- Plot Twist and Secret Mission retain meaningful actions and private handoffs.

A recorded penalty is settled automatically in Quick play, with a short summary
on the next card (or final screen). This does not require anyone to carry out a
consequence. Optional Change lets you select a replacement or pass. Score
adjustments are reconciled and the last round may be undone. The summary is
available until the next recorded result. Purely verbal outcomes are not
individually recorded. Private, typed, timed, and detailed options remain
available on applicable cards, and private answers still require handoffs.

## Testing
Dependency-free simulated UI coverage includes all 22 tracked mechanics plus
Quick play tap paths, score correction, category timers, personal rule slips,
and optional private rounds. Actual iPhone/Safari rendering is still untested.
