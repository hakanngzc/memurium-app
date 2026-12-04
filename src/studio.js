// Historical preference planning, not an application or final eligibility check.
const studioUniversal={'Ortaöğretim':'2001','Önlisans':'3001','Lisans':'4001'};
function studioEducationCodes(level,period='2026/1'){const p=studioUniversal[level]?.[0];return Object.keys(careerAreasFor(period)).filter(c=>c[0]===p).sort()}
function studioCodeMatches(level,area,branch='',period='2026/1'){if(!/^\d{4}$/.test(area))return [];return studioEducationCodes(level,period).filter(c=>careerAreasFor(period)[c].some(v=>Array.isArray(v)?v[0]===area&&(v[1]==='*'||(branch!==''&&v[1]===branch)):v===area))}
function studioClean(raw){const out={};for(const level of Object.keys(studioUniversal)){const x=raw?.[level];if(!x||typeof x!=='object')continue;const area=typeof x.area==='string'&&/^\d{4}$/.test(x.area)?x.area:'',branch=level==='Ortaöğretim'&&typeof x.branch==='string'&&/^\d{1,3}$/.test(x.branch)?x.branch:'',score=typeof x.score==='number'&&Number.isFinite(x.score)&&x.score>=0&&x.score<=100?x.score:null;const ids=(a,max)=>Array.isArray(a)?[...new Set(a.filter(id=>typeof id==='string'&&careerBy(id)?.level===level&&(max===3||careerBy(id)?.period==='2026/1')))].slice(0,max):[];out[level]={area,branch,score,preferences:ids(x.preferences,30),compare:ids(x.compare,3)}}return out}
function studioProfile(){return s.studio[s.level]??={area:'',branch:'',score:null,preferences:[],compare:[]}}
function studioEducation(r,p){if(!r.codes.length||!Object.keys(careerAreasFor(r.period)).length)return 'unknown';const areas=careerAreasFor(r.period);if(!p.area)return 'unset';const codes=r.codes.filter(c=>c[0]===studioUniversal[r.level]?.[0]);if(!codes.length)return 'unknown';const known=studioCodeMatches(r.level,p.area,p.branch,r.period);const areaKnown=studioEducationCodes(r.level,r.period).some(c=>areas[c].some(v=>Array.isArray(v)?v[0]===p.area:v===p.area));if(!areaKnown)return 'unknown';if(codes.includes(studioUniversal[r.level])||codes.some(c=>known.includes(c)))return 'match';if(r.level==='Ortaöğretim'&&!p.branch&&codes.some(c=>(areas[c]||[]).some(v=>Array.isArray(v)&&v[0]===p.area)))return 'unknown';return codes.every(c=>Object.hasOwn(areas,c))?'no':'unknown'}
function studioGap(r,p){return p.score===null||r.min===null?null:Math.round((p.score-r.min)*100000)/100000}
function studioSaveChange(profile,change){
 const previous=Object.fromEntries(Object.keys(change).map(key=>[key,profile[key]]));
 Object.assign(profile,change);
 if(save()) return true;
 Object.assign(profile,previous);
 return false;
}
function studioToggle(id,key){
 const row=careerBy(id),profile=studioProfile();
 if(!row||row.level!==s.level||!['preferences','compare'].includes(key)||(key==='preferences'&&row.period!=='2026/1')) return false;
 const ids=profile[key];
 if(ids.includes(id)) return studioSaveChange(profile,{[key]:ids.filter(value=>value!==id)});
 if(ids.length>=(key==='preferences'?30:3)) return false;
 return studioSaveChange(profile,{[key]:[...ids,id]});
}
function studioMove(id,delta){
 const profile=studioProfile(),ids=[...profile.preferences],i=ids.indexOf(id),j=i+delta;
 if(i<0||![-1,1].includes(delta)||j<0||j>=ids.length) return false;
 [ids[i],ids[j]]=[ids[j],ids[i]];
 return studioSaveChange(profile,{preferences:ids});
}
function studioSet(area,branch,score){
 area=area.trim();branch=branch.trim();score=score.trim().replace(',','.');
 if(area&&!/^\d{4}$/.test(area)||branch&&!/^\d{1,3}$/.test(branch)||
  score!==''&&(!/^\d{1,3}(\.\d{1,5})?$/.test(score)||Number(score)>100)) return false;
 return studioSaveChange(studioProfile(),{area,branch:s.level==='Ortaöğretim'?branch:'',score:score===''?null:Number(score)});
}
const studioStatus={match:'Mezuniyet eşleşiyor',no:'Mezuniyet eşleşmiyor',unknown:'Mezuniyet belirsiz',unset:'Mezuniyet seçilmedi'};
function studioSummary(r){const p=studioProfile(),k=studioEducation(r,p),g=studioGap(r,p);return '<div class="studio-status"><span class="studio-pill '+k+'">'+studioStatus[k]+'</span>'+(g===null?'':'<span class="studio-gap '+(g<0?'negative':'positive')+'">'+(g>=0?'+':'')+g.toFixed(2).replace('.',',')+' puan</span>')+'</div>'}
function studioToolbar(){const p=studioProfile();return '<div class="studio-tools"><button data-a="studioSetup" class="choice">Mezuniyet ve puan</button><button data-a="studioList" class="choice">Tercihler '+p.preferences.length+'/30</button><button data-a="studioCompare" class="choice">Karşılaştır '+p.compare.length+'/3</button></div>'}
function studioActions(r){const p=studioProfile();return '<div class="studio-actions">'+(r.period==='2026/1'?eduBtn(p.preferences.includes(r.id)?'Tercihten çıkar':'Tercihe ekle','studioPref',r.id,''):'')+eduBtn(p.compare.includes(r.id)?'Karşılaştırmadan çıkar':'Karşılaştırmaya ekle','studioComp',r.id,'')+'</div>'}
function studioSetup(){const p=studioProfile();set(eduBtn('‹ Kadrolar','careerBack','','plain')+'<div class="edu-head"><h1>Mezuniyet ve puan</h1><p>'+esc(s.level)+'</p></div><section class="card"><label for="studioArea">Mezuniyet alan kodu</label><input id="studioArea" inputmode="numeric" maxlength="4" value="'+esc(p.area)+'" placeholder="ÖSYM alan kodu">'+(s.level==='Ortaöğretim'?'<label for="studioBranch">Dal numarası (varsa)</label><input id="studioBranch" inputmode="numeric" maxlength="3" value="'+esc(p.branch)+'">':'')+'<label for="studioScore">Gerçek KPSS puanın (isteğe bağlı)</label><input id="studioScore" inputmode="decimal" value="'+esc(p.score??'')+'" placeholder="Örn. 82,54321"><p>Hedef puanından ayrı tutulur.</p>'+eduBtn('Kaydet','studioSave','','wide primary')+'<p id="studioError" role="alert"></p></section><section class="card"><h2>Nitelikten alan kodunu bul</h2><label for="studioSearch">Bölüm veya alan adı</label><input id="studioSearch" type="search" placeholder="Örn. Eczane Hizmetleri"><p>Kendi mezuniyet kodunu doğrula. Bir koşul birden fazla alan kodu içerebilir.</p><div id="studioSearchResults"></div></section>');studioSearch('')}
function studioSearch(q){const target=$('studioSearchResults');if(!target)return;const query=careerFold(q.trim());if(query.length<2){target.innerHTML='<p>En az iki karakter yaz.</p>';return}const hits=studioEducationCodes(s.level).filter(c=>careerFold(c+' '+careerCodeDescriptions[c]).includes(query));target.innerHTML=hits.slice(0,15).map(c=>'<div class="studio-hit"><strong>'+c+'</strong><p>'+esc(careerCodeDescriptions[c])+'</p><div class="studio-code-options">'+careerGraduationAreas[c].map(v=>{const a=Array.isArray(v)?v[0]:v,b=Array.isArray(v)&&v[1]!=='*'?v[1]:'',label=Array.isArray(v)?v[2]+' · '+a+(b?' / '+b:''):a;return eduBtn(esc(label),'studioChoose',a+'|'+b,'choice')}).join('')+'</div></div>').join('')||( '<p>Sonuç bulunamadı.</p>');if(hits.length>15)target.innerHTML+='<p>Aramayı daralt.</p>'}
function studioExtraCodes(row){
 return row.codes.filter(code=>code[0]!==studioUniversal[row.level]?.[0]);
}
function studioReviewSummary(rows,profile){
 const education={match:0,no:0,unknown:0,unset:0};let withConditions=0,pastMinimumReached=0;
 for(const row of rows){
  education[studioEducation(row,profile)]++;
  if(studioExtraCodes(row).length) withConditions++;
  if((studioGap(row,profile)??-Infinity)>=0) pastMinimumReached++;
 }
 return {education,withConditions,pastMinimumReached};
}
function studioPreferenceCheck(row){
 const codes=studioExtraCodes(row),source=Object.values(careerSources).find(x=>x.period===row.period&&x.level===row.level);
 return '<details><summary>Ek nitelikler ve resmî sonuç</summary>'+
  (codes.length?'<ul>'+codes.map(code=>'<li>'+esc(code+' · '+(careerDescriptionsFor(row.period)[code]||'Kılavuzdan kontrol et'))+'</li>').join('')+'</ul>':
    '<p>'+(row.codes.length?'Arşivde ek nitelik kodu yok.':'Nitelik kodları eksik.')+'</p>')+
  (source?'<p><a href="'+esc(source.url)+'" target="_blank" rel="noopener noreferrer">ÖSYM '+esc(row.period)+' sonuç tablosu</a></p>':'')+'</details>';
}
function studioList(){const p=studioProfile(),rows=p.preferences.map(careerBy),report=studioReviewSummary(rows,p);
 const checklist=rows.length?'<section class="card"><h2>Tercih listesi kontrolü</h2><p>'+report.education.match+' mezuniyet eşleşmesi · '+report.education.no+' uyuşmayan · '+(report.education.unset+report.education.unknown)+' belirsiz</p><p>'+report.withConditions+' kadroda ek nitelik'+(p.score===null?'':' · '+report.pastMinimumReached+' geçmiş taban puanı profil puanına eşit veya daha düşük')+'</p></section>':'';
 set(eduBtn('‹ Kadrolar','careerBack','','plain')+'<div class="edu-head"><h1>Tercih listem</h1><p>2026/1 · '+p.preferences.length+'/30 · geçmiş dönem provası</p></div>'+checklist+(rows.length?rows.map((r,i)=>{const id=r.id;return '<article class="card studio-list-row"><div class="row between"><strong>'+ (i+1)+'. '+esc(careerTitle(r.title))+'</strong><small>'+r.code+'</small></div><p>'+esc(careerTitle(r.institution))+' · '+esc(careerTitle(r.city))+'</p>'+studioSummary(r)+studioPreferenceCheck(r)+'<div class="row studio-actions">'+(i?eduBtn('↑ Yukarı','studioUp',id,''):'')+(i<p.preferences.length-1?eduBtn('↓ Aşağı','studioDown',id,''):'')+eduBtn('Çıkar','studioRemove',id,'')+eduBtn('Ayrıntı','careerDetail',id,'')+'</div></article>'}).join(''):'<div class="card"><h2>Listen henüz boş</h2><p>Kadro ayrıntısından tercih ekle.</p></div>')+'<p id="studioListError" role="alert"></p><p class="career-disclaimer">ÖSYM’ye gönderilmez. Ek koşulları kontrol et.</p>')}
function studioCompare(){const p=studioProfile(),rows=p.compare.map(careerBy);set(eduBtn('‹ Kadrolar','careerBack','','plain')+'<div class="edu-head"><h1>Kadro karşılaştır</h1><p>Geçmiş dönemler · '+rows.length+'/3</p></div>'+(rows.length?'<div class="studio-table-wrap"><table class="studio-table"><thead><tr><th>Özellik</th>'+rows.map(r=>'<th>'+esc(careerTitle(r.title))+'<small>'+esc(careerTitle(r.city))+'</small></th>').join('')+'</tr></thead><tbody>'+[['Dönem',r=>r.period],['Kurum',r=>careerTitle(r.institution)],['ÖSYM kodu',r=>r.code],['Taban',r=>careerScore(r.min)],['Tavan',r=>careerScore(r.max)],['Kontenjan',r=>r.quota],['Yerleşen',r=>r.placed],['Nitelik',r=>r.codes.join(', ')],['Mezuniyet',r=>studioStatus[studioEducation(r,p)]],['Puan farkı',r=>studioGap(r,p)===null?'—':studioGap(r,p).toFixed(5).replace('.',',')]].map(([label,fn])=>'<tr><th>'+label+'</th>'+rows.map(r=>'<td>'+esc(fn(r))+'</td>').join('')+'</tr>').join('')+'<tr><th></th>'+rows.map(r=>'<td>'+eduBtn('Çıkar','studioCompRemove',r.id,'')+'</td>').join('')+'</tr></tbody></table></div>':'<div class="card"><p>Karşılaştırmak için kadro ayrıntısından seçim yap.</p></div>')+'<p id="studioListError" role="alert"></p><p class="career-disclaimer">Geçmiş puanlar gelecekteki yerleşmeyi garanti etmez.</p>')}
function studioListError(){const node=$('studioListError');if(node&&!storageOK)node.textContent='Liste kaydedilemedi. Yeniden dene.';}
function studioAction(a,v){switch(a){case'studioSetup':studioSetup();break;case'studioList':studioList();break;case'studioCompare':studioCompare();break;case'studioChoose':{const [area,branch]=v.split('|');$('studioArea').value=area;if($('studioBranch'))$('studioBranch').value=branch;$('studioArea').scrollIntoView?.({block:'center'});break}case'studioSave':if(studioSet($('studioArea').value,$('studioBranch')?.value||'',$('studioScore').value)){careerPage=1;careerView()}else $('studioError').textContent=storageOK?'Alan/dal kodu veya puan geçersiz.':'Profil kaydedilemedi. Yeniden dene.';break;case'studioPref':case'studioComp':if(studioToggle(v,a==='studioPref'?'preferences':'compare'))careerDetail(v);else{const x=$('studioLimit');if(x)x.textContent=storageOK?'Liste sınırına ulaşıldı.':'Liste kaydedilemedi. Yeniden dene.'}break;case'studioRemove':if(studioToggle(v,'preferences'))studioList();else studioListError();break;
case'studioCompRemove':if(studioToggle(v,'compare'))studioCompare();else studioListError();break;
case'studioUp':case'studioDown':if(studioMove(v,a==='studioUp'?-1:1))studioList();else studioListError();break;default:return false}return true}
