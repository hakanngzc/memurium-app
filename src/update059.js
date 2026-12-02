// V0.5.9: official answer evidence, worked lessons, original practice and exam diagnostics.
const root059='https://ogmmateryal.eba.gov.tr/panel/';
const book059=p=>root059+'upload/etkilesimli/kitap/'+p;
const sources059={
 assembly1920:'https://www.tbmm.gov.tr/anayasa/yirmi-bir-teskilati-esasiye-kanunu',
 peace1923:book059('calisma_defteri/f3/12/tarih/files/basic-html/page5.html'),
 fronts:book059('tcinkilaptarihiveataturkculuk/12/unite2/files/basic-html/page42.html'),
 reforms:root059+'panel/CozumluSoruOnizle.aspx?alistirmaId=13636',
 principles:book059('tcinkilaptarihiveataturkculuk/12/unite3/files/basic-html/page34.html'),
 vegetation:book059('cografya/9/usak/unite1/bolum345/files/basic-html/page93.html'),
 riverBasins:book059('kavram_calismalari/10/cografya/tek/files/basic-html/page34.html'),
 energy:book059('defterim/9/fizik/files/basic-html/page152.html'),
 ottomanOrhan:book059('konu-pekistirme/ayt/tarih/files/basic-html/page91.html')
};
const evidence059=[
 ['assembly1920','1921 Anayasası millî egemenliği temel alır.',['full045078','full048083'],'Millî egemenlik','Kolay'],
 ['peace1923','Mudanya ateşkesi kalıcı barışın hazırlığıdır; Lozan görüşmeleri onu izler.',['full045081','full051084'],'Lozan','Kolay'],
 ['peace1923','Lozan ile Sevr uygulanmadan geçersiz kalmıştır.',['full045082'],'Sevr','Kolay'],
 ['peace1923','Mudanya 1922, Lozan 1923 yılında gerçekleşmiştir.',['full048085'],'Mudanya ardından Lozan','Kolay'],
 ['fronts','I. İnönü Batı Cephesi muharebelerindendir.',['full045079'],'Batı Cephesi','Kolay'],
 ['fronts','Sakarya sonrasında Büyük Taarruz gerçekleşmiştir.',['full045080'],'Büyük Taarruz','Kolay'],
 ['fronts','Gümrü Antlaşması Doğu Cephesi ile ilişkilidir.',['full048084'],'Doğu','Kolay'],
 ['fronts','Doğu Cephesi antlaşmalarından biri Gümrü Antlaşmasıdır.',['full051083'],'Gümrü Antlaşması','Kolay'],
 ['reforms','Tevhid-i Tedrisat eğitim kurumlarını ortak bir yönetim altında toplamıştır.',['full045083'],'Öğretim birliğini sağlamak','Kolay'],
 ['reforms','Öğretim birliği düzenlemesi Tevhid-i Tedrisat Kanunudur.',['full048086'],'Tevhid-i Tedrisat','Kolay'],
 ['principles','Halifeliğin kaldırılması laik devlet düzeniyle ilişkili siyasi inkılaptır.',['full051085'],'Siyasi ve laik devlet düzeni','Orta'],
 ['vegetation','İç Anadolu karasal ikliminin doğal ot topluluğu bozkırdır.',['full045093','full048095'],'Bozkır','Kolay'],
 ['riverBasins','Denize çıkışı olmayan havza kapalı havzadır.',['full045095','full048090'],'Kapalı havza','Kolay'],
 ['riverBasins','Denize ulaşan akarsu havzası açık havzadır.',['full051090'],'Açık havza','Kolay'],
 ['energy','Rüzgâr türbinleri hava hareketinin enerjisinden faydalanır.',['full045104'],'Hareket eden hava','Kolay'],
 ['energy','Yeryüzüne yayılan yer içi ısısı jeotermal enerjidir.',['full048104'],'Jeotermal','Kolay'],
 ['energy','Güneş yenilenebilir kaynaktır; fosil yakıt değildir.',['full048105'],'Güneş enerjisi','Kolay'],
 ['energy','Hidroelektrik üretiminde suyun potansiyel ve hareket enerjisi kullanılır.',['full051100'],'Akan veya düşen suyun enerjisi','Kolay'],
 ['ottomanOrhan','Çimpe Kalesi Rumeli’ye geçişi desteklemiştir.',['full051066'],"Çimpe Kalesi'nin elde edilmesi",'Kolay']
];
for(const [topic,evidence,ids,key,difficulty] of evidence059){for(const id of ids){const q=examQuestions.find(q=>q.id===id);if(!q||q.options[q.answer]!==key||q.sourceStatus!=='topic-reference')throw Error('059 audit '+id);Object.assign(q,{sourceStatus:'official-answer-reference',sourceEvidence:evidence,sourceRefs:[...new Set([sources059[topic],...(q.sourceRefs||[])])],difficulty,difficultyBasis:'editorial-estimate'});}}
const lessons059=[
 ['assembly1920','Anayasanın yapısını yorumlama','1921 metni kısa, esnek ve kuvvetler birliğine dayalıdır.','Milli egemenlik; meclis hükûmeti; esnek anayasa','Değişiklik için özel nitelikli çoğunluk aranmayan bir anayasa nasıl sınıflandırılır?',['Değişiklik usulünü incele.','Özel bir güçleştirilmiş usul bulunmadığı için esnek anayasa olarak değerlendirilir.'],'Kısa metin olması ile değiştirilme usulünü birbirine karıştırma.'],
 ['peace1923','Ateşkesten diplomatik çözüme','Mudanya savaşın sonlandırılmasına, Lozan kalıcı barışa yönelmiştir.','Mudanya 1922 → Lozan 1923','Türk heyetinin Lozan’a gönderilmesinden önce hangi diplomatik aşama gerçekleşti?',['Önce askerî mücadelenin sona erdiği aşamayı belirle.','Mudanya ateşkesi, Lozan barış görüşmelerinden önce gelir.'],'Ateşkes ile barış antlaşmasının işlevini aynı sayma.'],
 ['fronts','Cephe ve diplomasi ilişkisi','Cephelerin sonuçları farklı diplomatik gelişmelerle bağlantılıdır.','Doğu: Gümrü; Güney: Ankara; Batı: Mudanya','Ankara Antlaşması ile ilişkilendirilen cepheyi belirle.',['Anlaşmanın tarafları ve bölgesi önemlidir.','Fransa ile yapılan Ankara Antlaşması Güney Cephesi bağlamındadır.'],'Gümrü ile Ankara antlaşmalarını aynı cepheye yerleştirme.'],
 ['reforms','Eğitim yönetiminde birlik','Öğretim birliği farklı kurumların ortak eğitim yönetimine bağlanmasını sağlar.','Tevhid-i Tedrisat = öğretim birliği','Farklı denetimlere bağlı okulların tek bakanlık altında toplanması hangi dönüşüme örnektir?',['Düzenlemenin alanı eğitimdir.','Amaç kurumlar arasında ortak eğitim yönetimi kurmaktır.'],'Harf inkılabı yazı sistemiyle, öğretim birliği kurumların yönetimiyle ilgilidir.'],
 ['principles','İnkılapları amacına göre ayırma','Bir düzenleme birden çok ilkeyle bağlantılı olabilir; sorunun vurgusu belirleyicidir.','Laiklik: din ve devlet işlerinin ayrılması; Cumhuriyetçilik: millî egemenlik','Dini yönetim makamlarının siyasi yetkisinin sona ermesi hangi ilke açısından değerlendirilir?',['Düzenlemenin din ve devlet ilişkisine etkisine bak.','Laiklik bağlantısı doğrudandır.'],'Her inkılabı yalnız bir ilkeyle ilişkilendirmek zorunda değilsin.'],
 ['vegetation','Karasal iklim ve ot toplulukları','İç Anadolu’da yağışın sınırlı olduğu karasal koşullar bozkırların yaygınlaşmasını destekler.','Yağış ve sıcaklık koşulları bitki örtüsünü etkiler','Yazın kuruyan kısa otların yaygın olduğu İç Anadolu sahasında hangi örtü beklenir?',['İklim ve yağış koşulunu belirle.','Bozkır, bu koşullarla uyumlu doğal ot topluluğudur.'],'Her kurak alanda maki bulunduğunu düşünme.'],
 ['riverBasins','Havzayı akış yolu ile belirleme','Bir gölün denize çıkışı olup olmadığı, havzasının türünü belirlemede önemlidir.','Deniz bağlantısı varsa açık; yoksa kapalı','Bir gölden çıkan akarsu başka bir nehir üzerinden denize ulaşıyor. Havza türü nedir?',['Suyu gölün çıkışından itibaren izle.','Denize ulaşabildiği için açık havzadır.'],'Göl bulunan her havzayı kapalı sanma.'],
 ['energy','Kaynak ile dönüşümü eşleştirme','Elektrik üretiminde doğal kaynak farklı biçimlerde enerji sağlar.','Güneş: ışınım; su: potansiyel enerji; rüzgâr: hareket; jeotermal: iç ısı','Sıcak yer altı akışkanıyla merkezi ısıtma yapan tesis hangi kaynağı kullanır?',['Enerji kaynağı yer içinden gelen ısıdır.','Jeotermal kaynak kullanılır; mutlaka elektrik üretimi gerekmez.'],'Enerji kaynağı ile kullanım biçimini birbirine karıştırma.'],
 ['ottomanOrhan','Rumeli’ye geçişin anlamı','Çimpe Kalesi’nin alınması Osmanlıların Rumeli’de kalıcı bir üs edinmesini destekledi.','Üs edinme → Rumeli’de ilerleme','Bir yarımadadaki kalenin askeri üs olarak kullanılması hangi imkânı artırır?',['Kalenin Anadolu dışındaki konumuna bak.','Rumeli’deki faaliyetlerin sürdürülmesini kolaylaştırır.'],'Rumeli’ye geçişi İstanbul’un fethi ile aynı olay sayma.']
];
for(const [id,title,text,rule,example,steps,pitfall] of lessons059){const t=educationContent.topics.find(t=>t.id===id);t.sections.push({title,text,rule,example,steps,pitfall});const url=sources059[id];if(!officialTopicSources[id].some(r=>r[0]===url))officialTopicSources[id].push([url,'Resmî kaynak · V0.5.9']);}
const practice059=[
 ['assembly1920','1921 Anayasasının çerçeve anayasa olarak nitelenmesinde aşağıdakilerden hangisi etkilidir?','Kısa ve genel hükümler içermesi','Çok ayrıntılı olması|Değiştirilemez olması|Çift meclisli olması|Yargı kararlarından oluşması','Çerçeve niteliği metnin kısa ve temel düzenlemelerle sınırlı olmasıyla ilgilidir.','Orta'],
 ['assembly1920','1921 Anayasasında kuvvetler birliği hangi hükûmet sistemiyle birlikte benimsenmiştir?','Meclis hükûmeti','Başkanlık|Yarı başkanlık|Mutlak monarşi|Federal başkanlık','1921 Anayasası meclis hükûmeti sistemini esas almıştır.','Kolay'],
 ['peace1923','Lozan görüşmelerine İstanbul Hükûmetinin de çağrılması üzerine TBMM hangi adımı attı?','Saltanatı kaldırdı','Halifeliği kaldırdı|Ankara’yı başkent yaptı|Harf inkılabını yaptı|Medeni Kanunu kabul etti','İki ayrı temsil merkezini ortadan kaldırmak için saltanat kaldırıldı.','Orta'],
 ['peace1923','Mudanya görüşmelerindeki başarısından sonra Lozan Türk heyetine başkanlık eden kişi kimdir?','İsmet Paşa','Kâzım Karabekir|Rauf Orbay|Ali Fuat Cebesoy|Fevzi Çakmak','İsmet Paşa Mudanya sonrasında Dışişleri Bakanı ve Lozan heyeti başkanı oldu.','Kolay'],
 ['fronts','Kurtuluş Savaşı’nda Güney Cephesiyle ilişkili antlaşma aşağıdakilerden hangisidir?','1921 Ankara Antlaşması','Gümrü|Kars|Moskova|Mudanya','Ankara Antlaşması Fransa ile Güney Cephesi bağlamında yapılmıştır.','Kolay'],
 ['fronts','Kütahya-Eskişehir Muharebelerinden sonra ordunun ihtiyaçlarını karşılamak amacıyla hangi düzenleme yapıldı?','Tekâlif-i Milliye emirleri','Kabotaj Kanunu|Tevhid-i Tedrisat|Takrir-i Sükûn|Hıyanet-i Vataniye Kanunu','Tekâlif-i Milliye emirleri bu dönemde ordunun ihtiyaçlarını karşılamaya yöneliktir.','Orta'],
 ['reforms','Öğretim birliği kapsamında yabancı ve azınlık okullarının durumu için hangisi doğrudur?','Ortak eğitim yönetimine bağlanmaları','Bütününün üniversiteye çevrilmesi|Askerî yönetime bırakılmaları|Denetimsiz kalmaları|Vergi dairesine bağlanmaları','Tevhid-i Tedrisat farklı okul türlerini ortak eğitim yönetimi altında topladı.','Orta'],
 ['principles','Kapitülasyonların kaldırılması MEB ilke tablosunda hangi ilkeyle ilişkilendirilir?','Milliyetçilik','Halkçılık|İnkılapçılık|Laiklik|Cumhuriyetçilik','Ekonomik ve hukuki bağımsızlık vurgusu milliyetçilikle ilişkilendirilir.','Orta'],
 ['riverBasins','Uluabat Gölü’nün sularının Susurluk sistemiyle denize ulaşması hangi özelliğini gösterir?','Açık havzalı olmasını','Kapalı havzalı olmasını|Buzul kökenli olmasını|Tuzlu göl olmasını|Yapay göl olmasını','Denizle doğal akış bağlantısı açık havza özelliğini gösterir.','Orta'],
 ['riverBasins','Komşu iki akarsu havzasını ayıran doğal sınır nasıl adlandırılır?','Su bölümü çizgisi','Akarsu ağzı|Delta|Kıyı çizgisi|Taban seviyesi','Su bölümü çizgisi akışın farklı havzalara yöneldiği sınırdır.','Kolay'],
 ['energy','Fotovoltaik sistemlerde elektrik enerjisine dönüştürülen doğal kaynak hangisidir?','Güneş ışınımı','Kömür|Yer içi ısısı|Doğal gaz|Akarsu akışı','Fotovoltaik sistem ışınımı doğrudan elektrik enerjisine dönüştürür.','Kolay'],
 ['energy','Bir elektrik üretim tesisinde su önce yüksekte depolanıyor. Depolanan suyun temel enerji türü nedir?','Potansiyel enerji','Kimyasal enerji|Nükleer enerji|Işık enerjisi|Ses enerjisi','Yüksekteki su yer çekimine bağlı potansiyel enerjiye sahiptir.','Orta'],
 ['energy','Fosil yakıt grubuna girmeyen fakat yenilenemez kaynak olarak sınıflandırılan enerji türü hangisidir?','Nükleer enerji','Rüzgâr|Güneş|Hidroelektrik|Jeotermal','Nükleer enerji sınırlı yakıt kaynaklarına dayanır; fosil yakıt değildir.','Orta'],
 ['ottomanOrhan','Orhan Bey dönemindeki Çimpe kazanımının önemini konum açısından en iyi açıklayan ifade hangisidir?','Rumeli’de üs sağlaması','Anadolu’dan çekilmeyi sağlaması|Mısır’a deniz yolu açması|Karadeniz ticaretini sona erdirmesi|Başkent Ankara’yı savunması','Kalenin Gelibolu’daki konumu Rumeli’deki faaliyetler için üs oluşturdu.','Orta']
];
for(const [i,[topic,prompt,correct,wrong,solution,difficulty]] of practice059.entries()){const answer=(i*3+2)%5,options=wrong.split('|');options.splice(answer,0,correct);const id='q059'+String(i+1).padStart(3,'0');if(new Set(options).size!==5||questionBank.some(q=>q.id===id))throw Error(id);questionBank.push({id,topic,prompt,options,answer,solution,difficulty,difficultyBasis:'editorial-estimate',hint:'Sorudaki temel kavramı veya olayın amacını belirle.',feedback:options.map((_,j)=>j===answer?'':solution),sourceRefs:[sources059[topic]],sourceStatus:'official-answer-reference',sourceEvidence:solution});}
validateOfficialTopicSources();
// Explicit curriculum mapping for the 51 legacy exam items, reviewed by prompt.
const legacyExamTopics059={
  "fractions": [
    "ex01",
    "ex15"
  ],
  "spelling": [
    "ex02"
  ],
  "assembly1920": [
    "ex03",
    "ex08"
  ],
  "climate": [
    "ex04",
    "ex09",
    "ex032g06",
    "ex032g07"
  ],
  "president": [
    "ex05",
    "ex032v08"
  ],
  "percent": [
    "ex06",
    "ex14"
  ],
  "punctuation": [
    "ex07"
  ],
  "powers": [
    "ex10",
    "ex032v07"
  ],
  "equations": [
    "ex11"
  ],
  "ratio": [
    "ex12"
  ],
  "integers": [
    "ex13"
  ],
  "paragraph": [
    "ex031a",
    "ex031b",
    "ex031c",
    "ex031d",
    "ex031e"
  ],
  "peace1923": [
    "ex031f",
    "ex031g",
    "ex031h",
    "ex031i",
    "ex031j"
  ],
  "riverBasins": [
    "ex032g01",
    "ex032g02",
    "ex032g03",
    "ex032g04",
    "ex032g08",
    "ex032g09"
  ],
  "climateTurkey": [
    "ex032g05",
    "ex032g10"
  ],
  "basicRights": [
    "ex032v01",
    "ex032v02",
    "ex032v03",
    "ex032v04",
    "ex032v05",
    "ex032v09",
    "ex032v10"
  ],
  "parliament": [
    "ex032v06"
  ],
  "earlyTurks": [
    "ex033h01",
    "ex033h02",
    "ex033h03"
  ],
  "ottomanOrhan": [
    "ex033h04",
    "ex033h05",
    "ex033h06"
  ]
};
for(const [topic,ids] of Object.entries(legacyExamTopics059)){const t=topicBy(topic);if(!t)throw Error('Unknown legacy topic '+topic);for(const id of ids){const q=examQ(id);if(!q||q.subject!==t.subject||q.topicId&&q.topicId!==topic)throw Error('Invalid legacy exam topic '+id);q.topicId=topic;}}
// The report uses persisted responses; no new statistics or score are fabricated.
function examTopicStats059(r){const rows=new Map(),e=examBy(r.exam);for(const [i,id] of e.ids.entries()){const q=examQ(id),t=topicBy(q.topicId),key=t?.id||q.subject+'|'+q.topic;const a=rows.get(key)||{id:t?.id||'',title:t?.title||q.topic,subject:q.subject,total:0,correct:0,wrong:0,blank:0};a.total++;if(r.answers[i]===null)a.blank++;else if(r.answers[i]===q.answer)a.correct++;else a.wrong++;rows.set(key,a)}return [...rows.values()].map(x=>({...x,net:x.correct-x.wrong/4})).sort((a,b)=>(b.wrong+b.blank)/(b.total||1)-(a.wrong+a.blank)/(a.total||1)||b.total-a.total||a.title.localeCompare(b.title,'tr'));}
function examReview059(r,filter='needs'){const e=examBy(r.exam);return e.ids.map((id,i)=>({q:examQ(id),a:r.answers[i],i})).filter(({q,a})=>filter==='all'||filter==='needs'&&a!==q.answer||filter==='wrong'&&a!==null&&a!==q.answer||filter==='blank'&&a===null||filter==='correct'&&a===q.answer);}
let result059=null,filter059='needs';
function renderExamResult059(r,filter='needs'){if(!r)return showExamLobby();result059=r;filter059=filter;const e=examBy(r.exam),st=examStats(r),rows=examTopicStats059(r),p076=examReviewModel076(r,filter),items=p076.items;set('<div class="hero exam-result"><small>'+esc(e.title)+'</small><h1>'+examNet(st.net)+' net</h1><p>'+st.correct+' doğru · '+st.wrong+' yanlış · '+st.blank+' boş</p><small>'+examTime(Math.floor((r.ended-r.started)/1000))+' kullanılan süre · '+(r.reason==='timeout'?'Süre doldu':'Tamamlandı')+'</small></div>'+examSectionResults(e,r.answers)+'<section class="card"><h2>Ders analizi</h2>'+Object.entries(st.bySubject).map(([name,v])=>'<div class="exam-analysis"><b>'+esc(name)+'</b><div class="track"><i style="width:'+(v.correct/v.total*100)+'%"></i></div><small>'+v.correct+' doğru · '+v.wrong+' yanlış · '+v.blank+' boş · '+examNet(v.correct-v.wrong/4)+' net</small></div>').join('')+'</section>'+examComparison076(r)+'<details class="card" open><summary><b>Konu bazında çalışma rotası</b></summary><p>Yanlış ve boş oranı yüksek konular önde. Tek deneme kesin seviye ölçümü değildir.</p>'+rows.map(x=>'<div class="exam-section-row"><div class="row between"><b>'+esc(x.title)+'</b><strong>'+examNet(x.net)+' net</strong></div><small>'+x.correct+'D · '+x.wrong+'Y · '+x.blank+'B · '+x.total+' soru</small>'+(x.id&&(x.wrong+x.blank)?eduBtn('Konuyu tekrar et','lesson',x.id,'wide plain'):'')+'</div>').join('')+'</details><section class="card"><h2>Soru inceleme</h2><label for="examFilter059">Cevap durumu</label><select id="examFilter059">'+[['needs','Yanlış ve boş'],['wrong','Yanlış'],['blank','Boş'],['correct','Doğru'],['all','Tümü']].map(([v,t])=>'<option value="'+v+'" '+(v===filter?'selected':'')+'>'+t+'</option>').join('')+'</select>'+examReviewControls076(r,p076)+examReviewNav076(p076)+'</section>'+items.map(({q,a,i})=>'<article class="card"><small>Soru '+(i+1)+' · '+esc(q.subject)+' · '+(a===null?'Boş':a===q.answer?'Doğru':'Yanlış')+'</small>'+questionPassage(q)+'<h2>'+esc(q.prompt)+'</h2><p>Cevabın: '+esc(a===null?'Boş':q.options[a])+'</p><p>Doğru cevap: '+esc(q.options[q.answer])+'</p><p>'+esc(q.solution)+'</p>'+(q.sourceEvidence?'<p class="muted">Dayanak: '+esc(q.sourceEvidence)+'</p>':'')+(q.sourceRefs?.[0]?'<a href="'+esc(q.sourceRefs[0])+'" target="_blank" rel="noopener noreferrer">Kaynak</a>':'')+'</article>').join('')+examReviewNav076(p076)+'<small>4 yanlış 1 doğruyu götürür. Bu net, resmî KPSS puanı değildir.</small>'+eduBtn('Denemelere dön','examLobby','','wide primary')+nav());}
renderExamResult=renderExamResult059;
