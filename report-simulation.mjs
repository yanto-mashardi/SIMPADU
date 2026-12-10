import {validate,forms,synthesize} from './catalog.mjs';
import {compileReport} from './report-generator.mjs';
import {compileLED} from './led-generator.mjs';
import {exportDocx} from './report-export.mjs';
import {exportLED} from './led-export.mjs';
export function sampleRecords(year){const y=year-2024;const v={
mutu:{title:'SIMULASI — Pemenuhan target mutu',target:90,actual:80+y*4,unit:'%',note:'Contoh evaluasi target tahunan.',document:'Dokumen kebijakan contoh',external:'Perubahan kebutuhan kompetensi industri',strength:'Ketersediaan fasilitas praktik',weakness:'Kesenjangan capaian pembelajaran',opportunity:'Kemitraan industri',threat:'Perubahan teknologi',priority:'Peningkatan pembelajaran',population:50,responses:40,positive:36},
audit:{title:'SIMULASI — Audit pembelajaran',status:'Selesai',finding:'Contoh temuan dokumentasi',action:'Perbaikan register',pic:'Kaprodi contoh',due:year+'-12-20'},
mitra:{title:'SIMULASI — Mitra industri A',agreement:'DEMO-MITRA-1',level:'Nasional',start:year+'-01-01',end:year+'-12-31',domain:'Pendidikan',implementationCount:3,activity:'Contoh praktik industri',benefit:'Pelaksanaan praktik'},
mhs:{title:'SIMULASI — Kohor '+year,active:48+y,intake:25+y,graduates:20,ontime:18,gpa:3.45,applicants:60,selected:30,capacity:35},
prestasi:{title:'SIMULASI — Kompetisi mahasiswa',student:'MHS-UJI',level:'Nasional',award:'Juara II'},
sdm:{title:'SIMULASI — Dosen A',personId:'DOS-UJI',status:'DTPS',degree:'S2',position:'Lektor',educationSKS:9,researchSKS:3,serviceSKS:2,semester:'Ganjil',homebase:'Prodi simulasi',dtps:'Ya'},
dana:{title:'SIMULASI — Anggaran pendidikan',category:'Pendidikan',budget:100000000,actual:85000000+y*1000000,source:'Dana contoh'},
lab:{title:'SIMULASI — Simulator',asset:'LAB-UJI',quantity:10,good:9,usageHours:120,availableHours:160,maintenance:'Pemeliharaan contoh'},
k3:{title:'SIMULASI — Inspeksi K3L',findings:5,closedFindings:4,action:'Perbaikan contoh'},
ajar:{title:'SIMULASI — Mata kuliah A',class:'A',planned:16,actual:15,practice:32,hours:64,courseCode:'MK-UJI',responses:20,satisfied:18},
cpl:{title:'SIMULASI — CPL 01',target:75,actual:68+y,students:25,cohort:String(year),measured:10,achieved:7,notAchieved:3,missing:0,note:'Contoh kesenjangan asesmen'},
riset:{title:'SIMULASI — Penelitian A',contract:'DEMO-R1',projectId:'DEMO-R1',funding:'Nasional',fund:50000000,students:3,roadmap:'Teknologi dan operasi',outputTitle:'Artikel contoh',doi:'DEMO-DOI',indexing:'Scopus',quartile:'Q2',outputStatus:'Terbit',courseCode:'MK-UJI'},
pkm:{title:'SIMULASI — Pengabdian A',contract:'DEMO-P1',projectId:'DEMO-P1',funding:'Mandiri/PT',fund:10000000,students:4,partner:'Mitra contoh',beneficiaries:25,impact:'Pelatihan contoh'},
tracer:{title:'SIMULASI — Lulusan '+(year-1),cohortYear:year-1,population:30,responses:24,working:20,matched:18,wait:3,waitMeasured:20,within6:17,over6:3,local:5,national:13,international:2},
survey:{title:'SIMULASI — Etika',aspect:'Etika',cohort:String(year-1),excellent:12,good:6,fair:2,poor:0,respondents:20,population:24}
};return Object.entries(v).map(([form,values])=>({id:'fixture-'+year+'-'+form,form,year,values:validate(form,values),status:'verified',version:1,owner:forms.find(f=>f.id===form).role,evidence:'https://example.org/simulasi/'+form,indicator:'',instrument:'',period_id:''}));}
export function sampleReports(program,year,unit){return Array.from({length:8},(_,i)=>{const code='L0'+(i+1),series={};for(let y=year-2;y<=year;y++)series[y]=synthesize(sampleRecords(y)).reports[code].groups.flatMap(g=>g.rows);return compileReport({code,program,unit,year,mode:'demo',profile:{lecturers:8,dtps:6,students:52,kaprodi:'Kaprodi simulasi'},series,notes:{basis:'SIMULASI — Dasar evaluasi internal contoh; bukan dokumen resmi.',scope:'SIMULASI — Evaluasi kegiatan dan capaian periode pengukuran.',sections:['SIMULASI — Hasil telaah contoh berdasarkan data uji.']}});});}
export function sampleLED(program,year,unit){return compileLED(sampleReports(program,year,unit));}
export function sampleDocx(program,year,unit,code){return code==='LED'?exportLED(sampleLED(program,year,unit)):exportDocx(sampleReports(program,year,unit).find(r=>r.code===code));}
