// Four reusable interaction types; isolated first attempts and spaced repetition.
const interactiveTypes={tf:'Doğru / yanlış',fill:'Boşluk doldurma',match:'Eşleştirme',order:'Sıralama'};
const interactiveBank=[
{id:'ix01',type:'tf',topic:'geometryarea',difficulty:'Kolay',prompt:'Dikdörtgenin alanı, iki komşu kenarının çarpımıdır.',answer:true,solution:'Alan = kısa kenar × uzun kenar.'},
{id:'ix02',type:'tf',topic:'powers',difficulty:'Kolay',prompt:'Anayasanın 7. maddesine göre yasama yetkisi TBMM’ye aittir.',answer:true,solution:'Yasama yetkisi Türk Milleti adına TBMM’nindir.'},
{id:'ix03',type:'tf',topic:'integers',difficulty:'Orta',prompt:'İki negatif tam sayının çarpımı negatiftir.',answer:false,solution:'Aynı işaretli iki sayının çarpımı pozitiftir.'},
{id:'ix04',type:'fill',topic:'geometryarea',difficulty:'Kolay',prompt:'Kenarları 9 cm ve 3 cm olan dikdörtgenin çevresi ___ cm’dir.',answer:['24'],solution:'2 × (9 + 3) = 24 cm.'},
{id:'ix05',type:'fill',topic:'spelling',difficulty:'Orta',prompt:'“Sen ___ bizimle geliyor musun?” cümlesinde ayrı yazılan bağlacı tamamla.',answer:['de'],solution:'Bağlaç olan de ayrı yazılır: Sen de.'},
{id:'ix06',type:'fill',topic:'absolutevalue',difficulty:'Orta',prompt:'−8 ve 5 noktaları arasındaki uzaklık ___ birimdir.',answer:['13'],solution:'|−8 − 5| = 13.'},
{id:'ix07',type:'match',topic:'powers',difficulty:'Orta',prompt:'Devlet organlarını temel yetkileriyle eşleştir.',left:['TBMM','Cumhurbaşkanı','Bağımsız ve tarafsız mahkemeler'],right:['Yargı','Yasama','Yürütme'],answer:[1,2,0],solution:'TBMM yasama, Cumhurbaşkanı yürütme, mahkemeler yargı yetkisini kullanır.'},
{id:'ix08',type:'match',topic:'geometryarea',difficulty:'Zor',prompt:'Şekilleri uygun formüllerle eşleştir.',left:['Dikdörtgen alanı','Dikdörtgen çevresi','Üçgen alanı'],right:['2(a+b)','b×h/2','a×b'],answer:[2,0,1],solution:'Dikdörtgende alan çarpım, çevre kenar toplamı; üçgende alan taban ve yüksekliğin çarpımının yarısıdır.'},
{id:'ix09',type:'match',topic:'punctuation',difficulty:'Orta',prompt:'Noktalama işaretlerini verilen kullanımlarla eşleştir.',left:['Nokta','Soru işareti','İki nokta'],right:['Açıklama öncesi','Tamamlanmış bildirme cümlesi sonu','Soru cümlesi sonu'],answer:[1,2,0],solution:'Nokta bildirme cümlesini bitirir, soru işareti soruyu, iki nokta açıklama başlangıcını belirtebilir.'},
{id:'ix10',type:'order',topic:'congresses',difficulty:'Zor',prompt:'Olayları en eskiden en yeniye sırala.',items:['Sivas Kongresi','Amasya Genelgesi','Erzurum Kongresi','Havza Genelgesi'],answer:[3,1,2,0],solution:'Havza (28 Mayıs), Amasya (22 Haziran), Erzurum (23 Temmuz), Sivas (4 Eylül 1919).'},
{id:'ix11',type:'order',topic:'fractions',difficulty:'Zor',prompt:'Kesirleri küçükten büyüğe sırala.',items:['3/4','1/6','5/12','2/3'],answer:[1,2,3,0],solution:'Ortak payda 12: 2/12 < 5/12 < 8/12 < 9/12.'},
{id:'ix12',type:'order',topic:'absolutevalue',difficulty:'Orta',prompt:'Sayıları küçükten büyüğe sırala.',items:['|−9|','−|4|','|−2|','0'],answer:[1,3,2,0],solution:'−4 < 0 < 2 < 9.'}];
const interactive043=[
  {
    "id": "ix04301",
    "type": "tf",
    "topic": "soils",
    "difficulty": "Kolay",
    "prompt": "Alüvyal topraklar akarsuların taşıdığı malzemelerle oluşabilir.",
    "answer": true,
    "solution": "Akarsu birikimi alüvyal toprak oluşturur."
  },
  {
    "id": "ix04302",
    "type": "tf",
    "topic": "wordTypes",
    "difficulty": "Orta",
    "prompt": "Bir sözcüğün türü bütün cümlelerde mutlaka aynıdır.",
    "answer": false,
    "solution": "Sözcüğün görevi bağlama göre değişebilir."
  },
  {
    "id": "ix04303",
    "type": "fill",
    "topic": "fronts",
    "difficulty": "Orta",
    "prompt": "1921 Ankara Antlaşması Türkiye ile ___ arasında imzalandı.",
    "answer": [
      "Fransa"
    ],
    "solution": "Güney cephesiyle ilişkili antlaşmanın karşı tarafı Fransa'dır."
  },
  {
    "id": "ix04304",
    "type": "fill",
    "topic": "mixture",
    "difficulty": "Orta",
    "prompt": "240 g %25 tuzlu karışımda ___ gram tuz vardır.",
    "answer": [
      "60"
    ],
    "solution": "240×0,25=60."
  },
  {
    "id": "ix04305",
    "type": "match",
    "topic": "vegetation",
    "difficulty": "Orta",
    "prompt": "Bitki topluluklarını yaygın görüldükleri koşullarla eşleştir.",
    "left": [
      "Maki",
      "Bozkır",
      "Nemli kıyı ormanı"
    ],
    "right": [
      "Nemli Karadeniz kıyısı",
      "Akdeniz yaz kuraklığı",
      "Yarı kurak iç kesim"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "solution": "Maki Akdeniz, bozkır yarı kurak iç kesim, nemli orman Karadeniz kıyı kuşağıyla ilişkilidir."
  },
  {
    "id": "ix04306",
    "type": "match",
    "topic": "sentenceParts",
    "difficulty": "Zor",
    "prompt": "'Ada dün kitabı okudu.' cümlesindeki ögeleri eşleştir.",
    "left": [
      "Ada",
      "Dün",
      "Kitabı",
      "Okudu"
    ],
    "right": [
      "Yüklem",
      "Nesne",
      "Özne",
      "Zarf tümleci"
    ],
    "answer": [
      2,
      3,
      1,
      0
    ],
    "solution": "Ada özne, dün zarf, kitabı nesne, okudu yüklemdir."
  },
  {
    "id": "ix04307",
    "type": "order",
    "topic": "fronts",
    "difficulty": "Zor",
    "prompt": "Millî Mücadele gelişmelerini kronolojik sıraya koy.",
    "items": [
      "Mudanya Ateşkesi",
      "Sakarya Muharebesi",
      "Büyük Taarruz",
      "I. İnönü Muharebesi"
    ],
    "answer": [
      3,
      1,
      2,
      0
    ],
    "solution": "I. İnönü, Sakarya, Büyük Taarruz, Mudanya."
  },
  {
    "id": "ix04308",
    "type": "order",
    "topic": "radicals",
    "difficulty": "Orta",
    "prompt": "Pozitif köklü sayıları küçükten büyüğe sırala.",
    "items": [
      "√49",
      "√2",
      "√25",
      "√9"
    ],
    "answer": [
      1,
      3,
      2,
      0
    ],
    "solution": "√2 < 3 < 5 < 7."
  }
];
interactiveBank.push(...interactive043);
const interactiveBy=id=>interactiveBank.find(q=>q.id===id);
const interactiveText=x=>String(x).normalize('NFC').trim().toLocaleLowerCase('tr-TR').replace(/\s+/g,' ');
function interactiveValid(q,a){if(!q)return false;if(q.type==='tf')return typeof a==='boolean';if(q.type==='fill')return typeof a==='string'&&a.trim().length>0&&a.length<=100;const n=q.answer.length;return Array.isArray(a)&&a.length===n&&new Set(a).size===n&&a.every(v=>Number.isInteger(v)&&v>=0&&v<n)}
function interactiveCorrect(q,a){if(!interactiveValid(q,a))return false;if(q.type==='fill')return q.answer.some(v=>interactiveText(v)===interactiveText(a));if(q.type==='tf')return q.answer===a;return q.answer.every((v,i)=>v===a[i])}
function cleanInteractive(input){const seen=new Set(),out=[];for(const x of Array.isArray(input)?input:[]){const q=interactiveBy(x?.id),k=x?.level+'|'+x?.id;if(!q||!levels.includes(x.level)||seen.has(k)||!/^\d{4}-\d{2}-\d{2}$/.test(x.day)||!/^\d{4}-\d{2}-\d{2}$/.test(x.due)||!Number.isInteger(x.seconds)||x.seconds<0||x.seconds>7200||typeof x.correct!=='boolean'||!Number.isInteger(x.stage)||x.stage<0||x.stage>5||!Number.isSafeInteger(x.attempts)||x.attempts<1||typeof x.last!=='boolean')continue;seen.add(k);out.push({id:x.id,level:x.level,day:x.day,due:x.due,seconds:x.seconds,correct:x.correct,stage:x.stage,attempts:x.attempts,last:x.last})}return out}
const interactiveRows=()=>s.interactive.filter(x=>x.level===s.level);
function interactiveRecord(id,a,seconds=0,day=dayKey()){const q=interactiveBy(id);if(!s.done||!levels.includes(s.level)||!interactiveValid(q,a))return null;const old=interactiveRows().find(x=>x.id===id),correct=interactiveCorrect(q,a);if(old){if(old.due>day)return null;old.stage=correct?Math.min(5,old.stage+1):0;old.due=reviewDay(day,correct?reviewIntervals[old.stage-1]:1);old.last=correct;old.attempts++;save();return {correct,due:old.due,repeat:true}}if(todayQuota()>=50)return null;const row={id,level:s.level,day,seconds:Math.max(0,Math.min(7200,Math.floor(seconds)||0)),correct,stage:correct?1:0,attempts:1,last:correct,due:reviewDay(day,correct?1:0)};s.interactive.push(row);save();return {correct,due:row.due,repeat:false}}
let interactiveSession=null,interactiveFilter='all',interactiveSubject='all';
function interactiveAvailable(repeat=false){return interactiveBank.filter(q=>(interactiveFilter==='all'||q.type===interactiveFilter)&&(interactiveSubject==='all'||topicBy(q.topic).subject===interactiveSubject)&&(repeat?interactiveRows().some(x=>x.id===q.id&&x.due<=dayKey()):!interactiveRows().some(x=>x.id===q.id)))}
function interactiveLobby(){leaveEducation();interactiveSession=null;const rows=interactiveRows(),due=rows.filter(x=>x.due<=dayKey()).length;set(eduBtn('‹ Soru bankası','quizLobby','','plain')+'<div class="edu-head"><h1>İnteraktif sorular</h1><p>Seç, yaz, eşleştir veya sırala.</p></div><div class="ix-overview"><div><strong>'+rows.length+'/'+interactiveBank.length+'</strong><small>Çözülen</small></div><div><strong>'+due+'</strong><small>Tekrar hazır</small></div><div><strong>'+todayQuota()+'/50</strong><small>Günlük soru</small></div></div><label for="ixType">Soru türü</label><select id="ixType">'+[['all','Tüm türler'],...Object.entries(interactiveTypes)].map(([v,t])=>'<option value="'+v+'" '+(v===interactiveFilter?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select><label for="ixSubject">Ders</label><select id="ixSubject">'+[['all','Tüm dersler'],...subjects.map(x=>[x,x])].map(([v,t])=>'<option value="'+esc(v)+'" '+(v===interactiveSubject?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select><div class="card ix-type-grid">'+Object.entries(interactiveTypes).map(([v,t],i)=>'<div><span>'+['✓','Aa','↔','≡'][i]+'</span><b>'+esc(t)+'</b><small>'+interactiveBank.filter(q=>q.type===v).length+' soru</small></div>').join('')+'</div>'+eduBtn('Yeni soruları çöz ('+interactiveAvailable().length+')','ixStart','new','wide primary')+eduBtn('Tekrara hazır soruları çöz ('+interactiveAvailable(true).length+')','ixStart','repeat')+err+nav())}
function interactiveStart(repeat=false){const ids=interactiveAvailable(repeat).map(q=>q.id).slice(0,repeat?Infinity:Math.max(0,50-todayQuota()));if(!ids.length)return msg('Bu seçimde soru veya günlük kota kalmadı.');interactiveSession={level:s.level,ids,index:0,answer:null,result:null,correct:0,wrong:0,start:Date.now()};interactiveRender()}
function ixCurrent(){const z=interactiveSession;return z&&z.level===s.level?interactiveBy(z.ids[z.index]):null}
function interactiveRender(){const z=interactiveSession,q=ixCurrent();if(!q)return interactiveLobby();const locked=!!z.result,dis=locked?' disabled':'';let controls='';if(q.type==='tf')controls='<div class="grid">'+[true,false].map(v=>'<button class="choice ix-choice" aria-pressed="'+(z.answer===v)+'" data-a="ixTF" data-v="'+v+'"'+dis+'>'+ (v?'✓ Doğru':'✕ Yanlış')+'</button>').join('')+'</div>';if(q.type==='fill')controls='<label for="ixFill">Cevabın</label><input id="ixFill" maxlength="100" autocomplete="off" value="'+esc(z.answer??'')+'"'+dis+'>';if(q.type==='match')controls=q.left.map((t,i)=>'<label for="ixMatch'+i+'">'+esc(t)+'</label><select id="ixMatch'+i+'" data-ix-match="'+i+'"'+dis+'><option value="">Seç</option>'+q.right.map((v,j)=>'<option value="'+j+'" '+(z.answer?.[i]===j?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>').join('');if(q.type==='order'){const a=z.answer||[];controls='<div class="ix-order"><small>Sıralaman</small>'+a.map((v,i)=>'<button class="choice" data-a="ixRemove" data-v="'+i+'"'+dis+'>'+(i+1)+'. '+esc(q.items[v])+' <span>×</span></button>').join('')+'</div><div class="stack">'+q.items.map((v,i)=>a.includes(i)?'':'<button class="choice" data-a="ixAdd" data-v="'+i+'"'+dis+'>'+esc(v)+'</button>').join('')+'</div>'}set(eduBtn('‹ İnteraktif sorular','ixLobby','','plain')+'<div class="row between"><small>'+esc(topicBy(q.topic).subject)+'</small><span class="edu-tag">'+esc(interactiveTypes[q.type])+'</span></div><div class="track"><i style="width:'+100*(z.index+1)/z.ids.length+'%"></i></div><p class="muted">Soru '+(z.index+1)+' / '+z.ids.length+'</p><h1 class="question-text">'+esc(q.prompt)+'</h1><div class="ix-controls">'+controls+'</div>'+err+(locked?'<div class="card solution-card"><h2>'+(z.result.correct?'Doğru cevap!':'Bir daha deneyelim.')+'</h2><p>'+esc(q.solution)+'</p><small>Sonraki tekrar: '+esc(z.result.due)+'</small></div>'+eduBtn(z.index===z.ids.length-1?'Sonucu gör':'Sonraki soru','ixNext','','wide primary'):eduBtn('Cevabı kontrol et','ixCheck','','wide primary')))}
function interactiveAction(action,v){const z=interactiveSession,q=ixCurrent();if(!q)return;if(action==='ixNext'){if(!z.result)return;if(++z.index>=z.ids.length){set('<div class="hero edu-result"><h1>Çalışma tamamlandı!</h1><p>'+z.correct+' doğru · '+z.wrong+' yanlış</p></div>'+eduBtn('İnteraktif sorulara dön','ixLobby','','wide primary')+eduBtn('Ana sayfaya dön','goHome')+nav());interactiveSession=null}else{z.answer=null;z.result=null;z.start=Date.now();interactiveRender()}return}if(z.result)return;if(action==='ixCheck'){if(q.type==='fill')z.answer=$('ixFill')?.value??'';if(q.type==='match')z.answer=q.left.map((_,i)=>{const v=$('ixMatch'+i)?.value;return v===''||v===undefined?-1:Number(v)});if(!interactiveValid(q,z.answer))return msg(q.type==='match'?'Her satır için farklı bir eş seç.':'Cevabını tamamla.');const r=interactiveRecord(q.id,z.answer,(Date.now()-z.start)/1000);if(!r)return msg('Soru şu anda kaydedilemiyor.');z.result=r;r.correct?z.correct++:z.wrong++;interactiveRender();return}if(action==='ixTF'&&q.type==='tf'&&['true','false'].includes(v))z.answer=v==='true';else if(action==='ixAdd'&&q.type==='order'&&/^\d$/.test(v)&&+v<q.items.length&&!z.answer?.includes(+v))z.answer=[...(z.answer||[]),+v];else if(action==='ixRemove'&&q.type==='order'&&/^\d$/.test(v)&&+v<(z.answer||[]).length)z.answer=z.answer.filter((_,i)=>i!==+v);else return;interactiveRender()}
