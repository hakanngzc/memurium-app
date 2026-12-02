// Central bibliography; instructional and asset attribution are not mixed into lesson screens.
const mapLicense=`MIT License

Copyright (c) 2023 Ali Han

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;
const sourceLink=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
function sourcesView(){leaveEducation();const lessons=subjects.map(subject=>{const rows=educationContent.topics.filter(t=>t.subject===subject);return '<section class="card sources-group"><h2>'+esc(subject)+'</h2>'+rows.map(t=>'<div class="source-entry"><strong>'+esc(t.title)+'</strong><p>'+sourceLink(t.source,t.sourceName)+(t.extraSource?' · '+sourceLink(t.extraSource,'Ek konu özeti'):'')+(t.additionalSources||[]).map(([u,l])=>' · '+sourceLink(u,l)).join('')+'</p></div>').join('')+'</section>'}).join('');set(eduBtn('‹ Profil','profileGo','','plain')+'<div class="edu-head"><h1>Kaynaklar</h1><p>Resmî ders kaynakları ve açık lisanslı materyaller. Konu kaynakları eşleştirildi; V0.5.3 denetim defterine göre 1079/1200 soru için ayrıntılı dayanak kaydı var; 121 soru açık. Çalışma zamanı kaynak etiketleri ile denetim defteri henüz tam eşleşmiyor. Cevap dayanağı denetimi uzman onayı değildir. Sorular özgün alıştırmadır; gerçek ÖSYM sınav sorusu değildir. Okuma metinleri örnek senaryolardır. Tarihî ve sayısal bilgiler ilgili kaynaklara dayanır.</p><p>'+sourceLink(officialKpssScope.url,officialKpssScope.label)+' · '+sourceLink(scopeGuide035,'ÖSYM 2026 Ön Lisans · Tablo 1, s. 30')+' · '+sourceLink(scopeLisans035,'ÖSYM 2026 Lisans GY-GK · Tablo 1, s. 34')+'</p></div>'+lessons+'<section class="card sources-group"><h2>Atanma arşivi</h2>'+Object.values(careerSources).map(x=>'<div class="source-entry">'+sourceLink(x.url,'ÖSYM '+x.period+' · '+x.level)+'</div>').join('')+'<p>'+sourceLink(careerGuide,'2026/1 Tercih kılavuzu ve nitelik kodları')+'</p><p>2025/1: yüklenen ÖSYM TABLO-1/2/3, ortaöğretim, önlisans ve lisans nitelik listeleri ve özel koşullar kod listesi (Temmuz 2025).</p><p>2025/1 ve 2026/1 üç öğrenim düzeyinde tam sonuç arşivi. Her iki dönemin tercih tabloları ve nitelik kodu belgeleri işlendi.</p></section><section class="card sources-group"><h2>Laboratuvar</h2><div class="source-entry"><strong>Tarih</strong><p>'+sourceLink('https://www.ataturkansiklopedisi.gov.tr/detay/330/Mill%C3%AE-M%C3%BCcadele-D%C3%B6neminde-Kongreler','Atatürk Ansiklopedisi')+' · '+sourceLink('https://www.tbmm.gov.tr/Haber/Detay?Id=d2752d22-108e-4185-a79b-a0ce75c656e5','TBMM')+'</p></div><div class="source-entry"><strong>Vatandaşlık</strong><p>'+sourceLink('https://anayasa.gov.tr/tr/mevzuat/anayasa/','Anayasa m. 7–9')+'</p></div><div class="source-entry"><strong>Türkçe</strong><p>'+sourceLink('https://yazim.tdk.gov.tr/content/03-bazi-kelime-ve-eklerin-yazilisi.html','TDK Yazım Kuralları')+'</p></div></section><section class="card sources-group"><h2>Görseller ve lisanslar</h2><strong>Türkiye il haritası</strong><p>'+sourceLink('https://github.com/ali-han/Turkey-SVG-Map','Ali Han · Turkey-SVG-Map')+' · MIT</p><p>Orijinal SVG haritasından hafifletilmiş vektör şekilleri. Eğitim amaçlı, resmî sınır ölçümü değildir; deniz noktaları yaklaşık konumdadır.</p><details><summary>MIT lisans metni</summary><pre class="license-text">'+esc(mapLicense)+'</pre></details></section>'+nav())}
