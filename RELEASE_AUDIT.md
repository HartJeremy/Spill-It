# Spill It v2.6.2 — historical predeployment review

The corresponding historical audit CSVs and catalog snapshots are in audit/v2.6.2/. For the current release, see EDITORIAL_REVIEW.md.

## Catalog
- Final: 1,232 unique playable cards, 32 packs, 22 mechanics.
- 758,296 unordered card pairs compared using normalized content words,
  synonym expansion, word/phrase TF-IDF and character n-gram similarity.
- 342 candidate pairs before edits (137 involving new conversation cards).
  After edits: 283 candidates (93 involving conversation cards).
  These are similarity flags, not measured semantic duplicate counts.
- 132 prompts rewritten: 117 from the five conversation packs and 15 from the
  original packs. All pack sizes and card mechanics stayed unchanged.
- Manual review concentrated on the complete 236-card conversation collection,
  cross-pack answer overlap, and high-similarity candidate pairs in the original
  catalog. Rewrites introduce distinct topics, concrete scenarios, memories,
  and shared activities rather than merely paraphrasing.
- Related but distinct prompts are retained intentionally: decade-specific
  trivia, different Never Have I Ever experiences, different rules, and
  creative versus factual activities. Semantic uniqueness cannot be
  scientifically guaranteed by the lexical heuristic.
- Saved favorites, exclusions and recent IDs migrate to rewritten prompts;
  an existing session keeps the original deck until a new game begins.

See audit/card-changes.csv for before/after, audit/catalog-review.csv for all
1,232 final cards, and audit/similarity-candidates.csv for remaining heuristic
flags. audit/compare.py documents the reproducible comparison procedure
(requires numpy and scikit-learn; no dependency for playing the game).

## Format and flow
- Party: only traditional party packs, avoids forcing the phone into conversation mode.
- Icebreakers: starts with chosen lighter prompts, then progresses up to the cap;
  actual per-tier card counts are shown on setup.
- Deep Dive: begins at Getting Personal, not Casual; more personal levels are opt-in.
- Closer Connections: eighteen default questions (six each in Discovery,
  Understanding, Connection), or thirty-six; prompts encourage reciprocal
  discussion and shared activities. Lower caps and small decks shorten/rebalance
  the sequence automatically.
- Mixed: opening conversation, then approximately one conversation for every
  two party cards while both are available. Explicit wildcard pack selection
  overrides that cadence. New conversation depth increases over play.
- Dedicated conversation rounds are aloud-first, one tap to advance. A voluntary
  alternative is available; opting out is always free. No timers or keyboard needed.
- Pack filters and reset stay within the selected format; unavailable levels are
  indicated in counts. The depth label is visible on conversation cards.
- Selection uses topic as well as wording diversity to reduce near-term repetition.
- Pause, End game, final scoreboard, version label and private handoffs remain intact.

## Validation
Engine regression checks include all cards, progression capacity, skip behavior,
mixed cadence, wildcard override, revised card IDs and existing mechanics.
Simulated UI covers all 22 mechanics and all five formats. The actual iPhone/Safari
rendering and install/update path still require a device smoke test.

To reproduce the lexical comparison from the included catalog snapshots:

```sh
python audit/compare.py audit/catalog-before.json before-candidates.txt
python audit/compare.py audit/catalog-after.json after-candidates.txt
```
