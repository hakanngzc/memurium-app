from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys
html=Path(sys.argv[1] if len(sys.argv)>1 else 'index.html').read_text();out=Path(os.environ.get('MEMURIUM_TEST_OUTPUT','/tmp/m36shots'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.evaluate('''()=>{let data={'memurium.v010':JSON.stringify({step:6,first:'Deneme',last:'Kullanıcı',level:'Önlisans',year:'',job:'Tekniker',score:80,useScore:true,rank:'',skill:'Orta',weak:[],minutes:60,questions:30,topics:2,time:'',done:true,started:true,tour:true})};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v),removeItem:k=>delete data[k]}})}''')
 page.set_content(html);page.get_by_role('heading',name='Merhaba, Deneme!').wait_for();page.get_by_role('button',name='Dersler',exact=True).click();page.get_by_role('button',name='Sınav kapsamını incele').click();assert page.locator('.scope-card').filter(has_text='Henüz içerik yok').count()==1;print('PASS three previously empty scope categories now partial')
 for area,title,shot in [('Türkiye’nin beşerî özellikleri','Nüfus dağılışı ve göç','nufus'),('Türkiye’nin ekonomik özellikleri','Ekonomik faaliyet sektörleri','ekonomi'),('İdare','İdarenin kuruluşu ve yerel yönetimler','idare')]:
  page.evaluate('scopeView035()');card=page.locator('.scope-card').filter(has=page.locator('.scope-title strong',has_text=area));card.locator('summary').click();card.get_by_role('button',name=title,exact=True).click();assert 'Adım 1/3' in page.locator('body').inner_text();assert page.locator('a[href*="gov.tr"]').count()==0;page.screenshot(path=str(out/(shot+'.png')),full_page=True);print('PASS lesson '+shot)
  page.get_by_role('button',name='Sonraki adım').click();assert 'Adım 2/3' in page.locator('body').inner_text();print('PASS next micro lesson '+shot)
 page.evaluate('sourcesView()');assert page.get_by_role('link',name='MEB · Coğrafya 10 · Göç türleri').count()==1;assert page.get_by_role('link',name='AYM · Anayasa m. 123, 126, 127').count()==1;print('PASS central official references')
 page.evaluate('scopeView035()');page.screenshot(path=str(out/'kapsam.png'),full_page=True)
 for w,h in [(320,568),(390,844),(844,390),(768,1024)]:
  page.set_viewport_size({'width':w,'height':h});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');print('PASS responsive',w,h)
 assert not errors,errors;print('PASS no JS errors');b.close()
