#!/usr/bin/env python3
'''Extract 2025/1 score PDFs using Poppler layout; verify page codes against MuPDF. No guide data inferred.'''
import argparse, subprocess, re, json, hashlib
from pathlib import Path
import fitz
from decimal import Decimal

def extract(path,level,source):
    txt=subprocess.check_output(['pdftotext','-layout',str(path),'-'],text=True)
    pages=txt.rstrip('\f\n').split('\f'); doc=fitz.open(path); assert len(pages)==len(doc)
    rows=[];counts=[]
    for i,(page,pg) in enumerate(zip(pages,doc),1):
        ids=[]
        for line in page.splitlines():
            if not re.match(r'^\s*[123]\d{8}\b',line):continue
            m=re.fullmatch(r'\s*([123]\d{8})\s{2,}(.+?)\s{2,}(.+?)\s{2,}(\d+)\s+(\d+)\s+(\d+)\s+(\d+,\d{5}|--)\s+(\d+,\d{5}|--)\s*',line)
            if not m:raise ValueError(f'{path.name} page {i}: {line}')
            code,program,title,q,p,v,lo,hi=m.groups(); q,p,v=map(int,(q,p,v)); parts=[x.strip() for x in program.split('/')];assert len(parts)==3,(code,parts)
            assert code[0]==str(level) and q>0 and q==p+v
            lo,hi=[None if x=='--' else x.replace(',','.') for x in (lo,hi)]
            assert (p==0 and lo is None and hi is None) or (p>0 and lo is not None and hi is not None and 0<Decimal(lo)<=Decimal(hi)<=100)
            ids.append(code); rows.append([code,*parts,title,q,p,v,lo,hi,i])
        expected=[w[4] for w in pg.get_text('words') if re.fullmatch(r'[123]\d{8}',w[4])];assert sorted(ids)==sorted(expected),(path.name,i,ids,expected);counts.append(len(ids))
    assert len({r[0] for r in rows})==len(rows)
    return rows,dict(source=source,file=path.name,sha256=hashlib.sha256(path.read_bytes()).hexdigest(),pages=len(pages),page_counts=counts,rows=len(rows),quota=sum(r[5] for r in rows),placed=sum(r[6] for r in rows),vacant=sum(r[7] for r in rows))

def main():
    p=argparse.ArgumentParser();p.add_argument('pdf_directory',type=Path);p.add_argument('output',type=Path);a=p.parse_args();a.output.mkdir(parents=True,exist_ok=True)
    reports=[];allrows=[]
    for level,n,source in [(1,'ort','middle2025'),(2,'onl','associate2025'),(3,'lisans','degree')]:
        rows,report=extract(a.pdf_directory/f'minmax{n}23072025.pdf',level,source);reports.append(report);allrows+=rows
    # dictionary encoding for small offline bundle; no 2026 qualification copied.
    names=list(dict.fromkeys(r[1] for r in allrows)); cities=list(dict.fromkeys(r[2] for r in allrows));titles=list(dict.fromkeys(r[4] for r in allrows)); dump=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
    (a.output/'career-history-dict.js').write_text('const careerHistoryDict='+dump([names,cities,titles])+';\nconst careerHistoryRows=[];\nfunction careerHistoryAdd(rows){for(const [code,i,c,org,t,quota,placed,vacant,min,max,resultPage] of rows){const source={1:"middle2025",2:"associate2025",3:"degree"}[code[0]],meta=careerSources[source];careerHistoryRows.push({id:meta.period+"-"+code,code,source,period:meta.period,level:meta.level,institution:careerHistoryDict[0][i],city:careerHistoryDict[1][c],org,title:careerHistoryDict[2][t],quota,placed,vacant,min:min===null?null:Number(min),max:max===null?null:Number(max),codes:[],resultPage})}}\n')
    for j in range(0,len(allrows),150):
        encoded=[[r[0],names.index(r[1]),cities.index(r[2]),r[3],titles.index(r[4]),*r[5:]] for r in allrows[j:j+150]]
        (a.output/f'career-history-{j//150+1}.js').write_text('careerHistoryAdd('+dump(encoded)+');\n')
    manifest={'period':'2025/1','qualification_data':'not supplied','validation':'per-page Poppler vs MuPDF code equality; arithmetic and score bounds','files':reports};(a.output/'osym-2025-1-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n');print(json.dumps(reports,ensure_ascii=False))
if __name__=='__main__':main()
