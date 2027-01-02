# Improv Night pre-deployment review — v2.6.7.1

This is a full replacement release, including v2.6.6 and v2.6.7 changes.
No intermediate install or deployment is required. Start a new game to use
the revised cards. Existing saved games still retain their original deck.

## Findings and revisions
All 60 improv cards were reviewed individually against one another and the
existing challenge categories. Thirty titles changed; every card has rule,
timing, success/failure or content changes. Original IDs stay fixed. The
1,232 existing non-improv cards and their 386 challenge guides are unchanged.
Total: 1,292 cards, 33 packs, 22 mechanic types. Still 10 cards per style and
20 per difficulty band.

- Replaced overlapping slogans, political campaigns, weather forecasts,
  nature narration, standard question-only exchanges, repeated product
  pitches and near-identical mime/guessing formats with more distinct
  performances, scene callbacks, a gesture relay, a hidden rule deduction,
  a comic pause and an interruption scene.
- The two three-player-only group challenges now have explicit two-player
  variants. All 60 work with two players. In group prompts, use the
  instructions for the number of willing participants; if fewer than two
  wish to engage, pass. Most larger-group rounds take a single circuit
  with each contribution limited to one turn or one sentence.
- Guessers choose answers aloud one at a time. Performers keep the answer
  in their heads and reveal once correctly guessed or when time runs out;
  no phone hand-off is needed. Pairs can judge their own collaborative
  success. Solo performers are judged by the other player(s).
- Duels name the speaking order. With two players, agree on a winner or
  choose a neutral tie; with a larger group, other players judge. No
  mandatory applause or third-party referee, and no additional vote screen.
- New partner selection prioritizes fewer featured improv roles, then fewer
  partner assignments and repeat pairings. Primary turns continue to rotate.
  Improv-only draws avoid adjacent matching styles if alternatives remain.
- Timed scenes have more breathing room (20–45 seconds). Timers are optional;
  the group marks results. No automatic consequences on timer expiry.

## Verification
The complete original deck and 60 improv IDs are compared against baseline.
Game engine tests include exhaustive plays at 2, 3, 4, 6, and 8 players.
The simulated DOM UI tests render every improv card and use the actual
result buttons at 2, 4 and 8 players (180 walkthroughs), in addition to
all 22 existing mechanics, 12,920 card/settings guide checks, upgrade
and consequence tests. These tests verify software flow, not live human
improv quality or physical phone rendering. Hardware iPhone/Safari testing
is still outstanding.

The full per-card before/after review is included at
audit/improv-card-review-v2.6.7.1.csv. Original and revised TSV files are
also included for content review.
