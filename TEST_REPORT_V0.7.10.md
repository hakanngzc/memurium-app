# Memurium V0.7.10 — 2026-12-03

- Full-mock subject analysis uses the oldest retained attempt for each distinct full exam in the current profile, excludes repeated attempts and mini/branch exams, aggregates correct/wrong/blank and net. Ranks by normalized gap from full net (1 per blank, 1.25 per wrong); explicitly discloses the 20-record history cap and that difficulty is not equated. Read-only, no new persisted fields.
- Preserved 2,154 questions, 103 topics, 467 cards, 29 exams (8 full), 21 labs, 2,497 appointment records; 84 pending answer audits, 295 provisional difficulty labels unchanged.
- 8798 V8 mock-DOM assertions, 2318781 lexical comparisons, 0 threshold flags. The filesystem build, legacy external ledger, real browser, Android and CI/APK were not run in this turn. Main unchanged.
