// V0.7.1: explicit official answer evidence and editorial difficulty assessment.
const root071='https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/';
const refs071={
 language:root071+'defterim/10/tde/files/basic-html/page20.html',
 bursa:root071+'konu-pekistirme/tyt/tarih/files/basic-html/page81.html',
 conquest:root071+'defterim/10/tarih/files/basic-html/page210.html',
 timar:root071+'defterim/10/tarih/files/basic-html/page131.html',
 vakif:root071+'kavram_calismalari/10/tarih/tek/files/basic-html/page267.html',
 kanuni:root071+'defterim/10/tarih/files/basic-html/page239.html',
 chronology:root071+'tarih/10/unite5/files/basic-html/page21.html',
 balkans:root071+'tcinkilaptarihiveataturkculuk/12/unite1/files/basic-html/page12.html',
 mondros:root071+'tcinkilaptarihiveataturkculuk/12/unite1/files/basic-html/page29.html',
 delta:root071+'cografya/10/unite1/files/basic-html/page48.html',
 gazne:root071+'tarih/9/unite6/files/basic-html/page9.html',
 caravan:root071+'defterim/10/tarih/files/basic-html/page27.html',
 misir:root071+'tarih/10/unite5/files/basic-html/page20.html'
};
const audited071=[
 ['full045062','Eski Türkçe','language','MEB Türkçenin tarihî gelişimi tablosu, Köktürk Türkçesini Eski Türkçe döneminde sınıflandırır.'],
 ['full048061','Eski Türkçe','language','Orhun Abideleri Köktürk Türkçesi sütunundadır; bu sütun Eski Türkçe dönemine aittir.'],
 ['full045067','Başkent hâline gelmesi','bursa','MEB Bursa kuşatmasının Orhan Bey zamanında tamamlandığını ve kentin başkent yapıldığını açıklar.'],
 ['full048065','Orhan Gazi','bursa','Bursa’nın alınması ve başkent yapılması Orhan Bey dönemiyle ilişkilendirilir.'],
 ['full045070','Bizans İmparatorluğu','conquest','MEB fetih sonuçları arasında Doğu Roma devletinin sona ermesini belirtir.'],
 ['full045071',"İstanbul'un fethi",'conquest','Fetih Anadolu ve Rumeli arasındaki Osmanlı topraklarının bütünlüğünü sağlamıştır.'],
 ['full048070','Toprak bütünlüğünü güçlendirmesi','conquest','Fetih sonuçları arasında Anadolu ile Rumeli topraklarının birleşmesi sayılır.'],
 ['full051067',"İstanbul'un başkent olması",'conquest','Fetih sonrasında İstanbul başkent olmuştur.'],
 ['full061067',"Bizans İmparatorluğu'nun sona ermesi",'conquest','Doğu Roma devletinin ortadan kalkması fethin siyasi sonucudur.'],
 ['full048066','Mali kaynak ile askerî hizmet','timar','Tımar, hizmet karşılığı vergi gelirinin tahsisini asker yetiştirme işleviyle birleştirir.'],
 ['full061070','Mali kaynak ve askerî yükümlülük','timar','Tımar sisteminin mali işlevi ve asker besleme görevi aynı başlıkta açıklanır.'],
 ['full048069','Vakıf','vakif','MEB, malların sosyal amaç için sürekli tahsisini ve darüşşifanın tedavi hizmetini vakıf çerçevesinde açıklar.'],
 ['full051073','Vakıf','vakif','Bir malın gelirinin sürekli sosyal hizmete ayrılması vakıf anlayışına örnektir.'],
 ['full048072','Kanuni Sultan Süleyman','kanuni','MEB Kanuni dönemi içinde Rodos’un alınmasını ve Mohaç Muharebesini ele alır; kronoloji 1522 ve 1526 tarihlerini verir.'],
 ['full051069','Kanuni Sultan Süleyman','kanuni','MEB metninde 1526 Mohaç Muharebesindeki Osmanlı ordusunun komutanı Kanuni olarak belirtilir.'],
 ['full048079','Sonra','balkans','MEB Uşi için 18 Ekim 1912, Londra için 30 Mayıs 1913 tarihini verir.'],
 ['full051078','Uşi Antlaşması','balkans','Trablusgarp Savaşı sonunda İtalya ile 1912’de Uşi Antlaşması yapılmıştır.'],
 ['full061078',"Kuzey Afrika'daki egemenlik mücadelesi",'balkans','Trablusgarp’ın İtalya’ya bırakılmasıyla Osmanlı’nın Kuzey Afrika’daki varlığı sona ermiştir.'],
 ['full048080','Ekim 1918','mondros','Ateşkes 30 Ekim 1918 tarihinde imzalanmıştır.'],
 ['full048081','Ülke egemenliğini','mondros','7. madde stratejik noktaların işgaline olanak tanır; bu durum ülke üzerindeki egemenliği tehdit eder.'],
 ['full048089','Delta ovası','delta','MEB Karadeniz kıyılarındaki deltalar arasında Çarşamba ve Bafra örneklerini verir.'],
 ['full051063','Gazneliler','gazne','Gazneli Mahmud’un Hindistan seferleri Gazneli Devleti başlığında anlatılır.'],
 ['full061063','Güney Asya','gazne','MEB seferlerin yönünü Hindistan olarak belirtir; Hindistan Güney Asya’dadır.'],
 ['full051065','Ticaret güvenliğini ve konaklamayı desteklemek','caravan','Kervansaraylar ticaret yollarındaki konaklama yapılarıdır; MEB aynı bağlamda tüccarları korumaya yönelik düzenlemeleri açıklar.'],
 ['full061065','Tüccar ve yolcuların güvenli konaklaması','caravan','Ticaret yollarında konaklama ihtiyacına hizmet eden kervansarayların işlevi bu cevabı destekler.'],
 ['full051068','Memlükler','misir','Ridaniye ve Mısır seferi Memlük Devleti ile yürütülen mücadele içinde anlatılır.']
];
for(const [id,answer,key,evidence] of audited071){const q=examQ(id),url=refs071[key];if(!q||q.options[q.answer]!==answer||q.sourceStatus!=='topic-reference'||!approvedEducationalSource(url))throw Error('071 audit '+id);q.sourceStatus='official-answer-reference';q.sourceEvidence=evidence;q.sourceRefs=[...new Set([url,...q.sourceRefs])];if(key==='kanuni')q.sourceRefs.push(refs071.chronology);}
const difficulty071=[
 ['ex01','Kolay','90','Boş kısmı 3/5 olarak bulup 150 ile çarpma.'],
 ['ex06','Kolay','180','Tek yüzde indirimi; 240×0,75.'],
 ['ex11','Kolay','9','Her iki tarafı 3’e bölme ve 2 ekleme.'],
 ['ex12','Orta','27','Oran toplamı 5; birim pay 9; su 3×9.'],
 ['ex13','Orta','−19','Çarpma önceliği ve negatif işaretli çıkarma.'],
 ['ex14','Orta','80','Yüzde artışın ters işlemi, 96/1,2.'],
 ['ex15','Orta','40','Kalan kesri belirleyip 25/(5/8).'],
 ['ex04111','Kolay','4','Birleşim elemanlarını tekrarsız sayma.'],
 ['ex04112','Kolay','25','Tek birleşim formülü: 14+16−5.'],
 ['ex04113','Kolay','{d}','B kümesinden ortak elemanı çıkarma.'],
 ['ex04114','Orta','7','Birleşim 33, tümleyeni 40−33.'],
 ['ex04115','Kolay','14','Ayrık kümeler için 23−9.'],
 ['ex04116','Kolay','13','Tam kareyi tanıma.'],
 ['ex04117','Kolay','10√2','200=100×2 ayrıştırması.'],
 ['ex04118','Orta','7√3','İki kökü sadeleştirip katsayıları toplama.'],
 ['ex04119','Kolay','8','Pozitif köklerin çarpımı √64.'],
 ['ex04120','Orta','1','Köklü ifadeleri sadeleştirme ve bölme.'],
 ['full043031','Kolay','−2','Çarpma önceliği ve tam sayı toplama.'],
 ['full043032','Kolay','0','İki çarpımın farkı.'],
 ['full043052','Kolay','26','Birleşim formülüne doğrudan yerleştirme.'],
 ['full043053','Orta','4√3','İki kökü ortak kök cinsinden yazma.'],
 ['full043054','Kolay','15','√225 tam kare.'],
 ['full045031','Kolay','−11','Sıralı iki işaretli değişim.'],
 ['full045032','Kolay','2','Başlangıç −3, ardından +9 ve −4.']
];
for(const [id,difficulty,answer,reason] of difficulty071){const q=examQ(id);if(!q||q.options[q.answer]!==answer||q.difficultyBasis!=='provisional-heuristic')throw Error('071 difficulty '+id);q.difficulty=difficulty;q.difficultyBasis='editorial-estimate';q.difficultyNote=reason;}
const lessons071=[
 ['conquest','Fetih sonuçlarını ayırma','Fetih sonuçları siyasi, idari ve coğrafi olarak ayrı düşünülebilir.','Devletin sonu / başkent / toprak bütünlüğü','Bizans’ın sona ermesi ile Anadolu-Rumeli bağlantısının güçlenmesi nasıl ayrılır?',['İlki siyasi sonuçtur.','İkincisi toprak bütünlüğüyle ilgilidir.'],'Başkent değişikliğini fetih öncesine yerleştirme.',refs071.conquest],
 ['ottomanTimar','Gelir ve hizmet ilişkisi','Tımar sisteminde toprağın mülkiyeti yerine belirli gelirleri toplama yetkisinin tahsisi öne çıkar.','Gelir tahsisi → hizmet','Tımarlı sipahiye doğrudan toprağın özel mülkiyeti mi verilirdi?',['Miri toprak devletindir.','Hizmet karşılığında vergi geliri tahsis edilir.'],'Gelir toplama yetkisini mülkiyetle karıştırma.',refs071.timar],
 ['ottomanVakif','Sosyal hizmetin finansmanı','Vakıf malı veya geliri belirli bir toplumsal hizmete ayrılabilir.','Kaynak → sürekli sosyal hizmet','Bir dükkânın gelirinden hastane masrafı karşılanıyorsa neyi düşünmelisin?',['Gelir tahsisi belirlenir.','Vakıf düzeniyle ilişkilendirilir.'],'Vakıf ile tek seferlik bağışı eş anlamlı sayma.',refs071.vakif],
 ['ottomanBalkans','Uşi ve Londra kronolojisi','Uşi Trablusgarp Savaşı sonu, Londra ise Birinci Balkan Savaşı ile ilgilidir.','1912 Uşi → 1913 Londra','İki antlaşmadan önce imzalanan hangisidir?',['Uşi 18 Ekim 1912.','Londra 30 Mayıs 1913; önce Uşi.'],'Londra’yı Trablusgarp Savaşı sonuna yerleştirme.',refs071.balkans],
 ['mondros','İşgal hükmünün sonucu','Mondros 7. madde, güvenlik gerekçesiyle stratejik yerlerin işgaline dayanak oluşturmuştur.','İşgal yetkisi → egemenlik tehdidi','Bu hüküm Osmanlı Devleti’nin hangi alanını tehdit eder?',['Topraklar üzerinde dış müdahaleye imkân verir.','Ülke egemenliği tehdit edilir.'],'Ateşkesi kalıcı barış antlaşması sanma.',refs071.mondros],
 ['landforms','Delta örneklerini tanıma','Delta, kıyıya ulaşan akarsu malzemesinin birikimiyle oluşabilen yeryüzü şeklidir.','Akarsu birikimi → delta','Bafra ile Çarşamba hangi ortak kıyı şekline örnektir?',['Her ikisi Karadeniz kıyısındadır.','Her ikisi delta ovasıdır.'],'Delta ile falezi karıştırma.',refs071.delta]
];
for(const [id,title,text,rule,example,steps,pitfall,url] of lessons071){const t=topicBy(id);t.sections.push({title,text,rule,example,steps,pitfall});if(!officialTopicSources[id].some(x=>x[0]===url))officialTopicSources[id].push([url,'MEB · Cevap dayanağı V0.7.1']);t.additionalSources=officialTopicSources[id].slice(1);}
validateOfficialTopicSources();
// Separate practice, interactive and examination denominators; no synthetic mastery or scores.
let progressPeriod071='7';
function progressRows071(period=progressPeriod071,level=s.level,day=dayKey()){
 const cutoff=period==='all'?null:reviewDay(day,-(period==='30'?29:6));
 const inRange=d=>d<=day&&(!cutoff||d>=cutoff);
 const rows=subjects.map(subject=>({subject,topics:educationContent.topics.filter(t=>t.subject===subject).length,completed:0,practice:0,practiceRight:0,interactive:0,interactiveRight:0,exam:0,examRight:0,examWrong:0,examBlank:0,due:0}));
 const map=new Map(rows.map(r=>[r.subject,r])),qmap=new Map(questionBank.map(q=>[q.id,q]));
 for(const e of s.activity){if(e.level!==level)continue;if(e.kind==='lesson'){const r=map.get(topicBy(e.id)?.subject);if(r)r.completed++;continue;}if(e.kind!=='answer'||!inRange(e.day))continue;const q=qmap.get(e.id),r=map.get(topicBy(q?.topic)?.subject);if(r){r.practice++;if(e.selected===q.answer)r.practiceRight++;}}
 for(const e of s.interactive){if(e.level!==level||!inRange(e.day))continue;const r=map.get(topicBy(interactiveBy(e.id)?.topic)?.subject);if(r){r.interactive++;if(e.correct)r.interactiveRight++;}}
 for(const e of s.examState.history){if(e.level!==level||!inRange(dayKey(new Date(e.ended))))continue;const exam=examBy(e.exam);if(!exam)continue;for(const [i,id] of exam.ids.entries()){const q=examQ(id),r=map.get(q?.subject);if(!r)continue;r.exam++;if(e.answers[i]===null)r.examBlank++;else if(e.answers[i]===q.answer)r.examRight++;else r.examWrong++;}}
 for(const e of s.reviews){if(e.level!==level||e.due>day)continue;const q=reviewQuestion(e.id),r=map.get(reviewSubject(q));if(r)r.due++;}
 return rows;
}
function progressView071(){
 leaveEducation();reviewSync();
 const rows=progressRows071(),total=k=>rows.reduce((n,r)=>n+r[k],0),pct=(a,b)=>b?Math.round(a/b*100)+'%':'—';
 set(header('Gelişim merkezi')+'<p>'+esc(s.level)+' · Yalnızca bu profildeki gerçek kayıtların</p><div class="progress-tabs071" role="group" aria-label="Dönem">'+[['7','7 gün'],['30','30 gün'],['all','Tümü']].map(([id,label])=>'<button data-a="progressPeriod071" data-v="'+id+'" aria-pressed="'+(progressPeriod071===id)+'">'+label+'</button>').join('')+'</div><section class="card"><div class="route-metrics070"><div><b>'+total('practice')+'</b><small>İlk test cevabı</small></div><div><b>'+total('interactive')+'</b><small>İlk interaktif cevap</small></div><div><b>'+total('exam')+'</b><small>Deneme karşılaşması</small></div></div><p>Deneme neti: <b>'+examNet(total('examRight')-total('examWrong')/4)+'</b> · '+total('examBlank')+' boş</p><small>Deneme karşılaşmaları tekrar çözülmüş denemeleri de kapsar; resmî puan değildir.</small></section>'+rows.map(r=>'<article class="card progress-subject071"><div class="row between"><h2>'+esc(r.subject)+'</h2><small>'+r.completed+'/'+r.topics+' konu (tüm zamanlar)</small></div><div class="track"><i style="width:'+Math.min(100,r.topics?100*r.completed/r.topics:0)+'%"></i></div><div class="progress-grid071"><div><small>Test</small><b>'+r.practiceRight+'/'+r.practice+'</b><small>'+pct(r.practiceRight,r.practice)+'</small></div><div><small>İnteraktif</small><b>'+r.interactiveRight+'/'+r.interactive+'</b><small>'+pct(r.interactiveRight,r.interactive)+'</small></div><div><small>Deneme</small><b>'+examNet(r.examRight-r.examWrong/4)+' net</b><small>'+r.examRight+'D · '+r.examWrong+'Y · '+r.examBlank+'B</small></div></div><p>'+r.due+' hazır tekrar (bugün)</p>'+eduBtn('Konulara git','course',r.subject,'wide plain')+'</article>').join('')+eduBtn('Kişisel çalışma rotası','tab','Koç','wide primary')+eduBtn('Profile dön','profileGo','','wide plain')+nav());
}
progressView057=progressView071;
function progressAction071(a,v){if(a!=='progressPeriod071')return false;if(['7','30','all'].includes(v)){progressPeriod071=v;progressView071();}return true;}
const prevDashboard071=dashboard;
dashboard=function(){return prevDashboard071().replace('<div class="section-head"><h2>Çalışma araçları</h2></div>',()=>'<div class="section-head"><h2>Çalışma araçları</h2>'+eduBtn('Gelişimim','progress057','','plain')+'</div>');};
const basePack071=packBackup057;packBackup057=function(){return {...basePack071(),appVersion:'0.7.1'}};
