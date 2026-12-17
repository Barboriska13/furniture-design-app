# Furniture Design App

A Duolingo-style mobile course in interior design and architecture for future professionals.
Non-commercial. All content in English, metric units throughout.

The first section to be built is **Section 1: Furniture Design**, with an emphasis on the history of the chair.

## How the course works

- **Course → Section → Unit → Lesson → Exercise**
- Every lesson has two parts:
  - **Learn**: 3–5 info cards, one concept each, with an original diagram
  - **Practice**: 6–10 exercises on those cards plus earlier concepts due for review
- Every 3–4 lessons there is a Review lesson with exercises only.
- No lives: a wrong answer returns at the end of the lesson until it is solved.
- Rewards: XP, daily streak, and an apartment the learner furnishes with unlocked items.

The full curriculum spec lives in the Claude doc
[Interior Design & Architecture Learning App — Curriculum Spec](https://claude.ai/artifact/6roedQ3uFJQFhbYj97AEu9);
`docs/curriculum.md` keeps a short copy of the course map.

## Get the app

- **Android:** [download the newest APK](https://github.com/Barboriska13/furniture-design-app/releases/latest/download/furniture-design.apk) and open it on the phone (allow installs from unknown sources). Every version is listed under **Releases**.
- **Web:** https://barboriska13.github.io/furniture-design-app/ (after Pages is switched on: Settings → Pages → Source: GitHub Actions).

Progress (XP, streak, finished lessons, apartment) is saved on the device. Installing a newer APK over the old one keeps it (from v0.3.1 on). Profile → Back up your progress gives a code to restore progress after a reinstall or on another phone.

The APK is signed with `android/app/fixed-signing.keystore`, committed on purpose so every build can update the last one. It is a debug-grade key for a non-commercial app; a store release would need a private key kept in GitHub Secrets.

## Run locally

```bash
npm install
npm run dev            # web version at http://localhost:5173
npm run check-content  # validate lesson files
npm run build          # production build into dist/
npm run android:sync   # copy the build into the Android project (needs Android Studio to run)
```

## Repository layout

| Folder | What lives there |
| --- | --- |
| `src/` | The app: React + TypeScript, built with Vite |
| `android/` | Android wrapper (Capacitor) used to build the APK |
| `content/` | Lesson content as JSON, one folder per section and unit (format: `content/README.md`) |
| `scripts/` | Content checker |
| `.github/workflows/` | APK build and web deploy |
| `design/` | Screen prototypes, one folder per version |
| `docs/` | Curriculum map and other project notes |

## Versions

Versions follow `MAJOR.MINOR.PATCH` and are marked with git tags (`v0.1.0`, `v0.2.0`, …).
Every version gets an entry in [CHANGELOG.md](CHANGELOG.md).

- `0.x` — prototype and content drafting
- `1.0.0` — first usable release of Section 1
