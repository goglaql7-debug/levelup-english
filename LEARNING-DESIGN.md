# LEVELUP ENGLISH — learning design

## Product patterns reviewed

| Product | Pattern | How it informs this MVP |
|---|---|---|
| Duolingo | Communication goals, short practice units and integrated skills | Lessons target a real situation and end with a learner output. |
| Busuu | Topic-based CEFR-aligned paths and written/spoken practice | Lessons are grouped A0–B2 and cover everyday, study and work situations. |
| British Council LearnEnglish | Clear CEFR progression and separate skill practice | Level map plus listening, vocabulary, reading, writing and speaking indicators. |
| Babbel | Contextual dialogue, phrases and guided review | Each lesson teaches a reusable lexical chunk, examples and a short dialogue. |
| ELSA Speak | Focused pronunciation practice and feedback | Browser speech text is compared to the target, with limitations labelled clearly. It is not presented as phonetic scoring. |
| Anki / spaced review | Retrieve first, then schedule another retrieval | Flashcards ask the learner to recall the meaning before revealing it, then schedule 1/3/7 days. |

The interface and course content are original; the products above inform learning patterns, not copied screens or lesson text.

## Five-step lesson cycle

1. **Listening and comprehension:** English speech at 0.75× or 1×, followed by a comprehension choice.
2. **Phrase learning:** a contextual chunk, Uzbek meaning, usage note, two examples, a blank task and a word-order task.
3. **Micro-reading:** a short dialogue or passage; word buttons expose a glossary/context hint and speech synthesis.
4. **Guided writing:** a real-life prompt, minimum word count, keyword coverage and side-by-side comparison with a model.
5. **Speaking:** browser recognition compares the transcript with a target phrase, colours matched/missed words and reports a text-match percentage. A self-check fallback is available. Neither option measures pronunciation quality or fluency.

Each completed step awards score-based XP. A lesson result averages all five steps. The next lesson opens when the previous one is complete with at least 70%. A learner can turn on all lessons for free navigation. Reading completion and fallback speaking are learner-confirmed, so scores are practice indicators rather than independent proficiency results.

## Starter curriculum

There are 30 authored starter lessons: A0 (8), A1 (8), A2 (5), B1 (5), B2 (4). They cover introductions, requests, cafés, routines, shopping, travel, health, opinions, work experience, problem solving, balanced discussion and negotiation. Lessons are stored in `curriculum.js` as data, not hard-coded interface markup, and the editor can add or change lessons locally.

## Progress and persistence

- Daily goal: one/two lessons or 15/30 minutes.
- Streak: consecutive local calendar days with learning or review activity.
- XP: awarded for lesson steps; score upgrades award only the difference, not the full XP again.
- Vocabulary: course chunks are added to review when their vocabulary step is completed. The learner grades recall as Hard 1 day, Good 3 days, Easy 7 days. Only due cards are queued.
- Persistence: localStorage only. JSON export/import is the portable backup. There is no account or sync.

## Known constraints and next work

- Browser voices vary by device. Recognition is optional, permission-gated and may rely on browser-vendor speech services over the network.
- A recognised transcript is not phoneme-level pronunciation assessment. A small offline glossary is not a general-purpose dictionary.
- Add listening distractors at sentence level, refine keyword matching with feedback the learner can act on, and review all examples with a language teacher before treating this as a complete CEFR syllabus.
- A protected admin role, progress sync, diagnostics, licensed audio/video and any AI service require a backend and a separate privacy/security design.
