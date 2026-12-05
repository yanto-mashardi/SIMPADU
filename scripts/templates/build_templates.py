from pathlib import Path
import json,re,csv,zipfile,sys
from datetime import date
from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.enum.table import WD_TABLE_ALIGNMENT,WD_CELL_VERTICAL_ALIGNMENT
from content import C
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'public/templates';OUT.mkdir(parents=True,exist_ok=True)
source=(ROOT/'lib/accreditation.ts').read_text()
types=re.findall(r"\['([A-Z0-9]+)','([^']+)','([^']+)','([^']+)'\]",source.split('const rows:')[0])
raw=source.split('const rows:')[1].split('];')[0]
rows=re.findall(r"\['([^']+)',(\d+),\[([^\]]+)\],(\d+)\]",raw)
indicators=[{'id':str(i+1),'title':t,'group':int(g),'needs':re.findall(r"'([^']+)'",ns),'page':int(p)} for i,(t,g,ns,p) in enumerate(rows)]
assert len(types)==25 and len(indicators)==56
VERSION='1.0.0';base='https://lamteknik.or.id/assets/downloads/instrumen-akreditasi-lam-teknik-2025/update-12-november-2025/reguler/'
MATRIX=base+'matrik-penilaian-led-dan-lkps-diploma-iii-aps-akademik-dan-vokasi-teknik-2025.pdf'
GUIDE=base+'panduan-penyusunan-led-instrumen-lam-teknik-2025pasca-akreditasi-pertama-dan-unggul.pdf'
COMMON=[{'id':'IDENTITAS','title':'Identitas sumber, prodi/unit, periode, versi dan pelaksana'}, {'id':'DATA','title':'Data, definisi, metode dan rekonsiliasi sumber'}, {'id':'LAMPIRAN','title':'Lampiran sumber sah dan daftar akses'}, {'id':'KETERCAKUPAN','title':'Matriks unsur indikator dan lokasi bagian bukti'}, {'id':'EVALUASI','title':'Analisis capaian, penyebab dan tindak lanjut'}, {'id':'PERIKSA','title':'Pemeriksaan internal, catatan dan persetujuan'}]

def hyperlink(p,label,url):
 h=OxmlElement('w:hyperlink');h.set(qn('r:id'),p.part.relate_to(url,RT.HYPERLINK,is_external=True));r=OxmlElement('w:r');pr=OxmlElement('w:rPr');f=OxmlElement('w:rFonts');f.set(qn('w:ascii'),'Times New Roman');f.set(qn('w:hAnsi'),'Times New Roman');pr.append(f);col=OxmlElement('w:color');col.set(qn('w:val'),'275B79');pr.append(col);r.append(pr);t=OxmlElement('w:t');t.text=label;r.append(t);h.append(r);p._p.append(h)
def heading(d,t,level=1):d.add_heading(t,level)
def para(d,t,style=None):
 p=d.add_paragraph(t,style);p.paragraph_format.keep_together=True;return p

def table(d,headers,body,widths=None):
 tab=d.add_table(rows=1,cols=len(headers));tab.alignment=WD_TABLE_ALIGNMENT.CENTER;tab.autofit=False
 if widths:
  for c,w in zip(tab.columns,widths):c.width=Inches(w)
 for j,h in enumerate(headers):tab.rows[0].cells[j].text=h
 repeat=OxmlElement('w:tblHeader');tab.rows[0]._tr.get_or_add_trPr().append(repeat)
 for values in body:
  row=tab.add_row()
  for j,v in enumerate(values):row.cells[j].text=str(v)
 for ri,row in enumerate(tab.rows):
  pr=row._tr.get_or_add_trPr();split=OxmlElement('w:cantSplit');pr.append(split)
  for ci,cell in enumerate(row.cells):
   cell.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.TOP
   if widths:cell.width=Inches(widths[ci])
   tcpr=cell._tc.get_or_add_tcPr();b=OxmlElement('w:tcBorders')
   for side in ['top','left','bottom','right']:
    el=OxmlElement('w:'+side);el.set(qn('w:val'),'single');el.set(qn('w:sz'),'4');el.set(qn('w:color'),'D9D9D9');b.append(el)
   tcpr.append(b);m=OxmlElement('w:tcMar')
   for side in ['top','left','bottom','right']:
    el=OxmlElement('w:'+side);el.set(qn('w:w'),'75');el.set(qn('w:type'),'dxa');m.append(el)
   tcpr.append(m)
   if ri==0:
    shade=OxmlElement('w:shd');shade.set(qn('w:fill'),'EDEFF1');tcpr.append(shade)
   for p in cell.paragraphs:
    p.paragraph_format.space_after=Pt(3);p.paragraph_format.space_before=Pt(0);p.paragraph_format.line_spacing=1.05
    for r in p.runs:r.font.name='Times New Roman';r.font.size=Pt(12);r.bold=ri==0
 return tab

def init(code,title):
 d=Document();sec=d.sections[0];sec.page_width=Inches(8.5);sec.page_height=Inches(11);sec.top_margin=sec.bottom_margin=sec.left_margin=sec.right_margin=Inches(1)
 for name in ['Normal','Title','Subtitle','Heading 1','Heading 2','Heading 3','List Bullet','Header','Footer']:
  s=d.styles[name];s.font.name='Times New Roman';s.font.color.rgb=RGBColor(0,0,0);s.font.size=Pt(12)
  f=s.element.get_or_add_rPr().find(qn('w:rFonts'))
  if f is not None:
   for a in ['asciiTheme','hAnsiTheme','eastAsiaTheme','cstheme']:f.attrib.pop(qn('w:'+a),None)
  s.paragraph_format.line_spacing=1.1;s.paragraph_format.space_after=Pt(6)
 for name,size in [('Title',18),('Subtitle',14),('Heading 1',15),('Heading 2',13),('Heading 3',12)]:
  d.styles[name].font.size=Pt(size);d.styles[name].font.bold=name!='Subtitle';d.styles[name].font.italic=False
  d.styles[name].paragraph_format.keep_with_next=True;d.styles[name].paragraph_format.space_before=Pt(10 if name!='Title' else 0)
 for b in d.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'):b.set(qn('w:val'),'nil')
 hp=sec.header.paragraphs[0];hp.text='SIMPADU Kemaritiman Polbeng, format kerja internal'
 for r in hp.runs:r.font.size=Pt(9);r.font.color.rgb=RGBColor.from_string('66727A')
 foot=sec.footer.paragraphs[0];foot.text='TPL-'+code+', versi '+VERSION+'     Halaman '
 for r in foot.runs:r.font.size=Pt(9)
 field=OxmlElement('w:fldSimple');field.set(qn('w:instr'),'PAGE');foot._p.append(field)
 d.core_properties.title='Template eviden '+title;d.core_properties.subject='Pemetaan indikator dan evaluasi diri D3';d.core_properties.author='SIMPADU Kemaritiman';d.core_properties.keywords=code+', evidence, template, D3, LAM Teknik'
 return d

catalog=[]
for code,title,role,req in types:
 spec=C[code];links=[i for i in indicators if code in i['needs']]
 assert all(any(i['id'] in s['targets'] for s in spec['sections']) for i in links),code
 filename='TPL_'+code+'_v1_0_0.docx'
 entry={'code':code,'templateCode':'TPL-'+code,'version':VERSION,'title':title,'role':role,'instrumentVersion':'D3-REGULER-IAPS-AV-2025','filename':filename,'href':'/templates/'+filename,'sections':COMMON+spec['sections'],'contentSections':spec['sections'],'indicators':links,'attachments':spec['attachments'],'dataRule':spec['dataRule'],'columns':spec['columns']}
 catalog.append(entry);d=init(code,title)
 # Page 1: controlled identity and instruction sheet.
 para(d,'Template eviden '+code,'Title');para(d,title,'Subtitle')
 para(d,'Kode TPL-'+code+'. Versi '+VERSION+'. Acuan reguler D3 IAPS-AV 2025. Format kerja internal SIMPADU untuk penyusunan dan pemeriksaan eviden.')
 table(d,['Identitas','Isian'],[
 ['Judul sumber dan ID eviden','[Isi judul dan ID register SIMPADU]'],['Unit/prodi pengguna dan TS','[UPPS/prodi; cohort; periode data; tahun sumber/TS]'],['Versi sumber dan masa berlaku','[Versi dokumen, tanggal terbit, masa berlaku jika ada]'],['Pelaksana dan dasar tupoksi','[Nama, jabatan/unit, nomor SK penugasan bila ada]'],['Pemeriksa dan pengesah','[Nama, peran, unit; berbeda dari penyusun/pelaksana sesuai kewenangan]'],['Sumber dan hak akses','[Tautan sumber tunggal; lokasi arsip; daftar pihak berwenang]']], [2.1,4.4])
 heading(d,'Pedoman pengisian')
 for t in ['Lengkapi seluruh bagian wajib. Isian yang belum tersedia diberi status belum tersedia beserta alasan, PIC dan rencana pemenuhannya.','Gunakan data aktual dengan periode dan sumber jelas. Keterangan tidak berlaku harus diberi alasan dan ditelaah pemeriksa.','Gunakan sumber yang sama untuk beberapa indikator dengan menambah baris keterkaitan; jelaskan bagian yang mendukung masing-masing unsur.','Lampirkan dokumen sah yang menjadi dasar. Nomor keputusan, tanda tangan, capaian dan tanggal tidak boleh direka.']:
  para(d,t,'List Bullet')
 para(d,'Usulan koordinator: '+role+'. Penetapan pelaksana mengikuti SK/tupoksi institusi.')
 p=para(d,'Acuan: ');hyperlink(p,'Matriks penilaian reguler D3',MATRIX);p.add_run('; ');hyperlink(p,'Pedoman penyusunan LED',GUIDE)
 # Page 2: evidence-specific substantive prompts.
 d.add_page_break();heading(d,'Isian substantif wajib')
 para(d,'Ganti penanda [Isi] dengan uraian dan data. Tabel sumber dapat diperluas tanpa menghapus identitas bagian.')
 for s in spec['sections']:
  heading(d,s['id']+'  '+s['title'],2);para(d,s['prompt']);para(d,'[Isi uraian, angka, periode, sumber, serta rujukan lampiran yang menjawab kebutuhan di atas.]')
 # Page 3: supporting data and document register.
 d.add_page_break();heading(d,'Data kerja dan lampiran')
 para(d,'Aturan data: '+spec['dataRule']);table(d,spec['columns'],[['[Isi]']*len(spec['columns']) for _ in range(3)], [6.5/len(spec['columns'])]*len(spec['columns']))
 para(d,'Tambahkan baris dan lembar data sesuai populasi aktual. Jika perhitungan dilakukan pada spreadsheet, lampirkan data asal, definisi variabel dan jejak perhitungannya.')
 heading(d,'Metode dan rekonsiliasi')
 table(d,['Kebutuhan','Isian'],[['Definisi dan periode','[Definisi status/kategori, satuan, cut-off, cohort, cakupan TS-1/TS-2 bila relevan]'],['Pengumpulan dan pemeriksaan','[Metode, penanggung jawab, validitas, data hilang, koreksi dan rekonsiliasi]'],['Perhitungan dan keterbatasan','[Rumus, numerator/denominator, pembagi nol, sumber dan keterbatasan interpretasi]']], [2.1,4.4])
 heading(d,'Register lampiran pendukung')
 table(d,['Kode','Lampiran yang diperlukan','Lokasi/tautan dan status'],[['L'+str(i+1),t,'[Tautan/lokasi; periode; sah/berlaku; akses]'] for i,t in enumerate(spec['attachments'])],[.5,3,3])
 # Page 4: element traceability and self-evaluation inputs.
 d.add_page_break();heading(d,'Matriks ketercakupan indikator')
 para(d,'Uraikan setiap unsur rubrik pada baris tersendiri. Pemetaan di bawah adalah titik awal; tambahkan unsur, sumber pendukung, dan kebutuhan khusus yang ditetapkan prodi/UPPS.')
 matrix=[]
 for i in links:
  ss=[s['id'].replace(code+'-','') for s in spec['sections'] if i['id'] in s['targets']]
  matrix.append([i['id']+'. '+i['title'],', '.join(ss),'[Unsur rubrik; halaman/tabel/kolom; lampiran; fakta pendukung; status pemeriksaan]'])
 table(d,['Butir reguler D3','Bagian template','Unsur dan lokasi bukti'],matrix,[1.9,1,3.6])
 if len(links)>10:d.add_page_break()
 heading(d,'Masukan untuk evaluasi diri')
 table(d,['Komponen','Isian'],[['Target dan capaian','[Target/standar dan dasar; fakta capaian; periode; seri data/tren]'],['Analisis dan akar masalah','[Kesenjangan; faktor keberhasilan/penghambat; akar masalah yang didukung data]'],['Perbaikan dan ukuran hasil','[Tindakan; ukuran keberhasilan; sumber daya; PIC; tenggat; pemantauan]']], [2,4.5])
 # Page 5: verifiable conformance and sign-off.
 d.add_page_break();heading(d,'Pemeriksaan kesesuaian template')
 para(d,'Pelaksana mengisi status tiap bagian; pemeriksa membaca dokumen dan memvalidasi substansi. Checklist ini merupakan rekam pemeriksaan, bukan pemeriksaan isi otomatis.')
 checks=COMMON+spec['sections'];table(d,['Bagian yang diperiksa','Status'],[[s['id']+': '+s['title'],'[ ] S   [ ] R'] for s in checks],[4.8,1.7]);para(d,'S = sesuai; R = perlu revisi. Catatan dan lokasi bagian yang perlu diperbaiki: [Isi catatan pemeriksa].')
 para(d,'Lampiran yang tidak tersedia atau unsur yang belum terjawab tetap dicatat sebagai kebutuhan terbuka. Centang kelengkapan tidak otomatis menyatakan indikator tercapai.')
 heading(d,'Pernyataan dan persetujuan internal')
 para(d,'Kami menelaah kesesuaian data, akses sumber, ketercakupan unsur, dan tindak lanjut sesuai kewenangan. Tanggal dan persetujuan diisi setelah pemeriksaan aktual.')
 tab=table(d,['Penyusun/pelaksana','Pemeriksa','Pengesah berwenang'],[['[Nama]\n[Jabatan/unit]\n[Tanggal]']*3],[2.16,2.17,2.17])
 for cell in tab.rows[1].cells:
  cell.paragraphs[0].paragraph_format.space_before=Pt(44)
 d.save(OUT/filename)
 # Self-contained HTML reading/printing version shares the same instructions.
 import html
 esc=html.escape
 h=['<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><style>body{font:16px/1.8 system-ui;color:#24434c;max-width:920px;padding:32px;margin:auto}h1{font-size:28px}h2{margin-top:32px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #dbe5e8;padding:12px;text-align:left}th{background:#f0f6f6}a{color:#148b7a}p{white-space:pre-wrap}.input{background:#f8fbfc;border:1px solid #dbe6e9;min-height:90px;padding:16px}@media print{button{display:none}}</style><body><p>Format kerja internal SIMPADU</p><h1>Template '+code+': '+esc(title)+'</h1><p>Versi '+VERSION+'; koordinator usulan '+role+'</p><p><a href="'+filename+'">Unduh DOCX yang dapat disunting</a></p>']
 for s in spec['sections']:h+=['<h2>'+s['id']+' '+esc(s['title'])+'</h2><p>'+esc(s['prompt'])+'</p><div class="input">[Isi di sini]</div>']
 h+=['<h2>Aturan data</h2><p>'+esc(spec['dataRule'])+'</p><h2>Pemetaan indikator</h2><table><tr><th>Butir</th><th>Bagian</th><th>Lokasi dan hasil pemeriksaan</th></tr>']
 for r in matrix:h+=['<tr>'+''.join('<td>'+esc(str(v))+'</td>' for v in r)+'</tr>']
 h+=['</table><p>Pratinjau ini untuk membaca struktur isian. Gunakan DOCX untuk dokumen kerja dan simpan hasilnya sebagai sumber eviden.</p></body></html>'];(OUT/('TPL_'+code+'_v1_0_0.html')).write_text(''.join(h))
 # Ensure valid Word structure and exact section identity.
 check=Document(OUT/filename);text='\n'.join(p.text for p in check.paragraphs)+'\n'+'\n'.join(cell.text for tab in check.tables for row in tab.rows for cell in row.cells)
 assert all(s['id'] in text for s in checks),code
 assert all(i['id']+'. '+i['title'] in text for i in links),code
 assert 'Contoh capaian' not in text
(ROOT/'lib/template-catalog.json').write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+'\n')
(OUT/'catalog.json').write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+'\n')
with (OUT/'Matriks_Template_Indikator.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f);w.writerow(['Kode template','Versi','Judul','Koordinator usulan','Butir','Indikator','Bagian template','Halaman PDF matriks','Tautan DOCX'])
 for t in catalog:
  for i in t['indicators']:w.writerow([t['templateCode'],VERSION,t['title'],t['role'],i['id'],i['title'],'; '.join(s['id'] for s in t['contentSections'] if i['id'] in s['targets']),i['page'],t['href']])
intro='''# Paket template eviden SIMPADU Kemaritiman

25 template DOCX yang dapat disunting, versi 1.0.0. Format kerja internal untuk instrumen reguler D3 IAPS-AV 2025.

1. Pilih template berdasarkan jenis sumber, bukan berdasarkan satu indikator saja.
2. Isi identitas, seluruh bagian substantif, data kerja, register lampiran, matriks unsur–lokasi bukti, analisis dan pemeriksaan.
3. Lampirkan dokumen legal/asli yang sah; format ini tidak menerbitkan SK atau menggantikan format resmi institusi.
4. Satu sumber dapat digunakan kembali dengan menambah keterkaitan indikator/prodi. Setiap unsur tetap memerlukan penjelasan relevansi dan pemeriksaan.
5. Simpan hasil sebagai sumber eviden, catat kode/versi template dan checklist pada SIMPADU, lalu ajukan melalui pelaksana yang ditetapkan.
6. Pemeriksa memvalidasi isi dan lampiran. Sistem memeriksa metadata/checklist; sistem tidak mengklaim membaca otomatis isi tautan dokumen.
7. Data kosong, data tidak berlaku dan angka nol dibedakan. Lengkapi alasan/PIC/tenggat untuk kebutuhan terbuka.
8. Pengesahan kebijakan dan penugasan mengikuti kewenangan/SK institusi. Draf LED perlu kaji ulang substantif dan konsistensi LKPS.

Matriks_Template_Indikator.csv memuat relasi template–indikator–bagian. Setiap DOCX memiliki padanan pratinjau HTML yang dapat dicetak. Pengisian dan penyimpanan dilakukan pada DOCX atau sumber kerja institusi.

Acuan: https://lamteknik.or.id/akreditasi/instrumen-akreditasi
'''
(OUT/'Petunjuk_Penggunaan.md').write_text(intro)
# Static index is independent of the portal and provides stable individual links.
import html
htmlrows=''.join('<tr><td>'+t['templateCode']+'</td><td>'+html.escape(t['title'])+'</td><td>'+t['role']+'</td><td>'+', '.join(i['id'] for i in t['indicators'])+'</td><td><a href="'+t['filename']+'">DOCX</a> / <a href="'+t['filename'].replace('.docx','.html')+'">Pratinjau</a></td></tr>' for t in catalog)
(OUT/'Katalog_Template.html').write_text('<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>25 Template Eviden SIMPADU</title><style>body{font:16px/1.8 system-ui;margin:32px auto;padding:0 24px;max-width:1200px;color:#254650}h1{font-size:30px}table{border-collapse:collapse;width:100%}td,th{padding:14px;border-bottom:1px solid #dfe8eb;text-align:left}th{background:#eef5f5}a{color:#118878}.wrap{overflow-x:auto}</style><h1>Template eviden SIMPADU Kemaritiman</h1><p>25 format kerja internal, versi '+VERSION+'. Pilih template, isi seluruh kebutuhan terkait, lampirkan sumber sah, dan ajukan pemeriksaan sesuai tupoksi.</p><p><a href="Paket_25_Template_Eviden_SIMPADU_v1_0_0.zip">Unduh seluruh template (ZIP)</a> / <a href="Matriks_Template_Indikator.csv">Unduh matriks ketercakupan</a></p><div class="wrap"><table><thead><tr><th>Kode</th><th>Template</th><th>Koordinator usulan</th><th>Butir terkait</th><th>Tautan</th></tr></thead><tbody>'+htmlrows+'</tbody></table></div><p>Jenis eviden dan tupoksi ditetapkan internal. Unsur rubrik harus ditelaah pada matriks resmi. Kelengkapan template tidak otomatis menyatakan indikator tercapai.</p></html>')
with zipfile.ZipFile(OUT/'Paket_25_Template_Eviden_SIMPADU_v1_0_0.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in sorted(OUT.iterdir()):
  if f.suffix in ['.docx','.html','.csv','.md','.json']:z.write(f,f.name)
print(json.dumps({'templates':len(catalog),'indicators':len({i['id'] for t in catalog for i in t['indicators']}),'files':len(list(OUT.glob('*.docx'))),'zip':str(OUT/'Paket_25_Template_Eviden_SIMPADU_v1_0_0.zip')},ensure_ascii=False))
