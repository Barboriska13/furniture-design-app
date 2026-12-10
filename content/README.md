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
