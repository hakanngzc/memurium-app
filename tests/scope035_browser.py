from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys
html=Path(sys.argv[1] if len(sys.argv)>1 else 'index.html').read_text();out=Path(os.environ.get('MEMURIUM_TEST_OUTPUT','/tmp/m35shots'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.evaluate('''()=>{let data={'memurium.v010':JSON.stringify({step:6,first:'Deneme',last:'Kullanıcı',level:'Önlisans',year:'',job:'Tekniker',score:80,useScore:true,rank:'',skill:'Orta',weak:[],minutes:60,questions:30,topics:2,time:'',done:true,started:true,tour:true})};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v),removeItem:k=>delete data[k]}})}''')
 page.set_content(html);page.get_by_role('heading',name='Merhaba, Deneme!').wait_for();page.get_by_role('button',name='Dersler',exact=True).click();page.get_by_role('button',name='Sınav kapsamını incele').click();assert page.locator('.scope-card').count()==13;print('PASS 13 official categories')
 assert page.locator('.scope-card').filter(has_text='Henüz içerik yok').count()==1;print('PASS explicit gaps')
 assert '2026 Ön Lisans ve Lisans GY-GK' in page.locator('.edu-head').inner_text();print('PASS correctly labelled scope')
 page.screenshot(path=str(out/'kapsam.png'),full_page=True);page.locator('.scope-card').first.locator('summary').click();page.locator('.scope-card').first.get_by_role('button').first.click();assert page.locator('.lesson-step').count() or 'Adım 1/3' in page.locator('body').inner_text();print('PASS open linked lesson')
 page.evaluate('scopeView035()');page.get_by_role('button',name='‹ Dersler').click();assert page.get_by_role('button',name='Sınav kapsamını incele').is_visible();print('PASS back to lessons')
 page.evaluate('sourcesView()');assert page.get_by_role('link',name='ÖSYM 2026 Ön Lisans · Tablo 1, s. 30').count()==1;assert page.get_by_role('link',name='ÖSYM 2026 Lisans GY-GK · Tablo 1, s. 34').count()==1;print('PASS official link only central bibliography')
 page.evaluate('scopeView035()');
 for w,h in [(320,568),(390,844),(768,1024),(844,390)]:
  page.set_viewport_size({'width':w,'height':h});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');print('PASS responsive',w,h)
 assert not errors,errors;print('PASS no JS errors');b.close()
