import catalog from './template-catalog.json';
/** Internal input blueprint. Section contents are reviewed by a human against the official rubric. */
export const requirementVersion='D3-INPUT-2026-12-05.1';
export const matrixUrl='https://www.lamteknik.or.id/assets/downloads/instrumen-akreditasi-lam-teknik-2025/update-12-november-2025/reguler/matrik-penilaian-led-dan-lkps-diploma-iii-aps-akademik-dan-vokasi-teknik-2025.pdf';
const additional:Record<string,string[]>={
 'SDM-S1':['10','11','24','25','26','29','30','31','32','33','34','35'],
 'MHS-S1':['40'],'TRACER-S1':['45','46','47'],'KUR-S3':['17'],
};
export const inputRequirements=catalog.flatMap(t=>t.contentSections.map(s=>({key:s.id,type:t.code,sectionId:s.id,title:s.title,description:s.prompt,role:t.role,indicators:[...new Set([...s.targets,...(additional[s.id]||[])])]})));
export const requirementsFor=(id:string)=>inputRequirements.filter(r=>r.indicators.includes(id));
export const requirementFor=(key:string)=>inputRequirements.find(r=>r.key===key);
export const windowFor=(id:string)=>id==='40'?'Lima tahun':['9','10','11','20','21','30','31','32','33','34','35','39','41'].includes(id)?'Tiga tahun':['42','43','44','45','46','47','48','53'].includes(id)?'Terakhir tersedia':['23','24','25','26','27','28','36','37','38'].includes(id)?'Tahun':'Semester';
const guidance:Record<string,string>={
 '9':'Rekap biaya operasional dan populasi mahasiswa per tahun selama tiga tahun; bedakan realisasi dengan anggaran. Hitung rerata sesuai LKPS.',
 '10':'Dana penelitian dan populasi DTPS per tahun selama tiga tahun; rekonsiliasi sumber dana dan cegah penghitungan kontrak ganda.',
 '11':'Dana PkM dan populasi DTPS per tahun selama tiga tahun; rekonsiliasi sumber dana dan cegah penghitungan kontrak ganda.',
 '17':'Daftar MK inti, MK yang mengintegrasikan hasil, identitas hasil penelitian/PkM, kesesuaian CPL, kebaruan, keunggulan dan dampak. Pembilang dan penyebut memakai daftar MK yang sama.',
 '18':'Jumlah jam praktik/praktikum dan total jam pembelajaran pada kurikulum yang berlaku; satuan serta cakupan mata kuliah harus konsisten.',
 '23':'Pisahkan dosen tetap, DTPS dan dosen tidak tetap; gunakan SK/homebase dan tanggal acuan yang sama.',
 '24':'Jumlah DTPS bergelar doktor dan seluruh DTPS pada tanggal acuan yang sama; verifikasi ijazah dan bidang.',
 '25':'Jumlah DTPS menurut jabatan akademik beserta seluruh DTPS; gunakan tanggal berlaku SK.',
 '26':'Jumlah DTPS bersertifikat kompetensi/profesi/industri beserta populasi DTPS; cek penerbit dan masa berlaku.',
 '27':'Daftar MK kompetensi yang melibatkan praktisi dan seluruh MK kompetensi; bukti industri, penugasan serta realisasi mengajar.',
 '29':'Beban kerja setiap DTPS per semester menurut komponen BKD; populasi, satuan SKS dan metode rerata harus dapat ditelusuri.',
 '30':'Proyek penelitian unik per DTPS dan kategori pendanaan luar negeri, dalam negeri, PT/mandiri selama tiga tahun.',
 '31':'Proyek PkM unik per DTPS dan kategori pendanaan luar negeri, dalam negeri, PT/mandiri selama tiga tahun.',
 '32':'Luaran publikasi/presentasi dipilah menurut kategori dan tingkat pada LKPS, tahun dan DTPS. Satu luaran memiliki identitas unik.',
 '33':'Luaran paten/paten sederhana, teknologi/produk, buku ISBN/bab buku dan hak cipta dipisah; tiga tahun dan populasi DTPS.',
 '34':'Karya DTPS yang benar-benar diadopsi: identitas karya, pengguna, tanggal dan bukti pemakaian; tiga tahun dan populasi DTPS.',
 '38':'Jumlah mahasiswa dan DTPS memakai tanggal acuan TS yang sama; rekonsiliasi sumber resmi.',
 '39':'IPK setiap lulusan dan jumlah lulusan selama tiga tahun; hitung rerata dari data individu, jelaskan data yang dikecualikan.',
 '40':'Prestasi akademik dan nonakademik selama lima tahun, dipilah internasional/nasional/wilayah; sertifikat prestasi, identitas unik dan jumlah mahasiswa TS.',
 '41':'Produk/jasa mahasiswa yang diadopsi selama tiga tahun: karya, mahasiswa, DTPS terkait, pengguna dan bukti pemakaian.',
 '42':'Tanggal masuk/lulus dan lama studi tiap lulusan sesuai tabel kohor LKPS; jendela terakhir tersedia tidak menggantikan seleksi kohor.',
 '43':'Kohor masuk, jumlah awal dan lulusan tepat waktu sesuai batas LKPS; pembilang dan penyebut berasal dari kohor yang sama.',
 '44':'Koordinasi PT, dokumentasi tahunan, pertanyaan inti, cakupan lulusan TS-2 hingga TS-1, diseminasi dan pemanfaatan hasil.',
 '45':'Lulusan TS-2 hingga TS-1: tanggal lulus dan pekerjaan pertama, populasi serta responden valid; pisahkan kasus bekerja sebelum lulus.',
 '46':'Lulusan TS-2 hingga TS-1: pekerjaan pertama, klasifikasi kesesuaian, populasi dan respons valid.',
 '47':'Lulusan bekerja menurut tingkat/ukuran organisasi, populasi dan respons valid; verifikasi kategori tempat kerja.',
 '48':'Populasi/responden pengguna, hasil tujuh aspek per kategori kepuasan, instrumen, periode dan data mentah.',
 '53':'Kelompok pemangku kepentingan, kelayakan instrumen, survei berkala, metode analisis, perbaikan, reviu dan publikasi hasil.',
};
export const guidanceFor=(id:string)=>guidance[id]||'Isi seluruh komponen pada petunjuk bagian, sertakan dokumen sumber dan lokasi bukti. Koordinator mencocokkan substansi dengan matriks resmi serta standar institusi.';
