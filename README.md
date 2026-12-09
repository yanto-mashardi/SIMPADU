# SIMPADU — clean start
Prototipe lokal 0.1.0 untuk D3 Nautika dan D3 KPN. Node.js 24, SQLite bawaan, tanpa npm install.
## Windows CMD
```cmd
git clone https://github.com/yanto-mashardi/SIMPADU.git SIMPADU-BARU
cd SIMPADU-BARU
npm start
```
Buka http://127.0.0.1:3000. Data tersimpan di data/simpadu.sqlite. Ctrl+C menghentikan server. Jangan menghapus data untuk update.
## Cakupan
15 formulir ringkas, dua prodi, role preview, data dummy terpisah, CRUD tambah/edit, verifikasi berdasarkan peran simulasi, L01–L08 tabel dinamis, print PDF browser, EVADI ringkasan dan gap, RTL tersimpan. Skor resmi sengaja kosong.
## Batasan
Localhost only. Role selector bukan autentikasi; tidak aman untuk data rahasia/produksi. Format L01–L08 masih rancangan awal, belum disalin dari template resmi; EVADI masih ringkasan data, belum LED/LKPS final. Tidak ada skor resmi, upload file atau multiuser login. Perlu validasi template/rubrik, autentikasi dan deployment sebelum produksi.
