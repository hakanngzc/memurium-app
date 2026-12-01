from playwright.sync_api import sync_playwright
from pathlib import Path
import os, sys, tempfile
output=Path(tempfile.mkdtemp(prefix="memurium-e2e-"))
html=Path(sys.argv[1] if len(sys.argv)>1 else 'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']); page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce'); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
 # actual Chromium DOM and interactions; mock persistence only because blocked origin.
 page.evaluate('''()=>{let data={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v),removeItem:k=>delete data[k]}})}''')
 page.set_content(html);page.get_by_role('button',name='Memuriyete başla').wait_for();page.screenshot(path=str(output/'karsilama.png'));print('PASS welcome render')
 page.get_by_role('button',name='Memuriyete başla').click();page.get_by_role('button',name='Google').click();assert 'henüz bağlı değil' in page.locator('#err').inner_text();print('PASS provider disclosure')
 page.get_by_role('button',name='Misafir olarak devam et').click();page.get_by_role('button',name='Devam et').click();page.get_by_role('button',name='Devam et').click();assert 'Ad ve soyad' in page.locator('#err').inner_text();page.locator('#first').fill('Deneme');page.locator('#last').fill('Kullanıcı');page.get_by_role('button',name='Devam et').click();page.get_by_role('button',name='Önlisans').click();page.get_by_role('button',name='Devam et').click();print('PASS guest/name/exam')
 page.locator('#job').fill('Tekniker');page.locator('#useScore').check();page.get_by_role('button',name='Devam et').click();page.get_by_role('button',name='Orta',exact=True).click();page.get_by_label('Matematik').check();page.get_by_role('button',name='Devam et').click();page.locator('#minutes').fill('90');page.locator('#questions').fill('40');page.get_by_role('button',name='Devam et').click();page.get_by_role('button',name='Ücretsiz devam et / atla').click();page.get_by_role('button',name='Ana sayfaya geç').click();print('PASS full setup')
 page.get_by_role('button',name='Geç',exact=True).click();assert 'Merhaba, Deneme!' in page.locator('h1').inner_text();assert '40 soru' in page.locator('.hero').inner_text();page.screenshot(path=str(output/'anasayfa.png'),full_page=True);print('PASS dashboard targets')
 page.get_by_role('button',name='Profil',exact=True).click();assert 'Deneme Kullanıcı' in page.locator('.card').inner_text();page.get_by_role('button',name='Ana sayfa').click();print('PASS navigation')
 for w,h in [(320,568),(390,844),(844,390),(768,1024)]:
  page.set_viewport_size({'width':w,'height':h});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');print(f'PASS dashboard no horizontal overflow {w}x{h}')
 assert not errors,errors;print('PASS no uncaught JS errors')
 # animation screenshot normal motion; no mock storage needed for splash and welcome
 page2=b.new_page(viewport={'width':390,'height':844});page2.set_content(html);page2.wait_for_timeout(1000);page2.screenshot(path=str(output/'splash1.png'));page2.wait_for_timeout(1200);page2.screenshot(path=str(output/'splash2.png'));page2.wait_for_timeout(2300);page2.screenshot(path=str(output/'acilis.png'));page2.get_by_role('button',name='Memuriyete başla').wait_for();print('PASS animated splash completes');b.close()
