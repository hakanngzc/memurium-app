# Memurium V0.7.27 — 2026-12-03

- Added one independent full KPSS GY–GK exam (120 new original items, 130 minutes, 30/30/27/18/9/6). New factual items with unresolved direct official evidence remain explicitly marked: 38. 8 existing item-level audits, 35 individual editorial difficulty reviews, 12 worked lesson cards, 6 new lab missions. Corrected V0.7.26 congress reference to actual MEB textbook page. No teacher or empirical validation.
- Foksi uses the latest retained attempt of up to three different exams in active profile, excludes other profiles and completed exams, and ranks remaining exams by matched weakness topics. No persistence migration. 3022 questions, 553 cards, 42 exams (13 full), 21 labs, 151 pending evidence, 59 provisional difficulty. Mock-DOM V8 regression and evidence ledger passed. New filesystem CI/APK and physical Android not yet verified. Main unchanged.

## Executed V8 regression

```json
{
  "checks": 11397,
  "questions": 3022,
  "pairs": 4564731,
  "flags": [],
  "exact": 0,
  "topics": 103,
  "cards": 553,
  "fullExams": 13,
  "exams": 42,
  "provisionalDifficulty": 59,
  "difficultyCounts": {
    "Kolay": 1656,
    "Orta": 1210,
    "Zor": 156
  }
}
```

V0.7.23 regression checks: 21
V0.7.23 regression checks: 45
V0.7.23 regression checks: 30
V0.7.23 regression checks: 324
V0.7.25 regression checks: 189
V0.7.25 difficulty checks: 41
V0.7.26 regression checks: 164
V0.7.27 regression checks: 222
V0.7.27 lab checks: 13
Legacy evidence ledger passed. Filesystem build and CI pending; no physical device or teacher review.
