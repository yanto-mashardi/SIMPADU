# Model operasional SIMPADU

## Hubungan data

Indikator dan unsur bukti menjadi dasar konfigurasi kebutuhan. Koordinator menetapkan jenis keluaran, aspek ketercukupan, jendela data, dasar standar, dan metode penghitungan internal. Penugasan menghubungkan indikator, jenis kegiatan, bagian isian, akun pelaksana, dasar tupoksi, siklus, dan tenggat. Tugas dapat menunjuk kegiatan bersama yang sudah ada atau kegiatan baru.

Kegiatan adalah catatan sumber kanonik: lima bagian substantif sesuai jenis, data numerik dengan kunci/satuan/bagian asal, sumber asli beserta versi, dan keterkaitan indikator/prodi. Hubungan banyak-ke-banyak mencantumkan lokasi, alasan, dan jenis keluaran. Satu catatan tidak digandakan ketika digunakan beberapa indikator atau jenis laporan.

Formulir pelaksana menstandarkan data input menurut kebutuhan indikator dan tupoksi. Isian kegiatan merupakan sumber data kanonik. Laporan eviden mengompilasi kontribusi isian ke kelompok pembahasan yang relevan berdasarkan irisan indikator. Pemetaan ini merupakan bantuan penataan; kontribusi dapat parsial dan tidak membuktikan seluruh unsur terpenuhi. Bagian kosong ditandai. Register mempertahankan ID, versi, status, periode, kontributor, pemeriksa, fakta, dan sumber asli.

## Periode dan pembaruan

Kalender awal memakai Januari–Juni dan Juli–Desember. Kajur dapat menetapkan label serta tanggal awal/akhir sesuai kalender akademik institusi. Batas semester, periode data, masa berlaku sumber, dan tanggal tinjau berikut merupakan atribut terpisah.

Sumber bertipe Berlaku digunakan selama sudah berlaku dan belum kedaluwarsa pada batas evaluasi. Data kegiatan/semester/tahunan mengikuti jendela per indikator. Pilihan jendela: semester, tahun kalender sampai batas evaluasi, tiga tahun kalender sejak 1 Januari TS-2 sampai batas evaluasi, atau periode terakhir tersedia per kategori kegiatan. Data tahunan yang belum selesai pada batas evaluasi dikeluarkan. Data lama tetap diberi periode aslinya.

Konfirmasi tetap berlaku mencatat aktor, waktu, catatan, jadwal tinjau berikut, serta revisi metadata; tidak mengubah isi atau memperpanjang masa berlaku dokumen. Peninjauan yang melewati tenggat harus dijelaskan pada analisis semester.

## Kewenangan dan pemeriksaan

Identitas dan peran ditentukan server dari akun dan members. Koordinator menetapkan konfigurasi/penugasan; dosen mencatat kegiatan akademik, penelitian/PkM dan pembelajaran; Kalab mencatat fasilitas/K3L. Penugasan eksplisit dapat memberikan hak pada bagian tertentu di luar jenis isian awal peran. Kontributor bagian dapat mengubah bagian serta fakta numerik yang ditugaskan dan menambah sumber. Identitas catatan lama, sumber yang sudah ada, dan relasi tetap dikelola penyusun/koordinator. Kalab UPPS dapat ditugaskan pada kebutuhan LAB/K3L prodi di UPPS.

Pemeriksa kegiatan wajib berwenang serta berbeda dari seluruh kontributor isi. Verifikasi mencakup sumber, data, periode dan semua relasi yang dicantumkan. Setiap perubahan isi mengembalikan status ke Draf serta membuat revisi. Catatan yang sedang Diajukan dikembalikan ke Revisi sebelum diedit. Riwayat bersifat append-only.

## Perhitungan internal

Kunci metrik, satuan, metode dan dasar standar ditetapkan koordinator. Satu kunci fakta hanya muncul sekali per catatan kegiatan. Jumlah menjumlahkan fakta dari kegiatan unik; rerata menggunakan rerata aritmetika tiap fakta. Rasio/persentase menjumlahkan pembilang dan penyebut; setiap penyebut wajib positif dan populasi bebas duplikasi. Perbedaan satuan serta data tidak tersedia tidak menghasilkan angka otomatis. Definisi ini harus diselaraskan dengan instrumen, termasuk kebutuhan agregasi berbobot atau populasi khusus; aplikasi tidak mengeluarkan skor akreditasi.

## Evaluasi dan arsip

Analisis disimpan per indikator/prodi/semester. Isian mencakup target, fakta, analisis, penyebab, tindakan, PIC, tenggat, progres, status ketersediaan data, serta alasan kebutuhan terbuka atau keadaan tidak berubah. Analisis terdahulu dapat dirujuk lalu ditelaah dan dikonfirmasi untuk periode baru.

Fingerprint memuat kalender, konfigurasi dan versi/status sumber terkait. Perubahan sumber/aturan/kalender membuat analisis tampak Perlu tinjau ulang serta mencegah pengesahan/penerbitan memakai versi lama. Kebutuhan terbuka dapat dievaluasi secara sah selama diungkap dan disertai tindakan, PIC, serta tenggat; tidak diperlakukan sebagai indikator tercapai.

Kaprodi/koordinator menyiapkan analisis. Kajur berbeda dari penyusun mengesahkan. Salinan tetap draf dapat disimpan selama penyusunan. Penerbitan internal setelah semester berakhir memerlukan seluruh 56 analisis disahkan dan masih sesuai sumber, konteks/SWOT/pengembangan/penutup lengkap, serta penerbit berbeda dari penyusun konteks. Arsip menyimpan naskah, isian kegiatan, konfigurasi, analisis, kalender dan rujukan sumber. Trigger basis data menolak UPDATE/DELETE pada arsip dan riwayat. Revisi laporan menghasilkan versi arsip baru.

Arsip tidak menyalin isi berkas pada URL eksternal. Dokumen sah harus disimpan dalam arsip institusi dengan versi tetap. Evadi semester merupakan laporan internal; penyiapan LED/LKPS akreditasi tetap mengikuti instrumen/jalur dan jendela data yang berlaku.

## Penyimpanan dan konkurensi

Endpoint /api/semester membaca state dalam batch konsisten. Setiap perintah memeriksa revisi ruang kerja dan versi sumber. Penyimpanan memakai conditional revision/nonce dan batch atomik, sehingga perubahan bersamaan tidak menimpa data yang telah berubah. Riwayat, perubahan data dan audit tersimpan dalam batch yang sama. Data demo disimpan pada key lokal terpisah dan tidak ditulis ke D1.

Tabel baru tidak menghapus tabel tahunan sebelumnya. Model tahunan tersedia melalui Acuan & pengaturan; rujuk LEGACY_ANNUAL_MODEL.md. Konversi data lama memerlukan peninjauan manusia, tanpa status validasi otomatis.
