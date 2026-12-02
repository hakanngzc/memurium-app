"""Join the ten KPSS 2026/1 PDF tables; run extract.py first. Exact program-code join, never infer historical eligibility."""
import json,sys,collections,re
from pathlib import Path
from import_osym import result_row,guide_row

def merge(d):
 rows=[];desc={};areas={};stats={};used=set()
 for i,l in enumerate(['Ortaöğretim','Önlisans','Lisans'],1):
  rs=next(v for f,v in d.items() if f.startswith('kpss-') and v['rows'][0][1][0][0]==str(i));gs=next(v for f,v in d.items() if f.startswith('tablo'+str(i)));g={r[0]:(p,r) for p,r in gs['rows']};assert len(g)==len(gs['rows'])==len(rs['rows']);assert set(g)=={r[0] for _,r in rs['rows']};assert not rs['issues'] and not gs['issues'];group=[]
  for p,r in rs['rows']:
   rr=result_row(r,'2026/1',l);gp,gg=g[r[0]];rr['codes']=guide_row(gg);assert int(gg[11 if i==2 else 10])==rr['quota'];assert gg[5]==rr['city'] and gg[4]==rr['title'], (rr,gg);rr.update(district=gg[6],employment=gg[3],resultPage=p,guidePage=gp);group.append(rr);used.update(rr['codes'])
  rows+=group;stats[l]={'records':len(group),'quota':sum(r['quota'] for r in group),'placed':sum(r['placed'] for r in group),'vacant':sum(r['vacant'] for r in group)}
 for f,v in d.items():
  if 'nitelik' in f or 'ozel' in f:
   assert not v['issues']
   for p,r in v['rows']:
    assert r[1] and (r[0] not in desc or desc[r[0]]==r[1]),(f,r)
    desc[r[0]]=r[1]
    if 'nitelik' in f:
     a=areas.setdefault(r[0],[])
     if f.startswith('ortaogretim'):
      if r[2]:a.append(r[2:5])
     else:a.extend(x for x in r[2:] if x)
 return rows,desc,areas,stats,sorted(used-desc.keys()),len(used)
if __name__=='__main__':
 d=json.loads(Path(sys.argv[1]).read_text());rows,desc,areas,stats,missing,used=merge(d);print(stats,'desc',len(desc),'used',used,'missing',missing)
 Path(sys.argv[2]).write_text(json.dumps(dict(rows=rows,descriptions=desc,areas=areas,stats=stats,missing=missing,used=used),ensure_ascii=False))
