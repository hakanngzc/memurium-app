"""Synthetic PDF grid tests, not official file validation."""
import sys,tempfile,unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from import_osym import parse, result_row, guide_row
from reportlab.platypus import SimpleDocTemplate,Table,TableStyle
from reportlab.lib import colors
from reportlab.lib.pagesizes import landscape,A4
class ImportTest(unittest.TestCase):
 def pdf(self,path,rows):
  t=Table(rows);t.setStyle(TableStyle([('GRID',(0,0),(-1,-1),1,colors.black)]));SimpleDocTemplate(str(path),pagesize=landscape(A4)).build([t])
 def test_result_grid(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'r.pdf';self.pdf(p,[['Code','Program','Title','Q','P','V','Min','Max'],['201011382','KURUM / ANKARA / MERKEZ','MEMUR','2','1','1','74,17303','74,17303'],['201011389','KURUM / ANKARA / MERKEZ','MEMUR','1','0','1','-','-']]);r,e,pages=parse(p,'results','2026/1','Önlisans');self.assertEqual(e,[]);self.assertEqual(pages,[2]);self.assertEqual(r['201011382']['min'],'74.17303');self.assertIsNone(r['201011389']['max'])
 def test_guide_grid(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'g.pdf';self.pdf(p,[['Code']+['H']*11+['Nit1','Nit2'],['201011382']+['x']*11+['3224','7257']]);r,e,_=parse(p,'guide','2026/1','Önlisans');self.assertEqual(e,[]);self.assertEqual(r['201011382'],['3224','7257'])
 def test_invalid(self):
  for row in [['201011382','K / A / M','MEMUR','2','2','1','74,17303','74,17303'],['201011382','K / A / M','MEMUR','2','2','0','84,17303','74,17303'],['201011382','K / A / M','MEMUR','2','2','0','-','-']]:
   with self.assertRaises(ValueError):result_row(row,'2026/1','Önlisans')
  with self.assertRaises(ValueError):guide_row(['201011382']+['x']*11+['3224 7257'])
 def test_duplicate(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'r.pdf';row=['201011382','K / A / M','MEMUR','1','1','0','74,17303','74,17303'];self.pdf(p,[row,row]);r,e,_=parse(p,'results','2026/1','Önlisans');self.assertEqual(len(r),1);self.assertTrue(any(x.get('reason')=='duplicate program code' for x in e))
if __name__=='__main__':unittest.main()
