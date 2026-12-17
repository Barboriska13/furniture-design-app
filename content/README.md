# Content format

One JSON file per lesson, stored as
`content/section-NN-<slug>/unit-NN-<slug>/lesson-NN-<slug>.json`.

```json
{
  "id": "s01-u04-l02",
  "title": "The Greek klismos",
  "concepts": ["klismos"],
  "learn": [ { "type": "concept_card", ... } ],
  "practice": [ { "type": "timeline", ... } ]
}
```

- `concepts` — ids of the concepts the lesson teaches; exercises use them for spaced repetition.
- `learn` — info cards shown first.
- `practice` — exercises shown after the cards.

## Sources and further reading

Every info card and every exercise carries two lists:

- `sources` — the textbook the facts were checked against: `book`, `author`, `page`. Shown in the app as a small credit line.
- `learn_more` — 1–4 links for deeper reading: `title`, `site`, `url`. Shown as a "Learn more" button under the card and on the feedback after an exercise.

Preferred sites for `learn_more`: museum collection pages (V&A, The Met, Vitra Design Museum, MoMA, Design Museum London), then Wikipedia. Every link is opened and checked before it is added. Avoid small institutional sites that block some countries or in-app browsers (Westminster Abbey and the Egypt Centre, Swansea, did not open for users).

```json
"learn_more": [
  { "title": "Klismos chair, 1800–1820", "site": "Victoria and Albert Museum", "url": "https://collections.vam.ac.uk/item/O52956/chair-unknown/" }
]
```

## Exercise types

| `type` | Fields | Learner does |
| --- | --- | --- |
| `choice` | `prompt`, `options`, `answer` (index); `imageOptions: true` + `labels` to show chair drawings | Picks one option |
| `true_false` | `statement`, `answer` (true/false) | Says true or false |
| `match` | `prompt`, `pairs` ([left, right]) | Pairs left and right items |
| `timeline` | `prompt`, `items` ({id, name}), `answer` (ids, oldest first) | Puts items in order |
| `label` | `prompt`, `drawing`, `answer` (a part id of that drawing) | Taps the named part on a drawing |

Every exercise may add `explain` (shown after checking), `concepts` and `learn_more`.
Drawings live in `src/drawings.json`, each split into named parts. Any drawing id can be used for `image`, `imageOptions`, timeline items and rewards; `label` exercises need a drawing with named parts. Parts listed later sit on top when tapped, so list small parts after the large ones around them.

A lesson can be marked `"review": true` (exercises only, no new cards) or `"checkpoint": true`.
Run `npm run check-content` after editing.

Planned types: `spot_error`, `place_on_plan`, `numeric`, `estimate`, `palette`, `before_after`.

## Rules

- **Match exercises must need knowledge.** Every left item is the same kind of thing, and so is every right item (parts ↔ jobs, terms ↔ descriptions, chairs ↔ facts). Never mix kinds in one column, such as a name, a year and a style, because the pairs then give themselves away.

- Texts and images are original or licensed; nothing is copied from the source books.
- Every date, dimension and attribution carries a `source` with book and page before release.
