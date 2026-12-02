import sys,json,re,collections,concurrent.futures,hashlib,argparse
from pathlib import Path
import pdfplumber
from import_osym import norm

def extract(f):
 out=[];miss=[];pages=[]
 with pdfplumber.open(f) as doc:
  for i,p in enumerate(doc.pages,1):
   pattern=r'[123]\d{8}' if Path(f).name.startswith(('tablo','kpss-')) else r'\d{4}'
   rows=[list(map(norm,c)) for t in p.extract_tables() for c in t if c and re.fullmatch(pattern,norm(c[0]))]
   words=p.extract_words();x0=min((w['x0'] for w in words if re.fullmatch(pattern,w['text'])),default=-1)
   independent=[w['text'] for w in words if re.fullmatch(pattern,w['text']) and w['x0']<x0+25]
   if collections.Counter(independent)!=collections.Counter(r[0] for r in rows):miss.append([i,independent,[r[0] for r in rows]])
   if not rows:miss.append([i,'no rows'])
   pages.append(len(rows));out += [[i,r] for r in rows]
 return Path(f).name,dict(rows=out,pages=pages,issues=miss,sha256=hashlib.sha256(Path(f).read_bytes()).hexdigest())
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('input_dir',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
 files=sorted(a.input_dir.glob('*.pdf'));assert len(files)==7,'Expected exactly seven KPSS 2025/1 documents in input directory'
 with concurrent.futures.ProcessPoolExecutor(max_workers=4) as ex: data=dict(ex.map(extract,map(str,files)))
 a.output.write_text(json.dumps(data,ensure_ascii=False),encoding='utf-8')
 for f,d in data.items():print(f,len(d['rows']),d['pages'],'issues',len(d['issues']),flush=True)
