// V0.5.0 — editorial corrections; keep IDs and correct-option positions stable for prior attempts.
const revisions050={
  "full043111": {
    "prompt": "Anayasa'nın 42. maddesine göre ilköğretim hakkında hangi ifade doğrudur?",
    "options": [
      "Yalnızca erkek vatandaşlar için zorunludur.",
      "Devlet okullarında ücret alınması anayasal zorunluluktur.",
      "İlköğretim bütün vatandaşlar için isteğe bağlıdır.",
      "Bütün vatandaşlar için zorunlu, devlet okullarında parasızdır.",
      "İlköğretimin zorunluluğu yalnızca özel okulları kapsar."
    ],
    "answer": 3,
    "solution": "Anayasa m.42, kız ve erkek vatandaşların ilköğretime katılmasını zorunlu tutar; devlet okullarında ilköğretim ücretsizdir.",
    "sourceRefs": [
      "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/"
    ],
    "sourceStatus": "official-answer-reference"
  },
  "full045016": {
    "prompt": "Bir öğrenci “Toplantıya katılacak mı sın?” yazıyor. TDK kuralına uygun düzeltme hangisidir?",
    "options": [
      "Toplantıya katılacakmısın?",
      "Toplantıya katılacak mı-sın?",
      "Toplantıya katılacak mısın?",
      "Toplantıya katılacak mı sın?",
      "Toplantıya katılacak'mısın?"
    ],
    "answer": 2,
    "solution": "Soru eki önceki sözcükten ayrı, soru ekine gelen kişi eki ise bitişik yazılır: mısın.",
    "sourceRefs": [
      "https://tdk.gov.tr/icerik/yazim-kurallari/soru-eki-mi-mi-mu-munun-yazilisi/"
    ],
    "sourceStatus": "tdk-rule-reviewed"
  }
};
for(const [id,patch] of Object.entries(revisions050)){const q=examQuestions.find(q=>q.id===id);if(!q||q.answer!==patch.answer||!patch.sourceRefs.every(approvedEducationalSource))throw Error('Revision '+id);Object.assign(q,patch)}
