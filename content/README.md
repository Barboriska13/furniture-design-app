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

Preferred sites for `learn_more`: museum collection pages (V&A, The Met, Vitra Design Museum, MoMA, Design Museum London), then Wikipedia. Every link is opened and checked before it is added.

```json
"learn_more": [
  { "title": "Klismos chair, 1800–1820", "site": "Victoria and Albert Museum", "url": "https://collections.vam.ac.uk/item/O52956/chair-unknown/" }
]
```

## Exercise types

| `type` | Learner does |
| --- | --- |
| `identify` | Picks the right image or label |
| `spot_error` | Taps the mistake in a photo or plan |
| `place_on_plan` | Drags furniture; clearances are checked |
| `numeric` | Enters a value in cm or m, with `tolerance` |
| `estimate` | Sets a slider by eye |
| `match` | Pairs terms, images or authors |
| `palette` | Builds a colour scheme |
| `before_after` | Chooses the better version |
| `timeline` | Puts items in chronological order |
| `silhouette` | Names a chair from its outline |

## Rules

- Texts and images are original or licensed; nothing is copied from the source books.
- Every date, dimension and attribution carries a `source` with book and page before release.
