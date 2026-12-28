# English KSSM · Form 1–5

An offline-first English learning app for Malaysian secondary students, aligned to the **DSKP KSSM Bahasa Inggeris** curriculum and its CEFR target levels (Form 1 Revise A2 → Form 5 B1 High). Built with Vite + React + TypeScript + Capacitor, so it runs as an installable Android PWA today and can be wrapped into a native APK later.

## Syllabus coverage

| Form | CEFR target | Focus |
| --- | --- | --- |
| Form 1 | Revise A2 | Present/past tenses, weather, comparatives, quantifiers, first conditional |
| Form 2 | A2 High | Plans, present perfect, for/since, should/must, health & money |
| Form 3 | B1 Low | Perfect tenses, passive (4 tenses), articles, opinions & cohesion |
| Form 4 | B1 Mid | Conditionals, used to / wishes, reporting verbs, contrast/cause/effect, Literature in Action (Prose & Drama) |
| Form 5 | B1 High | Narrative tenses, deduction, causative, 3rd/mixed conditionals, SPM 1119 exam toolkit, Literature in Action (Poetry) |

All five forms follow the four KSSM themes: *People and Culture*, *Health and Environment*, *Science and Technology*, and *Consumerism and Financial Awareness*, plus the four language skills and Literature in Action.

## Features

- **Form selector & CEFR roadmap** — switch between Forms 1–5; your last form is remembered.
- **25 syllabus units** — Language Awareness notes, rules, examples, exam tips and Bahasa Melayu hints, organised by theme.
- **40 quiz questions** — form- and unit-filtered, instant feedback with explanations, XP and missed-question review.
- **52 vocabulary flashcards** — English → Bahasa Melayu, example sentences, pronunciation via device text-to-speech, "Again / Got it" mastery tracking.
- **Skills Lab** — 15 writing guides (structure, useful language, prompts, auto-saved drafts, self-check checklists), 15 speaking prompts, and listening strategies for each form.
- **Progress dashboard** — XP, day streak, quiz accuracy, per-form milestones, offline storage and reset.
- **Offline-first** — service worker caches the app; all progress lives in `localStorage`. No login, account or server required.

## Run on this device (Termux / Android)

```sh
cd kssm-english
npm install
npm run dev
```

Open `http://localhost:5173` in Chrome on your Android phone. To install it like an Android app: Chrome menu (⋮) → **Add to Home screen** / **Install app**.

Production build and local preview:

```sh
npm run build
npm run preview
```

## Getting the Android APK

**Automated (GitHub Actions):** every push to `main` runs `.github/workflows/build-android.yml` on an Ubuntu runner with Node 24, JDK 21 and Android SDK 37.2 (compile) / 36 (target), and produces a downloadable `english-kssm-apk` artifact containing `app-debug.apk`. You can also trigger it manually from the **Actions → Build Android APK → Run workflow** tab. Download the artifact, extract `app-debug.apk`, and open it on your Android phone (allow "Install unknown apps" if prompted). The latest APK is also attached to the [GitHub Releases](../../releases) page for direct download.

**Locally:** this Termux checkout has no Java JDK, Gradle or Android SDK, so an APK cannot be compiled on the phone itself. On a computer with **Android Studio, JDK 21+ and Android SDK 37.2**:

```sh
npm install
npm run cap:sync          # builds dist/ and copies web assets into android/
cd android && ./gradlew assembleDebug
```

The debug APK appears at `android/app/build/outputs/apk/debug/app-debug.apk`. The Capacitor app ID is `my.edu.kssm.english` (configured in `capacitor.config.ts`), and the Android native project is committed under `android/`.

## Notes & sources

- Content is summarised from **DSKP KSSM Bahasa Inggeris Tingkatan 1–5** (Bahagian Pembangunan Kurikulum, KPM) and the CEFR curriculum target levels, plus general SPM 1119 paper structure. It is a study companion, **not** an official MOE textbook; always confirm exam specifications with your school or MPM.
- Official KSSM portal: <https://bpk.moe.gov.my/kurikulum/kssm/kssm-tingkatan-4-dan-5>
- Regenerate PNG launcher icons with `npm run icons`.
