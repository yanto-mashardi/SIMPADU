import {evidenceCode,evaluateRecord,summarizeEvaluation} from './report-evaluation.mjs';
import {analyzeReport,analyticNarrative} from './report-analytics.mjs';
import {extendedFields,requirementStatus} from './report-requirements.mjs';
import {allForms as forms,metricFamily} from './catalog.mjs';
export const templates={
  "L01": [
    "Kinerja dan Penjaminan Mutu",
    [
      "Analisis Kondisi Eksternal",
      "Profil UPPS dan Tata Kelola",
      "Analisis SWOT dan Prioritas Pengembangan",
      "Kesinambungan hasil audit dan survei"
    ],
    [
      "mutu",
      "audit"
    ]
  ],
  "L02": [
    "Pelaksanaan dan Evaluasi Kerja Sama",
    [
      "Pemetaan dan Relevansi Mitra",
      "Portofolio Mitra dan Masa Berlaku"
    ],
    [
      "mitra"
    ]
  ],
  "L03": [
    "Pengelolaan Kemahasiswaan",
    [
      "Kualitas Input dan Daya Tarik",
      "Layanan, Prestasi dan Kelulusan"
    ],
    [
      "mhs",
      "prestasi"
    ]
  ],
  "L04": [
    "Pengelolaan Sumber Daya Manusia",
    [
      "Profil dan Kecukupan Dosen",
      "Beban Kerja, Kompetensi dan Kinerja",
      "Tenaga Kependidikan dan Kepuasan"
    ],
    [
      "sdm",
      "riset",
      "pkm",
      "mhs"
    ]
  ],
  "L05": [
    "Pengelolaan Keuangan, Sarana dan Prasarana",
    [
      "Penggunaan Dana Pendidikan dan Tridharma",
      "Ketersediaan dan Pemanfaatan Sarana Prasarana",
      "Evaluasi Pemeliharaan dan Kebutuhan Pengembangan"
    ],
    [
      "dana",
      "lab",
      "k3",
      "mhs",
      "riset",
      "pkm"
    ]
  ],
  "L06": [
    "Pelaksanaan dan Evaluasi Pendidikan",
    [
      "Pengembangan Kurikulum dan Perangkat Pembelajaran",
      "Monitoring Pembelajaran, Praktik dan Pembimbingan",
      "Evaluasi CPMK dan CPL Berbasis OBE",
      "Integrasi Tridharma, Suasana Akademik dan Kepuasan"
    ],
    [
      "ajar",
      "cpl",
      "lab",
      "riset",
      "pkm"
    ]
  ],
  "L07": [
    "Pelaksanaan dan Evaluasi Penelitian dan Pengabdian kepada Masyarakat",
    [
      "Baseline produktivitas dan pendanaan",
      "Register kegiatan",
      "Pemetaan relevansi terhadap roadmap dan visi keilmuan",
      "Publikasi, buku, kekayaan intelektual dan produk",
      "Pelibatan mahasiswa dan integrasi pembelajaran",
      "Analisis kesenjangan dan pengendalian data"
    ],
    [
      "riset",
      "pkm"
    ]
  ],
  "L08": [
    "Tracer Study dan Kepuasan Pengguna Lulusan",
    [
      "Baseline tracer, kohort dan validitas data",
      "Pemutakhiran populasi lulusan dan pelaksanaan tracer",
      "Kepuasan pengguna dan prioritas pengembangan kompetensi",
      "Keterkaitan tracer, PPM, kurikulum dan kemitraan",
      "Prosedur pengukuran dan pengendalian tindak lanjut"
    ],
    [
      "tracer",
      "survey",
      "mhs"
    ]
  ]
};
const num=x=>typeof x==='number'&&Number.isFinite(x);
const sum=(rs,k)=>{const v=rs.map(r=>r.values[k]);return v.length&&v.every(num)?v.reduce((a,b)=>a+b,0):null;};
const ratio=(a,b)=>num(a)&&num(b)&&b>0?100*a/b:null;
const nf=n=>n==null?'Belum terukur':n.toLocaleString('id-ID',{maximumFractionDigits:2});
const unique=rs=>[...new Map(rs.map(r=>[r.id,r])).values()];
const metrics={
L01:[['Catatan indikator kinerja','catatan','mutu',null],['Temuan audit','catatan','audit',null]],
L02:[['Perjanjian tercatat','catatan','mitra',null]],
L03:[['Mahasiswa masuk','orang','mhs','intake'],['Lulusan','orang','mhs','graduates'],['Prestasi tercatat','catatan','prestasi',null]],
L04:[['Personel tercatat','catatan','sdm',null],['Penelitian tercatat','catatan','riset',null],['PkM tercatat','catatan','pkm',null]],
L05:[['Anggaran tercatat','Rp','dana','budget'],['Realisasi anggaran tercatat','Rp','dana','actual'],['Alat tercatat','unit','lab','quantity'],['Alat layak pakai tercatat','unit','lab','good']],
L06:[['Pertemuan direncanakan','pertemuan','ajar','planned'],['Pertemuan terlaksana','pertemuan','ajar','actual'],['Catatan pengukuran CPL','catatan','cpl',null]],
L07:[['Penelitian tercatat','catatan','riset',null],['Dana penelitian tercatat','Rp','riset','fund'],['PkM tercatat','catatan','pkm',null],['Dana PkM tercatat','Rp','pkm','fund'],['Keterlibatan mahasiswa penelitian (partisipasi)','partisipasi','riset','students']],
L08:[['Populasi kohor tercatat','orang','tracer','population'],['Respons valid tercatat','orang','tracer','responses'],['Lulusan bekerja tercatat','orang','tracer','working']]
};
export function compileReport({code,program,year,mode,profile={},unit='',series,notes={},rtl=[],previousRTL=[],linked=[]}){
const template=templates[code];if(!template)throw Error('Laporan tidak dikenal');
const years=[year-2,year-1,year],current=unique(series[year]||[]),verified=current.filter(r=>r.status==='verified');
const evidence=current.filter(r=>r.evidence).map((r,i)=>({id:r.id,code:evidenceCode(code,r.id),title:r.values.title,period:year,periodId:r.period_id||'',indicator:r.indicator||'',version:r.version||0,form:r.form,owner:r.owner,url:r.evidence,status:r.status}));
const evid=id=>evidence.find(e=>e.id===id)?.code||'Belum tersedia';
const trends=metrics[code].map(([label,unit,form,key])=>({label,unit,values:years.map(y=>{const rows=unique(series[y]||[]).filter(r=>metricFamily(r.form)===form&&r.status==='verified'&&(!key||r.values[key]!=null)&&(key!=='intake'||r.form!=='F03.2'));return key?sum(rows,key):rows.length||null;}),source:'Catatan terverifikasi '+(forms.find(f=>f.id===form)?.title||form)}));
const narratives=trends.map(t=>{const [a,b,c]=t.values;if(c==null)return t.label+': belum terukur pada '+year+'.';if(b==null)return t.label+' tercatat '+nf(c)+' '+t.unit+' pada '+year+'; pembanding belum tersedia.';return t.label+' berubah dari '+nf(b)+' menjadi '+nf(c)+' '+t.unit+(b>0?' ('+nf((c-b)/b*100)+'%).':'. Persentase perubahan tidak dapat dihitung dari baseline nol.');});
const evaluation=current.map(r=>evaluateRecord(r,notes,rtl,code));
const review=summarizeEvaluation(evaluation,requirementStatus(code,current),evidence);
const sections=template[1].map((title,i)=>({title,number:'2.2.'+(i+1),analysis:notes.sections?.[i]||''}));
const analytics=analyzeReport(code,current,profile,year).map(s=>({...s,narratives:s.metrics.map(analyticNarrative)}));
return {review,analytics,requirements:requirementStatus(code,current),code,title:template[0],program,unit,year,mode,profile,years,notes,sections,trends,narratives,evidence,evaluation,rtl,previousRTL,linked,counts:{total:current.length,verified:verified.length,draft:current.length-verified.length},groups:forms.filter(f=>current.some(r=>r.form===f.id)).map(f=>({id:f.id,title:f.title,fields:[...f.fields,...extendedFields(f.id).filter(x=>!f.fields.some(y=>y.key===x.key)&&current.some(r=>r.form===f.id&&r.values[x.key]!=null&&r.values[x.key]!==''))],rows:current.filter(r=>r.form===f.id)})),activities:current.map(r=>({title:r.values.title,form:r.form,description:r.values.note||r.values.activity||r.values.finding||r.values.impact||'',status:r.status,evidence:evid(r.id)}))};
}
export function reportService(db,gov,work,records,reportSummary){
db.exec("CREATE TABLE IF NOT EXISTS report_notes(mode TEXT NOT NULL,program TEXT NOT NULL,year INTEGER NOT NULL,code TEXT NOT NULL,notes TEXT NOT NULL,PRIMARY KEY(mode,program,year,code))");
function read(c,code){if(!['Kajur','Kaprodi'].includes(c.role))throw Error('Laporan lengkap untuk pengelola Prodi');if(!templates[code])throw Error('Laporan tidak dikenal');const series={};for(let y=c.year-2;y<=c.year;y++){const ctx={...c,year:y};const r=reportSummary(ctx,records(ctx)).reports[code];series[y]=unique(r.groups.flatMap(g=>g.rows));}const ids=new Set(series[c.year].map(r=>r.id)),prior=new Set(series[c.year-1].map(r=>r.id));const rtl=y=>db.prepare('SELECT * FROM rtl WHERE mode=? AND program=? AND year=?').all(c.mode,c.program,y);const g=gov.read(c),p=gov.scope(c.program);const linked=work.read(c).rows.filter(r=>r.indicator&&r.actual!=null&&g.assignmentReports.some(x=>x.code===r.indicator&&x.report===code&&x.form!=='programkerja'));const row=db.prepare('SELECT notes FROM report_notes WHERE mode=? AND program=? AND year=? AND code=?').get(c.mode,c.program,c.year,code);return compileReport({code,program:c.program,year:c.year,mode:c.mode,profile:work.profile(c),unit:gov.list().units.find(u=>u.id===p.unit)?.name,series,notes:row?JSON.parse(row.notes):{},rtl:rtl(c.year).filter(r=>ids.has(r.record_id)).map(x=>({...x,sourceTitle:series[c.year].find(r=>r.id===x.record_id)?.values.title,sourceChanged:!!x.source_version&&x.source_version!==series[c.year].find(r=>r.id===x.record_id)?.version})),previousRTL:rtl(c.year-1).filter(r=>prior.has(r.record_id)).map(x=>({...x,sourceTitle:series[c.year-1].find(r=>r.id===x.record_id)?.values.title})),linked});}
function save(c,b){if(c.role!=='Kaprodi')throw Error('Analisis diisi Kaprodi');const code=b.code;if(!templates[code])throw Error('Laporan tidak dikenal');const clean=x=>String(x??'').trim().slice(0,12000);const notes={...Object.fromEntries(['approvalDate','kaprodiName','kaprodiId','kajurName','kajurId'].map(k=>[k,clean(b.notes?.[k])])),basis:clean(b.notes?.basis),scope:clean(b.notes?.scope),targets:clean(b.notes?.targets),evaluation:clean(b.notes?.evaluation),sections:templates[code][1].map((_,i)=>clean(b.notes?.sections?.[i])),causes:{}};for(const r of records(c))if(b.notes?.causes?.[r.id])notes.causes[r.id]=clean(b.notes.causes[r.id]);db.prepare('INSERT INTO report_notes VALUES(?,?,?,?,?) ON CONFLICT(mode,program,year,code) DO UPDATE SET notes=excluded.notes').run(c.mode,c.program,c.year,code,JSON.stringify(notes));return read(c,code);}
return {read,save};}
