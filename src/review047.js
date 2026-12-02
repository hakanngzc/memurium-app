// V0.4.7 — inspected official evidence; no expert approval claimed.
const reviewed047={
  "full045061": {
    "topic": "earlyTurks",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page119.html"
    ],
    "review": "official_answer_reference",
    "evidence": "Yazıtlar döneme ait yazılı belgelerdir."
  },
  "full045063": {
    "topic": "karahan",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page194.html"
    ],
    "review": "official_answer_reference",
    "evidence": "Kutadgu Bilig devlet yönetimi ve ideal insan üzerine öğütler içerir."
  },
  "full045064": {
    "topic": "gazne",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page196.html"
    ],
    "review": "official_answer_reference",
    "evidence": "1040 Dandanakan Savaşı Selçuklular ile Gazneliler arasındadır."
  },
  "full045065": {
    "topic": "anatSeljuk",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page15.html"
    ],
    "review": "official_answer_reference",
    "evidence": "1243 Kösedağ Savaşı Moğollara karşıdır."
  },
  "full045066": {
    "topic": "ottomanOrhan",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkkulturvemedeniyettarihi/sec/unite5/files/basic-html/page18.html"
    ],
    "review": "official_answer_reference",
    "evidence": "Medrese bir eğitim kurumudur."
  },
  "full045069": {
    "topic": "ottomanTimar",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page131.html"
    ],
    "review": "official_answer_reference",
    "evidence": "Tımarlı sipahiler eyalet süvari kuvvetlerindendir."
  },
  "full045073": {
    "topic": "yavuz",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/10/unite5/files/basic-html/page20.html"
    ],
    "review": "official_answer_reference",
    "evidence": "Memlük Devleti'nin yenilmesiyle Mısır Osmanlı yönetimine girdi."
  },
  "full045074": {
    "topic": "kanuni",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/10/unite5/files/basic-html/page21.html"
    ],
    "review": "official_answer_reference",
    "evidence": "1521 Belgrad ve 1526 Mohaç Kanuni dönemindedir."
  },
  "full045087": {
    "topic": "postwarTurkey",
    "sourceRefs": [
      "https://www.mfa.gov.tr/nato.tr.mfa"
    ],
    "review": "official_answer_reference",
    "evidence": "Türkiye'nin NATO üyeliği 1952'dir."
  },
  "full045107": {
    "topic": "powers",
    "sourceRefs": [
      "https://anayasa.gov.tr/tr/mevzuat/anayasa/"
    ],
    "review": "official_answer_reference",
    "evidence": "Yargı yetkisi bağımsız ve tarafsız mahkemelerce kullanılır."
  },
  "full045109": {
    "topic": "basicRights",
    "sourceRefs": [
      "https://www.anayasa.gov.tr/tr/mevzuat/anayasa"
    ],
    "review": "official_answer_reference",
    "evidence": "42. madde eğitim ve öğrenim hakkı ve ödevine ilişkindir."
  },
  "full045111": {
    "topic": "parliament",
    "sourceRefs": [
      "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/?v=1.0.22"
    ],
    "review": "official_answer_reference",
    "evidence": "Anayasa m.77 beş yıllık seçim dönemini düzenler."
  },
  "full045113": {
    "topic": "administrationBasics",
    "sourceRefs": [
      "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/?v=1.0.22"
    ],
    "review": "official_answer_reference",
    "evidence": "123. madde idarenin bütünlüğünü düzenler."
  },
  "full045116": {
    "topic": "worldHeritage",
    "sourceRefs": [
      "https://kvmgm.ktb.gov.tr/tr-44395/dunya-miras-gecici-listesi.html"
    ],
    "review": "official_answer_reference",
    "evidence": "Geçici liste adaylık envanteridir; kesin kayıt ayrı süreçtir."
  },
  "full045117": {
    "topic": "worldHeritage",
    "sourceRefs": [
      "https://kvmgm.ktb.gov.tr/TR-44420/gobeklitepe-sanliurfa.html"
    ],
    "review": "official_answer_reference",
    "evidence": "Göbeklitepe Şanlıurfa'da yer alır."
  }
};
for(const [id,r] of Object.entries(reviewed047)){const q=examQuestions.find(x=>x.id===id);if(!q)throw Error('Missing '+id);q.sourceRefs=r.sourceRefs;q.sourceStatus='official-answer-reference';const t=educationContent.topics.find(x=>x.id===r.topic);for(const u of r.sourceRefs){if(!approvedEducationalSource(u))throw Error('Unapproved source '+u);if(!officialTopicSources[r.topic].some(x=>x[0]===u)){const item=[u,'Resmî cevap dayanağı · V0.4.7'];officialTopicSources[r.topic].push(item);t.additionalSources.push(item)}}}
validateOfficialTopicSources();
