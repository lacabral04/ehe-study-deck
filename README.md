# EHE study deck

Flashcards, multiple-choice practice and timed mock exams for EC-Council's Ethical Hacking Essentials (exam 112-52). The bank has 224 questions across all 12 modules, each with an explanation.

**Open it:** https://lacabral04.github.io/ehe-study-deck/

- **Flashcards:** question and A–D choices on the front; answer and explanation on the back. Mark each card "Again" or "Got it" (swipe on phones).
- **Practice:** untimed multiple choice with instant feedback. Filter by module or by your weak spots.
- **Mock exam:** 25, 50 or 75 random questions with 40, 80 or 120 minutes. The A–D order is shuffled each time. Pass mark is 70%, and results show a score per module and a review of every miss.

Progress is saved in your own browser only.

Unofficial study aid, not affiliated with or endorsed by EC-Council.

## Editing questions

Questions live in `src/data.js`. After editing, rebuild the single-file page:

```
node src/build.js
```

The build checks every question (4 unique choices, a valid answer, a module, an explanation, no duplicates) and writes `index.html`.
