# Spill It v2.6.2 — session controls

## Playing
The sticky header contains Pause game, End game, and the release version.
The optional three-dot menu only contains secondary tools such as the scoreboard
and card exclusion. Pause and End are available in both play styles, including
private handoffs, secret missions and tracked outcome screens.

## Pause and resume
- Pause hides the current prompt and saves the game in local browser storage.
- A running challenge timer is frozen in milliseconds; Resume game continues
  with the saved remaining time. A timer already manually paused stays paused.
- Completed cards, submitted answers, scores, rules, deck and turn are retained.
- Private entry screens return to their handoff or hidden mission view.
- Unsubmitted text drafts are not saved.
- When the browser sends a visibility-change or page-hide event, an active game
  is paused automatically. Reopening displays the pause screen.

## End and results
Tap End game, then End & view results. Keep playing (or Keep paused) cancels
without changing the score or consuming a card.
The final summary shows completed cards, skipped cards, player count, final
scoreboard and top score (including ties when relevant). Casual play shows the
player list without scoring. The unfinished card and unconfirmed consequences
are excluded; confirmed rewards remain. The summary stays saved on the device
until Return to setup is selected. Natural deck completion uses the same results
view and retains the option to undo the final card. Ending early does not reopen
the game. There is no new server, account or cloud synchronization.

## Version
The visible release label is v2.6.2; the service worker cache is also versioned.
The session controls work with the expanded catalog of 1,232 cards across 32 packs. All 22 mechanics are unchanged.
