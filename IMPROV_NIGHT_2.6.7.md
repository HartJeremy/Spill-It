# Spill It 2.6.7 — Improv Night

## Upgrade directly
This is the complete standalone build, based on 2.6.6. Replace the deployed
app files with the complete contents of this archive. Do not install 2.6.6
first. Existing same-origin browser settings, players, favorites, exclusions and
active session state use the same storage keys and version-2 session schema.
Start a new game to include the new pack; a resumed game retains its original
deck. The version is shown on setup, play, pause and results. The offline
service worker uses a new cache namespace. This archive has not been deployed.

## Deck design

| Game style | Cards | Typical round |
| --- | ---: | --- |
| Character | 10 | One performer, specific in-character beats |
| Duo Scenes | 10 | Two players jointly resolve a fictional situation |
| Yes, And | 10 | Everyone builds on prior contributions |
| Guessing | 10 | Performer privately chooses the subject; others guess |
| Dialogue Games | 10 | Two-player dialogue with an observable constraint |
| Improv Duels | 10 | Two equal turns and a group-judged winner |
| Total | 60 | |

20 Warm-Up, 20 Scene Work, 20 Unscripted cards. Warm-Up maps to Chill; Scene
Work and Unscripted map to Party, not emotional depth or adult intensity.
The initial release had two three-player cards. In v2.6.7.1, all 60 support two or more; see IMPROV_REVIEW_2.6.7.1.md.
The setup displays actual eligible counts and filters undersized groups.

### Phone flow
- Select Improv Night on the home screen for a dedicated 30-card default game
  or change game length. The pack is optional in Party and Mixed under Party
  games. The existing default selections are not changed by the upgrade.
- The dedicated mode defaults to no scoring/penalties and quick play. Pick a
  different consequence mode if desired. Optional difficulty filter and
  per-format remembered settings live in customization.
- The standalone mode prefers two warm-ups when available, then mixes game
  styles, applying a recent-style variety guard. Explicit difficulty
  selections and favorite/exclusion filters are respected.
- Each card states who performs, what to do, success/failure conditions and
  the result buttons. Timing is optional and the room judges; no automatic
  penalties when a timer reaches zero. Duel Restart starts a fresh equal turn.
- Solo completion earns configured scoring credit; a failed attempt uses the
  selected minor consequence. Duel winner gets the point and the other named
  competitor gets configured minor consequence; tie/pass is neutral.
  Collaborative cards (pair, guessing, group) record result without points
  or penalties. Anyone may pass.
- All play is spoken or mimed off-device. No required typing, step-by-step
  input, private-phone handoff or additional result confirmation in Quick play.
  Guessers do not see the secret answer because the performer chooses it in
  their head. Existing tracked mode offers consequence review.
- All 60 are authored in audit/improv-night.tsv; the app loads improv-cards.js.
  New cards use existing X/D mechanics, stable catalog IDs and attached metadata.
  Original cards and challenge-rules.js remain unchanged.

## Validation
The complete baseline 1,232-card catalog is checked for exact preservation.
New and existing card guides are checked in all five consequence modes and
both play styles. Dedicated tests cover all six improv styles, direct upgrade
from a pre-improv saved session, difficulty persistence, scoped outcomes,
two-player eligibility, group/duo neutrality, timer restart and tracked opt-out.
Physical iPhone/Safari testing remains outstanding; the local environment's
Chromium launcher lacks its underlying browser executable.
