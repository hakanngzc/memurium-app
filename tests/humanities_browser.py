from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys
html=Path(sys.argv[1] if len(sys.argv)>1 else 'index.html').read_text();out=Path(os.environ.get('MEMURIUM_TEST_OUTPUT','/tmp/m19-shots'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.evaluate('''()=>{let data={'memurium.v010':JSON.stringify({step:6,first:'Deneme',last:'Kullanıcı',level:'Önlisans',year:'',job:'Tekniker',score:80,useScore:true,rank:'',skill:'Orta',weak:[],minutes:60,questions:30,topics:2,time:'19:00',done:true,started:true,tour:true})};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v),removeItem:k=>delete data[k]}})}''')
 page.set_content(html);page.get_by_role('heading',name='Merhaba, Deneme!').wait_for();page.get_by_role('button',name='Laboratuvar',exact=True).click();assert page.locator('.lab-tile').count()==7;print('PASS seven tools')
 page.get_by_role('button',name='Türkiye harita atölyesi').click();assert page.locator('.map-hit').count()==4;assert page.locator('.province-shape').first.get_attribute('d').startswith('M');page.screenshot(path=str(out/'map.png'),full_page=True);page.get_by_role('button',name='Harita noktası 4').click();assert 'Yanlış' in page.locator('.human-feedback').inner_text();assert page.locator('.map-hit:disabled').count()==4;print('PASS map wrong and lock')
 for i in range(2,5):
  page.get_by_role('button',name='Sonraki alıştırma').click();page.get_by_role('button',name=f'Harita noktası {i}').click();assert 'Doğru!' in page.locator('.human-feedback').inner_text()
 page.get_by_role('button',name='Sonucu gör').click();assert '3 / 4' in page.locator('.lab-equation').inner_text();print('PASS map result')
 page.get_by_role('button',name='‹ Laboratuvar').click();page.get_by_role('button',name='Tarih kronolojisi').click();page.get_by_role('button',name='Sivas Kongresi',exact=True).click();assert 'sırada değil' in page.locator('.human-board p').inner_text();page.screenshot(path=str(out/'timeline.png'),full_page=True)
 for name in ['Amasya Genelgesi','Erzurum Kongresi','Sivas Kongresi','TBMM’nin açılması']:page.get_by_role('button',name=name,exact=True).click()
 assert '4/4 olay sıralandı!' in page.locator('.human-board').inner_text();print('PASS timeline order')
 page.get_by_role('button',name='‹ Laboratuvar').click();page.get_by_role('button',name='Devletin yetkileri').click();page.screenshot(path=str(out/'civics.png'),full_page=True)
 for i,name in enumerate(['TBMM','Cumhurbaşkanı','Mahkemeler']):
  page.get_by_role('button',name=name,exact=True).click();assert 'Doğru!' in page.locator('.human-feedback').inner_text();page.get_by_role('button',name='Sonraki alıştırma' if i<2 else 'Sonucu gör').click()
 assert '3 / 3' in page.locator('.lab-equation').inner_text();print('PASS civic matching')
 page.get_by_role('button',name='‹ Laboratuvar').click();page.get_by_role('button',name='Yazım atölyesi').click();page.get_by_role('button',name='Doğru',exact=True).click();page.get_by_role('button',name='Sonraki alıştırma').click();page.get_by_role('button',name='Yanlış',exact=True).click();page.get_by_role('button',name='Sonraki alıştırma').click();page.locator('#humanText').fill(' Mİ ');page.get_by_role('button',name='Kontrol et').click();assert 'Doğru!' in page.locator('.human-feedback').inner_text();page.screenshot(path=str(out/'spelling.png'),full_page=True);page.get_by_role('button',name='Sonraki alıştırma').click();page.locator('#humanText').fill('ki');page.get_by_role('button',name='Kontrol et').click();page.get_by_role('button',name='Sonucu gör').click();assert '4 / 4' in page.locator('.lab-equation').inner_text();print('PASS true false and fill blank')
 page.get_by_role('button',name='‹ Laboratuvar').click();page.get_by_role('button',name='Türkiye harita atölyesi').click();assert 'ALIŞTIRMA 1 / 4' in page.locator('.human-board').inner_text();assert page.evaluate('todayQuota()')==0;assert page.evaluate('studyStats().xp')==0;print('PASS reset and no XP')
 for w,h in [(320,568),(390,844),(844,390),(768,1024)]:
  page.set_viewport_size({'width':w,'height':h});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');print(f'PASS map responsive {w}x{h}')
 assert not errors,errors;print('PASS no JS errors');b.close()
