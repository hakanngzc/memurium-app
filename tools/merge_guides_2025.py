"""Join 2025/1 guide PDFs to verified result rows, keeping historical definitions separate."""
import json,re,sys,collections
from pathlib import Path

def merge(data,src):
 g={};desc={};areas={}
 for f,v in data.items():
  assert not v['issues'],f
  for p,r in v['rows']:
   if f.startswith('tablo'):
    assert r[0] not in g and r[10].isdigit();codes=[c for c in r[11:] if c];assert codes and all(re.fullmatch(r'\d{4}',c) for c in codes)
    g[r[0]]=(p,r,codes);continue
   assert r[1] and (r[0] not in desc or desc[r[0]]==r[1]),r
   desc[r[0]]=r[1]
   if f.startswith('nitelik'):
    a=areas.setdefault(r[0],[])
    if 'ortaogretim' in f:
     if r[2]:a.append(r[2:5])
    else:a.extend(c for c in r[2:] if c)
 d=json.loads((src/'career-history-dict.js').read_text().split('const careerHistoryDict=')[1].split(';\n')[0]);rows=[];diff=[]
 for f in sorted(src.glob('career-history-[0-9]*.js')):
  for code,i,c,org,t,quota,placed,vacant,lo,hi,rp in json.loads(f.read_text().split('careerHistoryAdd(')[1].split(');')[0]):
   p,r,codes=g[code];assert int(r[10])==quota and r[5]==d[1][c],(code,r,quota,d[1][c]);
   if r[4]!=d[2][t] or r[2]!=d[0][i] or r[7]!=org:diff.append([code,r[2],d[0][i],r[4],d[2][t],r[7],org])
   assert all(c in desc for c in codes);rows.append([code,codes,r[6],r[3],p,r[1],r[8],r[9]])
 assert len(rows)==len(g)==len({r[0] for r in rows})==1391
 dump=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
 files=[]
 def write(n,s): (src/n).write_text(s,encoding='utf8');files.append(n)
 write('career-guide25.js','const careerGuide25Rows={};const careerDescriptions25={};const careerAreas25={};\nfunction careerGuide25Add(rows){for(const [code,codes,district,employment,guidePage,sbb,serviceClass,grade] of rows)careerGuide25Rows[code]={codes,district,employment,guidePage,sbb,serviceClass,grade}}\n')
 for j in range(0,len(rows),150):write(f'career-guide25-rows-{j//150+1}.js','careerGuide25Add('+dump(rows[j:j+150])+');\n')
 for name,obj,var in [('codes',desc,'careerDescriptions25'),('areas',areas,'careerAreas25')]:
  items=list(obj.items())
  for j in range(0,len(items),100):write(f'career-guide25-{name}-{j//100+1}.js','Object.assign('+var+','+dump(dict(items[j:j+100]))+');\n')
 return files,dict(period='2025/1',records=len(rows),descriptions=len(desc),area_codes=len(areas),used_codes=len({c for r in rows for c in r[1]}),missing_codes=[],text_differences=diff,files={f:{k:v[k] for k in ['pages','sha256','issues']} for f,v in data.items()})
if __name__=='__main__':
 files,report=merge(json.loads(Path(sys.argv[1]).read_text()),Path(sys.argv[2]));Path(sys.argv[3]).write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'modules':files,'report':{k:v for k,v in report.items() if k!='files'}},ensure_ascii=False))
