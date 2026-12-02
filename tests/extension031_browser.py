from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys
html=Path(sys.argv[1] if len(sys.argv)>1 else 'index.html').read_text();out=Path(os.environ.get('MEMURIUM_TEST_OUTPUT','/tmp/m31shots'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.evaluate('''()=>{let data={'memurium.v010':JSON.stringify({step:6,first:'Deneme',last:'Kullanıcı',level:'Önlisans',year:'',job:'Tekniker',score:80,useScore:true,rank:'',skill:'Orta',weak:[],minutes:60,questions:30,topics:2,time:'',done:true,started:true,tour:true})};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v),removeItem:k=>delete data[k]}})}''')
 page.set_content(html);page.get_by_role('heading',name='Merhaba, Deneme!').wait_for();page.get_by_role('button',name='Dersler',exact=True).click();page.get_by_role('button',name='Türkçe').click();page.locator('.topic-card').filter(has_text='Paragrafta anlam').get_by_role('button',name='Test çöz').click();assert page.locator('.reading-passage').count()==1;assert 'kütüphane' in page.locator('.reading-passage').inner_text();page.screenshot(path=str(out/'paragraf.png'),full_page=True);print('PASS paragraph learning UI')
 page.locator('.quiz-option').nth((page.evaluate("questionBank.find(q=>q.id==='pa01').answer")+1)%5).click();page.get_by_role('button',name='Cevabı kontrol et').click();assert 'Seçtiğin cevap neden yanlış?' in page.locator('.solution-card').inner_text();print('PASS paragraph feedback')
 page.get_by_role('button',name='‹ Soru bankası').click();page.get_by_role('button',name='Yanlış soru defterim').click();page.get_by_role('button',name='Bugünkü tekrarları çöz').click();assert 'kütüphane' in page.locator('.reading-passage').inner_text();print('PASS paragraph review')
 page.evaluate("startClassic(['pa02'])");assert page.locator('.reading-passage').count()==1;assert 'bahçe' in page.locator('.reading-passage').inner_text();print('PASS paragraph classic')
 page.evaluate('showExamLobby()');assert page.locator('.exam-entry').count()==11;page.locator('.exam-entry').filter(has_text='Türkçe paragraf').get_by_role('button',name='Başla').click();assert 'müze' in page.locator('.reading-passage').inner_text();assert page.locator('.quiz-option').count()==5;page.screenshot(path=str(out/'deneme.png'),full_page=True);print('PASS new branch exam')
 for w,h in [(320,568),(390,844),(768,1024),(844,390)]:
  page.set_viewport_size({'width':w,'height':h});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');print('PASS responsive',w,h)
 assert not errors,errors;print('PASS no JS errors');b.close()
