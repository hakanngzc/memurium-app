// Official 2026 associate-degree guide, printed p. 30, Table 1. Local topic mapping is editorial.
const scope035=[
 ['Genel Yetenek','Sözel bölüm',50,['spelling','punctuation','capitals','paragraph','paragraphStructure','sentenceMeaning','verbalLogic','verbals','verbTense','wordTypes','sentenceParts'],'Dil bilgisi, sözcük anlamı, sözel mantık ve cümle anlamının diğer türleri'],
 ['Genel Yetenek','Sayısal bölüm',50,['fractions','ratio','percent','equations','integers','exponents','divisibility','gcdlcm','absolutevalue','geometryarea','circle','motion','officialCharts','logicOrder','sets','radicals','age','work','mixture'],'Sayısal mantık ve diğer problem/geometri türleri; kümeler ve köklü sayılarda ek alıştırmalar'],
 ['Genel Kültür','Osmanlı öncesi Türk devletleri tarihi',5,['earlyTurks','seljuk','karahan','gazne','anatSeljuk'],'Hunlar, diğer Türk-İslam devletleri, kültür ve medeniyet'],
 ['Genel Kültür','Osmanlı tarihi',15,['ottomanOrhan','conquest','yavuz','kanuni'],'Kuruluşun devamı, yükselme, değişim, dağılma, kültür ve medeniyet'],
 ['Genel Kültür','Atatürk ilkeleri ve inkılap tarihi',20,['congresses','assembly1920','peace1923','reforms','principles','fronts'],'Cephelerin ayrıntıları, diğer inkılaplar ve dış politika'],
 ['Genel Kültür','Çağdaş Türk ve dünya tarihi',5,['postwarTurkey'],'Soğuk Savaş, diğer 20. yüzyıl gelişmeleri'],
 ['Genel Kültür','Türkiye’nin fiziki özellikleri',12,['climate','climateTurkey','riverBasins','landforms','mountains','soils','vegetation'],'Diğer fiziki özellikler, dağ, toprak ve bitki dağılışının ayrıntıları'],
 ['Genel Kültür','Türkiye’nin beşerî özellikleri',5,['populationMigration'],'Yerleşme türleri, nüfusun yapısı ve daha ayrıntılı göç analizi'],
 ['Genel Kültür','Türkiye’nin ekonomik özellikleri',13,['economicSectors','agri','stock','energy','mining','industry'],'Tarım, hayvancılık, maden, sanayi, ulaşım ve ticaret ayrıntıları'],
 ['Genel Kültür','Hukuk başlangıcı',5,['lawIntro'],'Hukukun dalları, kaynakları ve diğer temel kavramlar'],
 ['Genel Kültür','Anayasa ve insan hakları hukuku',5,['powers','basicRights','parliament','president'],'Anayasal ilkeler, devlet organları ve diğer haklar'],
 ['Genel Kültür','İdare',5,['administrationBasics'],'İdari işlemler, denetim ve kamu hizmetleri'],
 ['Genel Kültür','Genel, kültürel ve sosyoekonomik konular',10,['worldHeritage','powerStats'],'Güncel kültürel ve sosyoekonomik gelişmeler, resmî istatistikler ve diğer başlıklar']
];
const scopeLisans035='https://dokuman.osym.gov.tr/pdfdokuman/2026/KPSS/LISANS/kilavuz_Ld01072026.pdf';
const scopeGuide035='https://dokuman.osym.gov.tr/web/2026/8/basvuru-kilavuzu-fqs59p-13083438.pdf';
function scopeView035(){leaveEducation();set(eduBtn('‹ Dersler','lessons','','plain')+'<div class="edu-head"><h1>Sınav kapsamı</h1><p>2026 Ön Lisans ve Lisans GY-GK · yaklaşık ağırlıklar, ilgili test içinde.</p></div>'+['Genel Yetenek','Genel Kültür'].map(group=>'<div class="section-head"><h2>'+group+'</h2></div>'+scope035.filter(r=>r[0]===group).map(r=>'<section class="card scope-card"><div class="scope-title"><strong>'+esc(r[1])+'</strong><span>%'+r[2]+'</span></div><p>'+ (r[3].length?r[3].length+' konu mevcut · Kısmi içerik':'Henüz içerik yok')+'</p><details><summary>İçerikler ve eksikler</summary>'+r[3].map(id=>eduBtn(topicBy(id).title,'lesson',id,'wide plain')).join('')+'<p>'+esc(r[4])+'</p></details></section>').join('')).join('')+'<p class="muted">Konu eşlemesi Memurium çalışma planıdır; ÖSYM ayrıntılı ünite listesi değildir. Ortaöğretimin ayrıntılı kapsam tablosu ayrıca doğrulanacak.</p>'+nav())}
