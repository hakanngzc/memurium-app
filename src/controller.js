let tour=0;function resume(){set(header('Kaldığın yerden devam et')+'<p>Kurulum taslağın cihazında kayıtlı.</p>'+btn('Devam et','resume','wide primary')+btn('Baştan başla','restart'))}
app.addEventListener('input',e=>{if(e.target.id==='examQuery066'){examSearch066(e.target.value);return;}if(e.target.id==='courseQuery'){courseQuery=e.target.value.slice(0,100);courseRefresh();return}if(e.target.id==='studioSearch'){studioSearch(e.target.value);return}if(labInput(e.target.id,e.target.value))return;if(['careerQuery','careerScore'].includes(e.target.id)&&careerChange(e.target.id,e.target.value))return;if(e.target.id==='query'){searchResults(e.target.value);return}if(e.target.id==='score')$('scoreOut').value=e.target.value;if(app.querySelector('.track')&&!s.done&&$('err'))capture()});app.addEventListener('change',e=>{if(e.target.id==='examSubject076'){examReviewSubjectChange076(e.target.value);return;}if(e.target.id==='topicSubject072'){topicSubjectChange072(e.target.value);return;}if(e.target.id==='labSubject068'){labLobby068(e.target.value);return;}if(e.target.id==='examStatus064'){setExamFilter064('status',e.target.value);return}if(e.target.id==='examFilter059'){renderExamResult059(result059,e.target.value);return}if(e.target.id==='adaptiveSubject058'){adaptiveSubject058=subjects.includes(e.target.value)?e.target.value:'all';adaptiveView058();return}if(e.target.id==='backupFile057'){chooseBackup057(e.target.files?.[0]);return}if(e.target.id==='courseStatus'){courseStatus=['all','todo','done'].includes(e.target.value)?e.target.value:'all';courseRefresh();return}if(analysisChange(e.target.id,e.target.value))return;if(!['careerQuery','careerScore'].includes(e.target.id)&&careerChange(e.target.id,e.target.value))return;if(e.target.id==='ixType'||e.target.id==='ixSubject'){if(e.target.id==='ixType')interactiveFilter=e.target.value;else interactiveSubject=e.target.value;interactiveLobby();return}if(e.target.id==='reviewSubject'){reviewFilter=e.target.value;reviewPage067=1;reviewView();return}if(e.target.id==='provinceSelect'){if(provinceSelect(e.target.value)){redrawMap()}else{mapSelected='';redrawMap()}return;}if(e.target.id==='cardSubject'||e.target.id==='cardStatus'){if(e.target.id==='cardSubject')cardFilter=e.target.value;else cardStatus=e.target.value;cardsView();return}if(e.target.id==='filterSubject'||e.target.id==='filterTopic'||e.target.id==='filterDifficulty'||e.target.id==='filterMode'||e.target.id==='filterCount'){updateFilters(e.target.id);return}if(!s.done&&$('err')&&app.querySelector('.track'))capture()});app.addEventListener('submit',e=>{e.preventDefault();if(mode==='register'&&$('pw').value!==$('pw2').value)return msg('Şifreler eşleşmiyor.');msg('Hesap servisi bağlı değil. Hiçbir bilgi gönderilmedi.')});
function keepControl0731(control,render,retainScroll=true){
 const y=Number(window.scrollY)||0;
 const wasFocused=document.activeElement===control;
 const {a,v}=control.dataset;
 render();
 if(retainScroll)window.scrollTo(0,y);
 if(wasFocused){
  const selector=a==='tab'?'nav.nav [data-a="tab"]':'[data-a]';
  const target=Array.from(app.querySelectorAll?.(selector)||[]).find(node=>
   node.dataset.a===a&&node.dataset.v===v&&!node.disabled);
  target?.focus?.({preventScroll:true});
 }
}
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;if(focusAction0719(a,v)||examReviewAction076(a,v)||topicAction072(a,v)||progressAction071(a,v)||routeAction070(a,v)||labAction069(a,v)||labAction068(a,v)||recoveryAction067(a,v)||mobileAction066(a,v)||analysisAction(a,v)||studioAction(a,v))return;switch(a){case'lessonJump064':lessonJump064(v);break;case'examType064':setExamFilter064('type',v);break;case'examReset064':examType064='all';examStatus064='all';showExamLobby();break;case'careerAll':careerFilter.favorites=false;careerPage=1;careerView();break;case'careerFavView':careerFilter.favorites=true;careerPage=1;careerView();break;case'careerReset':careerView(true);break;case'careerToggle':if(careerToggle(v))careerView();break;case'careerDetailToggle':if(careerToggle(v))careerDetail(v);break;case'careerDetail':careerDetail(v);break;case'careerBack':careerView();break;case'careerPage':careerPage=Number(v);careerRenderResults();$('careerResults')?.scrollIntoView?.({block:'start'});break;case'ixLobby':interactiveLobby();break;case'ixStart':interactiveStart(v==='repeat');break;case'ixTF':case'ixAdd':case'ixRemove':case'ixCheck':case'ixNext':interactiveAction(a,v);break;case'adaptive058':adaptiveSubject058='all';adaptiveView058();break;case'adaptiveStart058':adaptiveStart058();break;case'adaptiveTopic058':adaptiveStart058(v);break;case'backup057':pendingBackup057=null;backupView057();break;case'backupExport057':exportBackup057();break;case'backupApply057':if(pendingBackup057&&confirm('Mevcut kayıtların yerine bu yedek yüklensin mi?')){if(applyBackup057()){if(s.done)home();else if(s.started)resume();else welcome()}else backupView057('Yerel kayıt başarısız. Önceki kayıtlar korundu.','error')}break;case'backupBack057':pendingBackup057=null;if(s.done){tab='Profil';home()}else welcome();break;case'progress057':progressView057();break;case'welcome':welcome();break;case'auth':auth();break;case'google':case'apple':msg('Bu sağlayıcı henüz bağlı değil.');break;case'email':mode='login';email();break;case'toggle':mode=mode==='login'?'register':'login';email();break;case'show':for(const k of ['pw','pw2'])if($(k))$(k).type=$(k).type==='password'?'text':'password';break;case'phone':phone();break;case'sms':msg('SMS servisi bağlı değil; kod gönderilmedi.');break;case'recover':set(header('Hesap kurtarma')+btn('E-posta','recoverBlocked')+btn('Telefon','recoverBlocked')+btn('Geri','auth','plain')+err);break;case'recoverBlocked':msg('Kurtarma servisi bağlı değil.');break;case'policy':msg('Taslak: misafir verisi yalnız cihazda tutulur. Nihai politika ve koşullar henüz yayınlanmadı.');break;case'guest':guest();break;case'start':if(!s.started)s=fresh();s.started=true;save();setup();break;case'resume':setup();break;case'restart':if(confirm('Kurulum taslağı silinsin mi?')){if(cancelNewProfile()){tab='Profil';home()}else{s=fresh();save();welcome()}}break;case'pick':capture();if(b.dataset.k==='level'&&s.profiles[v])return msg('Bu profil zaten var. Vazgeçip Profil ekranından geçiş yap.');s[b.dataset.k]=v;if(b.dataset.k==='level'&&v!=='Lisans')s.year='';save();setup();break;case'back':capture();if(s.step>0){s.step--;save();setup()}else if(cancelNewProfile()){tab='Profil';home()}else guest();break;case'next':capture();if(valid())return msg(valid());s.step++;save();setup();break;case'finish':s.done=true;s.draftOrigin='';save();tab='Ana sayfa';home();break;case'tab':keepControl0731(b,()=>{leaveEducation();tab=v;home()},false);break;case'lessons':leaveEducation();tab='Dersler';home();break;case'feature':if(v==='Soru çöz')quizLobby();else if(v==='Bilgi kartları')cardsView();else if(v==='Laboratuvar')labLobby();else featureView(v);break;case'notes':notesView();break;case'noteOpen':noteView(v);break;case'noteLesson':noteView(v,'lesson');break;case'noteBack':noteBack();break;case'noteSave':if(saveNote(noteTopic,$('noteText').value))noteBack();else msg('Not kaydedilemedi.');break;case'noteDelete':if(confirm('Bu not silinsin mi?')){saveNote(noteTopic,'');noteBack()}break;case'cards':cardsView();break;case'cardsStart':startCards();break;case'cardReveal':if(cardSession){cardSession.revealed=true;renderCard()}break;case'cardRate':nextCard(v);break;case'cardNew':cardEditor();break;case'cardEdit':cardEditor(v);break;case'cardSave':if(upsertCard(editCardId,$('cardTopic').value,$('cardFront').value,$('cardBack').value))manageCards();else msg('Konu, soru ve cevap gerekli; kart sınırlarını kontrol et.');break;case'cardManage':manageCards();break;case'cardDelete':if(confirm('Kart silinsin mi?')&&deleteCard(v))manageCards();break;case'math':mathView();break;case'course':mathView(v);break;case'courseReset':courseQuery='';courseStatus='all';mathView();break;case'filterStart':startFiltered();break;case'classicPick':case'classicClear':keepControl0731(b,()=>classicPick(a==='classicClear'?null:+v));break;case'classicJump':classicJump(+v);break;case'classicFinish':classicConfirm();break;case'coachStart':{const n=v==='watch'?120:Number($(v==='focus'?'focusMins':'breakMins')?.value);if(coachStart(v,n))home();else msg('Geçerli bir süre seç.');break}case'coachPause':if(coachPause())home();break;case'coachResume':if(coachResume())home();break;case'coachFinish':if(coachFinish())home();break;case'coachDiscard':if(confirm('Sayaç kaydedilmeden sıfırlansın mı?')&&coachDiscard())home();break;case'coachTask':if(coachToggle(v))home();break;case'examStart':if(startExam(v))renderExam();else{showExamLobby();if(!storageOK)msg('Deneme başlatılamadı: cihaz kaydı başarısız.');}break;case'examResume':renderExam();break;case'examLobby':showExamLobby();break;case'examPick':case'examClear':case'examJump':case'examFlag':{const z=activeExam();if(z&&!remainingExam(z)){renderExam();break}const changed=examChange(a==='examJump'?'jump':a==='examFlag'?'flag':'pick',a==='examClear'?null:Number(v));if(a==='examJump')renderExam();else keepControl0731(b,renderExam);if(!changed&&!storageOK&&activeExam()&&remainingExam(activeExam()))msg('Değişiklik kaydedilemedi; önceki cevap korundu.');break}case'examFinish':confirmExam();break;case'examSubmit':{const result=finishExam(activeExam());if(result)renderExamResult(result);else examSaveFailed0716();break;}case'examResult':renderExamResult(examHistory()[Number(v)]);break;case'classicSubmit':submitClassic();break;case'classicContinue':renderClassic();break;case'classicExit':if(confirm('Test bırakılacak; henüz cevaplar kaydedilmedi.'))quizLobby();break;case'lesson':openLesson(v);break;case'lessonNext':moveLesson(1);break;case'lessonPrev':moveLesson(-1);break;case'lessonFinish':finishLesson();break;case'quizLobby':quizLobby();break;case'quizStart':startQuiz(v);break;case'quizPick':if(quizSession&&!quizSession.answered&&/^[0-4]$/.test(v))keepControl0731(b,()=>{quizSession.selected=+v;renderQuiz()});break;case'quizHint':if(quizSession&&!quizSession.answered){quizSession.hint=true;renderQuiz()}break;case'quizCheck':checkQuiz();break;case'quizNext':nextQuiz();break;case'reviewView':reviewFilter='all';reviewView();break;case'reviewStart':startReview();break;case'reviewOne':startReview(v);break;case'reviewPick':if(reviewSession&&!reviewSession.result&&/^[0-4]$/.test(v))keepControl0731(b,()=>{reviewSession.selected=+v;renderReview()});break;case'reviewCheck':reviewCheck();break;case'reviewNext':reviewNext();break;case'labRecord':labRecordExperiment();break;case'scope035':scopeView035();break;case'sources':sourcesView();break;case'mapTab':if(mapSetMode(v))redrawMap(false);break;case'mapProvince':if(provinceSelect(v))redrawMap();break;case'mapZoom':if(v==='0')mapZoom=1;else mapSetZoom(Number(v));redrawMap(false);break;case'humanPick':humanPick(v);if(labMode==='map')redrawMap();else labRender();break;case'humanText':if($('humanText')&&$('humanText').value.trim()){humanPick($('humanText').value);labRender()}break;case'humanNext':humanNext();labRender();break;case'labLobby':labLobby();break;case'labOpen':labOpen(v);break;case'labPick':labOrderPick(v);labRender();break;case'labNext':labOrder={index:(labOrder.index+1)%labProblems.length,step:0,message:''};labRender();break;case'labLesson':labMode='';openLesson(v);break;case'notice':set(header('Bildirimler')+'<div class="empty-feature"><h2>Henüz bildirimin yok.</h2><p>Gerçek bildirim servisi bağlı değil.</p></div>'+btn('Ana sayfaya dön','goHome','wide plain')+nav());break;case'search':searchView();break;case'other':set(header('Diğer özellikler')+['Sıralama','Arkadaşlar','Mağaza','Ayarlar'].map(x=>btn(x,x==='Ayarlar'?'profileGo':'pending')).join('')+err+btn('Geri','goHome','plain')+nav());break;case'pending':msg('Bu modül henüz bağlı değil.');break;case'profileGo':tab='Profil';home();break;case'goHome':leaveEducation();tab='Ana sayfa';home();break;case'tourNext':tour++;if(tour>=3){s.tour=true;save();home()}else home();break;case'tourEnd':s.tour=true;save();home();break;case'edit':editGoals();break;case'saveEdit':commitEdit();break;case'cancelEdit':tab='Profil';home();break;case'theme':s.theme=s.theme==='dark'?'light':'dark';save();home();break;case'switchProfile':cardFilter=cardStatus='all';cardSession=null;if(switchProfile(v)){tour=0;home()}break;case'newProfile':if(newProfile(v)){tour=0;setup()}break;case'cancelNew':if(cancelNewProfile()){tab='Profil';home()}break;case'preset':if($(b.dataset.k)){$(b.dataset.k).value=v;capture();setup()}break;case'reset':if(confirm('Bu cihazdaki profil ve kurulum silinsin mi?')){s=fresh();tab='Ana sayfa';tour=0;save();welcome()}break}});
app.addEventListener('keydown',e=>{if(e.target.dataset.a==='analysisCity'&&['Enter',' '].includes(e.key)){e.preventDefault();analysisAction('analysisCity',e.target.dataset.v);return}if(e.target.dataset.a==='mapProvince'&&['Enter',' '].includes(e.key)){e.preventDefault();if(provinceSelect(e.target.dataset.v))redrawMap()}});
function boot() {
  function showStartScreen() {
    if (s.done) home();
    else if (s.started) resume();
    else welcome();
  }

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) {
    setTimeout(showStartScreen, 0);
    return;
  }

  const animationMs = 2200;
  const doorMs = 280;
  set(`<div class="splash" style="--motion:${animationMs}ms;--door-motion:${doorMs}ms">
    <div class="stage"><div class="rig">${fox('splash')}</div><strong class="wordmark">Memurium</strong></div>
    <p>Memuriyete açılan kapı</p>
    <button type="button" class="splash-skip">Açılışı geç</button>
  </div>`);
  const splash = app.querySelector('.splash');
  const skip = splash.querySelector('.splash-skip');

  let timer;
  let finished = false;
  function keySkip(event) {
    if(event.key !== 'Escape' || event.defaultPrevented)return;
    event.preventDefault();
    finish(true);
  }
  function motionChanged(event) {
    if(event.matches)finish(document.activeElement===skip);
  }
  function finish(focusHeading) {
    if(finished)return;
    finished=true;
    clearTimeout(timer);
    document.removeEventListener?.('keydown',keySkip);
    motion.removeEventListener?.('change',motionChanged);
    showStartScreen();
    if (focusHeading) {
      const heading = app.querySelector('h1');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({preventScroll: true});
      }
    }
  }

  timer = setTimeout(() => {
    splash.classList.add('door');
    timer = setTimeout(() => finish(document.activeElement === skip), doorMs);
  }, animationMs);
  skip.addEventListener('click',()=>finish(true),{once:true});
  document.addEventListener?.('keydown',keySkip);
  motion.addEventListener?.('change',motionChanged);
}
s = load();
boot();
