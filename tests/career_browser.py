from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys
html=Path(sys.argv[1] if len(sys.argv)>1 else 'index.html').read_text();out=Path(os.environ.get('MEMURIUM_TEST_OUTPUT','/tmp/m23shots'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.evaluate('''()=>{let data={'memurium.v010':JSON.stringify({step:6,first:'Deneme',last:'Kullanıcı',level:'Önlisans',year:'',job:'Tekniker',score:80,useScore:false,rank:'',skill:'Orta',weak:[],minutes:60,questions:30,topics:2,time:'',done:true,started:true,tour:true})};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v),removeItem:k=>delete data[k]}})}''')
 page.set_content(html);page.get_by_role('heading',name='Merhaba, Deneme!').wait_for();page.get_by_role('button',name='Atanma',exact=True).click();assert '37 kadro' in page.locator('#careerResults').inner_text();assert page.locator('.career-card').count()==12;print('PASS archive entry and pagination');page.screenshot(path=str(out/'arsiv.png'),full_page=False)
 page.get_by_role('button',name='Sonraki ›').click();assert '2/4' in page.locator('#careerResults').inner_text();page.get_by_role('button',name='‹ Önceki').click();assert '1/4' in page.locator('#careerResults').inner_text();print('PASS page navigation')
 page.locator('#careerQuery').fill('kahramanmaras');assert page.locator('.career-card').count()==1;assert '74,17303' in page.locator('.career-card').inner_text();print('PASS search and exact score')
 page.get_by_role('button',name='Kadro ayrıntısı').click();assert '201011382' in page.locator('body').inner_text();assert '3224' in page.locator('body').inner_text() and '7368' in page.locator('body').inner_text();page.screenshot(path=str(out/'detay.png'));print('PASS detail and matched qualifications')
 page.get_by_role('button',name='♡ Favoriye ekle').click();assert page.get_by_role('button',name='♥ Favoriden çıkar').count()==1;page.get_by_role('button',name='‹ Kadrolar').click();page.get_by_role('button',name='♡ Favoriler').click();assert page.locator('.career-card').count()==1;print('PASS saved favorite')
 page.get_by_role('button',name='Temizle').click();page.locator('#careerCity').select_option('ANKARA');page.locator('summary').click();page.locator('#careerTitle').select_option('MEMUR');page.locator('#careerScore').fill('75');assert page.locator('.career-card').count()==1;assert '73,19529' in page.locator('.career-card').inner_text();print('PASS combined filters')
 page.locator('#careerQuery').fill('bulunamaz');assert 'Sonuç bulunamadı' in page.locator('#careerResults').inner_text();print('PASS empty state')
 page.get_by_role('button',name='‹ Ana sayfa').click();page.get_by_role('button',name='Profil',exact=True).click();page.get_by_role('button',name='Koyu temaya geç').click();page.get_by_role('button',name='Ana sayfa',exact=True).click();page.get_by_role('button',name='Atanma',exact=True).click();assert page.locator('html').get_attribute('data-theme')=='dark';print('PASS dark theme')
 for w,h in [(320,568),(390,844),(844,390),(768,1024)]:
  page.set_viewport_size({'width':w,'height':h});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');print(f'PASS viewport {w}x{h}')
 assert not errors,errors;print('PASS no JS errors');b.close()
