# SIMPADU · Kemaritiman

Sistem kerja prodi dan UPPS Politeknik Negeri Bengkalis: isian kegiatan sesuai tupoksi, data bersama untuk beberapa indikator, keluaran eviden, serta evadi semester yang tertelusur.

## Alur utama

1. Tetapkan kalender evaluasi sesuai kalender akademik/SK institusi. Periode awal Januari–Juni dan Juli–Desember dapat diganti oleh Kajur.
2. Pada Cakupan indikator, tetapkan koordinator, kebutuhan data/bukti, jenis keluaran, jendela pengukuran, dan dasar standar/rumus.
3. Pada Tugas & tupoksi, bagi bagian isian kepada akun pelaksana. Satu kegiatan dapat dikerjakan beberapa kontributor.
4. Catat kegiatan sekali: bagian substantif, periode, masa berlaku, jadwal tinjau, fakta numerik, sumber asli berversi, serta relasi indikator/prodi.
5. Pemeriksa berbeda dari kontributor memvalidasi data dan keterkaitannya. Laporan eviden disusun dari kontribusi bagian data yang relevan. Bagian kosong dan status draf tetap ditandai.
6. Koordinator meninjau tiap indikator pada Evadi semester. Analisis terdahulu dapat dirujuk dan dikonfirmasi. Data belum tersedia, tidak berlaku, tidak berubah, dan angka nol dibedakan.
7. Simpan salinan tetap draf atau terbitkan evadi internal setelah seluruh analisis disahkan serta konteks lengkap. Perubahan selanjutnya menghasilkan versi baru.

## Periode dan keluaran

Periode sumber, masa berlaku, tanggal pembaruan, dan semester evaluasi terpisah. Sumber yang masih berlaku dapat digunakan lintas semester. Data tahunan terakhir diberi label periode asli; periode belum selesai dikeluarkan dari pengukuran. Konfirmasi tetap berlaku mencatat peninjauan tanpa mengubah isi atau memperpanjang masa berlaku dokumen.

25 formulir Word versi 1.0.0 tersedia di `/forms` (tautan `/templates` tetap berlaku) sebagai standar input pelaksana dan lembar kerja luring. Tombol Isi formulir daring membuka catatan dummy terisi yang cocok ketika tersedia, atau formulir baru untuk jenis yang dipilih. Data isian tervalidasi melayani indikator dan menjadi bahan kompilasi laporan. Laporan eviden dan evadi dapat diunduh sebagai Markdown serta dicetak ke PDF; arsip data dapat diekspor ke JSON. Halaman `/evadi` membuka evaluasi semester secara langsung.

Perhitungan internal tersedia jika koordinator menetapkan kunci metrik, satuan, metode, dan dasar pengukuran. Jumlah/rerata/rasio/persentase menggunakan fakta kegiatan unik dan jendela yang dipilih. Populasi pembagi harus bebas duplikasi. Hasil bukan skor akreditasi otomatis. Penerapan rumus, konsistensi LKPS, dan ketercakupan unsur tetap ditelaah manusia.

Arsip membekukan isian, versi, aturan, analisis, kalender serta rujukan sumber. Berkas eksternal pada URL tidak disalin otomatis; gunakan arsip dokumen institusi dengan versi tetap.

## Akses dan data lama

Situs tetap privat. Akun pengaktif ruang kerja menjadi pengelola Kajur. Pengelola menetapkan anggota, peran, dan lingkup mengikuti SK/tupoksi. Pembagian akses Sites tetap mengikuti pengaturan situs; penugasan akun tidak mengirim undangan otomatis. Mode ilustrasi memiliki pemilih persona dan data lokal yang terpisah dari data aktual.

Data tahunan sebelumnya dipertahankan dan tersedia pada Acuan & pengaturan. Data tersebut tidak otomatis diverifikasi pada model semester. Migrasi 0000-0006 menyiapkan skema. Migrasi 0007 memasang data dummy lengkap hanya pada ruang kerja operasional kosong: 50 kegiatan, 202 penugasan umum, 112 konfigurasi, 112 analisis dan dua arsip evadi Januari-Juni 2026. Nama umum merupakan placeholder, bukan akun login. Basis data yang sudah terisi tidak ditimpa.

## Uji pada VPS dan domain sendiri

Paket VPS sudah disediakan pada `vps/`, dengan `compose.yaml`, Dockerfile, SQLite persisten, autentikasi gateway dan contoh konfigurasi domain. Ikuti [docs/DEPLOY_VPS.md](docs/DEPLOY_VPS.md). Aplikasi Sites yang sudah terbit tetap terpisah dari instalasi VPS.

## Menjalankan proyek

Diperlukan Node.js 22.13 atau lebih baru dan npm. Simpan file `.env` atau `.dev.vars` hanya di komputer/server yang menjalankan aplikasi.

```bash
npm ci
npm run dev
```

Aplikasi menggunakan React/Vinext dan Cloudflare Workers dengan binding D1 `DB`. Server pengembangan portable menggunakan port 5173. Ikuti konfigurasi lokal di `vite.config.ts`; migrasi basis data berada di `drizzle/`. Build dengan `npm run build`.

Jalur Sites memakai runtime Worker/D1. Jalur VPS membangun salinan Next.js standalone dengan adaptor SQLite dan autentikasi gateway; sumber Sites tidak diubah. Header autentikasi di `app/chatgpt-auth.ts` dipercayai ketika disuntikkan oleh gateway Sites. Hosting mandiri memerlukan gateway autentikasi tepercaya; jangan menerima header identitas dari klien publik. GitHub menyimpan kode; GitHub Pages tidak menjalankan API Worker/D1 ini. Push ke repositori ini tidak otomatis menerbitkan ulang situs yang sedang aktif.

## Validasi

- `node tests/dummy.mjs`: kelengkapan formulir/penugasan sesuai usulan peran, penghitungan, kompilasi, arsip dan pengisian awal basis data.
- `node tests/semester.mjs`: API asli dengan SQLite, otorisasi, penugasan bagian, periode, sumber bersama, rumus, kebutuhan terbuka, pengesahan, versi, riwayat dan arsip tetap.
- `node tests/accreditation.mjs`: regresi model tahunan 56 butir dan 25 template.
- `node tests/workspace.mjs`: autentikasi, keanggotaan serta alur awal.
- `node node_modules/typescript/bin/tsc --noEmit` dan build melalui helper Sites.
- QA browser pada mode ilustrasi: pengisian penelitian oleh Dosen, verifikasi Kaprodi, pemanfaatan pada laporan pendanaan, dan pengarsipan draf semester. Login dan alur multiakun institusi produksi memerlukan akun yang sudah diberi akses.

Model: [docs/SYSTEM_MODEL.md](docs/SYSTEM_MODEL.md). Panduan pengguna: [public/templates/Panduan_Alur_Semester.md](public/templates/Panduan_Alur_Semester.md).

Acuan: https://lamteknik.or.id/akreditasi/instrumen-akreditasi

## Cakupan salinan kode

Salinan ini memuat seluruh 267 file terlacak pada sumber Sites commit `dcec363bafefda292e1d8e77b81a9a622d5d67a8`, dengan README ini diperbarui untuk pemindahan ke GitHub. Termasuk kode UI/API, skema/migrasi D1, 25 formulir Word, aset, data dummy, generator dan pengujian. Dependensi `node_modules`, hasil build, sesi, token, rahasia lingkungan, dan data transaksi produksi tidak disertakan. Dependensi dipulihkan melalui `npm ci`. Identitas `.openai/hosting.json` mengacu proyek Sites asal dan bukan kredensial akses.
