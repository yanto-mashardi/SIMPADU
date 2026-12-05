# Model evaluasi diri berbasis eviden

## Urutan perancangan

1. Identifikasi semua butir dan unsur pada instrumen yang dipilih.
2. Tetapkan kebutuhan data/bukti dan aspek ketercukupannya untuk setiap butir, prodi, dan tahun sumber.
3. Catat sumber eviden unik, versi, lingkup, tahun, masa berlaku, dan metode pengumpulan.
4. Hubungkan satu sumber ke beberapa indikator/prodi melalui lokasi bagian dan alasan relevansi yang terpisah.
5. Tetapkan pelaksana sumber setelah pemetaan tersedia, dengan peran dan lingkup yang cocok dengan SK tupoksi.
6. Laksanakan pengisian, pemeriksaan sumber, pemeriksaan relevansi, dan evaluasi indikator.
7. Kompilasikan evaluasi menjadi draf LED prodi dan gunakan dasbor untuk memantau proses tersebut.

## Hubungan data

```mermaid
erDiagram
    EVIDEN ||--o{ KETERKAITAN : digunakan
    INDIKATOR ||--o{ KETERKAITAN : didukung
    INDIKATOR ||--o{ KEBUTUHAN : dirinci
    INDIKATOR ||--o{ EVALUASI : dianalisis
    EVIDEN }o--o| ANGGOTA : dilaksanakan
    EVALUASI }o--|| PRODI_PERIODE : dikompilasi
```

Register sumber tidak diduplikasi karena dipakai pada indikator atau prodi lain. Keterkaitan menyimpan prodi, TS, lokasi halaman/bagian, relevansi, pemeriksa, catatan, dan status sendiri. Sumber UPPS dapat dipakai kedua prodi melalui keterkaitan yang berbeda. Statistik jumlah eviden memakai sumber unik; statistik pemakaian memakai keterkaitan.

## Gerbang validasi

- Penugasan memerlukan paling sedikit satu keterkaitan sumber–indikator.
- Pengajuan sumber memerlukan pelaksana, tautan, dan masa berlaku yang sesuai TS.
- Sumber diperiksa oleh akun berwenang yang berbeda dari pemilik/pelaksana.
- Penerimaan relevansi hanya berlaku bagi satu keterkaitan; sumber harus terverifikasi, cocok lingkup dan tahun, serta masih berlaku pada akhir TS.
- Ketercukupan internal memerlukan penetapan kebutuhan oleh Kaprodi/Kajur dan cakupan setiap jenis kebutuhan oleh keterkaitan yang diterima. Aspek substantif tetap dinilai pemeriksa terhadap rubrik resmi.
- Pengajuan evaluasi memerlukan target, capaian, analisis, faktor/akar masalah, perbaikan, PIC, tenggat, dan cakupan kebutuhan bukti.
- Evaluasi diverifikasi oleh akun berbeda dari penyusun terakhir dan disahkan Kajur. Kewenangan ditegakkan API.
- Mengubah sumber mengembalikan semua keterkaitan ke Menunggu dan evaluasi terkait ke Revisi secara atomik.
- Mengubah penetapan kebutuhan atau penjelasan relevansi juga membuka kembali evaluasi terkait.

## Output

Draf LED dikompilasi secara deterministik dari data yang dimasukkan: tim/mekanisme, lingkungan eksternal, latar belakang dan kebijakan tujuh kriteria, 56 analisis butir, sintesis SWOT, program pengembangan, penutup, dan register eviden unik. Sumber dan locator disertakan pada setiap butir. Isian yang belum tersedia ditandai; tidak ada narasi capaian yang direka. Narasi dan pemeriksaan akhir dilakukan manusia. Output dapat diunduh sebagai Markdown atau dicetak ke PDF.

Label draf baru berubah menjadi kompilasi evaluasi disahkan secara internal jika 56 butir disahkan dengan kebutuhan bukti layak dan seluruh konteks laporan diisi. Ini tetap memerlukan pemeriksaan format dan konsistensi LKPS sebelum pengajuan. Tidak ada perhitungan skor akreditasi otomatis.

## Cakupan instrumen

Model aktif: matriks reguler D3 IAPS-AV 2025, 56 butir. Label diringkas dari sumber resmi dengan penunjuk halaman PDF. Jenis eviden, kebutuhan, dan tupoksi adalah rancangan internal yang dapat ditinjau; bukan daftar dokumen wajib resmi. Jalur perpanjangan tidak dicampurkan ke model reguler.

Sumber resmi:
- https://lamteknik.or.id/akreditasi/instrumen-akreditasi
- https://lamteknik.or.id/assets/downloads/instrumen-akreditasi-lam-teknik-2025/update-12-november-2025/reguler/matrik-penilaian-led-dan-lkps-diploma-iii-aps-akademik-dan-vokasi-teknik-2025.pdf
- https://lamteknik.or.id/assets/downloads/instrumen-akreditasi-lam-teknik-2025/update-12-november-2025/reguler/panduan-penyusunan-led-instrumen-lam-teknik-2025pasca-akreditasi-pertama-dan-unggul.pdf

## Kesinambungan

Tabel records model awal dipertahankan. UI Acuan & pengaturan menyediakan arsip dan peninjauan manual sebagai sumber baru; status lama tidak otomatis diperlakukan sebagai penerimaan relevansi baru. Data demonstrasi tersimpan terpisah pada perangkat dan tidak masuk basis data institusi.


## Kesesuaian template sumber

Setiap sumber menyimpan `template_code`, `template_version`, checklist bagian dengan namespace jenis, dan identitas/waktu pemeriksa. Kebutuhan template dihitung dari jenis utama serta semua jenis kebutuhan pada pemetaan sumber, termasuk pemetaan lintas prodi yang tersembunyi dari lingkup tampilan pengguna. Pengajuan memerlukan metadata versi yang berlaku dan seluruh bagian wajib. Verifikasi memerlukan konfirmasi telaah isi oleh pemeriksa berbeda dari penyusun/pelaksana. Perubahan isi menghapus telaah dan membuka kembali validasi serta evaluasi terkait. Cakupan siap memerlukan sumber terverifikasi, kesesuaian template lengkap, telaah pemeriksa, serta relevansi pemetaan diterima.

25 format DOCX merupakan rancangan internal yang dapat diperluas. Setiap format memuat identitas, lima bagian substantif, data kerja, register lampiran, matriks unsur/lokasi bukti, masukan evaluasi diri, dan lembar pemeriksaan. Metadata/checklist tidak membuktikan kebenaran substansi dokumen; pemeriksa harus membaca sumber dan setiap unsur rubrik yang dirujuk. Dokumen legal serta persetujuan mengikuti ketentuan institusi.
