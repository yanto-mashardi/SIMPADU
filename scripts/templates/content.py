# Authored internal evidence requirements. Targets reference regular D3 instrument numbers.
C={}
def add(code,sections,columns,attachments,rule):
 C[code]={'sections':[{'id':code+'-S'+str(i+1),'title':t,'targets':list(map(str,ids)),'prompt':p} for i,(t,ids,p) in enumerate(sections)],'columns':columns,'attachments':attachments,'dataRule':rule}
add('VMTS',[
('Dasar penetapan dan periode',[1,2],'Nomor/tanggal SK yang sah, pejabat penetap, masa berlaku, unit, dan tautan dokumen; bedakan tahun penetapan dan periode sasaran.'),
('Pernyataan dan kekhasan',[1],'Tuliskan visi PT, VMTS UPPS, visi keilmuan prodi, keunggulan yang dituju, dan alasan kekhasannya berdasarkan kebutuhan pemangku kepentingan.'),
('Keselarasan rencana dan kurikulum',[1],'Petakan setiap unsur visi ke misi, tujuan/PPM, sasaran Renstra, program, indikator, serta bagian kurikulum yang mendukungnya.'),
('Mekanisme penyusunan',[2],'Catat tahapan, peserta internal/eksternal, kebutuhan masyarakat, tantangan global, masukan yang diterima, dan alasan keputusan.'),
('Peninjauan dan pengendalian',[1,2],'Catat jadwal tinjauan, perubahan versi, dasar evaluasi, pihak yang dilibatkan, serta tindak lanjut dengan PIC dan tenggat.')],
['Unsur visi/misi','Sasaran dan target','Program/kurikulum terkait','Lokasi bukti','Penanggung jawab'],
['SK VMTS dan Renstra berlaku','Matriks keterkaitan kurikulum','Risalah penyusunan/tinjauan dan daftar hadir'],
'Gunakan pernyataan dari dokumen yang telah ditetapkan. Rancangan perubahan diberi status draf dan tidak diklaim sebagai kebijakan berlaku.')
add('FGD',[
('Identitas dan tujuan kegiatan',[2,12,14],'Tanggal, tempat/media, agenda, penyelenggara, dasar pelaksanaan, serta kebutuhan keputusan yang akan dihasilkan.'),
('Keterwakilan pemangku kepentingan',[2,12,14],'Nama/kode peserta, peran dosen/mahasiswa/tendik/alumni/pengguna/pakar, institusi, kompetensi, undangan, dan kehadiran.'),
('Masukan dan data pendukung',[2,12,14],'Catat masalah, kebutuhan masyarakat/industri, perkembangan ipteks, usulan tiap pihak, serta data atau dokumen yang mendasarinya.'),
('Keputusan dan penelusuran perubahan',[2,12,14],'Hubungkan masukan ke keputusan; tuliskan diterima/ditunda beserta alasan, bagian VMTS/kurikulum/CPL yang diubah, dan versi hasil.'),
('Tindak lanjut dan pengesahan risalah',[2,12,14],'Tetapkan PIC, tenggat, kebutuhan sumber daya, bukti penyelesaian, pemeriksa risalah, dan tanggal konfirmasi peserta.')],
['Masukan dan pengusul','Dasar/data','Keputusan dan alasan','Bagian diubah','PIC dan tenggat'],
['Undangan dan agenda','Daftar hadir dan profil peserta','Materi, risalah dikonfirmasi, dan versi dokumen hasil'],
'Pisahkan kehadiran dari kontribusi substantif. Setiap klaim keterlibatan ditelusuri ke masukan dan keputusan.')
add('SOS',[
('Cakupan sosialisasi',[3],'VMTS versi berlaku, kelompok sasaran internal/eksternal, kanal, jadwal, materi, dan jumlah pihak yang dijangkau.'),
('Instrumen dan metode survei',[3],'Tujuan pengukuran pemahaman, butir pertanyaan, skala, uji kelayakan instrumen, metode pemilihan responden, dan waktu survei.'),
('Hasil menurut kelompok',[3],'Populasi, undangan, respons valid, tingkat respons, hasil per butir dan kelompok, serta perlakuan data tidak lengkap.'),
('Pemahaman dan capaian sasaran',[3],'Bandingkan hasil dengan target internal; jelaskan kaitannya dengan capaian jangka pendek/menengah, dampak, dan kesinambungan.'),
('Perbaikan dan pengukuran ulang',[3],'Identifikasi kelompok/unsur yang perlu ditingkatkan; tetapkan kegiatan, PIC, tenggat, dan rencana survei ulang.')],
['Kelompok sasaran','Populasi/respons','Hasil pemahaman','Target dan selisih','Tindak lanjut'],
['Materi dan bukti distribusi','Instrumen dan data respons teranonimkan','Analisis serta laporan tindak lanjut'],
'Gunakan jumlah respons valid dan pembagi yang dinyatakan. Hindari mengartikan jangkauan sosialisasi sebagai hasil pemahaman.')
add('ORG',[
('Legalitas dan struktur',[4,49],'Identifikasi statuta/SOTK, SK pembentukan unit, bagan organisasi, masa berlaku, dan hubungan PT–UPPS–prodi.'),
('Jabatan, kewenangan, dan tupoksi',[4,5,49],'Cantumkan SK penugasan, nama pejabat, tugas, kewenangan keputusan, jalur koordinasi, pengganti, dan pengelolaan konflik kepentingan.'),
('Pelaksanaan tata kelola',[4,5],'Rekam contoh keputusan, koordinasi, layanan, transparansi, akuntabilitas, serta dampak pelaksanaan kewenangan terhadap kegiatan akademik.'),
('Kepemimpinan dan sumber daya',[5],'Buktikan komitmen visi, integritas, pengembangan SDM, kepemimpinan, pengambilan keputusan, dan penyelesaian konflik.'),
('Unit mutu dan evaluasi organisasi',[49,4],'Catat unsur pelaksana mutu, independensi auditor, pelaksanaan AMI/RTM, evaluasi efektivitas struktur, dan perbaikannya.')],
['Jabatan/unit','Dasar penugasan','Tugas/kewenangan','Bukti pelaksanaan','Evaluasi/perbaikan'],
['Statuta/SOTK dan SK sah','Bagan dan uraian tugas','Bukti keputusan/koordinasi serta dokumen unit mutu'],
'Nomor dan nama pejabat disalin dari SK sah. Template ini tidak menerbitkan atau menggantikan SK institusi.')
add('RTM',[
('Agenda, peserta, dan masukan',[3,4,5,51],'Nomor/tanggal rapat, pimpinan, peserta, agenda, dokumen masukan, hasil audit, serta status keputusan rapat sebelumnya.'),
('Tinjauan capaian dan indikator',[3,50,52],'Bahas target, realisasi, seri waktu, IKU/IKT, capaian VMTS, metode pengukuran, dan kualitas data yang digunakan.'),
('Tata kelola dan sumber daya',[4,5,8],'Evaluasi efektivitas organisasi, keputusan, konflik, transparansi, efisiensi anggaran, risiko, dan kecukupan sumber daya.'),
('Analisis dan keputusan perbaikan',[51,52],'Catat faktor keberhasilan/penghambat, akar masalah, alternatif solusi, keputusan, peningkatan standar, dan dasar pemilihannya.'),
('Program dan pemantauan',[50,51,56],'Tetapkan tindakan, indikator keberhasilan, target, anggaran/sumber daya, PIC, tenggat, mekanisme pemantauan, dan bukti efektivitas.')],
['Agenda/temuan','Analisis dan keputusan','Target/sumber daya','PIC dan tenggat','Bukti pemantauan'],
['Undangan, agenda, daftar hadir','Bahan tinjauan dan risalah disahkan','Daftar tindakan, bukti penyelesaian, dan evaluasi efektivitas'],
'Pisahkan keputusan yang baru ditetapkan dari tindakan yang telah selesai dan efektif; sertakan bukti masing-masing status.')
add('MITRA',[
('Register dan relevansi kemitraan',[6],'Nomor MoU/MoA/IA, mitra, tingkat internasional/nasional/wilayah, periode, bidang kerja sama, serta kaitan dengan visi dan tridharma.'),
('Pelaksanaan dan manfaat',[7],'Kegiatan nyata, tanggal, peserta, penggunaan fasilitas, luaran, peningkatan kinerja, dan kontribusi bagi prodi.'),
('Praktisi dalam pembelajaran',[27],'Identitas/kompetensi praktisi, SK/kontrak, mata kuliah kompetensi, beban mengajar, jam pelaksanaan, dan bukti keterlibatan.'),
('Adopsi karya dosen/mahasiswa',[34,41],'Identifikasi produk/jasa, pencipta dan afiliasi, peran mahasiswa/DTPS, pengguna, tanggal/bentuk adopsi, serta bukti pemanfaatan.'),
('Evaluasi dan keberlanjutan',[6,7,27,34,41],'Nilai kepuasan/manfaat mitra, kendala, status perjanjian, dampak terukur, rencana keberlanjutan, PIC, dan tenggat.')],
['Mitra/perjanjian','Pelaksanaan dan periode','Luaran/manfaat','Prodi/pencipta terkait','Lokasi bukti'],
['Perjanjian berlaku','Laporan pelaksanaan dan daftar peserta','Konfirmasi manfaat/adopsi serta evaluasi mitra'],
'Perjanjian dan pelaksanaan dicatat terpisah. Produk dosen dan mahasiswa diberi penanda agar tidak dihitung ganda.')
add('DANA',[
('Ruang lingkup dan sumber',[8],'Unit, tahun anggaran, sumber dana, pejabat penanggung jawab, dasar anggaran, dan hubungan dengan rencana kerja.'),
('Operasional pendidikan',[9],'Rekam realisasi dana operasional dan jumlah mahasiswa per tahun; jelaskan definisi biaya, pembagi, serta rerata tiga tahun.'),
('Penelitian dan PkM',[10,11],'Pisahkan dana penelitian dan PkM, tahun, proyek, sumber, jumlah DTPS yang digunakan sebagai pembagi, dan rerata tiga tahun.'),
('Pengendalian dan audit',[8],'Uraikan transparansi, kepatuhan, efisiensi/efektivitas, pengelolaan risiko, pemeriksaan internal/eksternal, dan penyelesaian temuannya.'),
('Kecukupan dan kesinambungan',[56],'Hubungkan alokasi/realisasi dengan program pengembangan, kebutuhan sumber daya, prioritas, kepastian pendanaan, dan tindak lanjut.')],
['Tahun/jenis dana','Anggaran (Rp)','Realisasi (Rp)','Pembagi dan definisi','Sumber/verifikasi'],
['Rencana dan realisasi anggaran yang disahkan','Rincian dana pendidikan/penelitian/PkM','Data pembagi dan hasil audit'],
'Cantumkan rupiah penuh, tahun, numerator dan denominator. Pembagi nol diberi keterangan tidak dapat dihitung; gunakan sumber keuangan resmi.')
add('KUR',[
('Landasan dan identitas',[1,12],'Nomor penetapan, periode/cohort berlaku, visi keilmuan, VMTS UPPS, kebutuhan pengguna, serta dasar keunggulan kurikulum.'),
('Profil lulusan dan CPL',[13,14],'Tuliskan tujuan/PPM, profil pekerjaan, CPL, dasar kompetensi, kebutuhan industri, etika, komunikasi, kerja tim, serta kesesuaian perkembangan teknologi.'),
('Peta mata kuliah dan asesmen',[13,14],'Hubungkan profil–CPL–mata kuliah–CPMK–asesmen, tunjukkan kontribusi dan metode pengukuran CPL, serta penanggung jawab datanya.'),
('Komposisi teori dan praktik',[18],'Catat SKS dan jam teori/praktikum/praktik lapangan, definisi jam, total JP dan JB, serta metode penetapan proporsi praktik.'),
('Praktisi dan pemutakhiran',[12,14,27],'Catat keterlibatan pengguna/pakar, evaluasi dan siklus tinjauan, mata kuliah praktisi, masukan, perubahan, dan alasan penyesuaian.')],
['MK dan kode','CPL/CPMK terkait','SKS dan jam praktik','Metode asesmen','Praktisi/versi RPS'],
['SK kurikulum dan buku kurikulum','Matriks OBE dan rekap beban/jam','Risalah reviu, masukan pengguna/pakar, dan bukti praktisi'],
'Pisahkan kurikulum/cohort yang berbeda. Jumlah jam dan SKS direkonsiliasi dengan dokumen penetapan; rumus proporsi memakai definisi konsisten.')
add('RPS',[
('Identitas mata kuliah',[15],'Nama prodi; nama dan kode MK; semester; SKS; dosen pengampu; versi; cohort; tanggal penyusunan/reviu; serta pengesah.'),
('Capaian, bahan kajian, dan rencana',[15],'CPL yang dibebankan, CPMK, kemampuan akhir tiap tahap, bahan kajian, metode, alokasi waktu, pengalaman belajar/tugas, dan referensi.'),
('Rencana asesmen dan akses',[15],'Kriteria, indikator, bobot, rubrik/instrumen, jadwal asesmen, metode umpan balik, tautan akses mahasiswa, serta bukti pelaksanaan konsisten.'),
('Integrasi hasil penelitian/PkM',[17],'Identitas hasil, sumber/luaran, topik bahan ajar, relevansi CPL, keunggulan prodi, mata kuliah inti, dan lokasi integrasi dalam RPS/bahan ajar.'),
('Peninjauan dan perubahan',[15],'Analisis CPL, kesesuaian materi/metode, tinjauan penilaian, perubahan materi/kurikulum, tanggal dan pihak peninjau, serta tindak lanjut.')],
['Tahap/pertemuan','CPMK/kemampuan akhir','Bahan, metode, waktu','Tugas dan asesmen','Referensi/sumber integrasi'],
['RPS yang disahkan sesuai format institusi','Rubrik, instrumen dan bukti akses mahasiswa','Bahan ajar integrasi serta hasil peninjauan'],
'Jika institusi memiliki format RPS baku, lampirkan format yang berlaku dan isi lembar ketercakupan ini. Semua komponen RPS dan bukti tinjauan harus dapat ditelusuri.')
add('AJAR',[
('Identitas dan rencana',[16],'MK, kode, semester, cohort, kelas, dosen, RPS versi berlaku, jumlah mahasiswa, serta rencana pelaksanaan.'),
('Realisasi proses belajar',[16],'Tanggal/pertemuan, CPMK, materi, metode, media/sumber belajar, interaksi dosen–mahasiswa, tugas, dan pembelajaran analitis/kritis.'),
('Realisasi praktik',[18],'Jenis praktik, lokasi, jam efektif, peserta, alat, pembimbing, keselamatan, serta rekonsiliasi jam praktik dan total jam pembelajaran.'),
('Asesmen dan bukti hasil',[16],'Instrumen/rubrik, hasil pekerjaan, rekap nilai, umpan balik, keterkaitan CPL/CPMK, serta pemeriksaan konsistensi data.'),
('Monitoring dan perbaikan',[16],'Tinjau kesesuaian realisasi dengan RPS, efektivitas metode, penyimpangan, peluang perbaikan, tindakan dan bukti hasilnya.')],
['Tanggal/pertemuan','CPMK dan materi','Metode/jam praktik','Asesmen/umpan balik','Lokasi bukti'],
['Jurnal dan presensi','Sampel tugas/rubrik/hasil asesmen','Rekap jam praktik serta monitoring dan tindak lanjut'],
'Jurnal mencatat realisasi. Selisih terhadap rencana dijelaskan; arsip nilai individu dan identitas mahasiswa dibatasi bagi pihak berwenang.')
add('OBE',[
('Cakupan dan standar',[13,14],'Prodi, cohort, kurikulum, periode asesmen, profil/CPL/indikator, target, dasar penetapan, dan pihak penanggung jawab.'),
('Sumber dan prosedur pengukuran',[13,16],'MK/CPMK/asesmen sumber, rubrik, skala, bobot, populasi mahasiswa, data valid, agregasi, dan penanganan data hilang.'),
('Capaian dan tinjauan CPL',[13,14,16],'Sajikan capaian tiap CPL dan cohort, target, kesenjangan, tren, kesesuaian kompetensi, validitas bukti, serta hasil reviu CPL.'),
('Analisis kinerja dan akar masalah',[52],'Jelaskan metode evaluasi, faktor pendukung/penghambat, akar masalah, triangulasi dengan bukti lain, serta tinjauan rutin.'),
('Tindakan dan efektivitas',[14,16,52],'Tetapkan perubahan pembelajaran/asesmen/kurikulum, PIC, target, tenggat, sumber daya, hasil pemantauan, dan diseminasi.')],
['CPL/cohort','Target dan dasar','Capaian/data valid','Kesenjangan/penyebab','Tindakan dan PIC'],
['Pemetaan CPL–CPMK–asesmen','Rubrik, data agregasi, dan jejak perhitungan','Risalah evaluasi dan bukti tindakan'],
'Cantumkan versi metode, bobot dan pembagi. Rekonsiliasi nilai sumber sebelum agregasi; jangan menyamakan kelengkapan pengisian dengan ketercapaian CPL.')
add('RISET',[
('Arah dan keselarasan',[20],'Peta jalan, VMTS/visi keilmuan terkait, tema dosen/mahasiswa, mekanisme penilaian kesesuaian, dan hasil evaluasi berkala.'),
('Register kegiatan dan pendanaan',[10,30],'Judul/ID proyek, ketua/anggota DTPS, mahasiswa, tahun, sumber/tingkat pendanaan, nilai dana, kontrak, dan status pelaksanaan.'),
('Luaran dan penyebarluasan',[32,33],'Publikasi/presentasi/pameran, DOI/identitas, penerbit/penyelenggara, tahun, penulis, HKI/luaran lain, dan bukti relevansi.'),
('Adopsi dan integrasi pembelajaran',[17,34],'Produk/jasa, mitra pengguna, bukti adopsi, peran dosen/mahasiswa, bahan ajar/MK/CPL terkait, serta lokasi integrasi.'),
('Analisis dan pengendalian',[20,30,32,33,34],'Rekap tiga tahun, pembagi DTPS, deduplikasi proyek/luaran, dampak, kendala, perbaikan peta jalan, PIC, dan tenggat.')],
['ID/judul dan tahun','DTPS/mahasiswa','Dana/sumber','Luaran/DOI/HKI','Adopsi/MK terkait'],
['Peta jalan, kontrak dan laporan akhir','Bukti dana dan luaran terverifikasi','Konfirmasi adopsi serta bahan ajar integrasi'],
'Gunakan ID proyek dan luaran unik. Satu luaran yang terkait beberapa proyek diberi penjelasan atribusi dan tidak digandakan dalam rekap yang sama.')
add('PKM',[
('Peta jalan dan kebutuhan masyarakat',[21],'Peta jalan, visi terkait, tema program, dasar kebutuhan mitra, tujuan, sasaran, dan mekanisme evaluasi keselarasan.'),
('Register kegiatan dan pendanaan',[11,31],'ID/judul, lokasi, tanggal/tahun, pelaksana DTPS, mitra, sumber/tingkat pendanaan, nilai dana, kontrak, dan status.'),
('Keterlibatan mahasiswa',[22],'Nama/kode mahasiswa, prodi, judul kegiatan, peran nyata, tanggal, luaran, jumlah judul melibatkan mahasiswa, serta total judul pembagi.'),
('Luaran, adopsi, dan pembelajaran',[17,33,34],'Produk/jasa/HKI/luaran, pengguna, bukti adopsi, bahan ajar/MK/CPL, dan lokasi integrasi hasil PkM.'),
('Dampak dan perbaikan',[21,22,31],'Kondisi awal/akhir mitra, manfaat terukur, cara pengukuran, rekap tiga tahun, kendala, evaluasi, PIC dan tindak lanjut.')],
['Judul/tahun','DTPS dan dana','Mahasiswa/peran','Mitra/luaran','Dampak dan bukti'],
['Peta jalan, kontrak, laporan dan dana','Daftar mahasiswa beserta bukti peran','Bukti luaran/adopsi/dampak dan integrasi pembelajaran'],
'Bedakan jumlah kegiatan, jumlah judul, dan jumlah peserta. Setiap persentase mencantumkan pembilang, penyebut, periode, dan sumber.')
add('SDM',[
('Status dan penugasan personel',[23,28,38],'Identitas/kode, status tetap/tidak tetap, homebase/penugasan prodi, keahlian inti, SK, periode, serta penetapan DTPS dan pembaginya.'),
('Kualifikasi, jabatan dan sertifikasi',[24,25,26,28],'Pendidikan tertinggi, bidang, ijazah, jabatan akademik, tanggal berlaku, kompetensi/profesi/industri, penerbit dan masa berlaku sertifikat.'),
('Praktisi dan beban kerja',[27,29],'Praktisi industri, MK kompetensi, jam mengajar, dasar penugasan, BKD per semester, komponen beban, dan rekap rerata.'),
('Kinerja dan rekognisi',[30,31,35],'Kegiatan penelitian/PkM, peran DTPS, pengakuan sesuai bidang, pemberi pengakuan, tingkat, periode tiga tahun, serta bukti sahih.'),
('Kecukupan dan pengembangan',[23,28,38],'Jumlah personel per fungsi, kebutuhan layanan/laboran/teknisi/sistem, data mahasiswa, rasio, kesenjangan, rencana peningkatan dan sumber daya.')],
['Kode/status/personel','Kualifikasi/jabatan','Sertifikasi/berlaku','Beban/tugas/kinerja','Sumber dan periode'],
['SK penugasan dan data personel sah','Ijazah/jabatan/sertifikat dan BKD','Rekap mahasiswa, kinerja dan rekognisi'],
'Validasi status DTPS sesuai instrumen sebelum menghitung rasio. Identitas pribadi lengkap disimpan sebagai lampiran berakses terbatas.')
add('LAB',[
('Peta fasilitas dan kebutuhan',[36],'Daftar ruang kelas, laboratorium, perpustakaan, media elektronik, alat praktik, kapasitas, kebutuhan kurikulum, serta acuan penyelenggaraan.'),
('Kondisi dan kelayakan',[36],'Kode aset, lokasi, jumlah, kondisi, kalibrasi/pemeliharaan, aksesibilitas, jadwal penggunaan, kapasitas layanan, dan bukti inspeksi.'),
('Fasilitas pendukung nonakademik',[36],'Kesehatan, konseling, layanan karier, ibadah, kelayakan, kemudahan akses, penanggung jawab unit, dan tautan sumber resmi.'),
('Personel pendukung',[28],'Laboran/teknisi/administrator, kualifikasi/kompetensi, tugas, jadwal, jumlah kebutuhan, kecukupan layanan, serta koordinasi dengan prodi.'),
('Evaluasi dan pengembangan',[28,36],'Analisis kecukupan/mutu/akses, pemanfaatan, kerusakan, prioritas pengadaan/perawatan, biaya, PIC, tenggat, dan bukti tindak lanjut.')],
['Kode/fasilitas/lokasi','Kapasitas/kebutuhan','Kondisi dan akses','Perawatan/personel','Tindak lanjut/bukti'],
['Inventaris dan denah','Catatan penggunaan/pemeliharaan/inspeksi','Data layanan nonakademik dan personel pendukung'],
'Kalab mengompilasi fasilitas praktik dan meminta data unit terkait untuk fasilitas lain. Catat tanggal pemeriksaan; foto saja tidak menggantikan data kecukupan dan kelayakan.')
add('K3L',[
('Kebijakan dan tata kelola',[37],'Dasar kebijakan K3L berlaku, komitmen kepatuhan, struktur tanggung jawab, SOP kegiatan, penilaian risiko, dan prosedur keadaan darurat.'),
('Fasilitas keselamatan',[37],'Jenis/lokasi APD, alat pemadam, rambu, jalur evakuasi, P3K, fasilitas lingkungan, kondisi, akses, dan jadwal pemeriksaan.'),
('Pelaksanaan dan kompetensi',[37],'Sosialisasi/pelatihan/simulasi, peserta, materi, izin kerja atau pengarahan praktik, inspeksi, dan bukti kepatuhan.'),
('Insiden dan tindakan',[37],'Insiden/nyaris celaka, waktu, dampak, investigasi, akar penyebab, tindakan korektif, PIC dan tenggat; jika nihil, sebutkan cakupan pelaporan.'),
('Tinjauan berkala dan efektivitas',[37],'Evaluasi pemenuhan kebijakan, fasilitas dan pelaksanaan, tren temuan, efektivitas tindakan, pembaruan SOP, serta hasil pemantauan.')],
['Area/kegiatan','Bahaya/risiko','Pengendalian/fasilitas','Hasil inspeksi','PIC dan tindak lanjut'],
['Kebijakan dan SOP berlaku','Inspeksi fasilitas dan bukti pelatihan','Register insiden serta tinjauan berkala'],
'Pernyataan nihil insiden harus menyebut periode dan mekanisme pelaporan. Status alat keselamatan ditulis berdasarkan pemeriksaan aktual.')
add('AKAD',[
('Kebijakan dan program akademik',[19],'Kebijakan suasana akademik, kebebasan akademik, program, tujuan, fasilitas, jadwal, penanggung jawab, serta target partisipasi.'),
('Pelaksanaan kegiatan',[19],'Jenis, tanggal, penyelenggara, peserta, pakar/mitra, materi, fasilitas, karya, dan kontribusi terhadap pembelajaran/pengembangan ilmu.'),
('Prestasi mahasiswa',[40],'Nama/kode mahasiswa, kompetisi, bidang akademik/nonakademik, tingkat, tanggal/tahun, peringkat/penghargaan, dan pihak penyelenggara.'),
('Rekap dan mutu bukti',[19,40],'Pisahkan kegiatan dan prestasi, rekap periode sesuai instrumen, validasi sertifikat/hasil kompetisi, dan kaitkan ke data mahasiswa.'),
('Evaluasi dan perbaikan',[19],'Analisis partisipasi, dampak, ketersediaan fasilitas, kendala, hasil tinjauan berkala, tindakan, PIC, serta tenggat.')],
['Kegiatan/prestasi','Peserta/mahasiswa','Tanggal dan tingkat','Luaran/penghargaan','Lokasi bukti'],
['Kebijakan dan program kegiatan','Laporan, peserta, materi dan dokumentasi','Sertifikat/hasil kompetisi serta evaluasi'],
'Prestasi memakai bukti hasil yang sah. Kehadiran pada lomba tidak dicatat sebagai peringkat/penghargaan tanpa bukti.')
add('MHS',[
('Populasi dan kohor',[9,38],'Tanggal acuan, prodi/cohort, jumlah mahasiswa aktif/masuk/lulus/keluar, sumber resmi, definisi status, dan rekonsiliasi antartabel.'),
('IPK dan masa studi',[39,42],'Kode lulusan, cohort, tanggal masuk/lulus, IPK, lama studi, jumlah data valid, rekap dan rerata sesuai periode instrumen.'),
('Kelulusan tepat waktu',[43],'Tentukan cohort pembilang/penyebut, batas waktu, tanggal cut-off, jumlah lulus tepat waktu, serta daftar dan perhitungan terverifikasi.'),
('Prestasi dan karya teradopsi',[40,41],'Prestasi akademik/nonakademik, tingkat, tahun, karya mahasiswa, DTPS terkait, mitra pengguna, serta bukti hasil/adopsi.'),
('Analisis dan rekonsiliasi',[9,38,39,40,41,42,43],'Hubungkan jumlah mahasiswa dengan data dana/DTPS, analisis tren, data hilang, kesenjangan target, penyebab dan rencana perbaikan.')],
['Kode/cohort/status','Masuk/lulus/cut-off','IPK/masa studi','Prestasi/karya','Sumber/verifikasi'],
['Ekstrak data akademik sah','Rekap cohort, IPK, masa studi dan kelulusan','Bukti prestasi/adopsi dan rekonsiliasi data'],
'Gunakan kode mahasiswa pada rekap kerja. Pembagi kelulusan harus cohort yang sama dan data status direkonsiliasi; data belum tersedia tidak diganti nol.')
add('TRACER',[
('Tata kelola dan metode',[44],'Koordinasi di tingkat PT, pelaksana, jadwal tahunan, cohort sasaran, populasi, instrumen inti, metode, respons valid dan keterbatasan.'),
('Waktu transisi kerja',[45],'Kode lulusan, tanggal lulus, status bekerja/sebelum lulus/belum bekerja, tanggal mulai pekerjaan pertama, cara hitung selang waktu dan penanganan kasus khusus.'),
('Kesesuaian pekerjaan',[46],'Pekerjaan pertama, jabatan, tugas, bidang/kompetensi yang digunakan, kategori kesesuaian, aturan klasifikasi, dan data pembaginya.'),
('Tingkat dan ukuran tempat kerja',[47],'Nama/kode organisasi, wilayah operasi, tingkat/skala menurut definisi instrumen, dasar verifikasi, serta pembagian responden valid per kategori.'),
('Analisis dan pemanfaatan',[44,45,46,47],'Rekap cohort dan periode sesuai instrumen, tingkat respons, hasil utama, perbandingan target/tren, akar masalah, tindakan kurikulum/karier, PIC dan tenggat.')],
['Kode lulusan/cohort','Lulus/mulai kerja pertama','Status/selang waktu','Kesesuaian pekerjaan','Tempat kerja/skala'],
['Instrumen, metodologi dan jadwal','Data respons teranonimkan dan jejak perhitungan','Laporan analisis serta bukti pemanfaatan hasil'],
'Pisahkan alumni belum bekerja dari waktu tunggu nol. Laporkan populasi, respons valid, cohort, penanganan data hilang dan dasar klasifikasi secara eksplisit.')
add('PENGGUNA',[
('Cakupan dan responden',[48],'Prodi/cohort, organisasi pengguna, jabatan responden, hubungan supervisi dengan lulusan, periode, jumlah populasi/undangan dan respons valid.'),
('Instrumen kepuasan',[48],'Gunakan seluruh dimensi instrumen yang berlaku; catat definisi aspek, skala/kategori jawaban, uji kelayakan instrumen dan metode pengumpulan.'),
('Rekap per aspek',[48],'Jumlah/frekuensi jawaban tiap kategori dan aspek, pembagi valid, persentase, hasil agregasi, serta sumber yang dapat diverifikasi.'),
('Kebutuhan kompetensi',[13],'Uraikan kebutuhan pengguna, kompetensi yang perlu diperkuat, relevansi profil lulusan/CPL, serta masukan perkembangan industri/teknologi.'),
('Analisis dan tindak lanjut',[13,48],'Bandingkan hasil/target/tren, jelaskan penyebab, prioritas perubahan pembelajaran/kurikulum, PIC, tenggat, dan konfirmasi tindak lanjut.')],
['Aspek kompetensi','Pengguna/respons valid','Distribusi kategori','Hasil dan target','Tindak lanjut'],
['Instrumen dan daftar pengguna berkode','Data respons dan rekap per aspek','Analisis kebutuhan serta tindak lanjut kurikulum'],
'Pisahkan penilaian pengguna dari tracer alumni. Cakupan responden dan seluruh dimensi penilaian harus dapat ditelusuri ke instrumen berlaku.')
add('SPMI',[
('Legalitas dan tanggung jawab',[49],'SK unsur pelaksana penjaminan mutu, struktur, tanggung jawab pimpinan, independensi auditor, jadwal AMI dan RTM.'),
('Perangkat dan pengendalian dokumen',[49],'Kebijakan, pedoman/manual PPEPP, standar/kriteria/acuan, tata cara dokumentasi, kode, versi, penetap, akses dan masa berlaku.'),
('IKU dan IKT',[50],'Definisikan indikator, tujuan strategis terkait, target, satuan, sumber, metode, frekuensi, pembagi, penanggung jawab dan dampak/daya saing.'),
('Pelaksanaan PPEPP',[51],'Rekam penetapan, pelaksanaan, evaluasi, pengendalian, peningkatan; tautkan dokumen/bukti pada setiap tahap dan bidang tridharma.'),
('Efektivitas dan pengakuan mutu',[49,50,51],'Catat hasil pengukuran, evaluasi IKT, audit/sertifikasi eksternal bila ada, keputusan RTM dan bukti peningkatan standar.')],
['Standar/IKU/IKT','Dasar dan target','Sumber/metode/PIC','Tahap PPEPP','Hasil/tindak lanjut'],
['SK unit mutu dan perangkat SPMI','Daftar IKU/IKT dan rekam PPEPP','AMI/RTM serta bukti peningkatan/pengakuan bila ada'],
'Pengakuan eksternal hanya dicantumkan jika ada dokumen berlaku. IKT perlu hasil ukur dan analisis, dengan target serta metode yang jelas.')
add('AMI',[
('Mandat dan independensi',[51],'SK/tugas audit, ruang lingkup standar, periode, auditor, kompetensi, pernyataan independensi, auditi dan jadwal.'),
('Metode dan bukti audit',[51],'Kriteria, instrumen, sampling, dokumen, wawancara/observasi, sumber data, serta cara memastikan kecukupan bukti.'),
('Temuan dan analisis',[51,52],'Nomor temuan, standar/indikator, kondisi, bukti, kriteria, tingkat temuan, akar masalah serta faktor pendukung/penghambat.'),
('Pengendalian dan verifikasi',[51,52],'Tindakan korektif, pencegahan, PIC, tenggat, sumber daya, bukti penyelesaian, pemeriksa tindak lanjut, dan evaluasi efektivitas.'),
('Peningkatan dan diseminasi',[51,52],'Rekap capaian/temuan, keputusan RTM, perubahan standar, tindak lanjut lintas unit, penyampaian hasil kepada pemangku kepentingan.')],
['Temuan/standar','Kondisi/bukti/akar masalah','Tindakan/PIC/tenggat','Verifikasi efektivitas','Peningkatan standar'],
['Penugasan dan independensi auditor','Instrumen serta laporan audit','Bukti tindakan, verifikasi dan keputusan RTM'],
'Penutupan administratif temuan dibedakan dari efektivitas tindakan. Verifikasi dilakukan pihak berwenang yang independen dari pelaksana tindakan.')
add('PUAS',[
('Tujuan dan kelompok sasaran',[7,53],'Jenis layanan/kemitraan, periode, mahasiswa/dosen/tendik/lulusan/pengguna/mitra yang relevan, populasi, dan tanggung jawab unit.'),
('Instrumen dan kelayakan',[53],'Dimensi, pertanyaan, skala, metode uji validitas/keandalan, kemudahan penggunaan, metode sampling dan pengumpulan.'),
('Hasil terpilah',[7,53],'Undangan/respons valid, tingkat respons, hasil tiap dimensi dan kelompok, data tidak lengkap, metode analisis, dan konsistensi pembagi.'),
('Manfaat kemitraan dan layanan',[7,53],'Analisis kepuasan, manfaat bagi tridharma/fasilitas/kinerja, kesenjangan harapan, faktor penyebab dan prioritas perbaikan.'),
('Tindak lanjut dan publikasi',[53],'Tindakan, PIC, tenggat, bukti realisasi, evaluasi hasil, pengukuran ulang serta cara menyebarluaskan hasil dan tindak lanjut.')],
['Kelompok/dimensi','Populasi/respons valid','Hasil dan target','Analisis penyebab','Tindakan/publikasi'],
['Instrumen serta bukti kelayakannya','Data respons teranonimkan dan analisis','Tindak lanjut dan bukti diseminasi'],
'Kelompok responden direkap terpisah agar hasil tidak bias oleh jumlah kelompok terbesar. Publikasi memakai hasil agregat.')
add('SWOT',[
('Lingkungan makro dan mikro',[54],'Kebijakan eksternal, perkembangan ilmu/teknologi, pesaing/pembanding, pengguna lulusan, kebutuhan industri, wilayah dan waktu pengamatan.'),
('Sumber dan metode analisis',[54],'Cantumkan publikasi/data, tanggal akses, metode pembandingan, validitas/keterbatasan, serta alasan relevansi bagi UPPS/prodi.'),
('Faktor internal dan eksternal',[54],'Pisahkan kekuatan/kelemahan internal dan peluang/ancaman eksternal; setiap faktor memiliki bukti, pengaruh, dan kaitan dengan kinerja.'),
('Prioritas dan alternatif strategi',[54,55],'Jelaskan metode prioritas, bobot bila digunakan, dasar penilaian, hubungan antarfaktor, opsi strategi, serta pertimbangan risiko/kelayakan.'),
('Tujuan dan arah pengembangan',[55],'Turunkan strategi terpilih ke tujuan terukur, target, waktu, sumber daya, unit penanggung jawab, dan tautan rencana kerja.')],
['Faktor S/W/O/T','Sumber dan periode','Pengaruh/kesenjangan','Prioritas dan dasar','Strategi/tujuan'],
['Data eksternal dan pembanding','Analisis faktor internal berbukti','Risalah penetapan prioritas dan strategi'],
'Faktor internal dan eksternal dipisahkan berdasarkan sumber kendalinya. Bobot dan skor SWOT tidak diisi perkiraan tanpa metode serta penilaian yang terdokumentasi.')
add('RENJA',[
('Dasar dan tujuan strategis',[55],'Rujuk VMTS/Renstra, analisis SWOT dan capaian sebelumnya; tuliskan tujuan, baseline, hasil yang dituju, serta periode.'),
('Program dan ukuran keberhasilan',[55,56],'Rinci kegiatan, keluaran/outcome, indikator, target, cara ukur, jadwal, unit, PIC dan hubungan dengan tujuan strategis.'),
('Sumber daya dan kelayakan',[56],'Rencana anggaran, sumber dana, personel, fasilitas, kapasitas pelaksanaan, ketergantungan, risiko dan pengendaliannya.'),
('Pelaksanaan dan pemantauan',[56],'Rekam progres, realisasi, bukti, selisih target, kendala, keputusan perubahan, serta penanggung jawab pembaruan.'),
('Keberlanjutan dan evaluasi',[55,56],'Nilai efektivitas dan keberlanjutan program, dukungan pihak terkait, integrasi PPEPP, pembelajaran dan rencana periode berikutnya.')],
['Tujuan/program','Baseline/target/ukuran','Waktu dan PIC','Biaya/sumber daya','Progres/bukti/risiko'],
['Renstra/SWOT dan rencana disahkan','Rincian anggaran/sumber daya','Pemantauan serta evaluasi keberlanjutan'],
'Pisahkan target, komitmen sumber daya, realisasi, dan hasil. Perubahan program memiliki dasar keputusan dan jejak versi.')
