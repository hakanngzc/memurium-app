from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys
html=Path(sys.argv[1] if len(sys.argv)>1 else 'index.html').read_text();out=Path(os.environ.get('MEMURIUM_TEST_OUTPUT','/tmp/m27shots'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.evaluate('''()=>{let data={'memurium.v010':JSON.stringify({step:6,first:'Deneme',last:'Kullanıcı',level:'Önlisans',year:'',job:'Tekniker',score:80,useScore:false,rank:'',skill:'Orta',weak:[],minutes:60,questions:30,topics:2,time:'',done:true,started:true,tour:true})};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v),removeItem:k=>delete data[k]}})}''')
 page.set_content(html);page.get_by_role('heading',name='Merhaba, Deneme!').wait_for();page.get_by_role('button',name='Atanma',exact=True).click();page.get_by_role('button',name='İllere göre atama analizi').click();assert page.locator('.analysis-map path').count()==81;assert '410' in page.locator('.analysis-stats').inner_text();print('PASS 81 provinces and national count');page.screenshot(path=str(out/'map.png'),full_page=True)
 page.locator('#analysisCitySelect').select_option('Kahramanmaraş');assert 'Kahramanmaraş' in page.locator('h2').all_text_contents()[1];page.locator('#analysisMetric').select_option('lowest');assert page.locator('#analysisCitySelect').input_value()=='Kahramanmaraş';print('PASS city and metric selection');page.screenshot(path=str(out/'city.png'),full_page=True)
 page.locator('#analysisTitle').select_option('MEMUR');assert page.locator('#analysisCitySelect').input_value()=='Kahramanmaraş';assert 'Karşılaştırılabilir puan yok' in page.locator('.analysis-period').first.inner_text();print('PASS scoped period comparison')
 page.get_by_role('button',name='Kadroları göster').click();assert page.locator('#careerCity').input_value()=='KAHRAMANMARAŞ';assert page.locator('#careerTitle').input_value()=='MEMUR';assert page.locator('.career-card').count()>0;print('PASS map to archive filter')
 page.locator('#careerSpecial').select_option('7300');assert page.locator('.career-card').count()>0;print('PASS special code filter')
 page.get_by_role('button',name='İllere göre atama analizi').click();page.locator('.analysis-map path[data-v="Ankara"]').focus();page.keyboard.press('Enter');assert page.locator('#analysisCitySelect').input_value()=='Ankara';print('PASS keyboard map selection')
 for w,h in [(320,568),(390,844),(844,390),(768,1024)]:
  page.set_viewport_size({'width':w,'height':h});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');print(f'PASS responsive {w}x{h}')
 assert not errors,errors;print('PASS no JS errors');b.close()
