export const sourceUrl='https://lamteknik.or.id/akreditasi/instrumen-akreditasi';
export const regularUrl='https://lamteknik.or.id/assets/downloads/instrumen-akreditasi-lam-teknik-2025/update-12-november-2025/reguler/matrik-penilaian-led-dan-lkps-diploma-iii-aps-akademik-dan-vokasi-teknik-2025.pdf';
export const extensionUrl='https://lamteknik.or.id/assets/downloads/instrumen-akreditasi-lam-teknik-2025/update-26-agustus-2026--perpanjangan/matrik-penilaian-led-dan-lkps-diploma-tiga-perpanjangan-aps-akademik-dan-vokasi.pdf';
export const categories=['Diferensiasi misi','Akuntabilitas','Relevansi pendidikan & tridharma','Sumber daya manusia','Sarana, prasarana & K3L','Mahasiswa & luarannya','Sistem penjaminan mutu'];
export const criteria=[
 {id:'1',title:'Keselarasan VMTS',category:0,role:'Kajur',evidence:'SK VMTS, Renstra, dan pemetaan kurikulum'},
 {id:'4',title:'Tata pamong UPPS',category:1,role:'Kajur',evidence:'Struktur organisasi, SK tupoksi, dan laporan pelaksanaan'},
 {id:'6',title:'Relevansi kemitraan',category:1,role:'Kaprodi',evidence:'Daftar kerja sama dan keterkaitannya dengan tridharma'},
 {id:'7',title:'Implementasi kemitraan',category:1,role:'Kaprodi',evidence:'Laporan kegiatan dan evaluasi manfaat mitra'},
 {id:'8',title:'Tata kelola keuangan',category:1,role:'Kajur',evidence:'Rencana anggaran, realisasi, dan hasil audit'},
 {id:'36',title:'Kelayakan fasilitas',category:4,role:'Kalab',evidence:'Inventaris, kondisi peralatan, dan rekam pemeliharaan'},
 {id:'37',title:'Penerapan K3L',category:4,role:'Kalab',evidence:'SOP keselamatan, inspeksi, dan tindak lanjut'},
 {id:'38',title:'Rasio mahasiswa–DTPS',category:5,role:'Kaprodi',evidence:'Rekap mahasiswa aktif dan dosen tetap program studi'},
 {id:'39',title:'Capaian IPK lulusan',category:5,role:'Kaprodi',evidence:'Rekap IPK lulusan tiga tahun terakhir'},
 {id:'49',title:'Organisasi penjaminan mutu',category:6,role:'Kajur',evidence:'SK unit mutu, perangkat SPMI, dan dokumen RTM'},
 {id:'51',title:'Pelaksanaan PPEPP',category:6,role:'Kaprodi',evidence:'Laporan AMI, bukti PPEPP, dan peningkatan standar'},
 {id:'52',title:'Evaluasi kinerja',category:6,role:'Kajur',evidence:'Analisis capaian, akar masalah, dan rencana perbaikan'},
];
export type RecordItem={id:string;title:string;criterion:string;prodi:string;pic:string;owner:string;status:string;due:string;url:string;note:string;updated:string};
export const roles=['Dosen','Kalab','Kaprodi','Kajur'];
export const demoRecords:RecordItem[]=criteria.map((c,i)=>({id:'contoh-'+i,title:['Penyelarasan VMTS dan Renstra jurusan','Pembaruan dokumen struktur organisasi','Pemetaan kerja sama industri pelayaran','Evaluasi pelaksanaan kerja sama','Rekap realisasi anggaran jurusan','Inventaris simulator navigasi','Inspeksi K3L laboratorium','Rekap mahasiswa dan dosen tetap','Rekap IPK lulusan 2024–2026','Dokumen penjaminan mutu UPPS','Tindak lanjut hasil audit mutu','Evaluasi capaian kinerja tahunan'][i],criterion:c.id,prodi:[0,1,4,9,11].includes(i)?'UPPS':i%2?'D3 Nautika':'D3 KPN',pic:c.role,owner:'contoh@polbeng.ac.id',status:['Disahkan','Disahkan','Disahkan','Disahkan','Disahkan','Diajukan','Revisi','Disahkan','Disahkan','Disahkan','Draf','Diverifikasi'][i],due:'2026-12-'+String(8+i).padStart(2,'0'),url:'',note:'Data ilustrasi untuk menjelajahi alur kerja. Ganti dengan bukti institusi pada ruang kerja aktual.',updated:'2026-12-05T08:00:00+07:00'}));
