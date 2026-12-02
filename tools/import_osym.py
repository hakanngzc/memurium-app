#!/usr/bin/env python3
"""Offline ÖSYM grid-PDF importer. Does not publish. Review all rejected rows and verify totals before merging."""
import argparse, json, re, hashlib
from pathlib import Path
from decimal import Decimal
import pdfplumber

def norm(x): return ' '.join((x or '').split())
def score(x):
    x=norm(x)
    if x in ('','-','--','—'): return None
    if not re.fullmatch(r'\d{1,3}[,.]\d{5}',x): raise ValueError('invalid score: '+x)
    n=Decimal(x.replace(',','.'))
    if not 0<n<=100: raise ValueError('score outside range')
    return str(n)
def result_row(c,period,level):
    if len(c)!=8: raise ValueError('expected eight result columns')
    code,program,title,q,p,v,lo,hi=map(norm,c)
    parts=[norm(x) for x in program.split('/')]
    if len(parts)!=3 or not all(parts) or not title: raise ValueError('ambiguous program name')
    if code[0] != {'Ortaöğretim':'1','Önlisans':'2','Lisans':'3'}[level]: raise ValueError('level mismatch')
    q,p,v=map(int,(q,p,v));lo,hi=score(lo),score(hi)
    if q<=0 or min(p,v)<0 or q!=p+v or ((lo is None or hi is None)!=(p==0)) or (p==0 and (lo is not None or hi is not None)) or (lo and Decimal(lo)>Decimal(hi)):raise ValueError('inconsistent totals or scores')
    return dict(id=period+'-'+code,code=code,period=period,level=level,institution=parts[0],city=parts[1],org=parts[2],title=title,quota=q,placed=p,vacant=v,min=lo,max=hi,codes=[])
def guide_row(c):
    c=list(map(norm,c));code=c[0];level=code[0]
    # TABLO-2 has an extra Birim column; others start Nit1 at column 11.
    start=12 if level=='2' else 11
    if len(c)<=start:raise ValueError('missing qualification columns')
    codes=[x for x in c[start:] if x]
    if not codes or any(not re.fullmatch(r'\d{4}',x) for x in codes):raise ValueError('invalid qualification cells')
    return list(dict.fromkeys(codes))
def parse(path,kind,period,level):
    rows={};reject=[];page_counts=[]
    with pdfplumber.open(path) as pdf:
        for i,page in enumerate(pdf.pages,1):
            count=0; tables=page.extract_tables()
            if not tables: reject.append({'page':i,'reason':'no grid detected'});page_counts.append(0);continue
            for table in tables:
                for cells in table:
                    if not cells:continue
                    code=norm(cells[0])
                    if not re.fullmatch(r'[123]\d{8}',code):continue
                    try:
                        if code in rows:raise ValueError('duplicate program code')
                        if code[0]!={'Ortaöğretim':'1','Önlisans':'2','Lisans':'3'}[level]:raise ValueError('level mismatch')
                        value=result_row(cells,period,level) if kind=='results' else guide_row(cells)
                        rows[code]=value;count+=1
                    except (ValueError,IndexError,TypeError) as e:reject.append({'page':i,'code':code,'reason':str(e),'cells':cells})
            # Compare first-column rows against independently extracted program codes from text.
            expected=set(re.findall(r'(?m)^\s*([123]\d{8})\b',page.extract_text() or ''))
            missing=expected-set(rows)
            if missing:reject.append({'page':i,'reason':'text codes missing from table','codes':sorted(missing)})
            if count==0:reject.append({'page':i,'reason':'no accepted program rows'})
            page_counts.append(count)
    return rows,reject,page_counts

def main():
    p=argparse.ArgumentParser();p.add_argument('--results',type=Path,required=True);p.add_argument('--guide',type=Path);p.add_argument('--period',required=True);p.add_argument('--level',choices=['Ortaöğretim','Önlisans','Lisans'],required=True);p.add_argument('--out',type=Path,required=True);p.add_argument('--expected-count',type=int,required=True);a=p.parse_args()
    if not re.fullmatch(r'20\d{2}/\d+',a.period):p.error('period format YYYY/N')
    rows,reject,pages=parse(a.results,'results',a.period,a.level);guide_reject=[];guide_pages=[]
    if a.guide:
        guides,guide_reject,guide_pages=parse(a.guide,'guide',a.period,a.level)
        for code,r in rows.items():r['codes']=guides.get(code,[])
    report={'period':a.period,'level':a.level,'result_sha256':hashlib.sha256(a.results.read_bytes()).hexdigest(),'guide_sha256':hashlib.sha256(a.guide.read_bytes()).hexdigest() if a.guide else None,'expected_count':a.expected_count,'count':len(rows),'page_counts':pages,'guide_page_counts':guide_pages,'rejected':reject,'guide_rejected':guide_reject,'missing_codes':[r['code'] for r in rows.values() if not r['codes']],'rows':list(rows.values())}
    report['review_required']=True
    a.out.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f"{len(rows)} rows; {len(reject)} result issues; {len(guide_reject)} guide issues; expected {a.expected_count}. Review required.")
    return int(bool(reject or guide_reject or len(rows)!=a.expected_count or (a.guide and report['missing_codes'])))
if __name__=='__main__':raise SystemExit(main())
