// V0.6.8 — three challenge-based mathematics laboratories and original interactive items.
const ix068=[
 {type:'tf',topic:'percent',prompt:'Bir tutarın %40 azaltılmış hâli, başlangıç tutarının 0,6 katıdır.',answer:true,solution:'1−0,40=0,60.'},
 {type:'tf',topic:'probability051',prompt:'Bir torbada eşit seçilme şansı olan 3 sarı ve 5 mor taş varsa sarı seçme olasılığı mor seçme olasılığından büyüktür.',answer:false,solution:'3/8 < 5/8.'},
 {type:'tf',topic:'equations',prompt:'Bir denklemin her iki tarafına aynı gerçek sayı eklenirse çözüm kümesi korunur.',answer:true,solution:'Ters işlemle başlangıç denklemine dönülebilir.'},
 {type:'fill',topic:'percent',prompt:'350 TL tutarındaki bir alışverişte %12 indirim yapılırsa indirim tutarı ___ TL olur.',answer:['42'],solution:'350×12/100=42.'},
 {type:'fill',topic:'equations',prompt:'7x−11=38 denkleminin çözümünde x=___ olur.',answer:['7'],solution:'7x=49; x=7.'},
 {type:'fill',topic:'probability051',prompt:'Bir kutuda 2 beyaz ve 8 siyah düğme vardır. Eş olasılıkla bir düğme çekildiğinde beyaz gelme olasılığı yüzde ___ olur.',answer:['20','%20'],solution:'2/10×100=20.'},
 {type:'match',topic:'percent',prompt:'Yüzde değişimlerini başlangıç değerine uygulanacak çarpanlarla eşleştir.',left:['%35 indirim','%25 artış','%8 artış'],right:['1,08','0,65','1,25'],answer:[1,2,0],solution:'İndirimde 1−r, artışta 1+r.'},
 {type:'match',topic:'equations',prompt:'Denklemleri çözümleriyle eşleştir: negatif ve pozitif sonuçlara dikkat et.',left:['4x+7=−5','3x−2=16','2x+9=9'],right:['0','−3','6'],answer:[1,2,0],solution:'Sırasıyla 4x=−12, 3x=18, 2x=0.'},
 {type:'match',topic:'probability051',prompt:'Eş olasılıklı 12 karttan belirtilen sayıda hedef kartın seçilme olasılığını eşleştir.',left:['3 hedef kart','8 hedef kart','6 hedef kart'],right:['1/2','1/4','2/3'],answer:[1,2,0],solution:'3/12=1/4, 8/12=2/3, 6/12=1/2.'},
 {type:'order',topic:'percent',prompt:'Aynı başlangıç fiyatına uygulanan işlemleri son fiyatı küçükten büyüğe olacak biçimde sırala.',items:['%10 zam','%45 indirim','%20 indirim','%5 zam'],answer:[1,2,3,0],solution:'Çarpanlar 0,55; 0,80; 1,05; 1,10.'},
 {type:'order',topic:'equations',prompt:'5x+8=33 denklemini çözmek için işlemleri başlangıçtan sonuca doğru diz.',items:['x=5','5x=25','Her iki taraftan 8 çıkar','Her iki tarafı 5’e böl'],answer:[2,1,3,0],solution:'Önce sabit terim, sonra katsayı kaldırılır.'},
 {type:'order',topic:'probability051',prompt:'Bir olayın gerçekleşme olasılıklarını en düşükten en yükseğe doğru sırala.',items:['9/10','2/9','5/8','1/3'],answer:[1,3,2,0],solution:'Yaklaşık 0,22; 0,33; 0,625; 0,9.'}
];
const newIds068=[];
for(const [i,q] of ix068.entries()){
 const id='ix068'+String(i+1).padStart(3,'0');
 if(!topicBy(q.topic)||interactiveBy(id))throw Error('068 interactive '+id);
 interactiveBank.push({...q,id,difficulty:q.type==='match'||q.type==='order'?'Orta':'Kolay',difficultyBasis:'editorial-estimate',sourceRefs:officialTopicSources[q.topic].map(x=>x[0])});newIds068.push(id);
}
const lessons068=[
 ['percent','İndirim hedefinden yüzdeyi bulma','Başlangıç tutarı ile hedef tutarın farkı, başlangıç tutarına bölünür.','r=(ilk−son)/ilk','240 TL fiyatı 180 TL’ye indirmek için yüzde kaç indirim gerekir?',['Fark 60 TL.','60/240=0,25; %25.'],'Farkı son fiyata bölme.'],
 ['percent','İndirim tutarı ve son fiyat','İndirim miktarı ile ödenecek miktar farklıdır.','İndirim=ilk×r; son=ilk×(1−r)','450 TL ürün %18 indirimli ise ne kadar ödenir?',['İndirim 81 TL.','450−81=369 TL.'],'İndirim tutarını ödenecek tutar sanma.'],
 ['probability051','Hedef olasılık oluşturma','Eş olasılıklı seçimlerde hedef nesne sayısı, toplam nesne sayısına oranlanır.','P=hedef/(hedef+diğer)','Olasılığın 3/5 olması için 6 hedef nesnenin yanına kaç diğer nesne gerekir?',['6/(6+b)=3/5.','30=18+3b; b=4.'],'Paydada hedef nesneleri de say.'],
 ['probability051','Tamamlayıcı olay','Bir olayın gerçekleşmemesi ve gerçekleşmesi birbirini tamamlar.','P(A değil)=1−P(A)','Bir olay 7/12 olasılıkla gerçekleşiyorsa gerçekleşmeme olasılığı?',['Toplam olasılık 1.','12/12−7/12=5/12.'],'Tümleyen olayda paydayı değiştirme.'],
 ['equations','Yerine koyarak doğrulama','Bulunan değeri başlangıç denklemine yazarak iki tarafı karşılaştır.','ax+b=c → x=(c−b)/a','3x−5=16 için x=7 doğru mu?',['3×7−5=16.','İki taraf eşit; çözüm doğru.'],'Sadece son ara denklemi kontrol etme.'],
 ['equations','Negatif sonuçlu denklem','Sabit terimi kaldırdıktan sonra katsayıya böl; işareti koru.','ax+b=c','4x+9=−15 denkleminin çözümü?',['4x=−24.','x=−6.'],'Negatif sayıyı pozitif katsayıya bölerken işareti değiştirme.']
];
for(const [id,title,text,rule,example,steps,pitfall] of lessons068)topicBy(id).sections.push({title,text,rule,example,steps,pitfall});
const labs068=[
 {id:'discountLab068',title:'İndirim atölyesi',desc:'İndirim oranını ayarla, hedef fiyatı yakala',topic:'percent',symbol:'%',subject:'Matematik'},
 {id:'probabilityLab068',title:'Olasılık torbası',desc:'Renkli toplarla hedef olasılığı oluştur',topic:'probability051',symbol:'● ○',subject:'Matematik'},
 {id:'equationLab068',title:'Denklem terazisi',desc:'Bilinmeyeni değiştir, iki tarafı eşitle',topic:'equations',symbol:'x = ?',subject:'Matematik'}
];
const missions068={
 discountLab068:[{price:200,target:150},{price:320,target:272},{price:450,target:270}],
 probabilityLab068:[{n:1,d:2},{n:1,d:3},{n:3,d:4}],
 equationLab068:[{a:3,b:4,c:19},{a:4,b:-7,c:-19},{a:5,b:6,c:6}]
};
labTools.push(...labs068);for(const t of labs068)labTaskCounts[t.id]=missions068[t.id].length;
function discountValues068(price,rate){price=clampInt(price,1,10000,200);rate=clampInt(rate,0,100,0);return {price,rate,discount:price*rate/100,final:price*(100-rate)/100,finalCents:price*(100-rate)}}
function probabilityValues068(red,blue){red=clampInt(red,1,12,1);blue=clampInt(blue,1,12,1);const gcd=(a,b)=>b?gcd(b,a%b):a,g=gcd(red,red+blue);return {red,blue,total:red+blue,n:red/g,d:(red+blue)/g}}
function equationValues068(a,b,c,x){a=clampInt(a,1,9,1);b=clampInt(b,-30,30,0);c=clampInt(c,-100,100,0);x=clampInt(x,-12,12,0);return {a,b,c,x,left:a*x+b,right:c,difference:a*x+b-c}}
let lab068={task:0,rate:0,red:2,blue:3,x:1,message:''};
const isLab068=()=>Object.hasOwn(missions068,labMode);
function resetLab068(task=0){lab068={task,rate:0,red:2,blue:3,x:1,message:''};}
function values068(mode=labMode,state=lab068){
 const m=missions068[mode]?.[state.task];if(!m)return null;
 if(mode==='discountLab068')return discountValues068(m.price,state.rate);
 if(mode==='probabilityLab068')return probabilityValues068(state.red,state.blue);
 return equationValues068(m.a,m.b,m.c,state.x);
}
function missionMet068(mode=labMode,state=lab068){
 const m=missions068[mode]?.[state.task],v=values068(mode,state);if(!m||!v)return false;
 return mode==='discountLab068'?v.finalCents===m.target*100:mode==='probabilityLab068'?v.red*m.d===v.total*m.n:v.left===v.right;
}
const fmt068=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:2});
const signed068=n=>n<0?' − '+Math.abs(n):' + '+n;
function labVisualMarkup068(){
 const m=missions068[labMode][lab068.task],v=values068(),ok=missionMet068();
 if(labMode==='discountLab068')return '<div class="lab-meter068" role="img" aria-label="Ödenecek yüzde '+(100-v.rate)+' ve indirim yüzde '+v.rate+'"><span style="width:'+(100-v.rate)+'%"></span><i style="width:'+v.rate+'%"></i></div><div class="lab-metrics068"><div><small>İndirim</small><strong>'+fmt068(v.discount)+' TL</strong></div><div><small>Son fiyat</small><strong>'+fmt068(v.final)+' TL</strong></div></div><p>'+v.price+' × (1 − '+fmt068(v.rate/100)+') = '+fmt068(v.final)+' TL</p>';
 if(labMode==='probabilityLab068')return '<div class="lab-balls068" role="img" aria-label="'+v.red+' kırmızı, '+v.blue+' mavi top">'+Array.from({length:v.total},(_,i)=>'<i class="'+(i<v.red?'red':'blue')+'"></i>').join('')+'</div><div class="lab-equation">'+v.red+' / '+v.total+' = '+v.n+'/'+v.d+'</div><p>Kırmızı seçme olasılığı: %'+fmt068(100*v.red/v.total)+'</p><small>Kırmızı ve mavi toplar eş seçilme şansına sahiptir.</small>';
 const tilt=Math.max(-12,Math.min(12,-v.difference/2));return '<svg viewBox="0 0 320 150" width="100%" role="img" aria-label="Sol değer '+v.left+', sağ değer '+v.right+'"><path d="M160 80 L131 138 H189 Z" fill="#159b8b"/><g transform="rotate('+tilt+' 160 65)"><path d="M48 65 H272" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M62 66 V98 M258 66 V98" stroke="currentColor" stroke-width="2"/><rect x="21" y="98" width="82" height="33" rx="8" fill="#159b8b"/><rect x="217" y="98" width="82" height="33" rx="8" fill="#557fbc"/><g fill="white" font-size="17" text-anchor="middle"><text x="62" y="120">'+v.left+'</text><text x="258" y="120">'+v.right+'</text></g></g></svg><div class="lab-equation">'+v.a+' × ('+v.x+')'+signed068(v.b)+' '+(ok?'=':v.left<v.right?'&lt;':'&gt;')+' '+v.c+'</div><p>Sol taraf − sağ taraf = '+v.difference+'</p><small>Terazi eğimi eşitliğin simgesel gösterimidir; negatif değerler fiziksel ağırlık değildir.</small>';
}
function drawLab068(){const panel=$('labVisual068');if(panel)panel.innerHTML=labVisualMarkup068();const msgEl=$('labMessage068');if(msgEl)msgEl.textContent=lab068.message;}
const prevLabOpen068=labOpen,prevLabRender068=labRender,prevLabInput068=labInput,prevLabRecord068=labRecordExperiment;
labOpen=function(id){if(Object.hasOwn(missions068,id))resetLab068();prevLabOpen068(id)};
labRender=function(){
 if(!isLab068())return prevLabRender068();
 const t=labs068.find(x=>x.id===labMode),m=missions068[labMode][lab068.task],done=s.labProgress.some(x=>x.level===s.level&&x.tool===labMode&&x.task===lab068.task);
 let prompt='',controls='';
 if(labMode==='discountLab068'){prompt=m.price+' TL olan ürünü '+m.target+' TL’ye indir.';controls=labRange('rate068','İndirim yüzdesi',0,100,lab068.rate)}
 else if(labMode==='probabilityLab068'){prompt='Kırmızı top çekme olasılığını '+m.n+'/'+m.d+' yap.';controls=labRange('red068','Kırmızı top',1,12,lab068.red)+labRange('blue068','Mavi top',1,12,lab068.blue)}
 else{prompt=m.a+'x'+signed068(m.b)+' = '+m.c+' denklemini dengele.';controls=labRange('x068','x değeri',-12,12,lab068.x)}
 set(eduBtn('‹ Laboratuvar','labLobby','','plain')+'<div class="edu-head"><h1>'+esc(t.title)+'</h1><p>'+esc(t.desc)+'</p></div><section class="card"><small>GÖREV '+(lab068.task+1)+' / '+missions068[labMode].length+' · '+labCount(labMode)+'/'+missions068[labMode].length+' tamamlandı</small><h2>'+esc(prompt)+'</h2>'+(done?'<p>Bu görev daha önce tamamlandı.</p>':'')+'<div class="lab-mission068">'+missions068[labMode].map((_,i)=>eduBtn(String(i+1),'labTask068',String(i),i===lab068.task?'primary':'plain')).join('')+'</div></section><div class="card lab-controls">'+controls+'</div><section class="card lab-visual" id="labVisual068">'+labVisualMarkup068()+'</section><p id="labMessage068" role="status">'+esc(lab068.message)+'</p>'+eduBtn('Görevi kontrol et','labRecord','','wide primary')+eduBtn('Değerleri sıfırla','labTask068',String(lab068.task),'wide plain')+eduBtn('İlgili konuyu öğren','labLesson',t.topic,'wide plain')+nav());
};
labInput=function(id,value){
 if(!isLab068())return prevLabInput068(id,value);
 const map=labMode==='discountLab068'?{rate068:['rate',0,100]}:labMode==='probabilityLab068'?{red068:['red',1,12],blue068:['blue',1,12]}:{x068:['x',-12,12]};
 if(!Object.hasOwn(map,id))return false;const [k,min,max]=map[id];lab068[k]=clampInt(value,min,max,lab068[k]);lab068.message='';
 const output=$(id+'Out');if(output)output.textContent=lab068[k];drawLab068();return true;
};
labRecordExperiment=function(){
 if(!isLab068())return prevLabRecord068();
 if(!missionMet068()){lab068.message='Henüz hedefe ulaşmadın. Değerleri yeniden ayarla.';drawLab068();return false;}
 const prior=s.labProgress.some(x=>x.level===s.level&&x.tool===labMode&&x.task===lab068.task);
 const saved=prior||labRecord(labMode,lab068.task);lab068.message=saved?'Doğru! Hedefe ulaştın.':'Kayıt başarısız; profilini kontrol et.';labRender();return saved;
};
function labAction068(a,v){if(a!=='labTask068')return false;if(!isLab068())return true;const task=Number(v);if(validLabTask(labMode,task)){resetLab068(task);labRender();}return true;}
let labSubject068='all';
function labLobby068(subject=labSubject068){
 leaveEducation();labMode='';labSubject068=subject==='all'||subjects.includes(subject)?subject:'all';
 const rows=labTools.filter(t=>labSubject068==='all'||(t.subject||'Matematik')===labSubject068);
 set(eduBtn('‹ Ana sayfa','goHome','','plain')+'<div class="edu-head"><small>KEŞFET · ETKİLEŞİMLİ ÖĞRENME</small><h1>Laboratuvar</h1><p>'+labTools.length+' atölye · '+s.labProgress.filter(x=>x.level===s.level).length+' tamamlanan görev</p></div><label for="labSubject068">Ders</label><select id="labSubject068">'+[['all','Tümü'],...subjects.filter(x=>labTools.some(t=>(t.subject||'Matematik')===x)).map(x=>[x,x])].map(([v,l])=>'<option value="'+esc(v)+'" '+(v===labSubject068?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select><p role="status">'+rows.length+' atölye</p>'+rows.map(t=>'<button class="lab-tile" data-a="labOpen" data-v="'+esc(t.id)+'"><b class="lab-symbol">'+esc(t.symbol)+'</b><span><strong>'+esc(t.title)+'</strong><small>'+esc(t.desc)+'</small><small>'+esc(labProgressLabel(t.id))+'</small></span><b aria-hidden="true">›</b></button>').join('')+nav());
}
labLobby=labLobby068;
const basePack068=packBackup057;packBackup057=function(){return {...basePack068(),appVersion:'0.6.8'}};
