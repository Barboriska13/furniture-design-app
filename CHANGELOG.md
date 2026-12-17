# Changelog

## v0.3.1 — 2026-12-18

- Every APK is now signed with the same key and gets a higher build number, so a new APK installs as an update and keeps progress. Builds before 0.3.1 used a random key: moving from them needs one uninstall
- Profile: back up progress as a code and restore it

## v0.3.0 — 2026-12-17

- Unit 1 "Anatomy of Furniture": 7 lessons, a review lesson and a checkpoint (23 cards, 62 exercises): parts of chairs, tables and cabinets, forces, stability, joinery
- New exercise type "Label the part": tap a part on a drawing
- 14 new drawings: side chair, three table types, cabinet, seven joints, forces, tipping
- Apartment now collects tables and a cabinet as well as chairs
- Review lessons on the path; content checker validates drawings, parts and match columns

## v0.2.2 — 2026-12-17

- Rewrote two match exercises whose pairs were guessable from the type of answer (Coronation Chair, Chippendale)
- Content rule: each column of a match holds one kind of item

## v0.2.1 — 2026-12-10

- Replaced learn-more links that did not open on phones (Westminster Abbey, Egypt Centre Swansea) with Wikipedia, Britannica, Brooklyn Museum and British Museum pages
- APK published as a GitHub Release with a permanent download link

## v0.2.0 — 2026-12-10

First working app, Section 1 only.

- Web app (React + Vite) and Android APK (Capacitor), built by GitHub Actions
- Unit 4 "Chairs I: Antiquity to 1800": 5 lessons and a checkpoint, 16 info cards, 41 exercises
- Learn → Practice lessons; wrong answers return at the end of the lesson; no lives
- Exercise types: choice (text or drawings), true/false, match, timeline
- XP, daily streak, review mode weighted to past mistakes, apartment that collects a chair per lesson
- Learn more links on every card; content checker script

## v0.1.1 — 2026-12-10

- Content format: `sources` and `learn_more` on every info card and exercise
- Sample lesson: checked museum and reference links for the klismos, Windsor and Chippendale
- Concept card prototype: "Learn more" button

## v0.1.0 — 2026-12-10

First prototype.

- Repository structure, README and versioning rules
- Course map with 11 sections, Furniture Design first (`docs/curriculum.md`)
- Lesson content format and a sample lesson: Section 1, Unit 4, Lesson 2, "The Greek klismos"
- Four prototype screens in `design/prototype-v0.1/`: learning path, concept card, timeline exercise, lesson complete
