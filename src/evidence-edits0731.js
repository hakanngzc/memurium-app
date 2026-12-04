// Preserve answer indexes already used in saved results.
const evidenceEdits0731 = [
 ['full051096','Üçüncül','Bir kırtasiye dükkânı, satın aldığı hazır defterleri işlem yapmadan tüketiciye satıyor. Bu satış hangi ekonomik faaliyet grubuna girer?',
  ['Birincil','İkincil','Dördüncül','Beşincil','Üçüncül'],
  'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/10/unite2/files/basic-html/page53.html','MEB · Coğrafya 10 · Ekonomik faaliyetler',
  'Kırtasiye hazır ürünü tüketiciye ulaştırıyor. MEB, ticareti üçüncül ekonomik faaliyetler arasında sınıflandırır.'],
 ['full0727_064','Orta ve Güney Asya','Gazneli Mahmud’un Hint alt kıtasına yönelik seferleri bölgenin dinî yapısında hangi gelişmeye katkıda bulunmuştur?',
  ['Budizmin Orta Asya’ya yayılmasına','Hristiyanlığın Kuzey Hindistan’da yayılmasına','Hinduizmin Horasan’da yayılmasına','İslamiyet’in Hindistan’da yayılmasına','Museviliğin Afganistan’da yayılmasına'],
  'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite6/files/basic-html/page9.html','MEB · Tarih 9 · Gazneliler',
  'MEB Tarih 9, Gazneli Mahmud’un Hindistan seferlerini İslamiyet’in bölgede yayılmasına katkıda bulunan gelişmeler arasında açıklar.']
];
for(const [id,previous,prompt,options,url,label,note] of evidenceEdits0731){
 const q=examQ(id);
 if(!q||q.options[q.answer]!==previous||q.sourceStatus!=='topic-reference'||!approvedEducationalSource(url)) throw Error(id);
 Object.assign(q,{prompt,options,solution:note,sourceEvidence:note,sourceStatus:'official-answer-reference',sourceRefs:[...new Set([url,...q.sourceRefs])]});
 const refs=officialTopicSources[q.topicId];
 if(!refs.some(([ref])=>ref===url)) refs.push([url,label]);
}
validateOfficialTopicSources();
