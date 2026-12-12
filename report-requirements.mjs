import {lamD3Template} from './lam-d3-template.mjs';
// Operational requirements derived from L01–L08, not an official scoring rubric.
export const requirements={
  "mutu": [
    [
      "vmts",
      "VMTS dan tata kelola",
      "vmts|visi|tata pamong|tata kelola|kepemimpinan",
      "L01",
      "document|Nama dokumen/SK;decision|Tanggal penetapan|date;alignment|Keselarasan dan kekhasan|textarea;stakeholders|Pelibatan pemangku kepentingan|textarea;review|Evaluasi dan tindak lanjut|textarea"
    ],
    [
      "external",
      "Kondisi eksternal dan SWOT",
      "eksternal|swot|strategi|pengembangan",
      "L01",
      "external|Kondisi eksternal|textarea;strength|Kekuatan|textarea;weakness|Kelemahan|textarea;opportunity|Peluang|textarea;threat|Ancaman|textarea;priority|Prioritas pengembangan|textarea"
    ],
    [
      "survey",
      "Survei pemahaman dan kepuasan",
      "pemahaman|kepuasan|survei",
      "L01",
      "population|Populasi|number;responses|Responden valid|number;positive|Responden memenuhi kriteria|number;method|Metode dan kriteria|textarea"
    ],
    [
      "quality",
      "SPMI dan PPEPP",
      "mutu|spmi|ppepp|standar",
      "L01",
      "standard|Standar dan dokumen acuan;implementation|Pelaksanaan dan evaluasi|textarea;control|Pengendalian dan peningkatan|textarea"
    ]
  ],
  "audit": [
    [
      "audit",
      "Audit dan efektivitas RTL",
      "audit|mutu|spmi|evaluasi",
      "L01",
      "standard|Kode standar;auditDate|Tanggal audit|date;cause|Akar masalah|textarea;completion|Bukti penyelesaian|textarea;effectiveness|Evaluasi efektivitas|textarea"
    ]
  ],
  "mitra": [
    [
      "register",
      "Register dan implementasi mitra",
      "kerja sama|kerjasama|mitra",
      "L02",
      "start|Tanggal mulai|date;agreementType|Jenis perjanjian;scope|Lingkup UPPS/Prodi;domain|Bidang tridharma;implementationCount|Jumlah kegiatan terlaksana|number;participants|Jumlah peserta|number;benefit|Manfaat terukur|textarea;partnerFeedback|Evaluasi kepuasan mitra|textarea"
    ]
  ],
  "mhs": [
    [
      "admission",
      "Penerimaan mahasiswa",
      "seleksi|daya tarik|penerimaan",
      "L03",
      "capacity|Daya tampung|number;applicants|Pendaftar|number;selected|Lulus seleksi|number;route|Jalur penerimaan"
    ],
    [
      "graduation",
      "Kelulusan dan masa studi",
      "lulusan|lulus|ipk|masa studi",
      "L03",
      "studyMonths|Rerata masa studi (bulan)|number;gpaHigh|IPK di atas 3,50|number;gpaMid|IPK 3,00–3,50|number;gpaLow|IPK di bawah 3,00|number"
    ],
    [
      "services",
      "Layanan mahasiswa",
      "layanan|kepuasan",
      "L03",
      "service|Jenis layanan;served|Mahasiswa dilayani|number;responses|Responden valid|number;satisfied|Responden puas|number;followup|Evaluasi layanan|textarea"
    ]
  ],
  "prestasi": [
    [
      "award",
      "Register prestasi",
      "prestasi|mahasiswa",
      "L03",
      "kind|Akademik/nonakademik;organizer|Penyelenggara;rank|Peringkat;studentId|ID mahasiswa;event|Nama kegiatan"
    ]
  ],
  "sdm": [
    [
      "staff",
      "Profil personel",
      "dosen|dtps|tendik|kependidikan|sdm",
      "L04",
      "personId|ID personel;homebase|Prodi homebase;dtps|Penugasan DTPS (Ya/Tidak);employment|Status kepegawaian;expertise|Bidang keahlian;teaching|Penugasan mata kuliah|textarea"
    ],
    [
      "workload",
      "Beban kerja dan kompetensi",
      "beban|bkd|kompetensi|sertifikasi|rekognisi|kinerja",
      "L04",
      "semester|Semester;educationSKS|SKS pendidikan|number;researchSKS|SKS penelitian|number;serviceSKS|SKS PkM|number;supportSKS|SKS penunjang|number;training|Pengembangan kompetensi|textarea;recognition|Rekognisi|textarea;certificateExpiry|Masa berlaku sertifikat|date"
    ]
  ],
  "dana": [
    [
      "budget",
      "Pendanaan dan penggunaan dana",
      "dana|keuangan|anggaran|biaya",
      "L05",
      "source|Sumber dana;account|Kode akun/pos;period|Periode realisasi;scope|Lingkup penggunaan;outcome|Hasil penggunaan dana|textarea"
    ]
  ],
  "lab": [
    [
      "facility",
      "Register, utilisasi dan pemeliharaan",
      "sarana|prasarana|laboratorium|fasilitas|praktik",
      "L05,L06",
      "room|Lokasi/ruang;capacity|Kapasitas pengguna|number;usageHours|Jam pemanfaatan|number;availableHours|Jam tersedia|number;maintenanceDate|Tanggal pemeliharaan|date;condition|Kondisi dan hasil uji fungsi|textarea;development|Kebutuhan pengembangan|textarea"
    ]
  ],
  "k3": [
    [
      "safety",
      "K3L dan pengendalian temuan",
      "k3|keselamatan|sarana",
      "L05",
      "location|Lokasi;closedFindings|Temuan diselesaikan|number;participants|Peserta pelatihan|number;risk|Risiko dan pengendalian|textarea"
    ]
  ],
  "ajar": [
    [
      "curriculum",
      "Kurikulum dan perangkat pembelajaran",
      "kurikulum|rps|perangkat",
      "L06",
      "curriculumYear|Tahun kurikulum|number;courseCode|Kode mata kuliah;credits|SKS|number;rps|Rujukan RPS dan rubrik;stakeholders|Review pemangku kepentingan|textarea"
    ],
    [
      "delivery",
      "Pelaksanaan, praktik dan pembimbingan",
      "pembelajaran|praktik|bimbing|tugas akhir|penilaian",
      "L06",
      "semester|Semester;courseCode|Kode mata kuliah;students|Jumlah mahasiswa|number;supervised|Mahasiswa dibimbing|number;practicePlace|Lokasi praktik;assessmentMethod|Metode penilaian|textarea"
    ],
    [
      "feedback",
      "EDOM dan kepuasan pembelajaran",
      "kepuasan|edom|evaluasi",
      "L06",
      "responses|Responden valid|number;satisfied|Responden puas|number;feedback|Masukan dan tindak lanjut|textarea"
    ]
  ],
  "cpl": [
    [
      "obe",
      "Pengukuran CPMK/CPL",
      "cpl|cpmk|capaian|pembelajaran",
      "L06",
      "cohort|Angkatan;semester|Semester;outcomeType|Jenis CPMK/CPL;measured|Jumlah indikator terukur|number;achieved|Jumlah indikator tercapai|number;notAchieved|Jumlah indikator tidak tercapai|number;missing|Jumlah indikator belum lengkap|number;method|Metode pengukuran dan instrumen|textarea"
    ]
  ],
  "riset": [
    [
      "project",
      "Register penelitian dan roadmap",
      "penelitian|dana|roadmap|dtps",
      "L07,L04,L05",
      "projectId|ID kegiatan;leader|Ketua peneliti;members|Anggota peneliti|textarea;roadmap|Topik roadmap dan relevansi|textarea;projectStatus|Status kegiatan;start|Tanggal mulai|date;end|Tanggal selesai|date"
    ],
    [
      "publication",
      "Publikasi dan luaran",
      "publikasi|luaran|karya|hki|rekognisi",
      "L07,L04",
      "outputType|Jenis luaran;outputTitle|Judul luaran;indexing|Indeksasi;quartile|Kuartil;outputStatus|Status luaran;doi|DOI/nomor HKI;published|Tanggal terbit|date"
    ],
    [
      "integration",
      "Integrasi hasil penelitian",
      "integrasi|pembelajaran|mahasiswa",
      "L07,L06",
      "studentIds|ID mahasiswa terlibat|textarea;courseCode|Kode mata kuliah;application|Bentuk penerapan hasil|textarea"
    ]
  ],
  "pkm": [
    [
      "project",
      "Register PkM dan dampak",
      "pkm|pengabdian|dana|luaran",
      "L07,L04,L05",
      "projectId|ID kegiatan;leader|Ketua pelaksana;members|Anggota|textarea;roadmap|Relevansi roadmap|textarea;beneficiaries|Jumlah penerima manfaat|number;outcome|Indikator perubahan/dampak|textarea"
    ],
    [
      "integration",
      "Integrasi PkM",
      "integrasi|pembelajaran|mahasiswa",
      "L07,L06",
      "studentIds|ID mahasiswa terlibat|textarea;courseCode|Kode mata kuliah;application|Bentuk integrasi|textarea"
    ]
  ],
  "tracer": [
    [
      "tracer",
      "Kohor, masa tunggu dan tempat kerja",
      "tracer|lulusan|masa tunggu|pekerjaan",
      "L08",
      "cohortYear|Tahun lulus|number;waitMeasured|Jumlah lulusan dengan data masa tunggu|number;within6|Bekerja dalam 6 bulan|number;over6|Bekerja lebih dari 6 bulan|number;local|Tempat kerja lokal/wilayah|number;national|Tempat kerja nasional|number;international|Tempat kerja internasional|number;method|Metode dan definisi kohor|textarea"
    ]
  ],
  "survey": [
    [
      "competency",
      "Kompetensi lulusan dan PPM",
      "pengguna|kepuasan|kompetensi|lulusan",
      "L08",
      "cohort|Kohor lulusan;aspect|Aspek kompetensi;population|Populasi pengguna|number;respondents|Responden valid|number;ppm|Rujukan PPM/profil profesional;feedback|Masukan pengguna|textarea;curriculumAction|Implikasi kurikulum|textarea"
    ]
  ]
};
export function detailSections(form,title=''){return (requirements[form]||[]).map(([id,label,pattern,reports,fields])=>({id,label,pattern,reports:reports.split(','),recommended:!!title&&new RegExp(pattern,'i').test(title),fields:fields.split(';').map(x=>{const [key,label,type='text']=x.split('|');return {key,label,type};})})).sort((a,b)=>Number(b.recommended)-Number(a.recommended));}
export function extendedFields(form){return [...new Map(detailSections(form).flatMap(s=>s.fields).map(f=>[f.key,f])).values()];}
export function validateDetails(form,values,base){const result={};for(const f of extendedFields(form)){if(!Object.hasOwn(values||{},f.key))continue;const v=values[f.key];if(f.type==='number'){if(v===''||v==null){result[f.key]=null;continue;}const n=Number(v);if(!Number.isFinite(n)||n<0)throw Error(f.label+' tidak valid');result[f.key]=n;}else{const t=String(v??'').trim().slice(0,5000);if(f.type==='date'&&t&&(!/^\d{4}-\d{2}-\d{2}$/.test(t)||Number.isNaN(Date.parse(t))||new Date(t).toISOString().slice(0,10)!==t))throw Error(f.label+' tidak valid');result[f.key]=t;}}const v={...base,...result};for(const [a,b] of [['selected','applicants'],['intake','selected'],['responses','population'],['positive','responses'],['satisfied','responses'],['closedFindings','findings'],['usageHours','availableHours'],['within6','waitMeasured'],['over6','waitMeasured'],['waitMeasured','working'],['achieved','measured'],['notAchieved','measured'],['respondents','population']])if(typeof v[a]==='number'&&typeof v[b]==='number'&&v[a]>v[b])throw Error(a+' melebihi '+b);if(v.start&&v.end&&v.start>v.end)throw Error('Tanggal mulai melebihi tanggal selesai');return result;}
const baseForm=id=>lamD3Template.find(x=>x.id===id)?.form||id;
export function requirementStatus(code,records){return Object.keys(requirements).flatMap(form=>detailSections(form).filter(s=>s.reports.includes(code)).map(s=>({label:s.label,form,section:s.id,fields:s.fields.map(f=>({key:f.key,label:f.label,available:records.some(r=>baseForm(r.form)===form&&r.status==='verified'&&r.values[f.key]!=null&&r.values[f.key]!==''),draft:records.some(r=>baseForm(r.form)===form&&r.status!=='verified'&&r.values[f.key]!=null&&r.values[f.key]!=='')}))})));}
