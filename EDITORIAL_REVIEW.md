# Spill It v2.6.3 — conversation editorial review

This release focuses on natural, engaging spoken conversation rather than on a new mechanic. The 236 conversation cards were individually reviewed, with 233 revised and three retained. Cards remain original prompts; the Closer Connections collection is not a reproduction of a published questionnaire.

| Pack | Reviewed | Revised | Tone |
| --- | ---: | ---: | --- |
| Icebreakers · Casual | 50 | 47 | Easy, playful, accessible |
| Icebreakers · Getting Personal | 50 | 50 | Personality, experiences and stories |
| Icebreakers · Deep Connections | 50 | 50 | Life experiences, values, hopes and meaning |
| Icebreakers · Unfiltered | 50 | 50 | Candid, funny, bolder opinions and awkward moments |
| Closer Connections | 36 | 36 | Reciprocal discovery, familiarity, meaningful connection |
| Total | 236 | 233 | |

Each question was evaluated for conversational wording, a clear answer direction, appropriate depth, replay value and unnecessary overlap. Clinical, corporate, overly abstract and prescriptive language was replaced; meaningful does not mean mandatory vulnerability. Players remain free to pass or select an optional alternative. The three Closer Connections phases still contain twelve cards each. The final catalog includes 1,232 prompts, 32 packs, and the original 22 mechanics. All 996 non-conversation cards are unchanged.

## Evidence
- audit/conversation-editorial-review.csv: all 236 previous and final prompts, with status and card IDs.
- audit/card-changes.csv: revised cards only.
- audit/catalog-before.json and catalog-after.json: parsed engine catalogs.
- audit/catalog-review.csv: complete inventory, distinguishing the editorial scope.
- audit/similarity-candidates.csv: heuristic text-similarity results across all 758,296 unordered pairs, not proof of semantic uniqueness. Related themes with distinct answers and formats may remain.
- audit/v2.6.2/: historical comparison records from the previous release.
- tests/engine.test.cjs and tests/ui.test.cjs: existing gameplay regression coverage plus catalog and ID migration checks.

Existing favorites, exclusions and recent-history IDs resolve to their revised cards, including IDs from earlier revisions. In-progress sessions deliberately retain their original deck. Start a new game to see the updated questions. The app version and service-worker cache have been bumped to v2.6.3. Actual mobile Safari play-testing remains a separate deployment check, and the editorial judgment should be validated in live groups.
