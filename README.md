# LEVELUP ENGLISH

**Learn English. Speak in Real Life. Level Up.**

Local-first English learning web app for Uzbek-speaking beginners. Uses HTML, CSS, vanilla JavaScript, browser storage and Web Speech APIs. No backend, account, paid API or build step.

## Learning path included

The starter curriculum contains **30 editable lessons**: A0 (8), A1 (8), A2 (5), B1 (5), B2 (4). Lessons focus on everyday communication and work/study situations. Each lesson follows five steps:

1. Listen to an English phrase at 0.75× or 1×, then answer a comprehension question.
2. Learn a phrase in context, see two examples, complete a blank and arrange words into a sentence.
3. Read a short dialogue; click a word for a contextual Uzbek hint and browser pronunciation.
4. Write a response; the app checks minimum length and lesson keywords and compares it with a model.
5. Speak the target phrase. If browser speech recognition works, the app compares recognised words with the target; otherwise use the self-check option.

Each step awards XP when marked complete. Lesson completion averages the five step scores; the next lesson opens at 70% or above. “Barcha darslarni ochish” disables the sequence gate. Daily goals support one or two lessons or 15/30 minutes. Streaks and progress are saved locally.

## Vocabulary review

Completing a lesson’s phrase-building step adds its phrase to the flashcard review queue. Personal phrases can also be added (up to 10 per day). After revealing the meaning and example, choose **Qiyin (1 kun)**, **Yaxshi (3 kun)** or **Oson (7 kun)**. Only items due today appear in the review queue.

## Add, edit and move lessons

Use **Darslarni boshqarish** to create, edit or delete lessons without changing code. The editor covers lesson text, quiz answers, examples, writing keywords, speaking target and sentence-building data. Export the browser data as JSON before moving it to another browser/device; then import the backup there.

## Run on Windows 11

1. Extract the ZIP into a folder.
2. If Python is installed, double-click `START-WINDOWS.bat`.
3. Open `http://127.0.0.1:8765`. Keep the command window open while using the local server.
4. The public GitHub Pages version works online without keeping the laptop awake. Local progress stays in that browser profile.

## Browser support and honest limits

- `speechSynthesis` depends on voices installed by the browser/OS. The voice menu requests US or UK English; actual voice availability varies.
- Microphone speech recognition is optional, requires permission, a supported browser and a secure context (HTTPS or localhost). It may send audio to the browser vendor's recognition service.
- The displayed speaking percentage is a comparison of recognised words, not phoneme, accent, fluency or CEFR assessment. Speech-to-text can be inaccurate. Self-check is self-reported.
- Word lookup is an offline starter glossary plus lesson context. It is not a complete dictionary.
- Data lives in `localStorage`: it does not sync across devices or recover after browser data is cleared. JSON backup is the portable copy. The admin editor is not password protected; do not put sensitive/private content in it.
- This is an MVP curriculum, not a guarantee of fluency or a complete CEFR certification course. No AI tutor, video library, accounts or cross-device sync are included.

## Project files

- `index.html` — lesson dashboard, editor and lesson experience.
- `curriculum.js` — editable default lesson data.
- `app.js` — progress, scoring, speech controls, editor and local backup.
- `style.css` — responsive interface and lesson states.
- `vocabulary.html`, `vocabulary.js`, `vocabulary.css` — flashcards and review schedule.
- `LEARNING-DESIGN.md` — product analysis and lesson architecture.
