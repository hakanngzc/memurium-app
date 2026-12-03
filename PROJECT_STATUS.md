# Memurium V0.7.30 — 2026-12-04

- Temel işlemler, problemler ve geometri/sayma için 12'şer soruluk üç matematik odak denemesi eklendi. 36 özgün sorunun tamamı beş seçenekli, çözümlü ve bağımsız hesapla denetlendi.
- 37 tarih ve 15 coğrafya sorusunun cevabı, 20 resmî belge veya sayfayla soru düzeyinde karşılaştırıldı. Bekleyen resmî dayanak sayısı 143'ten 91'e düştü.
- Foksi açılışı 2,48 saniye sürüyor. Atla düğmesi klavye ve dokunmayla çalışıyor. Azaltılmış hareket tercihinde açılış doğrudan ilgili ekrana geçiyor.
- Bilgi kartı durumu kaydedilemezse önceki değer ve açık kart korunuyor. Çevrimdışı derleme denetimi karşılaştırma dosyasını geçici dizinde üretiyor.
- 3.172 soru, 50 deneme (13 tam), 103 konu, 573 kart. Bağımlılıksız çevrimdışı denetim, resmî kaynak kayıt denetimi ve yeni Foksi/kart regresyonları geçti.
- Fiziksel Android cihaz ve öğretmen incelemesi yapılmadı. Mobil ekran görünümü tarayıcıda doğrulanmadı.

# Memurium V0.7.29 — 2026-12-03

- Three focused 18-question branch exams (history: national struggle, geography: climate and human geography, citizenship: constitutional law). 54 new five-option questions and 12 worked lesson cards. Item-level MEB HTML and AYM indexed constitutional evidence; some questions are inferences. Full AYM page could not be retrieved directly. Eight old evidence reviews, 20 individual editorial difficulty reviews. No teacher review or calibration.
- Foksi adds normalized net-loss topic ordering, sample-size caveat, direct lesson/practice links and profile isolation. No storage schema change.
- 3136 questions, 573 cards, 47 exams (13 full), 21 labs, 2,497 appointments. 143 pending evidence, 39 provisional difficulty. 11700 core mock-DOM checks and 119 new checks passed, 4915680 lexical pairs, no threshold warnings. Full filesystem rebuild, complete regression/ledger, fresh CI/APK and physical Android not yet verified. V0.7.28 HTML and APK CI succeeded. Main unchanged.

# Memurium V0.7.28 — 2026-12-03

- Added two independent branch exams, 30 mathematics and 30 Turkish questions (40 and 35 minutes), five options, solutions and existing official topic references. Eight worked lessons/cards. No new external factual evidence audit; 151 pending source records and 59 provisional difficulty labels unchanged. Difficulty estimates remain editorial. No teacher validation.
- 3082 questions, 561 cards, 44 exams (13 full), 21 labs, 2,497 appointment records. 11547 existing mock-DOM checks plus 112 new checks passed; 4747821 lexical comparisons, no threshold warnings or exact normalized duplicates. Full filesystem build, remaining CI/ledger suite, APK and physical Android not verified in this session. Main unchanged.

# Memurium V0.7.27 — 2026-12-03

- Added one independent full KPSS GY–GK exam (120 new original items, 130 minutes, 30/30/27/18/9/6). New factual items with unresolved direct official evidence remain explicitly marked: 38. 8 existing item-level audits, 35 individual editorial difficulty reviews, 12 worked lesson cards, 6 new lab missions. Corrected V0.7.26 congress reference to actual MEB textbook page. No teacher or empirical validation.
- Foksi uses the latest retained attempt of up to three different exams in active profile, excludes other profiles and completed exams, and ranks remaining exams by matched weakness topics. No persistence migration. 3022 questions, 553 cards, 42 exams (13 full), 21 labs, 151 pending evidence, 59 provisional difficulty. Mock-DOM V8 regression and evidence ledger passed. New filesystem CI/APK and physical Android not yet verified. Main unchanged.

# Memurium V0.7.26 — 2026-12-03

- Added two independent 30-question mathematics and Turkish branch exams, 60 original five-option questions, 12 worked lessons/cards. 9 existing official MEB item-level evidence reviews and 4 calculation reviews; 134 → 121 pending. 35 individual editorial difficulty reviews; 129 → 94 provisional. No teacher or empirical validation.
- 2902 questions, 541 cards, 41 exams (12 full), 21 labs. V8 mock-DOM regression and legacy evidence ledger passed. New filesystem CI and physical Android not yet verified. V0.7.25 offline HTML and APK workflows passed. Main unchanged.


- Follow-up: 40 existing difficulty estimates reviewed with individual reasoning; provisional labels 169 → 129. No empirical learner calibration claimed. Offline shell and generated HTML title updated to V0.7.25. New targeted difficulty checks: 41; full JS regression and evidence ledger passed.
# Memurium V0.7.25 — 2026-12-03

- Four new independent branch exams (30 mathematics, 30 Turkish, 18 history and 18 geography), 96 new questions with explanations. History and geography are focused reinforcement, not whole-syllabus simulations. Official MEB item-level reference on all 36 new factual items; 32 existing item-level audits; remaining answer evidence 134. No new pending evidence. New difficulty classifications are editorial estimates, not empirical calibration.
- Exam catalogue now shows filtered question totals, recorded results, combined duration, and a next exam matching recent weaknesses where possible. No new stored schema. Record limit 20/profile explicitly disclosed.
- 2842 questions, 529 cards, 39 exams (12 full), 21 labs. 189 new targeted checks. Full JS and evidence-ledger regression passed. V0.7.24 offline HTML and APK workflows passed. New CI/APK, real device and teacher testing not yet verified. Main unchanged.

# Memurium V0.7.24 — 2026-12-03

- Deneme 11 ve 12 içindeki 27 sorunun doğru cevabı ve açıklaması MEB ve AYM kaynaklarıyla madde düzeyinde karşılaştırıldı. Kaynaklar konu ekranına eklendi. Açık cevap denetimi 193 → 166. Öğretmen incelemesi açık.
- Tam uygulamanın tarayıcı başlığındaki eski sürüm düzeltildi. 2.746 soru ve 12 tam deneme. V0.7.23 HTML ve Android test APK derlemeleri başarılı.


- CI follow-up: fixed a missing closing parenthesis in the source-audit ledger assertion. Full verifier syntax and legacy audit ledger checked in V8 before re-triggering CI; no question or HTML changes.
# Memurium V0.7.23 — 2026-12-03

- Two new independent full GY–GK mocks 11 and 12, 240 new questions, 120 each and 130 minutes each. No reused question IDs; exact subject distribution 30/30/27/18/9/6. 60 maths answers independently checked (including symbolic cases); 8 constitutional answers supported by official AYM indexed text, two general culture calculations checked by author; 110 new factual answers still require item-level official source audit. Existing topic references retained, no teacher review or empirical calibration. General culture coverage remains restricted to existing heritage/electricity topics.
- 2746 questions, 529 cards, 35 exams (12 full), 21 labs. 324 targeted assertions, full JS regression passed. Pending answer evidence 193, provisional difficulty unchanged at 169. V0.7.22 HTML CI succeeded; new filesystem CI/APK and physical Android not verified. Main unchanged.

# Memurium V0.7.22 — 2026-12-03

- 12 new original Turkish practice questions and 4 general culture questions based on the MEB geography heritage table; 4 worked lessons/cards. Two earlier history answers audited against retrieved official MEB HTML sources. Pending answer evidence 83; provisional difficulty 169 unchanged. No answer changes or calibrated difficulty claims.
- Foksi daily route uses recent mock priorities after due-review precedence, retaining existing time, question, and quota limits. New reason text explains matching lesson and quiz recommendations. No storage migration.
- 2506 questions, 529 cards, 33 exams, 21 labs. 30 targeted mock-DOM assertions passed, previous JS regression passed. V0.7.21 HTML and Android CI succeeded. New filesystem CI/APK, physical Android and teacher validation not yet verified. Main unchanged.

# Memurium V0.7.21 — 2026-12-03

- 12 new independently recalculated original maths practice questions in digits, sequences, angles and quadrilaterals; 6 worked lessons/cards; 7 earlier history answers audited using retrieved official MEB HTML sources. No prior answer positions changed. Pending answer evidence 85; provisional difficulty 169 unchanged. New difficulty labels are editorial, not calibrated.
- Six new tasks across the discount, probability and equation labs; mission totals are dynamic, existing task IDs retained and profile-local completion deduplicated.
- 2490 questions, 525 cards, 33 exams, 21 labs. 45 targeted new mock-DOM assertions passed, previous JS regression passed. V0.7.20 HTML and Android workflows succeeded. New filesystem CI/APK, physical Android and teacher review not verified. Main unchanged.

# Memurium V0.7.20 — 2026-12-03

- Comparable exam cohorts by type, exact subject distribution and duration; first retained attempt per exam for deltas, repeat sessions labeled; negative/zero net supported.
- Rolling 7-day versus previous 7-day report for profile-local unique practice, lessons, exam sessions, lab tasks and separate focus time. Daily question chart, accuracy change in percentage points, no simulated records or new persisted schema.
- Foksi lab route prioritizes untried tools matching latest exam weak topics. Responsive CSS, no external assets or dependencies. Existing source/difficulty audits unchanged; no new educational facts or questions.
- 21 new targeted V8 mock-DOM assertions passed. 2478 questions, 519 cards, 33 exams, 21 labs. V0.7.19 HTML/Android CI succeeded. New filesystem build, full CI, actual device and teacher validation not yet verified. Main unchanged.

# Memurium V0.7.15 — 2026-12-03

- 17 citizenship answers reviewed against indexed official AYM constitutional text and decision excerpts; full text page inaccessible during retrieval. 105 → 88 pending. 19 previous difficulty tags individually reviewed (253 → 234 provisional), 4 worked lessons/cards. No new questions or answer changes; no teacher review or difficulty calibration.
- Topic report starts only due practice/exam review items for that topic and active profile, at most 20. Failed review save rolls back stage, due date, attempt count, selection metadata; session retains answer and permits retry. No schema migration. Automatic review-sync persistence unchanged.
- 2,328 questions, 103 topics, 491 cards, 31 exams (9 full), 21 labs, 2,497 appointments. 9547 V8 mock-DOM assertions, 2708628 lexical comparisons, 0 threshold warnings/exact duplicates; legacy ledger passed. V0.7.14 HTML and Android workflows succeeded. Current filesystem build, fresh CI/APK and physical Android/real browser not verified. Main unchanged.

# Memurium V0.7.14 — 2026-12-03

- 13 earlier factual exam answers audited against four retrieved official MEB HTML textbook/learning pages (some answers are inferences from the stated principles); open answer evidence 118 → 105. 24 previous difficulty tags individually reviewed (277 → 253 provisional). Six worked micro-lessons/cards with source links. No new questions, answer changes, teacher review or difficulty calibration.
- Full-mock subject analysis now links to the existing topic report filtered by subject; the report uses all study records and is explicitly distinguished from the independent full-mock summary. Read-only, no new storage schema.
- 2,328 questions (853 practice, 1,403 exam, 72 interactive), 103 topics, 487 cards, 31 exams (9 full), 21 labs, 2,497 appointments. 9491 V8 mock-DOM assertions, 2708628 lexical comparisons, 0 threshold warnings/exact duplicates; legacy ledger passed. V0.7.13 HTML and Android workflows succeeded. This turn's full filesystem build, fresh CI/APK and physical Android/real browser not verified. Main unchanged.

# Memurium V0.7.13 — 2026-12-03

- Ninth independent full GY-GK mock: 120 original items, 130 minutes, 30 Turkish, 30 mathematics, 27 history, 18 geography, 9 citizenship, 6 general culture. All 30 mathematics answers independently recalculated. 15 new factual items checked against retrieved MEB HTML, KTB list or official AYM indexed text (full constitutional page unavailable); 45 new items await answer-level source audit. Earlier 73 pending unchanged; 118 total. 277 provisional difficulty labels unchanged; editorial, not calibrated. No existing answers changed. No expert review.
- 2,328 questions (853 practice, 1,403 exam, 72 interactive), 103 topics, 481 cards, 31 exams (9 full), 21 labs, 2,497 appointments.
- 9436 V8 mock-DOM assertions, 2708628 lexical comparisons, 0 threshold warnings/exact duplicates; legacy ledger passed. V0.7.12 HTML CI succeeded; Android build running at initial check. Real browser/device, full filesystem build, fresh CI/APK not verified. Main unchanged.

# Memurium V0.7.12 — 2026-12-03

- 30 new original Turkish branch-exam questions (40 minutes; editorial timing); 6 worked lessons/cards; 11 old exam answers audited against retrieved MEB and Ministry of Foreign Affairs HTML sources. Open answer audits 84 → 73. No new provisional labels; 277 remain. No teacher review or empirical difficulty calibration.
- 2,208 questions (853 practice, 1,283 exam, 72 interactive), 103 topics, 481 cards, 30 exams (8 full), 21 labs, 2,497 appointments. Previous question identities and answer positions preserved. Ninth full mock deferred.
- 9053 V8 mock-DOM assertions, 2436528 lexical comparisons, 0 threshold warnings/exact duplicates; legacy ledger passed. V0.7.11 HTML CI succeeded; Android CI was still running when checked. This turn's full filesystem build, fresh CI/APK and physical Android/real browser not verified. Main unchanged.

# Memurium V0.7.11 — 2026-12-03

- 24 original five-option mathematics practice questions with independently recalculated numerical answers; 8 worked micro-lessons/cards; 18 existing exam difficulty labels individually reviewed (295 → 277 provisional). Difficulty estimates editorial, not empirically calibrated. Existing official curriculum links reused; no new external answer audit or teacher review claimed.
- 2,178 questions (853 practice, 1,253 exam, 72 interactive), 103 topics, 475 cards, 29 exams (8 full), 21 labs, 2,497 appointments. 84 pending source checks unchanged. All old identities and answer positions preserved.
- 8922 V8 mock-DOM assertions, 2370753 lexical comparisons, 0 threshold warnings/exact duplicates; legacy audit ledger passed. V0.7.10 GitHub HTML and Android test APK workflows succeeded. This turn's full filesystem build, fresh CI/APK and physical Android/real browser not verified. Main unchanged.

# Memurium V0.7.10 — 2026-12-03

- Full-mock subject analysis uses the oldest retained attempt for each distinct full exam in the current profile, excludes repeated attempts and mini/branch exams, aggregates correct/wrong/blank and net. Ranks by normalized gap from full net (1 per blank, 1.25 per wrong); explicitly discloses the 20-record history cap and that difficulty is not equated. Read-only, no new persisted fields.
- Preserved 2,154 questions, 103 topics, 467 cards, 29 exams (8 full), 21 labs, 2,497 appointment records; 84 pending answer audits, 295 provisional difficulty labels unchanged.
- 8798 V8 mock-DOM assertions, 2318781 lexical comparisons, 0 threshold flags. The filesystem build, legacy external ledger, real browser, Android and CI/APK were not run in this turn. Main unchanged.

# Memurium V0.7.9 — 2026-12-03

- 25 previous exam answers audited using retrieved MEB HTML textbook pages and official AYM indexed excerpts (full constitutional page unavailable); pending 109 → 84. MEB pages cover agriculture, industry, sectors, migration and Küçük Kaynarca. Some answers are inferences from the cited principles, not verbatim statements. Ambiguous software-support sector item full051096 remains pending. 24 difficulty tags reviewed with individual notes (319 → 295 provisional). No old answer or identity changed. Eight worked micro-lessons/cards with official sources added. Editorial estimates, not calibrated difficulty or teacher review.
- 2,154 questions (829 practice, 1,253 exam, 72 interactive), 103 topics, 467 cards, 29 exams (8 full), 21 labs, 2,497 appointments. 8787 V8 mock-DOM assertions, 2318781 lexical comparisons, zero threshold flags/exact duplicates; legacy ledger passed. No new lab or UI change in this release. Real browser/device, full filesystem build and new CI/APK not yet verified. Main unchanged.

# Memurium V0.7.8 — 2026-12-02

- Eighth independent GY–GK full mock: 120 original items, 130 min, Turkish 30, mathematics 30, history 27, geography 18, citizenship 9, general culture 6. Separate mathematics and logic checks. 21 new factual answers linked to retrieved official MEB/KTB pages or AYM indexed evidence; 39 new items still topic-reference-only, 70 prior pending items unchanged. AYM full page unavailable. 24 old difficulty tags individually reviewed (343 → 319); editorial, not empirical calibration. No existing answers changed.
- 2,154 questions (829 practice, 1,253 exam, 72 interactive), 103 topics, 459 cards, 29 exams (8 full), 21 labs, 2,497 appointment records. 8720 V8 mock-DOM assertions, 2318781 lexical comparisons, zero threshold flags/exact duplicates; legacy ledger passed. Lexical screening is not semantic originality proof. V0.7.7 HTML CI passed, Android build in progress at initial check. V0.7.8 physical device, real browser, filesystem build and fresh CI/APK unverified. Main unchanged.

# Memurium V0.7.7 — 2026-12-02

- 30 independently authored five-option mathematics practice questions, including data interpretation, fractional reasoning, multi-step rates, geometry, and counting. Numerical answers checked separately. Ten new worked lesson steps/cards. Existing official topic references retained; difficulty estimates editorial, not empirical calibration.
- Ten prior factual exam answers checked against seven retrieved official MEB HTML textbook pages (military reforms, Tanzimat, constitutional monarchy, Küçük Kaynarca, alluvial soil, steppe and drainage basins). 80 → 70 pending answer-level source checks; existing question IDs and answers unchanged. 343 provisional difficulty labels unchanged.
- 2,034 questions (829 practice, 1,133 exam, 72 interactive), 103 topics, 459 cards, 28 exams (7 full), 21 labs, 2,497 appointment records. 8313 V8 mock-DOM assertions; 2067561 lexical comparisons, zero threshold flags and exact duplicates; legacy audit ledger passed. Lexical screening is not semantic originality proof. V0.7.6 HTML and Android CI succeeded; no downloadable artifact verified. V0.7.7 real browser/device, filesystem build and new CI/APK not yet verified. Main unchanged.

# Memurium V0.7.6 — 2026-12-02

- Exam result review: maximum 10 question cards per page; combined answer-status and subject filters, bounded page navigation, original question numbers, reset on different result, empty state. Existing topic route and blank-question recovery preserved.
- Same-exam comparison against the previous strictly earlier current-profile attempt: total and subject net deltas; repeat-exposure caveat. Read-only, no storage schema changes. Existing 2,004 questions, 103 topics, 449 cards, 28 exams (7 full), 21 labs, 2,497 appointment records preserved. 80 source checks and 343 provisional difficulty labels unchanged.
- 8171 V8 mock-DOM assertions; 2007006 lexical pairs, zero threshold flags/exact duplicates. Full filesystem build, legacy ledger file comparison, physical browser/device and fresh APK unverified in this run. Main unchanged.

# Memurium V0.7.5 — 2026-12-02

- Seventh independent 120-item GY–GK full mock, 130 minutes, 30 Turkish, 30 mathematics, 27 history, 18 geography, 9 citizenship and 6 general culture. All 30 math answers independently recalculated. 24 new factual items linked to supporting retrieved official MEB/KTB pages or AYM indexed excerpts; 36 new factual items have official topic references but await answer-level audit. AYM full page inaccessible. 44 older pending items unchanged; 80 total pending. Editorial difficulty, not expert calibration.
- 2,004 questions (799 practice, 1,133 exam, 72 interactive), 103 topics, 449 cards, 28 exams (7 full), 21 labs, 2,497 appointment records. 8154 V8 mock-DOM assertions, 2007006 lexical comparisons, zero threshold warnings and exact normalized duplicates; legacy audit ledger passed. Lexical similarity test is not semantic originality clearance. V0.7.4 CI HTML and Android build succeeded; no artifact returned. V0.7.5 physical device/real browser and filesystem CI/APK pending. Main unchanged.

# Memurium V0.7.4 — 2026-12-02

- 42 original Turkish questions: 12 practice and 30-item, 40-minute independent branch mock. 12 worked lessons/cards. Existing MEB curriculum links retained; original passages and language reasoning, no claim of independent teacher review.
- Eight legacy answers checked against retrieved MEB HTML pages (Millî Mücadele, TBMM, vakıf), pending 52 → 44. 21 mathematics difficulty tags individually reviewed (364 → 343 provisional). Editorial estimates, not empirical calibration. IDs and correct options preserved.
- 1884 questions (799 practice, 1013 exam, 72 interactive), 103 topics, 449 cards, 27 exams (6 full), 21 labs, 2,497 appointment records. 7771 V8 mock-DOM assertions; 1773786 lexical comparisons, zero threshold warnings and exact normalized duplicates; legacy audit ledger passed. Lexical test does not establish semantic uniqueness. V0.7.3 offline HTML CI success; APK packaging still running when checked, no downloadable artifact. V0.7.4 real browser/device, filesystem build and CI/APK unverified. Main unchanged.

# Memurium V0.7.3 — 2026-12-02

- 54 original mathematics questions: 24 practice and a 30-question, 40-minute mixed branch exam. All 54 numeric answers checked by separate calculations. 12 worked micro-lessons and cards. New items use existing official topic links; original questions, not copied MEB questions. Editorial difficulty labels are not calibrated.
- 19 older answers checked against retrieved MEB HTML pages; 52 pending (was 71). 36 legacy mathematics difficulty estimates reviewed with individual notes; 364 provisional labels remain. Existing IDs and answer positions preserved.
- 1842 questions (787 practice, 983 exam, 72 interactive), 103 topics, 437 cards, 26 exams (6 full), 21 labs, 2,497 appointment records. 7585 V8 mock-DOM assertions, 1695561 lexical pairs, zero threshold warnings or exact normalized duplicates; legacy audit ledger passed. Lexical screening is not semantic uniqueness proof. V0.7.2 GitHub HTML integrity and Android test APK workflows succeeded; no downloadable APK artifact returned. V0.7.3 real browser/device, full filesystem build and CI/APK pending. Main unchanged.

# Memurium V0.7.2 — 2026-12-02

- Topic report with 7/30-day/all-time periods, subject filter, attention/unmeasured/completed/all filters and 12-item pagination. Separate first bank and interactive records, repeated exam encounters, net, ready reviews and lifetime new-question availability. Current profile only. Direct lesson and quota-limited fresh test actions. No mastery or score prediction; no storage schema changes.
- Existing 1,788 questions, 103 topics, 425 cards, 25 exams (6 full), 21 labs and 2,497 appointment records preserved. 71 pending source checks and 400 provisional difficulty labels unchanged.
- 7283 V8 mock-DOM assertions passed, 1597578 lexical pairs,  lexical flags. Real browser/Android, Node filesystem build, external audit ledger and new CI/APK not verified in this run. Main unchanged.

# Memurium V0.7.1 — 2026-12-02

- 26 previous exam questions audited against retrieved MEB HTML pages; explicit answer evidence and direct official links added. 97 → 71 open source checks. 24 legacy math question difficulty estimates reviewed by required operation count/concepts with individual notes, 424 → 400 provisional tags; editorial estimates, not calibrated difficulty or teacher review. No question IDs or correct answers changed. Six worked lessons/cards expanded.
- Personal progress center: 7/30-day/all-time filters, first bank attempts and first interactive attempts tracked separately, exam encounters and net (repeats included), all-time lessons, current due reviews. Current profile only. Dashboard access. No score prediction. 1,788 questions, 103 topics, 425 cards, 25 exams (6 full), 21 labs, 2,497 appointment records.
- 7268 V8 mock-DOM assertions; 1597578 lexical pairs, zero threshold warnings or exact duplicates; legacy ledger checks passed. Real browser, Android, full Node filesystem build, new CI/APK not verified. Main unchanged.

# Memurium V0.7.0 — 2026-12-02

- Local daily study route integrated into coach and dashboard. Uses current profile, remaining daily study/question/topic targets, shared daily 50-new-question quota, first-attempt and exam records, due reviews, declared weak subjects, and partial lessons. Review-first, then unfinished lesson, then fresh quiz; estimated 1 min/review, 5–10 min/lesson, 2 min/question, caps five review and ten new questions per tour. No AI service or score prediction, no additional storage schema. Estimates are editorial; review time does not add to tracked study minutes. Existing timer, manual checklist, weekly report preserved.
- 12 original Turkish practice questions and six worked micro-lessons/cards. Existing topic references retained; no fresh external fact audit. 1,788 questions (763 practice, 953 exam, 72 interactive), 103 topics, 419 cards, 25 exams (6 full), 21 labs, 2,497 appointment records. 97 legacy source checks and 424 provisional difficulty tags remain.
- 7200 V8 mock-DOM assertions, 1597578 lexical comparisons, zero threshold flags and exact duplicates; legacy audit ledger checks passed. Actual mobile rendering, full Node filesystem build, CI and APK not verified. Main unchanged.

# Memurium V0.6.9 — 2026-12-02

- Four new humanities labs: sentence analysis, political reform chronology, climate factors and constitutional rights. Sixteen tasks; single/multiple/ordered card selection, explanatory feedback and direct official source links. Correct-only profile-isolated progress, failed-save rollback and duplicate prevention; existing 17 labs retained (21 total).
- 12 original interactive exercises and eight worked micro-lessons/cards. MEB HTML pages and MGM climate page retrieved; AYM constitutional provisions checked using indexed official excerpts (full page access failed). No new legacy audit closures. 1,776 questions (751 practice, 953 exam, 72 interactive), 103 topics, 413 cards, 25 exams (6 full), 2,497 appointment records. 97 pending legacy source checks and 424 provisional difficulty labels remain.
- 7142 V8 mock-DOM assertions, 1576200 lexical comparisons, zero threshold warnings and exact duplicates, legacy ledger checks passed. Real mobile rendering, Node filesystem build and APK/CI not verified. Main unchanged.

# Memurium V0.6.8 — 2026-12-02

- Three new math laboratories: target discount price, target probability using colored balls, and equation balance (symbolic for signed values). Nine validated tasks, independent per-profile completion, no quiz quota/XP side effects, duplicate prevention, live slider results, lab subject filters. Existing 14 labs retained (17 total).
- Twelve original interactive exercises (three of each format) and six worked micro-lessons/cards. Existing official topic references retained; no new external factual audit. 1,764 questions (751 practice, 953 exam, 60 interactive), 103 topics, 405 cards, 25 exams (6 full), 2,497 appointment records. 97 pending source checks and 424 provisional difficulty labels remain.
- 6979 V8 mock-DOM assertions, 1554966 lexical comparisons, zero threshold warnings and exact duplicates, legacy ledger checks passed. Real mobile rendering, Node filesystem build and APK/CI not verified. Main unchanged.

# Memurium V0.6.7 — 2026-12-02

- Opt-in blank-exam recovery from saved current-profile results; deduplicated, existing repeat plans and exam scores unchanged. Uses existing backup schema, null blank marker and failed-write rollback. Review notebook with ready/future/all filters, subject filter, 12-row pagination; ready queue cap 20. No automatic enrollment of old blanks.
- 16 original mathematics questions and six worked micro-lessons/cards; existing official topic links, independent arithmetic checks. 1,752 questions (751 practice, 953 exam, 48 interactive), 103 topics, 399 cards, 25 exams (6 full), 14 labs, 2,497 appointment records. 97 pending source checks, 424 provisional difficulty tags unchanged.
- 6416 V8 mock-DOM assertions, 1533876 lexical comparisons, no threshold warnings or exact duplicates; legacy ledger checks passed. Real browser/Android, Node filesystem build and new CI/APK unverified. Main unchanged.

# Memurium V0.6.6 — 2026-12-02

- Preserves concurrent V0.6.5 (12 practice questions, 6 cards, full exam trend, optical continuity). Sixth independent GY–GK full mock: 120 original questions, 130 min; Turkish 30, mathematics 30, history 27, geography 18, citizenship 9, general culture 6. All 30 math answers recomputed; GK answers linked to official MEB, AYM and KTB sources (AYM full page inaccessible; indexed provisions and official decisions used). 14 legacy factual items given explicit answer evidence, 111 → 97 pending; eight new worked micro-lessons/cards.
- Search by title/type/subject with combined type/status filters, without replacing input; retained scroll/focus on choice actions; V0.6.5 trend and optical continuity preserved. Explicit exam deadline continues while away. Backup metadata updated; existing IDs and progress retained.
- 1,736 questions (735 practice, 953 exam, 48 interactive), 103 topics, 393 cards, 25 exams (6 full), 14 labs, 2,497 appointment records. 6341 JavaScript V8 mock-DOM assertions, 1505980 lexical comparisons, no threshold warnings or exact duplicates. 424 provisional difficulty tags remain; lexical screen does not establish semantic uniqueness. Expert review, real browser/device testing, new CI/APK pending. Main unchanged.

# Memurium V0.6.5 — 2026-12-02

- Full exam trend: latest five 120-item attempts per profile; net change, GY/GK deltas, negative net bars, empty and single-result states. Branch and mini exams excluded. Reattempts included; difficulty not equated. Optical sheet stays open during navigation of the same exam. No persistence schema change.
- 12 original math practice questions, six worked micro-lessons/cards. 1,616 questions (735 practice, 833 exam, 48 interactive), 103 topics, 385 cards, 24 exams (5 full), 14 labs, 2,497 appointments. Existing official topic links used; arithmetic independently checked. 111 pending source items, 424 provisional difficulty tags remain.
- 5945 V8 mock-DOM assertions, 1304920 lexical comparisons, 0 threshold flags and zero exact duplicates; separate legacy audit ledger checks passed. Real browser/Android, deterministic Node file-system build and new CI/APK pending. Main unchanged.

# Memurium V0.6.4 — 2026-12-02

- Mobile UI redesign: compact daily goals, one prominent study action, Foksi retained, unverified countdown removed; six course cards, collapsible units, condensed topic cards; step index, notes, expandable solved example and mistake, sticky reading navigation; exam type/status filters and collapsible optical/history panels. Backup metadata updated. Responsive CSS; mock markup/state tests only, not physical rendering.
- 50 original questions (30 independent math branch items, 40 minutes; 20 Turkish practice); 8 micro-lessons/cards. 1,604 questions (723 practice, 833 exam, 48 interactive), 103 topics, 379 cards, 24 exams (5 full), 14 labs, 2,497 appointment records. Sixth full mock deferred. Existing official topic links retained. No new external fact audits; 111 pending legacy items and 424 provisional difficulty tags remain.
- 5892 V8 mock-DOM assertions, 1,285,606 lexical comparisons, zero threshold flags or exact duplicates. Device/browser rendering, APK and CI not verified. Main unchanged.

# Memurium V0.6.3 — 2026-12-02

- Five new curriculum modules (3 civics, 1 geography, 1 mathematics), 20 new worked micro-lessons, 6 deeper existing lessons/cards, 40 new practice items, 24 independent civics branch questions (25 minutes), 12 interactive questions. 1,554 questions (703 practice, 803 exam, 48 interactive), 103 active topics, 371 cards, 23 exams (5 full), 14 labs, 2,497 appointment records. 103 is the internal topic-count milestone, not complete official curriculum coverage. The sixth full mock is not delivered.
- 11 prior factual exam questions audited against MEB, Eti Maden and AYM official evidence; pending legacy factual exam items 122 → 111. AYM full page access failed; indexed excerpts from AYM and existing constitutional references were used. New difficulty labels editorial; 424 provisional labels remain. New source status is not independent expert review.
- 5717 V8 mock-DOM assertions, 1206681 lexical comparisons, 0 threshold warnings and zero exact normalized duplicates. One near-duplicate decimal question was rewritten as a capacity-ratio scenario. Physical Android, fresh APK and CI not yet verified. Main unchanged.

# Memurium V0.6.2 — 2026-12-02

- Eight new curriculum topics, 24 original micro-lessons/cards, 48 new five-choice practice items, 16 interactive items (four each type), three exploratory labs. 1,478 questions (663 practice, 779 exam, 36 interactive), 98 topics, 345 cards, 22 exams (5 full), 14 labs and 2,497 appointment records.
- Five previous exam answers checked using official AYM indexed text and decision; full constitutional page retrieval failed. Legacy pending items 127 → 122. New constitutional items reference m.1,4,11; maths/linguistic questions use original examples with MEB topic references. 424 provisional difficulty tags remain. No empirical calibration or expert review.
- 5508 V8 assertions including 1091503 lexical comparisons, 0 threshold warnings, zero exact duplicates. Lab mathematical invariants and mock markup/persistence tested; no real mobile browser/CI/APK verification. Main unchanged.

# Memurium V0.6.1 — 2026-12-02

- Fifth independently authored full 120-item GY–GK mock (30 Turkish, 30 math, 27 history, 18 geography, 9 citizenship, 6 general culture), 130 minutes, original IDs; 1,414 questions, 90 topics, 321 cards, 22 exams (5 full), 2,497 appointment records.
- 12 worked micro-lessons and flashcards. 8 new factual answers associated with retrieved official source pages; 51 new fact questions remain topic-reference-only. Existing 76 pending items preserved (total 127); AYM full page fetch unsuccessful, no new citizenship item marked verified. Original language items editorial, not external fact audits. 424 provisional difficulty tags unchanged; new difficulty estimates editorial.
- 3289 V8 mock-DOM assertions, 998991 lexical comparisons, 0 threshold warnings, 0 exact normalized duplicate prompts; 31 arithmetic checks. Lexical warnings are not semantic similarity clearance. No physical-device or CI/APK confirmation. Main unchanged.

# Memurium V0.6.0 — 2026-12-02

- 80 original new questions, 2 new independent branch exams, 16 worked lesson/card additions; 1,294 questions, 90 topics, 309 cards, 21 exams (4 full), 2,497 real appointment records.
- Adaptive first exam analytics, profile isolation, due review priority and fallback when first topic group exhausts. Existing identifiers and source ledger preserved.
- 2984 V8 mock-DOM assertions and 836571 lexical comparisons; 50 independently recalculated mathematics answers. 76 old source evidence items and 424 provisional difficulty estimates remain. Full HTML source updated; CI/device verification pending.

# Memurium V0.5.6 — 2026-12-02

- Tam çevrimdışı uygulama. 90 konu, 284 mikro ders ve hazır kart, 1.200 soru, 19 deneme, 2.497 atama kaydı.
- Sekiz matematik konusunda yeni çözümlü uygulama adımı. Genel aramadan ders, ünite ve adım başlığıyla konuya geçiş. Ders adımı cihazda profil ve konu bazında saklanır. Konu tamamlanınca işaret temizlenir.
- V0.5.3 denetim defteri üzerine 22 yeni MEB madde dayanağı eklendi. Daha önce denetlenmiş beş kaydın uygulama etiketi düzeltildi. Kalan 99 kimlik birebir eşleşiyor. Ayrıntılı dayanak kaydı 1.101/1.200. Bu sürümün kayıtları src/update056.js içindedir.
- İşlem ve model kurma gereksinimi tek tek incelenen 38 matematik sorusuna editoryal zorluk verildi. 441 geçici etiket kaldı. Gerçek aday verisiyle kalibrasyon açık.
- Test: node build.cjs ve node tests/release056.cjs index.html. Veri bütünlüğü, deneme bağlantıları, kaynak defteri, arama, kartlar, kayıt yenileme ve profil ayrımı geçti. Fiziksel Android, APK ve tam tarayıcı etkileşimi doğrulanmadı.

# Memurium V0.5.5 — 2026-12-02
- Ders ekranında Türkçe harf duyarsız konu/ünite/özet araması, tamamlanan/tamamlanmayan filtreleri, ders ilerleme çubuğu ve konu başına çözülmüş soru sayısı. Arama ve filtreler oturum içi; ders değişince sıfırlanır.
- Soru bankası 90 düğme yerine 6 açılır ders grubu. Hızlı karma öğrenmede dengeli ders/konu seçimi; geçersiz, tekrar eden ve çözülmüş kimliklerin yeniden seçimi engellendi. Anlık cevap sonrası fazladan kontrol düğmesi kaldırıldı.
- Kaynak ekranındaki eski 42 sayısı düzeltildi; V0.5.3 kayıt defterindeki 1079/1200 ayrıntılı dayanak ve 121 açık kayıt açıkça belirtilir. Bu sürüm yeni kaynak teyidi yapmadı; çalışma zamanı etiketleriyle defter tam eşleşmiyor.
- 22 yeni V8 mantık/render kontrolü, 1877 önceki veri kontrolü başarılı. 719400 çift karşılaştırması, 0 eşik üstü sözcük benzerliği uyarısı. Tam HTML yeniden okunup dört değiştirilen modül içerik eşleşmesi doğrulandı. Gerçek mobil tarayıcı, Android APK ve bu sürümün tam CI derlemesi doğrulanmadı.
- 1200 soru, 90 konu, 276 mikro ders/kart, 19 deneme (4 tam), 2497 atama kaydı korunur. 479 geçici zorluk etiketi açık.
- Tam HTML blob 6f95b2f5267c23c8e8ba7edd7529c98a7e190a1a, commit 77bc2b6ada3cee96c491f8cef8cd74d625df4fd8. Yerel raw.githubusercontent.com DNS tekrar başarısız; tam dosya sohbet eki yok. Tam sürüm sabit GitHub linki verilir. Repo özel, main değişmedi. Demo oluşturulmadı.

---
# Memurium V0.5.4 — 2026-12-02
- Tam HTML teslimatı kullanıcı tarafından kalıcı şart olarak belirtildi ve MASTER_PROMPT.md güncellendi. Demo dosyası tam sürüm yerine geçmez.
- 6 matematik konusu (sayma, permütasyon, kombinasyon, olasılık, istatistik, çokgen) için 18 mevcut anlatım ve örnek çözümü geliştirildi, 6 yeni anlatım/örnek eklendi. 276 mikro ders ve 276 bilgi kartı. MEB OGM konu referansları kaydedildi; permütasyon ve kombinasyon ek referansı içindekiler sayfasıdır, ayrıntılı editoryal kaynak teyidi devam eder.
- Ders gezinme, ilerleme ve bitirme mantığı 3 sabit adım yerine gerçek adım sayısına göre çalışıyor. Altı konuyu 4 adım yaptık; eski üç adımlı akışlar korunuyor. 4 adım seçimi geçici editoryal tasarımdır.
- 98 yeni mantık/render kontrolü ve 1877 mevcut veri/puan/benzerlik kontrolü V8 sahte DOM üzerinde başarılı. 719400 sözcük benzerliği karşılaştırmasında eşik üstü uyarı yok. Gerçek tarayıcı, Android ve tam kaynak CI derlemesi bu sürümde teyit edilmedi.
- 1200 soru, 90 konu, 19 deneme (4 tam), 2497 atama kaydı korunuyor; 121 kaynak denetimi ve 479 geçici zorluk etiketi açık.
- Tam HTML blob 6098443da3cda4cc74545ed8881c4c4d6402c0f6, commit a891b1f2bac2d65439755ca9535e41692d8c3648. GitHub bağlantısı çalışıyor. Yerel DNS ve eski Library ham dosya aktarımı başarısız. Depo özel bırakıldı. Tam HTML'nin sohbet eki olarak aktarımı yapılamadı; sabit GitHub raw indirme bağlantısı sunuldu. Demo oluşturulmadı.

---
# Memurium V0.5.3 — 2026-12-02
- Yanlış tekrar kuyruğu: oturum başına 20, gecikmiş tarih ve düşük seviye önceliği, eşitlikte deneme sayısı. Ders filtresi özet ile uyumlu. Oturum sonunda doğru/yanlış ve başarı oranı. Önceki yerel kayıt şeması, 1/3/7/14/30 günlük aralıklar korunur. Öncelik ve 20 sınırı editoryal seçimdir.
- 18 açık soru için cevap anahtarı ve TDK/MEB/AYM resmî kaynak dayanağı karşılaştırıldı. 139 → 121 açık. 1079/1200 defterde ayrıntılı dayanaklı; uzman incelemesi değil. AYM web sayfasının tam metin erişimi başarısız; indeks metni ve 2025 Temel Metinler PDF metni kullanıldı, ekran görüntüsü alınamadı. Eski ledger ve runtime etiket farkı tamamen giderilmedi.
- 1200 soru, 90 konu, 270 kart, 19 deneme (4 tam), 11 laboratuvar ve atama arşivi korunur.
- 36 V8 sahte DOM kontrolü başarılı: cevap anahtarı, kaynaklar, tekrar aralıkları, yanlış sonrası sıfırlama, kota, ders filtresi, hazır olmayan soru. Yeni tam kaynak CI/Android/APK henüz doğrulanmadı.
- Sohbete ayrı 17 soruluk HTML önizlemesi üretildi. Gerçek Chromium 390×844 set_content: 5 yanlışın deftere alınması, 5 doğru tekrar, özet, sonraki gün planı ve 0 JS hata doğrulandı. Bu bağımsız test dosyası tam uygulama değildir; gerçek Android ve kalıcı origin depolama testi yok.
- Tam HTML GitHub blob 54d99cca9e5599697d48509634074a49ca9b11b7. Yerel raw.githubusercontent.com DNS çözümlemesi tekrar başarısız. GitHub Actions artefakt kotası önceki çalışmada aşılmıştı; tam dosya sohbet eki olarak aktarılmadı. Main değişmedi.

---
# Memurium V0.5.2
- Karma soru seçimi artık dersler ve konular arasında dönüşümlü, grup içi sıralama karıştırılıyor. Mevcut konu/zorluk/kota filtreleri korunuyor. Bu seçim pedagojik adaptif zorluk değildir.
- V8 sahte DOM ile 9 yeni kontrol başarılı: 30 benzersiz soru, ilk 6 farklı ders, tek branşta konu çeşitliliği, filtre, boş havuz, sıfır kota, havuz tükenmesi. 581 klasik soru, toplam 1200 soru korunuyor.
- HTML GitHub üzerinden tekrar okunup doğrulandı: blob 2bfb23680043c6a7ff5b05032bf76a8924e6fe56.
- V0.5.1 Actions run 46920938181: Node deterministik kaynak derlemesi ve 1877 kontrol başarıyla çalıştı; arşiv üretildi ancak Actions artefakt depolama kotası aşıldığı için yükleme başarısız. Kullanılabilir artefakt yok. V0.5.2 tam CI henüz teyit edilmedi.
- Sohbet teslimatı için 17 gerçek banka sorusuyla bağımsız V0.5.2 karma test HTML önizlemesi oluşturuldu; 390x844 Chromium set_content ortamında öğrenme, klasik test ve sonuç ekranı geçti. file:// yerel açılış ortam politikasıyla engellendi. Önizleme tam uygulama değil; tam HTML GitHub index.html. Fiziksel Android, APK, 139 kaynak teyidi ve uzman kalibrasyonu açık.

---
# Memurium V0.5.1 — 2026-12-02
## İçerik ve kalite
- 1.200 soru (+165), 90 konu (+6), 270 kart (+18), 19 deneme (4 tam, 15 mini/branş), 11 mevcut laboratuvar, 2.497 atama kaydı.
- 45 yeni klasik çalışma sorusu, 120 bağımsız deneme sorusu. Altı konu: sayma, permütasyon, kombinasyon, olasılık, ortalama/ortanca/açıklık, çokgenler. Konu kapsamı editoryal; tam KPSS müfredatı iddiası yok.
- Dördüncü tam deneme 120 soru, 130 dk, 30 Türkçe/30 matematik/27 tarih/18 coğrafya/9 vatandaşlık/6 genel kültür. Özgün editoryal sınav; ÖSYM sınavı veya gerçek puanı değildir.
- 12 soru yeniden düzenlendi; eski soru kimlikleri ve doğru seçenek konumları korunmuştur. Soru metinleri değiştiği için eski oturumlarda metin birebir aynı kalmaz; tarihsel soru arşivleme henüz yok.
- 719.400 soru çifti: Türkçe normalizasyonu, pasaj+kök, Jaccard >=0.75, en az 5 benzersiz sözcük. Son taramada 0 uyarı, 0 birebir normalize tekrar. Anlamsal özgünlük, çeldirici kalitesi ve pedagojik geçerlik ölçülmedi.
- 479 eksik zorluk etiketi geçici heuristikle dolduruldu; gerçek kullanıcı verisi/uzman kalibrasyonu yok. Son dağılım 653 kolay, 396 orta, 151 zor. Yeni konular ve deneme seviyeleri editoryal tahmindir. Denge ve ayrıntılı zorluk değerlendirmesi açık.
- 27 maddeye yeni resmî dayanak; önceki 93 açık maddeden 14 kapandı, 79 kaldı. Yeni sorulardan 60 konu referansı düzeyinde; toplam 139 açık. 1061/1200 defterde madde düzeyinde işaretlenmiş, uzman onayı değil. Uygulama sourceStatus alanında 144 topic-reference kaydı; eski rapor ile çalışma zamanı etiketi arasında 5 fark açık. AYM ana sayfanın tam metni açılamadı; erişilebilen resmi indeks metinleri ve karar alıntıları kullanıldı.
## Test
- Son HTML'nin script'i V8 işlev ortamında sahte DOM/depolama ile yürütüldü: 1877 başarılı yapısal ve mantıksal kontrol. 19 denemede tam doğru, boş, yanlış; 4 tam denemede karma 97 net ve bölüm puanı. Soru seçenekleri, konu referansları, 1200 benzersiz ID, 90 kaynak kaydı, 270 kart, 2497 kadro kontrol edildi.
- GitHub'dan yeniden okunan HTML blob bae7403b8d2103fcf24ba369c3e8b9c1014388d6; extension051.js, exam051.js ve review051.js içerikleri HTML içinde birebir eşleşti.
- tools/offline-verify.cjs Node standard-library test ve deterministik derleme karşılaştırması için eklendi. V8'de aynı veri/mantık testi yürütüldü; Node üzerinde tam dosya sistemi derlemesi, önceki tüm test paketi, gerçek Chromium ve Android testleri yürütülmedi.
- .github/workflows/offline-html.yml eklendi; GitHub Actions çalıştırması henüz görülmedi, artefakt oluştuğu doğrulanmadı. Yerelde Node 22 ve Chromium bulunuyor ancak repo dosyaları yerel diske indirilemedi. Android SDK/Gradle doğrulanmadı; APK üretilmedi.
## DNS ve teslimat
- Yerel github.com çözümlemesi başarısız; yetkili GitHub bağlantısından kaynak ve HTML aktarımları doğrulandı. DNS_OFFLINE_POLICY.md ve MASTER_PROMPT.md güncellendi. İşletim sistemi DNS ayarları değişmedi, gelecekte ağ hatası olmayacağı garanti değildir.
- Main dalı değiştirilmedi, production yayını yapılmadı.

---

## V0.4.4 — 2026-12-02 · Kaynak denetimi ve soru kalitesi

- Soru bankası 667, 68 konu, 204 kart, 16 deneme, 8 laboratuvar ve 2.497 gerçek atama kaydı korunur. Yeni soru eklenmedi.
- 108 açık sorudan 66'sı MEB'in kural ve örnekleri, TDK yazım kuralları ve Dışişleri Bakanlığının tarihsel açıklamasıyla yeniden değerlendirildi. 42 soru yalnız konu referansı düzeyinde kaldı. Uzman incelemesi yapılmadı.
- Denetlenen soruların kaynak bağlantıları uygulama verisinde güncellendi; ilgili konu kaynaklarına eklendi. Tam denemenin full043017 soru kökü, yalnızca ilk harf yerine yazımın tamamını değerlendirecek biçimde netleştirildi. Önceki soru kimlikleri ve kullanıcı ilerleme şeması korunur.
- MEB kaynaklarının PDF sayfaları ve HTML ders materyalleri kullanıldı. Kaynak eşlemesi özgün soru cevabının uzman onayı değildir.
- JS uyumluluk ortamında 667 benzersiz soru, 66 yeni kaynak kaydı, 68 konu kaydı, 204 kart, 16 deneme ve tam denemede 120 net doğrulandı. Gerçek tarayıcı, fiziksel Android ve APK testi yok.

---


## Tam deneme kullanılabilirlik ve kalite düzeltmesi

- GY/GK optik bölümleri, bölüm başı cevap sayacı, sonraki boş/işaretli soruya atlama, seçili soruda aria-current; tam deneme katalogda ilk sırada. GY ve GK netleri ayrı gösterilir. Kayıt şeması değiştirilmedi.
- 30 matematik anahtarı bağımsız hesaplarla karşılaştırıldı; 47a sorusunda rakam ve üç basamak koşulu açıklandı.
- Kültür ve Turizm Bakanlığı'nın Dünya Miras Listesi, Göbeklitepe ve geçici liste sayfalarından 5 genel kültür sorusuna doğrudan kaynak dayanağı işlendi. 108 soru yalnız konu referansı düzeyinde. Uzman incelemesi ve gerçek cihaz testi hâlâ açık.
- JavaScript uyumluluk kontrolü: 120 optik düğmesi, boş/işaretli kısayollar, 53,75 GY + 43,25 GK = 97 net, süre bitimi, mini deneme uyumluluğu; 30 matematik anahtarı doğrulandı.

## V0.4.3 — 2026-12-02

- 68 konu, 204 kart, 408 klasik + 20 interaktif + 239 deneme = 667 soru. 36 klasik, 8 interaktif ve 120 bağımsız tam deneme sorusu eklendi. 16 deneme, 8 laboratuvar. 2.497 gerçek atama kaydı korundu.
- İlk tam KPSS GY-GK denemesi: 120 soru, 130 dakika; 30 Türkçe, 30 matematik, 27 tarih, 18 coğrafya, 9 vatandaşlık, 6 genel kültür. Dağılım editoryal; ÖSYM sorusu ya da resmi puan değildir. 11 özgün okuma metni. Resmî süre kaynağı: https://www.osym.gov.tr/2026-kpss-ortaogretim-pazar-gunu-yapilacak
- Sınav oturumu, 120. soruya geçiş, işaretleme, kaydetme şeması, süre sonu ve net kontrolü (100 doğru, 12 yanlış, 8 boş = 97 net) JS uyumluluk katmanında doğrulandı. Tam doğru 120 net.
- MEB konu kaynakları ve AYM anayasa metni kullanıldı. Yeni deneme sorularında konu referansı, metin, hesap ve madde dayanağı ayrıştırıldı. Uzman incelemesi yapılmadı. Tam müfredat değil.
- Gerçek Chromium, Android ve APK testi yok. Tam regresyon henüz açık.

---

## V0.4.2 — 2026-12-02

- 62 konu, 186 mikro ders/kart, 372 klasik + 12 interaktif + 119 deneme = 503 soru. 9 yeni konu, 54 klasik ve 36 ayrı deneme sorusu. 15 mini/branş denemesi. Yeni denemeler 8/8/12/8 soruludur; süreler 12/12/18/12 dakika (editoryal seçim).
- Yeni İş ve havuz atölyesi: altı puanlanabilir görev, ilk deneme geri bildirimi ve profil bazlı tekil tamamlama kaydı. Banka sayısına eklenmez; 8 laboratuvar, toplam 26 görev.
- Önceki 11 Türkçe konu referansı açık tutuldu; 20 yeni dil bilgisi sorusu da uzman denetimi bekler. Konu kaynakları MEB; anayasa AYM m.75–89, 101, 104, 116. 13 kapsam başlığı kısmi. 2.497 gerçek kadro korunur.
- JavaScript sahte DOM/depolama ile çalıştırıldı; soru kimliği, seçenek, kaynak, kapsam, deneme netleri ve laboratuvar tekrar/yanlış/başarı kontrolü geçti. Gerçek Chromium, Android ve APK testi yok.

---

## V0.4.1 — 2026-12-02

- 53 konu, 159 mikro ders/kart, 318 klasik + 12 interaktif + 83 deneme = 413 soru. 7 yeni konu, 42 klasik ve 20 ayrı deneme sorusu. 11 mini deneme; yeni Türkçe 14 dakika ve matematik 16 dakika (editoryal süre seçimi).
- Yavuz, Kanuni, ovalar/platolar, cümlede anlam, sözel mantık, kümeler, köklü sayılar. Yedi görsel özet, 21 açılır kendini dene alıştırması. SVG Venn diyagramı özgün; harici asset yok. Alıştırmalar puanlanan yeni laboratuvar değildir.
- Eski 351 sorunun denetim durumu korunur. 11 yeni cümlede anlam sorusunun konu referansı mevcut; bağımsız dil uzmanı denetimi açık. 13 kapsam başlığı kısmi, tam müfredat değil. 2.497 kadro ve karar arşivi değişmedi.
- JavaScript sahte DOM/depolama ile çalıştırıldı; içerik, kaynak, görsel üretimi, deneme bağlantıları ve tam doğru neti kontrol edildi. Gerçek Chromium, fiziksel Android ve APK çalıştırılmadı.

---

## V0.4.0 — 2026-12-02

- 46 konu, 138 mikro ders/kart, 276 klasik + 12 interaktif + 63 deneme = 351 özgün soru. Altı konu, 36 klasik ve 12 bağımsız deneme sorusu; 9 mini deneme. Yeni tarih ve ekonomi mini sınavları 8'er dakika (editoryal seçim).
- Önceki 14 açık soruya TBMM, MEB, Tarım ve Orman Bakanlığı, TTK, VGM ve valilik referansları eklendi; eski 231 sorunun ilk kaynak/cevap incelemesi tamamlandı. Uzman incelemesi yok; referans eşlemesi uzman onayı değildir.
- 13 kapsam başlığı kısmen içerikli, 2.497 gerçek kadro ve karar dosyaları korunur. Tam müfredat veya tam KPSS denemesi değildir.
- HTML JavaScript sahte DOM/depolama ile yürütüldü; benzersiz kimlik, seçenek, konu, kaynak, kart, deneme bağlantısı kontrolleri başarılı. Tam Node/Chromium ve fiziksel Android testleri çalıştırılmadı.

---

## V0.3.9 — 2026-12-02

- 40 konu, 120 mikro ders/kart, 240 klasik + 12 interaktif + 51 deneme sorusu = 303. Altı konu, 36 özgün soru eklendi.
- Beş eski soru için cevap dayanağı yeniden karşılaştırıldı; 14 eski soru ayrıntılı teyit bekliyor. Uzman incelemesi yok. ETKB verileri 2025 üretimi ve Ekim 2026 kurulu gücü olarak ayrı işlenir.
- 13 kapsam başlığı kısmen içerikli; tam müfredat değil. 2.497 kadro ve karar dosyaları değişmedi.
- Derlenmiş HTML JavaScript sahte DOM/depolama ile çalıştırıldı; veri bütünlüğü kontrolü başarılı. Tam Node/Chromium regresyonu ve fiziksel Android/ APK çalıştırılmadı.

---

# Memurium — güncel durum

## V0.3.8 — 2026-12-02

- 34 konu, 102 mikro ders/kart, 204 klasik + 12 interaktif + 51 deneme sorusu = 267. 7 mini deneme, 7 laboratuvar, 2.497 gerçek kadro korunur.
- Genel kültür kategorisi; KTB resmî Dünya Miras Listesi kaynaklı altı soru. 13/13 ÖSYM kapsam başlığı kısmen içerikli, tam müfredat değil. TÜİK bülten sayfası tam açılamadı, nüfus rakamı eklenmedi.
- 30 eski soru MEB/MGM kaynaklarıyla karşılaştırıldı. 19 soru ayrıntılı teyit bekliyor. Uzman onayı yok. tools/question-audit-038.json.
- 602 Node VM + 278 Chromium + 4 sentetik PDF = 884 başarılı kontrol. Android ve gerçek origin depolama açık; yeni asset yok. 781 karar ve atama arşivi korunur.
- Sırada kalan 19 soru teyidi ve kapsam derinleştirme.

---

# Memurium — güncel durum

## V0.3.7 — 2026-12-02

- 33 konu, 99 mikro ders/kart; 198 klasik + 12 interaktif + 51 deneme sorusu = 261. 7 deneme ve 7 laboratuvar, 2.497 gerçek kadro ve 781 onaylı karar korunur.
- Hukuk başlangıcı ve çağdaş tarih alanlarına resmî MEB, AYM, Dışişleri kaynaklı içerik. 12/13 kapsam başlığında kısmi içerik. 49 soru ayrıntılı kaynak teyidi bekliyor; uzman onayı yok.
- 593 Node VM + 269 Chromium + 4 sentetik PDF = 866 başarılı kontrol. Fiziksel Android ve gerçek origin depolama açık. Kaynakça ayrı ekranda. Yeni harici asset yok.
- Sırada genel kültür ve kalan soru teyidi.

---

# Memurium — güncel durum

## V0.3.6 — 2026-12-02

- 31 konu, 93 mikro ders/kart; 186 klasik, 12 interaktif, 51 deneme sorusu = 249. Nüfus/göç, ekonomik sektörler ve idarenin kuruluşu eklendi; MEB ve Anayasa kaynakları.
- 13 resmî kapsam başlığının 10'u kısmen içerikli; çağdaş tarih, hukuk başlangıcı ve genel kültür henüz boş. Tam müfredat iddiası yok.
- 24 önceki tarih sorusunun cevap dayanağı MEB, TBMM ve AYM ile tekrar incelendi. AYM tam sayfası açılamadı; ilgili resmî arama metinleri kullanıldı. Yeni 18 soru ile 42 resmî cevap referansı; 93 hesap, 22 TDK, 17 okuma metni, 75 ayrıntılı teyit bekliyor. Uzman denetimi yok. Kaynaklardaki tarih yazım hataları raporlandı. tools/question-audit-036.json.
- 553 Node VM + 258 Chromium DOM/tıklama + 4 sentetik PDF = 815 başarılı kontrol. Android ve gerçek depolama testleri açık. Yeni harici asset yok. 2.497 atama kaydı, 781 onaylı karar ve önceki veri kaynakları korundu.
- Sırada V0.3.7: eksik hukuk başlangıcı ve çağdaş tarih alanlarına resmî kaynaklı içerik; kalan soruların doğrulaması ve genel kültür altyapısı.

---

# Memurium — güncel durum

## V0.3.5 — 2026-12-02

- 28 konu, 84 mikro ders, 231 soru (168 klasik + 12 interaktif + 51 deneme), 84 hazır kart, 7 deneme, 7 laboratuvar, 2.497 gerçek kadro. İçerik sayıları değişmedi.
- ÖSYM 2026 Ön Lisans kılavuzu s.30 ve Lisans kılavuzu s.34 Tablo 1 görsel olarak doğrulandı; GY-GK kapsamı aynı. 13 alt başlık, 7 kısmi ve 6 boş alan. Mevcut 28 konu yerel kapsam ekranına bağlandı. Ünite önerileri resmî ayrıntılı müfredat değildir. Ortaöğretim ayrıntılı PDF erişim hatası; genel kapsam duyurusu mevcut.
- 231 soru kimliği yapısal denetim; 93 hesap/formül/tablo, 22 TDK kuralı, 17 özgün paragraf metni, 99 yalnız konu referansı. Bir tarih farkı sorusunda hesap kontrolü tarihler için ayrıca teyit gerektirir. ca04 ve ps03 kök, cl03 ve cl04 çeldirici düzeltmesi. Madde durumları tools/question-audit-035.json. Öğretmen/uzman onayı yok. Güncel anayasa metnini bu oturumda yeniden açma başarısız; eski metinle değiştirilmedi.
- 531 Node VM, 245 Chromium DOM ve 4 sentetik PDF kontrolü: 780 başarılı. Tam önceki Chromium paketi ilk derlemede geçti; son kapsam etiket ve bağlantı değişikliğinden sonra 11 yeni Chromium ve 129 yeni Node kontrolü tekrar geçti. localStorage mock, fiziksel Android/gerçek origin ve uzman incelemesi açık.
- 781 onaylı karar korunur, kaynaklar ayrı ekranda. Üretim yayını yok.

---

# Memurium — güncel durum

## V0.3.4 — 2026-12-02

- 28 konu, 84 mikro ders/kart, 231 özgün soru ve 2.497 gerçek kadro korunur.
- 28/28 konu resmî kaynak envanteri, 56 referans; 11 anlatım ifadesi düzeltildi. Geçmiş ve gelecek eğitim içeriğinde yalnız resmî kurum referansları. OFFICIAL_SOURCE_POLICY.md bağlayıcı. 781 onaylı cevap ve ana dal korunur.
- 402 Node VM + 234 Chromium + 4 sentetik PDF = 640/640. Kaynak kayıt denetimi bilimsel doğruluk garantisi değildir. 231 sorunun tek tek bağımsız doğrulaması, tam müfredat, genel kültürel/sosyoekonomik konular, uzman incelemesi ve gerçek Android testleri açık.
- Sonraki geliştirme: resmî kaynaklardan konu kapsamı matrisi ve madde bazında soru/cevap doğrulaması.

---

# Memurium — güncel durum

## V0.3.3 — 2026-12-02

- 28 konu, 84 mikro ders/örnek/kart, 168 klasik + 12 interaktif + 51 ayrı deneme sorusu = 231. Yeni 18 klasik ve 6 ayrı deneme sorusu; 7 mini deneme. Göktürkler/Uygurlar, Orhan Gazi ve gerçek ÖSYM verisiyle grafik/tablo okuma.
- TDV İslâm Ansiklopedisi ile yeni tarih bilgileri, TDK ve Atatürk Ansiklopedisi ile seçili önceki bilgiler karşılaştırıldı. Eski içeriklerin tüm iddiaları ayrı kaynaklarla yeniden teyit edilmiş değildir. Özgün alıştırma metinleri gerçek olay veya resmî ÖSYM sorusu olarak sunulmaz. Kaynaklar ve lisanslar merkezi sayfada; yeni harici asset yok.
- 2.497 gerçek kadro, 2025/1 ve 2026/1 arşivi ve nitelik sözlükleri aynen korundu. Yüklenen 20 PDF'nin SHA256 özeti eski manifestlerle yeniden karşılaştırıldı, 20/20 eşleşti. Yeni PDF ayrıştırması değil; veri modülleri değişmedi.
- 394/394 Node VM, 234/234 Chromium DOM, 4/4 sentetik PDF, toplam 632/632. Yeni 29 mantık + 12 tarayıcı kontrolü. 231 benzersiz soru kimliği; klasik/deneme köklerinde normalize birebir tekrar yok. Bu, anlamsal benzerlik veya uzman onayı anlamına gelmez. Yeni grafik cevapları bağımsız hesaplandı. Ayrıntı TEST_REPORT_V0.3.3.md ve tools/source-audit-033.json.
- Açık: tam müfredat, soru çeldiricilerinin ve tüm eski tarih/coğrafya/vatandaşlık iddialarının tek tek kaynak denetimi, zorluk kalibrasyonu, hazır görsel assetler, tam denemeler, gerçek Android ve origin depolama testleri, sunucu ve APK. 781 onaylı karar dosyası değişmedi. 8 dakikalık yeni mini deneme süresi geçici. HTML blob d3825d80972411c70813b2751884da1ff1262ddb.
- Sonraki öncelik: sistematik madde bazlı kaynak denetimi, eğitim kapsamı ve kaliteli görsel materyaller, daha uzun denemeler.

---

# Memurium — güncel durum

## V0.3.2 — 2026-12-02

- 25 konu, 75 mikro ders/örnek/kart, 150 klasik + 12 interaktif + 45 ayrı deneme sorusu = 207. 18 yeni klasik soru (6 uzun özgün paragraf) ve 20 ayrı deneme sorusu; 6 mini deneme (genel + 5 branş).
- Yeni konular: paragrafın yapısı ve anlatım, akarsular ve havzalar, temel hakların sınıflandırılması. Mevcut lisanslı 81 il geometrisi ders görselinde tekrar kullanıldı; örnek iller vurgulanır, gerçek havza/nehir çizgileri değildir. Özgün açık/kapalı havza ve hak sınıflandırması görselleri. Kaynaklar ayrı ekranda. Yeni harici asset indirilmedi.
- 365 Node VM + 222 Chromium DOM/tıklama + 4 sentetik PDF = 591 başarılı kontrol. Eski kontroller içerik genişlemesine göre güncellendi; yeni 42 mantık ve 11 tarayıcı kontrolü. Fiziksel Android, gerçek origin depolama, performans/yük ve uzman incelemesi açık.
- 2.497 gerçek kadro, 2025/1 ve 2026/1 dönem sözlükleri ve 781 karar arşivi değişmedi. Yeni deneme süresi 12 dakika geçici tercihtir; tam KPSS denemesi değildir. HTML blob e4f478d386b68a7db9a385489a8e017edd2e0ff2.
- V0.3.3: müfredat genişletme, tarih içerikleri ve grafik/tablolu soru tipleri, deneme kapsamının büyütülmesi.

---

# Memurium — güncel durum

## V0.3.1 — 2026-12-02

- 22 konu, 66 mikro ders/örnek/kart; 132 klasik, 12 interaktif, 25 ayrı deneme sorusu (toplam 169). 18 normal ve 10 deneme sorusu yeni. Paragrafta anlam, Mudanya ve Lozan, iklim tipleri ve yağış rejimi.
- 6 normal ve 5 deneme paragraf metni; öğrenme, klasik, deneme ve yanlış tekrar bağlamında ayrı okuma kartı. İki yeni 5 soruluk mini branş denemesi (Türkçe 8 dk, tarih 6 dk; geçici süre seçimi). Toplam 4 kısa deneme, tam sınav yok.
- 104 sıralı JavaScript kaynak modülü. 323/323 Node VM, 211/211 Chromium DOM, 4/4 sentetik PDF = 538/538 kontrol. Son konu adı değişikliği sonrası not defteri ve yeni mantık testi tekrar geçti. Depolama taklit; gerçek Android, performans ve sunucu testleri yok.
- 2.497 kadro, 81 il haritası, dönem sözlükleri ve merkezi Kaynaklar korunur. 781 onaylı cevap ve açık kararlar değişmedi. MEB, Atatürk Ansiklopedisi ve MGM kavram referansları; yeni üçüncü taraf görsel asset yok. Zorluklar editoryal tahmin; öğretmen incelemesi yok.
- Sıradaki öneri V0.3.2: coğrafya/vatandaşlık branş denemeleri, uzun paragraf setleri ve lisanslı eğitim görselleri.

---

# Memurium — güncel durum

## V0.3.0 — 2026-12-02

- 7 gerçek ÖSYM 2025/1 tercih/nitelik PDF, 68 sayfa, 1391/1391 kadro eşleşmesi. Kurum/unvan/il/teşkilat/kontenjan ve kodlar doğrulandı. 1181 dönem açıklaması, 935 öğrenim nitelik kodu alan/dal eşleşmesi, 259 kullanılan kod ve eksik açıklama yok. 2026/1 1106 kayıt ve 1187 açıklama korunur. Toplam 2497 kadro; dönem sözlükleri ayrı (14 metin farklılığı).
- İki dönemde mezuniyet/ek koşul kodu filtresi ve karşılaştırma; tercih provası yalnız 2026/1. ÖSYM başvuru veya tam uygunluk kontrolü değildir.
- 292 Node VM, 201 Chromium DOM/tıklama, 4 sentetik PDF = 497/497. Android/gerçek origin/performans testleri açık. Eğitim içerikleri ve harita korunur, bu sürümde yeni soru veya asset eklenmedi. 781 onaylı karar dosyaları korunur.
- Sırada eğitim içeriği, paragraf, yeni branş denemeleri; daha eski dönemler için kaynak belgeleri gerekir.

---

# Memurium — güncel durum

## V0.2.9 — 2026-12-02

- Kullanıcının 3 ÖSYM KPSS 2025/1 sonuç PDF'si, 36 sayfa, 1.391 kayıt: 175 ortaöğretim, 418 önlisans, 798 lisans. 2.673 kontenjan, 2.655 yerleşen, 18 boş. İki ayrı PDF okuyucu ile sayfa kodları karşılaştırıldı. Önceki 40 kayıt yerine tam sonuç; toplam 2.497 benzersiz dönem+kod, 4.756 kontenjan, 4.737 yerleşen. 2026/1 arşivi ve 1.187 nitelik açıklaması korunur.
- 69 JS modülü; yeni dönem il analizi ve geçmiş taban puan karşılaştırması. 2025/1 nitelikleri bilinmiyor, 2026/1 verisinden kopyalanmadı; tercih/karşılaştırma provası yalnız 2026/1. Dönem grafiği aynı kadronun birebir trendi değil.
- 288/288 Node VM, 200/200 Chromium ve 4/4 sentetik PDF, toplam 492/492. 36 gerçek PDF sayfasının bağımsız kod denetimi ayrıca tamamlandı. Android ve gerçek origin depolama testleri yok.
- Eğitim içerikleri değişmedi: 19 konu, 57 mikro ders/kart, 141 soru. Yeni asset yok. 781 onaylı cevap korunur.
- Sıradaki hedef: 2025/1 tercih tabloları/nitelik kılavuzları, paragraf ve tarih/coğrafya eğitim içeriği. Üretim yayını yok.

---

# Memurium — güncel durum

## V0.2.8 — 2026-12-02

- V0.2.7 aktarımı ayrı, hash doğrulanmış commit ile tamamlandı.
- 19 konu, 57 mikro ders/örnek, 114 klasik + 12 interaktif + 15 deneme = 141 soru, 57 kart. Çember/daire, hareket ve büyük harfler; özgün 18 soru, OpenStax ve TDK kaynakları merkezi kaynakçada. Zorluklar ve sıra editoryal prototip tercihidir.
- 280/280 VM + 195/195 Chromium (186 önceki ve 9 yeni; son tek soru metni değişikliğinden sonra yeni tarayıcı testi tekrar geçti) + 4/4 sentetik PDF = 479 kontrol. Gerçek origin mock; cihaz ve öğretmen testleri açık.
- 1.146 arşiv kaydı, 1.187 nitelik açıklaması, 81 il haritası, 781 onaylı cevap korunur. 2025/1 kısmi; yeni tarihî PDF ve hazır asset yok.
- Sonraki hedef: Türkçe paragraf, tarih ve coğrafya konu genişletmesi; branş denemeleri ve görsel materyaller; tarihî PDF paketi erişirse toplu doğrulama.

---

# Memurium — güncel durum

## V0.2.7 — 2026-12-02

- 81 il analizi, üç harita ölçütü, dönem ve unvan filtresi, ek nitelik kodu filtresi, şehir özeti ve kadrolara geçiş.
- 1.146 gerçek kadro: 2026/1 tam 1.106, 2025/1 lisans kısmi 40. Yeni tarihî kayıt yok; ham 2025/1 PDF indirme başarısız. Dönem grafiği grup minimumu, aynı kadronun trendi değil.
- 261 Node VM + 186 Chromium DOM + 4 sentetik PDF = 451/451. Gerçek depolama ve Android testleri açık.
- Önceden yarım kalan GitHub aktarımı V0.2.8 çalışması sırasında hash eşleşmesi doğrulanarak tamamlandı. 781 onaylı cevap korunur.

---

# Memurium — güncel durum

## V0.2.6 — 2026-12-02
- 29 anket ve 781 onaylı cevap korunuyor. Arşiv 1146, nitelik açıklaması 1187; eğitim içeriği değişmedi.
- Tercih Stüdyosu: 2026/1 mezuniyet alan/dal kodu eşleşmesi, kod araması, öğrenim filtresi; kişisel gerçek KPSS puanı ve geçmiş taban puan farkı, 30 sıralı tercih provası, üç kadro karşılaştırması; profile özel yerel kayıt.
- Alternatif öğrenim kodları OR; özel koşullar otomatik doğrulanmaz. Kodun kullanıcı tarafından doğrulanması gerekir. 2025/1 uygunluğu belirsiz, puansız kadro farkı gösterilmez. Geçmiş dönem simülasyonu; başvuru yapılmaz. 30/3 liste sınırı prototip tercihidir.
- 255 Node VM, 175 Chromium DOM/tıklama, 4 sentetik PDF; 434/434 yerel kontrol. Mock localStorage; gerçek Android ve origin kalıcılığı, kapsamlı performans/erişilebilirlik testleri açık.
- Açık: geçmiş dönem arşivleri, ek özel koşul metinleri, gerçek cihaz, üyelik/AI/ödeme, tam müfredat ve denemeler. Üretim yayını yok.

---

# Memurium — güncel durum

## V0.2.5 — 2026-12-02
- 29 anket ve 781 onaylı cevap korunuyor; karar arşivi değiştirilmedi.
- Kullanıcıdan alınan 10 ÖSYM PDF'nin 98 sayfası işlendi. 2026/1 tam dönem arşivi: 141 ortaöğretim, 410 önlisans, 555 lisans, toplam 1106 program; 2083 kontenjan, 2082 yerleşen, 1 boş. Sonuç ve tercih kod kümeleri birebir eşleşti. Tüm 1106 kaydın kodları mevcut, kullanılan 207 farklı kod açıklanıyor. 1187 ayrı nitelik açıklaması ve öğrenim alanı kod eşlemeleri. 40 eski 2025/1 lisans kaydı korunuyor, o dönem için şartlar doğrulanmadı. Toplam 1146 kayıt.
- Bağımsız ilk sütun kod sayımı, kota ve il/unvan denetimleri, tekillik, puan aralığı; boş kadro puanı null, filtre dışında. Nitelik metni ve özel koşul yönlendirmeleri dosyadan. İlçe/istihdam bilgisi, nitelik açıklaması araması. Kaynaklar ayrı ekranda.
- 244/244 Node VM, 163/163 Chromium, 4/4 sentetik PDF kontrolü; toplam 411/411. Gerçek 10 dosya aktarımı ayrıca doğrulandı. Mock localStorage; Android, gerçek origin, performans ve sunucu testleri açık. Eğitim içeriği değişmedi.
- Kaynak PDF'ler repoya konulmadı. Belge SHA256 ve sayfa sayımları manifestte. Tam dönem geçmiş verisi güncel ilan veya otomatik uygunluk değildir; özel koşul referansları için ek kılavuz gerekebilir.
- Sonraki: tercih listesi, kadro karşılaştırma ve bölüm/alan bazlı filtreleme; 2025/1 tamamlama. Üretim yayını yok.

---

# Memurium — güncel durum

## V0.2.4 — 2026-12-02

- 171 gerçek tarihî kadro: 55 ortaöğretim, 37 önlisans, 79 lisans (40 2025/1, 39 2026/1). 120 nitelik kodu eşleşmesi; 12 kısa kod açıklaması.
- 39 yeni lisans satırı 2026/1 sonuç PDF s.1'den elle aktarıldı; 35 lisans, 30 mevcut önlisans satırı tercih tablolarının ilk sayfalarından tam program koduyla eşleştirildi. Tam dönem arşivi veya tüm satırların bağımsız denetimi değil.
- Doğrudan HTTP ve dosya indirme yardımcısı başarısız; web görüntüleyicide resmî belgeler okunabilir. tools/import_osym.py yerel PDF tablo çıkarımı ve inceleme raporu üretir; otomatik yayınlamaz. Gerçek ÖSYM PDF ham dosyaları henüz alınmadı. Dört sentetik test geçti.
- 242 Node VM, 163 Chromium (mock localStorage), 4 sentetik PDF kontrolü; toplam 409. Android, gerçek origin, kapsamlı erişilebilirlik ve gerçek PDF uyumu açık.
- Tercih listesi, kadro karşılaştırma, tam kod rehberi ve yeni eğitim içeriği bu sürümde tamamlanmadı. 781 onaylı cevap korunur. Main değiştirilmez.

---

# Memurium — güncel durum

## V0.2.3 — 2026-12-02

- 29 anket, 781 onaylı cevap ve iki açık karar korunur.
- 29 JS modülü. Eğitim kapsamı korunur: 16 konu, 48 mikro ders ve örnek, 96 klasik banka + 12 interaktif + 15 deneme = 123 özgün soru, 48 hazır kart, 7 laboratuvar.
- Atanma rehberi: ÖSYM sonuç tablolarından elle aktarılan 132 tarihî kadro; 2026/1 ortaöğretim 55 ve önlisans 37, 2025/1 lisans 40. 55 ortaöğretim kaydının nitelik kodu grupları tercih tablosuyla eşleştirildi. Tam dönem arşivi değildir. Doğrudan PDF indirme DNS engeli ve 2026/1 lisans PDF erişim hatası nedeniyle diğer kayıtlar ve nitelikler açık.
- Kurum, il, unvan, dönem, nitelik kodu ve taban puan filtreleri; arama, sayfalama, kadro ayrıntısı, beş ondalık taban/tavan, kontenjan, profil bazlı favoriler. Merkezi Kaynaklar korunur. Mezuniyet uygunluğu ve atanma ihtimali hesaplanmaz.
- 241/241 Node VM ve 163/163 Chromium DOM/tıklama kontrolü, toplam 404/404. 9 yeni mantık ve 12 yeni tarayıcı kontrolü; dört viewport, koyu tema, profil izolasyonu. Mock localStorage; gerçek origin ve Android, performans ve sunucu testleri açık.
- Geçici kararlar: 12 kadro/sayfa, düşük puan varsayılan sıralaması, sınırlı tarihî arşiv. Yeni eğitim içeriği eklenmedi; gerçek üyelik ve ödeme, AI, bildirim, APK ve üretim kabul kapısı açık.
- V0.2.4 hedefi: atama arşivini büyütme, dönem ve nitelik açıklamalarını genişletme, tercih karşılaştırması, eğitim içeriğini artırma.

---

# Memurium — güncel durum

## V0.2.2 — 2026-12-02

- 29 anket, 781 onaylı cevap ve iki açık karar korunur.
- 27 JS modülü, 5 ders, 7 ünite, 16 konu, 48 mikro ders ve örnek, 96 klasik banka sorusu, 12 interaktif soru, 15 deneme sorusu (123 toplam), 48 hazır kart, 7 laboratuvar.
- Alan ve çevre konusu; 6 klasik soru ve 3 kart. Kaynak OpenStax 9.4 merkezi kaynakçada.
- İnteraktif doğru-yanlış, boşluk, eşleştirme ve sıralama; ders ve tür filtresi; profil bazlı kayıt ve tekrar. İlk çözümler ortak 50 soru kotası, XP ve hedef istatistiğine dahil. Tekrar XP/kota üretmez. Klasik ve deneme biçimi korunur.
- Geçici tercihler: tam doğru veya yanlış puanlama, seçim kutulu eşleştirme, dokunarak sıralama, boşluklarda tam eşleşme. İnteraktif tekrarlar ayrı kayıt, yanlış defterinden bağlantılı. Yarım oturum saklanmaz. Süre ve aralıklar cihaz saatine bağlı.
- 232/232 Node VM, 150/150 Chromium DOM/tıklama; toplam 382/382. Mock localStorage. Android, gerçek origin, sunucu, kapsamlı erişilebilirlik ve performans testleri açık.
- Merkezi kaynakça, 81 illi MIT haritası, sade tasarım korunur. Yeni harici asset eklenmedi. Üretim yayını yok.
- V0.2.3 önerisi: atanma rehberi, resmi veri aktarım temeli ve eğitim genişletme.

---

# Memurium — güncel durum

## V0.2.1 — 2026-12-02

- 29 anket, 781 onaylı cevap ve iki açık karar korundu; karar dosyaları değiştirilmedi. Hazır Türkiye haritası, MIT lisansı ve merkezi Kaynaklar politikası korunur.
- 25 JS modülü; 5 ders, 15 konu, 45 mikro ders ve çözümlü örnek, 90 normal özgün soru (30 kolay/30 orta/30 zor), 15 ayrı deneme sorusu, 45 hazır bilgi kartı. Yeni konu mutlak değer (OpenStax Prealgebra 2e, 3.1); 6 bağımsız cevap hesabı.
- Yanlış soru defteri: normal test ve deneme yanlışları, ders filtresi, açıklamalı tekrar, eski yanlışların taşınması, yeni deneme yanlışlarının arşivlenmesi. Doğru tekrar aralıkları 1/3/7/14/30 gün; yanlışta bir gün ve seviye sıfır. Boşlar dahil değil. İlk çözüm kota/XP/başarı kayıtları değişmez. Tekrar aralıkları, cihaz tarihine bağlı yerel taslak; pedagojik kalibrasyon ve sunucu doğrulaması yok.
- Yedi laboratuvarda 20 ayrı görev; doğru alıştırmalar veya iki keşif deneyinin kullanıcı onayı ile tamamlanma. Profil bazlı kayıt ve tekrar sayımını engelleme. İl keşifleri ve yarım oturum kaydedilmez. Laboratuvar sıfırlama regresyonu düzeltildi.
- 206/206 Node VM ve 137/137 Chromium DOM/tıklama; toplam 343/343. localStorage taklit, fiziksel Android/gerçek origin/performans/erişilebilirlik/sunucu testleri açık. Tam müfredat, 120 soruluk deneme, atama/üyelik/ödeme/AI/APK açık. Üretim yayını yok.
- Sıradaki hedef V0.2.2: ortak interaktif soru türleri ve içerik genişletme.

---

# Memurium — güncel durum

## V0.2.0 — 2026-12-02

- Kullanıcı talimatıyla harita ve kaynakça önceliklendirildi; 29 anket ve 781 onaylı cevap korunur.
- Ali Han Turkey-SVG-Map MIT lisanslı hazır assetinden 81 il; 22 JS modülü. Orijinal SVG blob 3fde749b4bcbd4969f4db82f1bd976e104ea7408; kübik eğriler örneklenip 1.1 SVG birimi toleransla sadeleştirildi ve tam koordinatlara yuvarlandı. Eğitim amaçlı; resmi sınır değildir. Deniz noktaları yaklaşık, küçük adalar ve detaylar genelleşebilir.
- Denizleri bulma ve il keşfi, il listesi, plaka, klavye seçimi, 1–3x yakınlaştırma ve sığdırma. Kaynaklar Profil altında; 14 konu kaynakları, laboratuvar kaynakları ve harita lisansının tam metni ayrı ekran. Ders ve laboratuvar satırlarından kaynak metinleri kaldırıldı; gerçek servis ve veri güvenliği uyarıları korunur. DESIGN_POLICY_V0.2.0.md ve ASSET_LICENSES.md.
- 14 konu, 42 mikro ders/örnek, 84 normal soru, 15 deneme sorusu, 42 kart, 7 laboratuvar korunur. Yeni soru ve konu eklenmedi.
- 186/186 Node VM ve 126/126 gerçek Chromium DOM/etkileşim, toplam 312/312. Gerçek origin localStorage mock; Android, performans ve kapsamlı erişilebilirlik açık.
- Geçici tercihler: vektör renkleri, zoom 1–3x, yaklaşık deniz konumları. Bölge/yer şekilleri, il sınavı, yanlış soru defteri, ortak interaktif soru motoru, aralıklı tekrar, laboratuvar ilerleme kaydı, gerçek hesap/ödeme/AI/atama ve APK açık. Üretim yayını yok.
- V0.2.1: yanlış soru defteri ve aralıklı tekrar temeli, içerik büyütme.

---

# Memurium — güncel durum

## V0.1.9 — 2026-12-02

- 29 anket, 781 onaylı cevap ve iki açık karar korundu; karar dosyaları değiştirilmedi.
- 19 JS modülü; 5 ders, 14 konu, 42 mikro ders ve örnek, 84 normal soru, 15 ayrı deneme sorusu, 42 hazır kart. EBOB/EKOK konusu ve 6 yeni özgün soru.
- 7 laboratuvar: önceki üç matematik aracı ile dört yeni araç (Türkiye haritası/4 deniz, tarih/4 kronoloji olayı, vatandaşlık/3 organ görevi, Türkçe/4 yazım alıştırması). Doğru-yanlış, boşluk, eşleştirme ve sıralama laboratuvarda; ortak soru motoruna taşınmadı. 15 yeni alıştırma soru bankası sayısına dahil değil.
- Natural Earth 1:110m kamu malı admin-0 genelleştirilmiş TUR geometrisi; il sınırları yok, deniz noktaları yaklaşık. Kaynaklar ve sınırlamalar TEST_REPORT_V0.1.9.md içinde.
- 178/178 Node VM ve 114/114 Chromium DOM/tıklama, toplam 292/292. localStorage mock. Fiziksel Android, gerçek origin, performans, kapsamlı erişilebilirlik ve sunucu testleri yapılmadı.
- Geçici kararlar: sabit alıştırma sırası, yaklaşık harita işaretleri, kongre başlangıç tarihleri, laboratuvar oturumu geçici bellekte; XP/kota etkisi yok. Tam müfredat, il/bölge haritası, ortak interaktif soru motoru, atama, gerçek üyelik/ödeme/AI ve APK açık. Üretim yayını yok.
- V0.2.0 önerilen hedef: ortak interaktif soru motoru ve laboratuvar içeriklerinin genişletilmesi, kayıt/tekrar altyapısı.

---

# Memurium — güncel durum

## V0.1.8 — 2026-12-02

- 29 anket, 781 onaylı cevap ve iki kararsız alan korunur. Karar arşivi değişmedi.
- 17 JavaScript modülü. Laboratuvar: sayı doğrusu, kesir atölyesi ve işlem sırası; üçü de ilgili dersle bağlantılı, anlık hesap ve görsel geri bildirim. Sayı doğrusu başlangıç/değişim -5..5, kesirler 0..1 ve payda 1..12, işlem sırası 3 sabit örnek. Deneyler geçici, XP/kota/konu tamamlanmasına etki etmez. Bunlar geçici geliştirme tercihleri.
- Bölünebilme ve asal sayılar konusu eklendi. 5 ders, 13 konu, 39 mikro ders ve örnek, 39 hazır kart, 78 soru bankası ve 15 bağımsız deneme sorusu. Kaynak OpenStax Prealgebra 2e 2.4. Öğretmen incelemesi ve zorluk kalibrasyonu yok.
- 166/166 Node VM (151 eski + 15 yeni) ve 102/102 Chromium DOM (88 eski + 14 yeni), toplam 268/268. Gerçek Chromium tıklaması/render; localStorage mock. 4 viewport laboratuvar yatay taşma yok. Fiziksel Android, gerçek depolama, sunucu, FPS/yük ve tam erişilebilirlik testi yapılmadı.
- Açık: diğer derslerin laboratuvarları, tam müfredat ve deneme, atama, gerçek üyelik/ödeme/AI, APK, nihai Foksi. Üretim yayını yok.
- V0.1.9: laboratuvarı diğer derslere genişletmek, eğitim içeriği ve soru çeşitlerini artırmak, sonraki aşamada doğrulanmış atama verisi altyapısı.

---

# Memurium — güncel durum

## V0.1.7 — 2026-12-02

- 29 anket, 781 onaylı cevap ve iki kararsız alan korunur. Karar arşivi değiştirilmedi.
- 15 JS modülü; 5 ders, 6 ünite, 12 konu, 36 mikro ders/örnek, 72 normal soru, 36 hazır kart ve 15 ayrı deneme sorusu (2 kısa deneme).
- Üslü sayılar ve işlem önceliği konusu; 6 yeni özgün soru (2 kolay, 2 orta, 2 zor), 3 mikro ders/örnek, 3 kart. OpenStax Prealgebra 2e, 2.1 kaynak doğrulaması.
- Yerel Koç: ayarlı Pomodoro, mola, serbest odak sayacı, duraklat/devam, otomatik bitiş ve manuel kayıt/silme. Tek aktif sayaç; profil ayrımı, günlük standart manuel görev listesi ve son 7 gün çalışma raporu. Eğitim süresi ile odak süresi toplanmaz; mola XP veya süre kazanımı oluşturmaz. AI sohbeti ve Premium kişisel rota bağlı değildir.
- Geçici kararlar: 5–60 dk odak, 1–15 dk mola, 120 dk serbest sayaç üst sınırı, profil başına 500 odak kaydı; kayıt bitiş gününe yazılır, cihaz saati kullanılır. Günlük manuel görevler XP veya eğitim ilerlemesi üretmez.
- 151/151 Node VM ve 88/88 Chromium DOM/tıklama, toplam 239/239. Eski testlerde yeni içerik adetleri güncellendi. 6 yeni aritmetik cevap bağımsız kontrol edildi. localStorage mock; hızlandırılmış saat. Fiziksel Android, gerçek origin kalıcılığı, kapsamlı erişilebilirlik, FPS/RAM, gerçek bildirim ve sunucu testleri yapılmadı.
- Açık: tam müfredat, tam deneme, laboratuvar, atanma, gerçek üyelik, AI, ödeme ve APK. Üretim yayını yok.
- V0.1.8 hedefi: eğitim laboratuvarı altyapısı, ilk etkileşimli matematik aracı ve içerik genişletme.

---

# Memurium — güncel durum

## V0.1.6 — 2026-12-02

- 29 anket, 781 onaylı cevap, iki kararsız karar korunur. 13 JS modülü; 5 ders, 11 konu, 33 mikro ders, 66 normal soru ve 33 hazır kart korunur. Yeni 15 bağımsız deneme sorusu ile toplam 81 soru.
- Genel mini deneme (10 soru, 12 dk, beş dersin her birinden iki soru) ve matematik branş denemesi (5 soru, 8 dk). Tam ÖSYM denemesi değildir. Süre cihaz saatine dayalı mutlak bitiş, duraklatma yok; çıkış/devam, optik, işaretleme, boş bırakma, bitiş onayı, zaman aşımı, ders analizi, yanlışların çözümü, net, geçmiş ve grafik. Profil başına son 20 sonuç; yeni profil oluşturma sırasında kayıtlar korunur.
- Geçici uygulama kararları: kısa denemeler tüm misafir profillerinde erişilebilir, deneme tekrarları mümkün, deneme soruları normal bankadan ayrıdır ve geçici olarak normal kota/XP tüketmez. Üretim Premium/ücretsiz yetkilendirmesi, tam deneme ve gerçek sınav puanı yok. Saat manipülasyonu ve eşzamanlı cihaz güvenliği çözülmedi.
- Önceki 165 ve yeni 39 kontrol: 131/131 Node VM ve 73/73 Chromium DOM/tıklama, toplam 204/204. Gerçek origin localStorage, fiziksel Android, performans, erişilebilirlik ve sunucu testleri açık. 15 yeni deneme sorusu cevap anahtarı kontrol edildi; öğretmen incelemesi ve zorluk kalibrasyonu yok. Ayrıntılar TEST_REPORT_V0.1.6.md.
- Bu sürümde normal eğitim içerikleri artırılmadı, öncelik deneme motoru. V0.1.7: çalışma koçu ve Pomodoro temeli, gerçek yerel çalışma kayıtları, müfredat ve soru genişletme. Üretim yayını yok.

---

# Memurium — güncel durum

## V0.1.5 — 2026-12-02

- 29 anket, 781 cevap ve iki kararsız alan korunur. Karar arşivi değişmedi.
- 11 JS modülü; 5 ders, 6 ünite, 11 konu, 33 mikro ders ve çözümlü örnek, 66 özgün soru (22 kolay/22 orta/22 zor), 33 hazır kart. Tam müfredat değildir.
- Beş yeni konu: tam sayılar, noktalama, TBMM ve 1921 Anayasası, Türkiye'de iklim, yasama/yürütme/yargı. Kaynaklar OpenStax, TDK, TÜBİTAK, MGM ve AYM.
- Profil bazlı yerel not defteri, konu ekranından not, özel kart oluşturma/düzenleme/silme, hazır kartlar, cevap açma, biliyorum/bilmiyorum, ders ve durum filtresi. Not başına 4000 karakter; profil başına 300 özel kart. Kartlarda aralıklı tekrar, XP ve kota etkisi yok. Bunlar geçici prototip tercihleri.
- 106/106 Node VM ve 59/59 gerçek Chromium DOM/tıklama (mock localStorage), toplam 165/165. 30 yeni cevap anahtarı kontrol edildi; matematik bağımsız hesap, bilgi soruları kaynak/anahtar kontrolü. Gerçek cihaz, origin kalıcılığı, kapsamlı erişilebilirlik, performans ve sunucu testleri yapılmadı.
- Açık: tam müfredat ve soru bankası, öğretmen incelemesi, zorluk kalibrasyonu, denemeler, koç, laboratuvar, atama, gerçek üyelik/ödeme/AI, APK, nihai Foksi. Üretim yayını yok.
- V0.1.6 hedefi: deneme motoru temeli, sonuç geçmişi, kayıt devamlılığı ve eğitim içeriği genişletme.

---

# Memurium — güncel durum

## V0.1.4 — 2026-12-02

- 29 anket, 781 onaylı cevap ve iki kararsız alan korunur. Karar arşivi değiştirilmedi.
- 9 JS kaynak modülü: expansion.js ve classic.js eklendi. 3 ders (Matematik, Türkçe, Tarih), 4 ünite, 6 konu, 18 mikro ders, 18 çözümlü örnek, 36 özgün beş seçenekli soru (12 kolay/12 orta/12 zor). Yeni konular birinci dereceden denklemler, bağlaç ve soru eki yazımı, Millî Mücadele genelge ve kongreleri.
- Kaynaklar: OpenStax Prealgebra 2e bölüm 8, TDK Yazım Kılavuzu, Atatürk Ansiklopedisi. Öğretmen incelemesi ve gerçek ÖSYM zorluk kalibrasyonu yok.
- Klasik test: ders/konu/zorluk/soru sayısı filtreleri, ileri/geri, numaralı kitapçık, cevap değiştirme ve boş bırakma; bitiriş onayı ve sonuçta doğru/yanlış/boş/net, yanlış ve boş açıklamaları. Öğrenme modu korunur. Cevaplar yalnız bitişte yazılır; boşlar kota/XP tüketmez ve tekrar çözülebilir. Yerel ortak 50 soru kotası korunur. Sıralama deterministik; klasik oturum geçici bellekte. Bunlar geçici prototip uygulama tercihleri, yeni anket onayı değil.
- 69/69 Node VM ve 46/46 Chromium DOM/tıklama kontrolü; 115/115 toplam. Önceki testler genişleyen konu ve soru sayılarına göre güncellendi. 24 matematik cevabı bağımsız aritmetikle, 12 yeni Türkçe/tarih cevap anahtarı kaynak incelemesi ve beklenen cevap testiyle kontrol edildi. localStorage mock; gerçek origin, fiziksel Android, performans, yük, tam erişilebilirlik ve servis testleri yok.
- Açık: Coğrafya/Vatandaşlık, tam müfredat ve soru bankası, interaktif türler, deneme motoru, gerçek hesap/ödeme/AI/atama, not ve kartlar, APK. Üretim yayını yok.
- V0.1.5: Coğrafya ve Vatandaşlık başlangıcı, içerik genişletme, bilgi kartı/not temeli ve kalite kontrolleri.

---

# Memurium — güncel durum

## V0.1.3 — 2026-12-01

- 29 anket, 781 cevap, iki açık karar ve MASTER_PROMPT korunur. Karar arşivi değişmedi.
- content.js ve education.js ile toplam yedi JS kaynak modülü. Matematik / Temel matematik ünitesi / üç konu / dokuz mikro ders ve çözümlü örnek. Açık kaynak kavram referansları: OpenStax Prealgebra 2e 4. bölüm özeti, 5.3, 6.1, 6.5 ve 6. bölüm özeti. Özgün Türkçe anlatım ve soru metinleri.
- 18 özgün soru, 6 kolay/6 orta/6 zor, beş seçenek, dengeli doğru cevap konumu, ipucu, anlık cevap ve seçilen yanlış seçeneğe özel açıklama. Soru zorluğu editoryal tahmin; kalibre edilmedi. Tam KPSS müfredatı ve ikinci test modu yok.
- Yerel profil bazlı eğitim olayları, tekil soru/konu kaydı, günlük hedef/seri/haftalık faaliyet/XP hesapları. Ücretsiz 50 soru kotası profiller arasında ortak; çözülmüş sorular varsayılan olarak tekrar sunulmaz. Yerel istemci kontrolü üretim sunucu yetkilendirmesi değildir.
- Geçici kararlar: XP 10/konu, doğru soruda 3/5/8, yanlışta 1; ilerleme üç günlük hedefin eşit ağırlıklı ortalaması; süre tamamlanan faaliyetlerde geçen görünür ekran süresi, aktif dikkat ölçümü değildir. Cihaz tarihi ve localStorage kullanılır; değiştirilebilir, sunucu sıralamasına aktarılmaz.
- 19/19 önceki Node VM, 27/27 yeni eğitim VM, 12/12 önceki Chromium, 10/10 profil, 12/12 eğitim Chromium: toplam 80/80. 18 cevap bağımsız hesapla kontrol edildi. Gerçek Chromium DOM/tıklama ve dört viewport; mock localStorage. Ekran görüntüleri teslim edildi. Android, gerçek origin, erişilebilirlik, gerçek sunucu, performans ve yük testleri açık.
- Açık: diğer dersler ve kapsam, klasik test modu, gelişmiş interaktif soru türleri, ders notları/kartlar, gerçek kimlik ve sunucu kota, atama/AI/ödeme, Android APK ve Foksi nihai çizim. Üretim yayını yok.
- Sırada V0.1.4: eğitim kapsamını büyüt, soru filtreleri ve klasik test akışı, kayıt ve kalite denetimini geliştir.

---

# Memurium — güncel durum

## V0.1.2 — 2026-12-01

- 29 anket, 781 cevap, iki açık karar ve MASTER_PROMPT korunur; karar arşivi değişmedi.
- Beş fiziksel JS modülü (state, components, onboarding, dashboard, controller), CSS ve HTML şablonu; node build.cjs ile ağsız tek dosya üretilir. Klasik JS modülleri sıralı birleştirilir; nihai Clean Architecture / ES modül altyapısı değildir.
- Ana sayfa yeniden düzenlendi, özgün SVG ikonlar, hedef kartı, dört hızlı erişim, haftalık boş durum, işaretlemeli tur, bölüm araması, bildirim boş ekranı.
- Üç KPSS türü için ayrı hedef profilleri, profil oluşturma/geçiş/iptal, eski v010 verisi uyumu, günlük hedefleri düzenleme, açık/koyu tema, hazır hedefler. Öğrenme verisi henüz yok; gerçek ilerleme istatistikleri üretilmez.
- 19/19 Node VM, 12/12 önceki Chromium etkileşim ve 10/10 yeni Chromium profil/tema/arama kontrolü başarılı; build çıktısı teslim edilen HTML ile byte düzeyinde eşleşti. Dört viewport için ana sayfada yatay taşma yok. Gerçek origin localStorage taklit edildi, file:// kısıtı devam ediyor; Android, erişilebilirlik, FPS/RAM, gerçek servis ve yük testleri yapılmadı.
- Geçici kararlar: klasik JS birleştirme, renk ve ikon taslakları, yalnız bir profil/tür, yerel profil verisi; bölüm araması henüz içerik araması değil. Tema renkleri tüm ekranlarda kapsamlı görsel doğrulamadan geçmedi. Foksi ve sabit açılış süresi önceki taslak olarak korunur.
- Sıradaki hedef V0.1.3: dersler bilgi mimarisi, kaynaklı ilk eğitim modülü, soru motoru altyapısı ve gerçek eğitim faaliyeti kaydı. Üretim yayını yok.

---

# Memurium — güncel durum

## V0.1.1 — 2026-12-01
- 29 anket, 781 onaylı cevap ve iki açık konu korunuyor.
- Ortak özgün SVG Foksi rig'i: ayrı baş, gövde, kol, bacak, kuyruk, göz ve ağız. CSS yürüyüş, itme, dönüş, rahatlama ve gülümseme taslağı. Karşılama ekranı ve üyelik seçenekleri yenilendi; küçük ekran düzeni iyileştirildi.
- Önceki misafir akışı ve veri anahtarı korundu. 19/19 Node VM ve 12/12 Chromium DOM/etkileşim kontrolü geçti; dört viewport'ta ana sayfada yatay taşma yok.
- Geçici kararlar: sabit 4,8 sn koreografi, özgün vektör taslağı, geçici renk ve semboller; sağlayıcı ikonları resmî marka varlıkları değil. El/sırt temasının kesinliği ve nihai karakter onayı açık.
- file:// erişimi yönetici politikası ile engelli. Playwright set_content ile gerçek Chromium render ve tıklama, localStorage taklidi. Gerçek origin kalıcılığı, fiziksel Android, FPS/RAM, kapsamlı erişilebilirlik, gerçek servisler ve APK test edilmedi.
- Gerçek üyelik/bildirim/ödeme/AI/atama/ders entegrasyonları, modüler kaynak ve çoklu profil açık. Üretim yayını yok. Sıradaki hedef V0.1.2: modüler kaynak, kurulum/profil ve ana sayfa.

---

# Memurium — güncel durum

## V0.1.0 — 2026-12-01 — ilk HTML prototipi

- development tabanı main üzerindeki 29. anket arşivine taşındı; 29 anket, 783 soru, 781 cevap, 2 kararsız alan. Karar defterleri ve anket belgeleri aynen korunur.
- index.html bağımsız, ağ bağımlılığı olmayan HTML/CSS/JS prototipidir. Foksi özgün geçici SVG, animasyon CSS taslağıdır; tam el/sırt itişi, mimik, yürüme ve nihai karakter görseli henüz doğrulanmadı.
- Tek karşılama, üyelik formları (gerçek servis yok), misafir, yedi adımlı kurulum, yerel taslak/profil, ana sayfa, beş sekme ve dört hızlı erişim.
- Takvim kaynağı: https://www.osym.gov.tr/Sayfa/SinavTakvimi/tr-TR (2026-12-01 kontrolü). 2027 KPSS A Grubu GY-GK 12.09.2027; yalnız lisans için açıkça A Grubu etiketi. Diğer gelecek sınavlar için tarih seçeneği üretilmez.
- Geçici tercihler: KPSS türleri açıklamasız kart, örnek meslek listesi (uygunluk doğrulanmaz), 19:00 sabit yerel öneri, tek HTML dosyası, localStorage. Bunlar kullanıcı tarafından yeni onaylanmış kararlar değildir.
- Node 22 sözdizimi ve 19/19 VM mantık/HTML üretimi kontrolü geçti. Gerçek Chromium E2E file:// ve test origin yönetici politikası ERR_BLOCKED_BY_ADMINISTRATOR nedeniyle engellendi. Görsel, Android, gerçek cihaz, performans ve erişilebilirlik testi yok.
- Açık: modüler mimari, nihai Foksi ve tam koreografi, gerçek Firebase Auth/SMS/Apple, profil çoklama ve hesap aktarımı, bildirim izni, gerçek içerik/atama/AI/ödeme, genel arama, karanlık tema, görsel tur, APK. Ana sayfadaki tamamlanmamış modüller etiketli. Üretim yayını yok.
- Sıradaki geliştirme: ilk akışın görsel ve animasyon kalitesi, modüler kaynak ayrımı, gerçek tarayıcı E2E, profil ve yerel veri yönetimi.

---

## Tarihsel planlama arşivi (aşağıdaki eski durum ifadeleri tarihsel)

# Kaldığımız yer — 2026-12-01

**Durum: rutin anketler sona erdi; prototip aşamasına geçiş.**
29 anket işlendi; 783 soru, 781 cevap, 2 kararsız soru (alan adı ve KPSS türü açıklaması). Bunlar soru sayısıdır; benzersiz gereksinim sayısı değildir. Marka ve slogan ayrı seçildi.

Memurium / Foksi / Memuriyete açılan kapı. 24: Samimi Foksi; 25: maskot, ikon, renk, yazı logosu tasarım yönü onaylandı; gerçek görsel dosyaları doğrulanmadı.

## Son onay: 26. Anket — Açılış ekranı
1. Açılış ekranının arka planı? D) Petrol mavisi ve turkuaz renk geçişi
2. Foksi'nin ekrandaki konumu? A) Tam ortada
3. Açılış animasyonu? A) Foksi yürüyerek gelsin
4. Memurium yazısının görünmesi? C) Yumuşak geçişle Foksi ile birlikte
5. Sloganın konumu? C) Animasyon tamamlandıktan sonra ortada
6. Açılış animasyonunun süresi? D) Yükleme süresine göre otomatik
7. Yükleme göstergesi? B) Üç hareketli nokta
8. Arka plan detayları? B) Hafif ışık efektleri
9. Açılış ekranı sesleri? A) Tamamen sessiz
10. İlk açılış ve sonraki açılışlar? A) Her zaman aynı animasyon
11. Koyu tema açılış ekranı? A) Açık temayla aynı
12. İnternet bağlantısı olmadığında? A) Açılış normal devam etsin
13. Açılış ekranından diğer ekrana geçiş? C) Kapı açılma animasyonu
14. Açılış ekranının genel havası? B) Sevimli ve eğlenceli


### Kullanıcı tarafından eklenen özel açılış koreografisi

Foksi yürüyerek sahneye gelir ve Memurium yazısı onunla birlikte yumuşak biçimde görünür. Yazıyı önce elleriyle yavaş yavaş iter, biraz zorlanır; sonra sırtını yazıya dayayarak geri geri iter. Yazı tam ortalandığında sessizce rahatlama ('oh') mimiği yapar, kullanıcıya döner ve gülümser. Slogan animasyon sonunda ortada görünür; üç hareketli nokta yüklemeyi gösterir, hazır olunca kapı açılma geçişi yapılır. Ses efekti yok. Bu kullanıcı onaylı koreografi şartıdır; animasyon henüz üretilmemiştir.


## Anket 27 — İlk karşılama ekranı (18 soru)

1. Karşılama ekranı yapısı? A) Tek ekran
2. Foksi kullanıcıyı nasıl karşılasın? A) Kısa selam
3. İlk cümlenin tonu? B) Samimi
4. Kullanıcının adı ne zaman sorulsun? C) Üyelikten sonra
5. İlk karşılama ekranlarında ne vurgulansın? A) KPSS hazırlık
6. Foksi'nin konuşmaları nasıl görünsün? D) Konuşma balonu ve küçük animasyon
7. Karşılama ekranlarındaki görseller? D) Foksi ve premium illüstrasyonlar
8. Memuriyete açılan kapı sloganı burada kullanılsın mı? A) Hiç kullanılmasın
9. Ekran geçiş animasyonu? D) Ekrana özel akıcı geçişler
10. Kullanıcı ekranları nasıl ilerletsin? A) Sadece ileri butonuyla
11. Geç butonu? A) Evet, baştan görünsün
12. İlerleme göstergesi? A) Noktalar
13. İlk karşılama butonunun yazısı? D) Memuriyete başla
14. Üyelik seçimine geçiş? B) Foksi yönlendirsin
15. Premium'dan söz edilsin mi? C) Son ekranda küçük bilgi
16. Hangi duygu ağır bassın? D) Güven ve heyecan
17. Foksi'nin ilk tanışma pozu? C) Hafif eğilerek selam veren
18. Karşılama ekranının sonunda? A) Üyelik ekranına geç

Tek ekran seçildiği için son ekran Premium bilgisi aynı tek karşılama ekranında küçük bilgi olarak yorumlanır; nokta göstergesi tek adımı temsil eder. Bu iki yerleşim ayrıntısı tasarım prototipinde kullanıcı onayına tabidir. Geç butonu üyelik seçimine ilerler; slogan kullanılmaz.


## Anket 28 — Giriş, üyelik ve misafir kullanıcı (20 soru)

1. Üyelik seçim ekranı düzeni? A) Tek ekranda giriş, kayıt ve misafir seçenekleri
2. Foksi'nin üyelik ekranındaki konumu? A) Üstte küçük Foksi
3. Üyelik seçeneklerinin görünümü? B) Özgün ikonlu geniş butonlar
4. Giriş yöntemleri nasıl sıralansın? A) Google, Apple, telefon, e-posta
5. Yeni hesap oluşturma formu? B) E-posta, şifre ve şifre tekrarı
6. E-posta giriş ve kayıt düzeni? C) Aynı form, giriş/kayıt arasında değişen alanlar
7. Telefon giriş ekranı? A) Telefon numarası, ardından doğrulama kodu
8. Doğrulama kodu alanı? C) Ayrı rakam kutuları, otomatik doldurma desteği
9. Şifre gösterme ve güç kontrolü? A) Sadece göster/gizle
10. Şifremi unuttum bağlantısı? A) Şifre alanının altında
11. Hesap kurtarma ekranı? A) Kayıtlı e-posta veya telefon seçimi
12. Misafir giriş seçeneği? A) Ana üyelik seçenekleriyle aynı büyüklükte
13. Misafir girişinde bilgilendirme? B) Foksi ile kısa açıklama ve devam butonu
14. Üyelikten sonra ad sorulması? A) Ayrı tek ekran
15. Hata mesajları? A) Alan altında kısa açıklama
16. Giriş işlemi yüklenirken? B) Küçük Foksi animasyonu ve durum mesajı
17. İnternet yokken üyelik ekranı? A) Giriş ve kayıt için bağlantı uyarısı, misafir erişimi açık
18. Gizlilik ve kullanım koşulları? B) Form altında bağlantılar ve kayıt sırasında açık onay
19. Başarılı giriş animasyonu? C) Kısa Foksi animasyonu ve yumuşak geçiş
20. Giriş/kayıt ekranı genel havası? B) Sıcak, premium ve ferah

Şifre gücü göstergesi olmayacak ancak sunucu tarafında şifre politikası ve güvenlik kontrolleri zorunlu. Telefon kodu otomatik doldurma platform desteğine bağlı; manuel giriş korunur. Apple/telefon giriş maliyet ve teknik uygunluğu araştırılmadı. Misafir seçeneği eşit görünürlükte, önceki yerel veri ve hesap yükseltme şartları korunur. Sağlayıcı ikonları marka kurallarına uygun kullanılır. Bunlar tasarım kararlarıdır, çalışan üyelik entegrasyonu değildir.


## Anket 29 — İlk kurulum, KPSS profili ve hedef belirleme (24 soru, 23 cevap)

1. Ad belirleme ekranı nasıl olsun? C) Ad ve soyad için ayrı alanlar, küçük Foksi
2. Misafir kullanıcının adı? B) Aynı ad ekranı, zorunlu
3. İlk kurulumun adım düzeni? B) İlişkili sorular aynı ekranda
4. Kurulum ilerleme göstergesi? A) Üstte ince ilerleme çubuğu
5. KPSS türü seçimi nasıl gösterilsin? A) Üç büyük kart: Ortaöğretim, Önlisans, Lisans
6. KPSS türünün açıklaması? Henüz karar verilmedi
7. Sınav yılı seçimi? A) Resmî takvime göre doğrulanmış seçenekler
8. Hedef meslek seçimi? A) Aranabilir meslek listesi
9. Henüz mesleğine karar vermeyen kullanıcı? B) Atla ve profilden belirle
10. Hedef puan belirleme? B) 0–100 kaydırıcı
11. Hedef sıralama belirleme? C) İsteğe bağlı hedef puan ve sıralama aynı ekran
12. Başlangıç seviyesini belirleme? A) Başlangıç, orta, ileri kartları
13. Zorlanılan dersler? B) İkonlu çoklu seçim listesi
14. Günlük çalışma süresi? C) Hazır süre ve özel süre girişi
15. Günlük soru hedefi? C) Hazır hedefler ve özel giriş
16. Günlük konu hedefi? A) Hazır konu sayıları
17. Çalışma zamanı önerisi? B) Kullanıcı saatini seçer, yerel öneri ayrı gösterilir
18. Bildirim izni nasıl istenilsin? C) Hatırlatıcı saatini seçtikten sonra sistem izni
19. Kurulum sırasında Premium tanıtımı? B) Atlanabilir fayda karşılaştırması
20. Kurulumda geri dönme? A) Her adımda geri butonu
21. Kurulum yarıda bırakılırsa? B) Açılışta devam et veya baştan başla seçeneği
22. Son hedef özeti? A) Tek özet kartı
23. Kurulum sonunda çalışma planı? C) Plan özeti atlanabilir, ana sayfaya geç
24. Ana sayfa ilk kullanım rehberi? B) Atlanabilir adım adım işaretleme

6. soru (KPSS türü kartlarındaki açıklamanın kapsamı) açık bırakıldı; kullanıcı adına onay verilmedi. Misafir ad/soyad bilgisi önceki gizlilik kararları uyarınca yerel saklanır; kişisel eğitim geçmişi AI sağlayıcısına aktarılmaz. Sınav yılları yalnız doğrulanmış resmî takvimle gösterilir. Hedef puan/sıralama isteğe bağlı; günlük hedefler üyelik erişim kotalarını değiştirmez. Akıllı kişisel rota Premium, ücretsiz standart rota. Bunlar tasarım şartlarıdır; henüz çalışan ekran yok.

## Devam noktası: Somut prototip aşaması
Kullanıcı 29. anket sonunda uzun anketlerden sıkıldığını ve artık soru soru ilerlemek istemediğini açıkça belirtti. Rutin anket aşaması burada sona erer; 30. anket sunulmayacak. Önceden onaylanan bütün kararlar bağlayıcı kalır. Kalan küçük tasarım tercihleri, onaylı tasarım sistemi doğrultusunda geçici ve geri alınabilir varsayımlar olarak prototipte gösterilir; bunlar kullanıcı onayı sayılmaz. Kullanıcıdan yalnızca gerçekten gerekli ve önemli belirsizliklerde kısa seçim istenir. Soru sormak yerine somut görsel/çalışan prototiplerle ilerle. Bir sonraki üretim hedefi: açılış, karşılama, üyelik, ilk kurulum ve ana sayfa akışının çalışan HTML prototipi; önceki görsel onayların dosyaları mevcut değilse özgün taslak varlıklar üret ve açıkça belirt. Gerçek hesap, ödeme, atama verisi ve AI için araştırma/entegrasyon ayrı aşama; sahte canlı özellik gösterme. Kullanıcının üretim talimatı geldiğinde başla.

## Açık konular
- Alan adı seçimi
- 29. anket 6. soru: KPSS türü açıklaması kararsız
- İlk çalışan HTML prototipi
- Marka/mağaza uygunluğu araştırması
- Gerçek görsel varlıklar ve prototip
- Teknik ücretsiz servis, AI, SMS, mağaza ve kapasite araştırması
- Kesin yerel/online DB ve API seçimi
- Gerçek kod, APK, testler henüz yok

## Arşiv kapsamı
1–25 bölüm bazlı karar özeti; ilk anketlerde ayrıntı kaybı ihtimali var. 26. anket tam soru-cevap seçimiyle kaydedildi. Eski bağımsız proje dahil edilmedi. Henüz uygulama kodu, görsel varlık veya APK yok; test yapılmadı.

## V0.4.5 — 2026-12-02

681 soru, 70 konu, 210 kart, 16 deneme. Kalan 42 eski konu referansı cevap dayanağına dönüştürüldü. Sırada ikinci tam deneme, 800+ soru, laboratuvar ve gerçek cihaz testleri.

V0.4.5 ikinci paket tamamlandı: 801 soru, 70 konu, 210 kart, 17 deneme (2 tam). Yeni denemede 69 ayrıntılı kaynak kontrolü bekliyor. İşlem önceliği 6 etkinlik. Gerçek tarayıcı/cihaz, APK ve uzman kontrolü açık.

## V0.4.6 — 2026-12-02

- 831 soru, 73 konu, 219 kart, 17 deneme (2 tam), 9 laboratuvar, 2497 gerçek atama kaydı.
- 30 yeni soru: 24 Osmanlı kültür/medeniyeti, 6 özgün paragraf. Üç yeni ders, altı etkileşimli kurum eşleştirme etkinliği.
- 18 önceki deneme sorusu TDK/MEB metinleri ve erişilebilen AYM resmî arama metinlerine dayandırıldı; 51 soru açık. AYM tam sayfası açılmadı. Bir sıfat sorusunun kökü netleştirildi.
- V8 benzetimli DOM üzerinde 15 yapısal ve işlevsel kontrol çalıştırıldı: soru kimliği, seçenek, kaynak, kart, kapsam, mevcut veri, iki tam denemede 120 net, laboratuvar doğru/yanlış akışı. Başarılı. Node regresyon paketi, gerçek tarayıcı, cihaz, APK ve uzman testi çalıştırılmadı.
- 1000 soru ve üçüncü tam deneme henüz tamamlanmadı.

## V0.4.7 — 2026-12-02

- 873 soru, 78 konu, 234 kart, 17 deneme, 9 laboratuvar, 2497 atama kaydı.
- 42 yeni özgün soru (32 tarih, 10 matematik), 5 konu, 15 anlatım bölümü. MEB HTML kitapları ve AYM/MFA/KTB resmî kaynakları kullanıldı.
- 15 eski deneme sorusu ayrıntılı cevap dayanağına bağlandı; 36 eski soru açık. Uzman incelemesi yapılmadı.
- V8 benzetimli DOM ortamında 10 kontrol başarılı: sayı, kimlik, seçenek, kaynak, kart, kayıt korunması, tam deneme neti, cevap anahtarı, kapsam, denetim sayısı. Node regresyon paketi çalıştırılmadı.
- Üçüncü tam deneme, 1000 soru, gerçek tarayıcı, Android ve APK açık.

# V0.4.8 — paket 1

885 soru, 81 konu, 243 kart, 17 deneme, 10 laboratuvar, 2497 atama kaydı. 12 yeni soru, 3 konu, 6 laboratuvar alıştırması. 9 V8 mock DOM kontrolü başarılı. 36 önceki soru açık. Üçüncü deneme, gerçek tarayıcı, APK ve uzman incelemesi henüz yok.

## Paket 2

1005 soru, 81 konu, 243 kart, 18 deneme (3 tam), 10 laboratuvar, 2497 atama kaydı. 120 yeni deneme sorusu. 12 V8 mock DOM kontrolü başarılı: 120/-30/0 net, 30/30/27/18/9/6 dağılımı, benzersiz kimlikler ve soru kökleri, seçenekler, önceki denemeler. 107 soru ayrıntılı kaynak denetimi bekliyor (36 eski, 71 yeni). Tam regresyon, uzman, gerçek tarayıcı ve cihaz/APK testi yapılmadı.

# V0.4.9 — paket 1

1023 soru, 83 konu, 249 kart, 18 deneme (3 tam), 10 laboratuvar, 2497 atama kaydı. 18 yeni soru, 2 yeni konu, 9 eski sorunun cevap dayanağı denetlendi. 98 soru açık. 8 V8 mock DOM kontrolü başarılı. Semantik benzerlik, uzman, tam regresyon, tarayıcı ve Android/APK testi tamamlanmadı.

# V0.5.0 — paket 1

1035 soru, 84 konu, 252 kart, 18 deneme (3 tam), 11 laboratuvar, 2497 atama kaydı. 12 soru ve üçgen eşitsizliği konusu, dinamik SVG Pisagor atölyesi. 5 kaynak kontrolü, 93 soru açık. 15 V8 mock DOM kontrolü başarılı. 535095 soru kökü çifti tarandı, 10 sözcüksel benzerlik uyarısı; 2 normalize birebir grup. Semantik ve uzman değerlendirmesi değildir. 1200 soru, 90 konu, dördüncü deneme, gerçek tarayıcı, tam regresyon ve APK açık.

## Paket 2 — tekrar denetimi

Önceki 2 normalize kök grubundan biri farklı pasajları olan bağımsız sorulardı; diğerinde Anayasa sorusu tekrarlanıyordu. Anayasa sorusu ve bir benzer TDK sorusu yeniden yazıldı. Cevap konumları korunarak önceki deneme kayıtlarının puanlaması korundu. Pasaj dahil yeni tarama: 535095 çift, 7 uyarı, 0 birebir grup. 4 ek V8 kontrolü başarılı. 93 kaynak kontrolü açık. Zorluk etiketi olmayan 479 soru henüz derecelendirilmedi. Tarama aracı tools/similarity-audit.cjs tekrar çalıştırılabilir. Node ortamında çalıştırılmadı.

# Memurium V0.5.8 — 2026-12-02

V0.5.6 development tabanına V0.5.7 yedekleme/geri yükleme, profil istatistikleri ve yarım ders kısayolu ile V0.5.8 konu analizi entegre edildi.

- Akıllı çalışma: ilk cevap doğruluğu, konu ilerlemesi, hazır tekrarlar, ders filtresi; en fazla üç öncelikli konudan on yeni soru. Günlük kota ve profil ayrımı korunuyor.
- Kayıt yükleme, modüller hazır olduktan sonra başlatılıyor.
- 581 bağımsız + 599 deneme + 20 interaktif = 1200 soru; 90 konu, 284 mikro ders, 19 deneme, 2497 atama kaydı. İçerik miktarı değişmedi.
- Yerel Node sözdizimi ve 20 davranış/veri testi geçti. Chromium başlatma denemesi zaman aşımına uğradı; fiziksel Android/APK testi yok.
- Kaynak denetimi bekleyen 99 ve zorluk değerlendirmesi bekleyen 441 soru açık. Akıllı çalışma kural tabanlı, aday verileriyle kalibre edilmiş değil.
- Sonraki öncelik: tarih/coğrafya resmi kaynak denetimi, ders derinliği, deneme analizi ve Android doğrulaması.

# Memurium V0.5.9 (2026-12-02)

23 mevcut deneme sorusuna ayrıntılı resmî kaynak dayanağı, 14 özgün soru ve 9 çözümlü mikro ders eklendi. Deneme analizi konu bazında net, cevap filtreleri ve konu bağlantıları içeriyor.

1214 soru (595 bağımsız, 599 deneme, 20 interaktif), 90 konu, 293 mikro ders/kart, 19 deneme, 2497 atama kaydı. 76 ayrıntılı dayanak ve 424 editoryal zorluk incelemesi bekliyor. Önceki yerel Node VM test sonucu 32/32; fiziksel Android ve APK testi yok. Tam HTML blobu yerel teslimat ile eşleşti. Kararlı main dalı korunuyor.


# Memurium V0.7.16 — 2026-12-03

- 30 bağımsız özgün matematik sorusu, 40 dakikalık branş denemesi.
- 8 çözümlü konu anlatımı ve bunlardan üretilen 8 bilgi kartı.
- 1 MEB coğrafya dayanağı (damla sulama, 12. sınıf s.27, indekslenen HTML metni); 87 açık kaynak kontrolü.
- Sınav başlatma, cevap, gezinme, işaretleme, bitirme, süre dolumu ve yanlış senkronizasyonu kayıt başarısızlığında geri alınır. Yeniden deneme ekranı. Mobil hedef boyutları.
- 9637 simüle regresyon kontrolü başarılı; 2778903 metin benzerlik çifti, 0 uyarı; 2.358 soru, 499 kart, 103 konu, 32 deneme (9 tam). Arşiv kontrolleri geçti.
- Kontroller JavaScript izolatında mevcut çevrimdışı doğrulayıcının simüle DOM bloğu ve arşiv doğrulama bölümü kullanılarak çalıştırıldı; Node komutu, gerçek tarayıcı, fiziksel telefon, APK ve öğretmen incelemesi bu ortamda doğrulanmadı. HTML mevcut tam dosyaya modül bazında eşleşmeli olarak uygulandı; kaynak derleme CI'da doğrulanmalı.
- 10. bağımsız tam deneme henüz eklenmedi; sorular yeniden kullanılarak tamamlanmış gösterilmedi. Zorluk değerlendirmesi bekleyen 234 soru.

Sonraki: bağımsız 10. tam deneme, kaynak denetimi, cihaz testi.


# Memurium V0.7.17 — 2026-12-03

- 10. özgün tam deneme: 120 yeni, yalnız bu denemede kullanılan soru; 130 dk; 30 Türkçe, 30 matematik, 27 tarih, 18 coğrafya, 9 vatandaşlık, 6 genel kültür. Resmî ÖSYM sorusu veya puanı değildir.
- 8 yeni çözümlü anlatım ve 8 otomatik bilgi kartı. 4 eski kaynak kaydı doğrudan resmî dayanakla güncellendi. Yeni sorularda 16 resmî cevap dayanağı, 44 cevap için konu referansı var ancak ayrıntılı resmî cevap denetimi açık; toplam 127 açık. Yeni zorluklar editoryal tahmindir.
- 10027 simüle kontrol başarılı; 3069003 metin çifti, 0 metinsel benzerlik uyarısı; arşiv denetimi başarılı. 2.478 soru, 507 kart, 103 konu, 33 deneme ve 10 tam deneme.
- V0.7.16 HTML ve APK GitHub Actions başarılı. V0.7.17 gerçek tarayıcı, fiziksel telefon, öğretmen denetimi ve CI derlemesi bu rapor sırasında doğrulanmadı. Simüle DOM regresyonu GitHub kaynak HTML üzerinde çalıştırıldı. Kaynak ve HTML aynı modülle güncellendi.
- Sonraki: kalan kaynak ve zorluk denetimi, daha kapsamlı öğretim, mobil gerçek cihaz testi.


# Memurium V0.7.18 — 2026-12-03

- 22 eski/yeni soruya MEB OGM Materyal üzerinden doğrudan cevap dayanağı eklendi; 11 resmî sayfa kullanıldı. Açık cevap dayanağı 127 → 105.
- 30 eski sorunun zorluğu soru kökü, seçenek ve gereken bilişsel adımlara göre tek tek değerlendirildi. 234 geçici etiket → 204. Bunlar editoryal tahmindir, öğrenci istatistiği değildir.
- 8 yeni çözümlü öğretim bölümü ve bilgi kartı. 515 kart, 103 konu, 2.478 soru, 33 deneme, 10 tam deneme.
- Deneme bitirme onayında toplam cevaplanan/boş/işaretli, işaretli-boş uyarısı ve her ders için cevaplanan/toplam/işaretli sayısı ve ilerleme çubuğu. Doğru cevap gösterilmez. Önce sınava dönme seçeneği; okuma işlemi kaydı değiştirmez. Mobil CSS ve 44px dokunma hedefi.
- 10095 simüle kontrol, 3069003 metin çifti, sıfır benzerlik uyarısı, arşiv kontrolü başarılı. Gerçek telefon/tarayıcı ve öğretmen testi yapılmadı. V0.7.17 HTML/APK CI başarılı; V0.7.18 CI sonucu commit öncesi doğrulanamaz.


# Memurium V0.7.19 — 2026-12-03

- Sonuç ve Foksi koç bağlantısı: son deneme bazında en fazla üç eksik konu; yanlış ve boşlar, cevaplananlarda doğruluk, ders bazlı tamamlanma ve net; konu anlatımına veya kotaya uygun en fazla 10 yeni soruya doğrudan geçiş. Başka profile ait kayıtlar öneride kullanılmaz. Tek deneme kesin seviye ölçümü değildir.
- 13 soru MEB'in 5 resmî sayfasıyla desteklendi. Açık kaynak denetimi 105 → 92. 35 geçici zorluk etiketi editoryal olarak değerlendirildi: 204 → 169. 4 çözümlü ders ve kart; 519 kart. 2.478 soru, 103 konu, 33 deneme, 10 tam.
- 10162 simüle kontrol, 3069003 metin çifti, sıfır benzerlik uyarısı; arşiv testi başarılı. Profil izolasyonu, boş/mükemmel sonuç, yanlış ve boş hesapları, sonuç ve koç ekranı kontrol edildi. Zorluklar öğrenci istatistiği değildir. Gerçek cihaz/tarayıcı, öğretmen testi yapılmadı. V0.7.18 CI HTML ve APK başarılı; V0.7.19 CI bu aşamada bekleniyor.