# Spill It 2.6.8

A local, single-device party game for adults. No server or account required.
Unzip the archive and open index.html to play. For installation as a PWA and
offline caching, serve the folder over HTTPS (or localhost). For local testing:
```sh
python3 -m http.server 8080
```
Open http://localhost:8080. The game is designed for a pass-the-phone group;
private answers are hidden during entry but are not encrypted from someone
with access to the device or browser developer tools.

## What's new

- Version 2.6.8 (player-count audit): all 1,292 existing cards across 33 packs reviewed; 1,241 support two players and 51 require three or more. Eligibility is enforced by setup and the engine, including favorites, wildcards, and saved sessions. Pair-friendly prediction, voting, judging, storytelling and secret mission flows; no additional mandatory taps. See PLAYER_COUNT_REVIEW_2.6.8.md and audit/player-count-review-v2.6.8.csv.

- Version 2.6.7.1 (Improv playtest revision): all 60 improv rules reviewed, all 60 playable with two or more people, 30 titles changed, stable cards retained, less repeated gameplay, fairer partner selection, explicit roles and bounded group turns. See IMPROV_REVIEW_2.6.7.1.md. All 1,232 original cards and v2.6.6 improvements preserved.

- Version 2.6.7 (Improv Night): 60 original improv games, six styles and three difficulty bands. Play the pack directly from the home screen or add it to Party/Mixed. Quick one-tap outcomes, optional task-specific timers, a one-tap duel restart, and a neutral default for collaborative play. Includes all v2.6.6 improvements; no intermediate install needed. See IMPROV_NIGHT_2.6.7.md.

- Version 2.6.6 (challenge clarity): 386 action/challenge cards have card-specific rules, observable success and failure conditions, and mode-aware outcomes. Shared challenges have neutral one-tap success/not-completed results; optional time aids are specific to the task. 50 ambiguous prompts are clarified through a stable-ID overlay. Secret mission criteria are revealed only on hold. All 1,232 cards, 32 packs and 22 mechanics remain. See CHALLENGE_REVIEW_2.6.6.md and audit/challenge-review-v2.6.6.csv.

- Version 2.6.5 (gameplay clarity): all 22 mechanics now use an on-card who / what / next guide, explicit action and judging labels, contextual private entry, and clear consequence and pass language. No new mandatory interaction steps. Cards, packs, mechanics, and engine unchanged. See GAMEPLAY_GUIDES_2.6.5.md.

- Version 2.6.4 (phone-first UI/UX): simpler setup, remembered per-format preferences, conversation-first cards, compact rules and missions, consistent quick-play controls, deferred optional alternatives, and spoken timer expiry confirmation. All 1,232 cards, 32 packs and 22 mechanics are retained. See UX_REVIEW_2.6.4.md.

- Version 2.6.3 (conversation editorial release): all 236 conversation cards reviewed as spoken questions; 233 revised, 3 retained. All 996 other cards, pack sizes, and mechanics unchanged. See EDITORIAL_REVIEW.md. Start a new game to draw the revised questions.

- Version 2.6.2 (audited release): 132 prompt rewrites, 1,232 cards retained, format-specific pack selection, capacity-aware conversation phases, clear depth labels, and a predictable Mixed cadence. See RELEASE_AUDIT.md and audit/v2.6.2/card-changes.csv.

- 33 packs, 1,292 distinct catalog prompts, 22 mechanic types, 50 fill-blank responses.
- Version 2.6.1 includes 200 original icebreakers and 36 Closer Connections prompts. Choose Party, Icebreakers, Deep Dive, Closer Connections or Mixed. Conversation formats advance gradually and allow a maximum depth; Closer Connections defaults to 18 questions (six per phase), or 36 for the full deck. See CONVERSATION_PACKS.md.
- Version 2.6.0 adds an always-visible Pause game / End game toolbar, persistent pause with frozen timers, private handoff protection, a confirmed end action, and final results for early and natural endings. The release number appears on setup, play, pause, and results. See SESSION_CONTROLS.md.
- Version 2.5 makes Quick play the default: talk aloud, tap once to record most results, and move to the next card. Consequences and rewards appear as a compact summary on the following card. Choose Change to revise or decline the last consequence. Tracked play preserves detailed input and confirmation screens. The catalog remains unchanged. See QUICK_PLAY.md.
- Version 2.4 introduces five consequence presets, replaceable minor/major consequences, explicit outcome confirmation, points for challenge wins, and four new Plot Twist cards. See OUTCOME_DESIGN.md for the full 22-mechanic policy. Start a new game to use the new defaults and catalog.
- Version 2.3 makes setup and play more phone-friendly, adds optional spoken group rounds, anonymous blank judging, round-ready timers, direction-aware group play, and two-sided timed debates. The 992-card catalog is unchanged. See UX_REVIEW.md for the individual mechanic review.
- Version 2.2 revises 247 cards (226 content changes plus 21 explicitly scoped rules). The full editorial change log is in CARD_AUDIT.md.
- Twelve expansion packs: Hot Takes, Story Time, How Well Do You Know Me?, Unhinged,
  Confessions, Plot Twist, Couples, Adulting, 2010s, Around the USA, Around the World, Travel & Adventure.
- Version 2.1 replaces the 25-card New England pack with three 40-card
  packs, grouped under Places & Travel. Saved selections migrate automatically.
  Existing in-progress sessions retain their original deck; start a new game
  to play the updated catalog.
- The existing 15 packs are retained with accidental duplicate and broken
  prompts corrected or rewritten. Consequences are selected by the game mode; sips are optional and players can freely pass.
- One deck traversal per session; no automatic refill. Recent mechanics, packs,
  lexical overlap and recently played IDs influence selection. The last 150
  drawn cards are remembered on this device, from available packs. Small decks
  or repeated themes can still recur across games.
- Quick mix is a 30-card preset. Pack groups can expand or collapse; advanced settings are tucked away. Existing saved selections are preserved unless the preset is selected.
- Private voting and prediction, individual fill-blank hands, judging, mind meld,
  category rounds with duplicate rejection, timed challenges, rankings, story
  chains, two truths and a lie, odd-one-out voting, private hold-to-view secret
  missions, first-slip rules, and actionable turn-order/pack wildcards.
- Rules apply to Everyone or an individual player; only one group rule and one
  rule per player can be active. A new rule replaces its matching scope. Tap
  Report slip and select the first player to slip; the rule ends and the app
  displays the configured major consequence (two optional sips of any beverage by default), unless a shield cancels it. There is no turn countdown.
- Private answers use full-screen handoffs between players and before revealing
  results. Secret mission text only appears while the hold button is pressed.
  This is visual privacy, not encryption or device authentication.
- Progress, unique player names, resumable session, undo (last 20 transitions),
  favorites, excluded-card recovery, custom questions, intensity filter.
- Points are for selected challenge winners in all non-casual modes;
  conversation prompts do not require scoring. Competition mode also deducts points for confirmed penalties. Group judging and secret mission claims work on an honor system.
- Local settings migrate from the original game when hosted on the same origin.
  Clearing browser storage clears player settings, history and sessions. Private
  choices are stored locally as part of a resumable game.
- Every external font/network dependency has been removed; icons retained.

## Tests

```sh
node tests/engine.test.cjs
node tests/ui.test.cjs
```

Engine tests cover every catalog card, no repeats, limits, skipping, turn
selection, timers, rules, voting, scoring, undo, persistence and balancing.
The dependency-free UI event harness exercises game flows using a lightweight DOM
simulation. It does not verify real browser rendering or mobile installation.

Optional Playwright browser smoke test (requires installed Playwright and Chromium):
```sh
node tests/browser.test.cjs
# or CHROMIUM_PATH=/path/to/chromium node tests/browser.test.cjs
```
The execution environment used for this release had a Chromium wrapper but no
browser executable; the browser test could not run. Physical-device playtesting
and Safari/PWA installation should be checked before broad distribution.

## Files

- index.html, style.css: mobile-first UI
- cards.js, new-packs.js: authored content
- engine.js: deck and state transitions
- app.js: interactive UI and local persistence
- manifest.json, sw.js, icons: installable offline website
- tests/: automated regression checks
