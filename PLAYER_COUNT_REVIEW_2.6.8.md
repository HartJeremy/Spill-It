# Spill It v2.6.8 — full catalog player-count review

## Release result

All 1,292 built-in cards, 33 packs and 22 mechanics remain intact. All original
card IDs and prompt text from v2.6.7.1 are preserved. Eligibility before format,
intensity, pack, favorites and other settings:

| Players | Eligible | Automatically excluded |
|---|---:|---:|
| 2 | 1,241 | 51 |
| 3+ | 1,292 | 0 |

The 51 group-only cards are 40 Fill the Blank (judge and at least two
contestants), six Odd One Out (at least three choices), two Plot Twist cards
(turn-order reversal and swapping), two spotlight prompts that require a
choice among other players, and one group count-to-20 challenge (fixed
alternation makes the two-player version trivial).

Thirteen previously restricted cards now work with two: eight collaborative
stories and five Two Truths and a Lie cards. Five formerly available cards
are now group-only. All 60 Improv Night cards still support two players.

## Interaction and eligibility

- Setup shows eligible counts and excludes incompatible cards automatically;
  the engine independently enforces eligibility on drawing, including
  favorites, wildcard/pack selection, and legacy saved sessions.
- A stale incompatible current card is replaced without charging a penalty,
  recording it as played or advancing the turn.
- Two-person prediction has an actual match/no-match decision, not an automatic
  winner. Two Truths and a Lie supports one guesser. Collaborative storytelling
  gives both people two contributions. Pair votes and duels can be agreed or
  tied without an imaginary audience. Secret missions retain private reveal.
- Private judging requires at least two actual submissions; Odd One Out
  requires three actual choices. Passes do not manufacture a winner. Larger
  fill-in-the-blank groups can type an answer if the response bank runs out.
- No additional mandatory taps; existing modes, consequences, pause/end and
  private handoffs remain. Players may pass.
- Custom user-created prompts cannot be content-audited and use their
  mechanic's minimum player count.

## Verification

- 48 passing engine regression tests; every built-in card was individually
  evaluated at 2, 3 and 8 players (3,876 cases). Eligibility counts were also
  checked at 4, 6 and 12 players.
- Simulated UI regression: 3,825 eligible card/player-count renders and 51
  automatic exclusions; 12,920 card/settings guide checks; 180 completed improv
  UI paths; private handoff, pass, tie, scoring, wildcard and saved-session
  paths, plus a 12-player fill-in-the-blank fallback.
- Physical phone/group playtesting remains outstanding. The local Chromium
  wrapper has no browser executable; a real-browser smoke test was unavailable.

Per-card decisions: audit/player-count-review-v2.6.8.csv (1,292 rows).
Pack totals: audit/player-count-by-pack.csv. Machine-readable catalog:
audit/catalog-player-count-v2.6.8.json.
