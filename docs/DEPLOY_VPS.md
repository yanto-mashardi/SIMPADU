# Uji SIMPADU pada VPS dan domain sendiri

Paket ini menyediakan dua jalur: sumber Sites asli dan distribusi VPS. Jalur VPS memakai Next.js pada Node.js 24, SQLite pada volume persisten, serta autentikasi email/password di reverse proxy. Jalur tersebut tidak membutuhkan Cloudflare D1 atau login ChatGPT. Kode asli Sites tetap berada pada direktori utama; `vps/prepare.mjs` membentuk salinan build di `.vps-build`.

## 1. Prasyarat dan konfigurasi

Siapkan Docker Engine dengan plugin Compose pada VPS, domain/subdomain yang diarahkan ke IP VPS, serta akun administrator yang ditentukan sendiri. Password, hash password dan rahasia proxy tidak disimpan di GitHub.

```bash
git clone https://github.com/yanto-mashardi/SIMPADU.git
cd SIMPADU
cp vps/environment.example .env
chmod 600 .env
```

Buat rahasia proxy dan hash password melalui terminal VPS:

```bash
openssl rand -hex 32
docker run --rm -it caddy:2 caddy hash-password
```

Perintah Caddy meminta password secara interaktif. Salin hasil kedua perintah ke `.env`:

- `SIMPADU_DOMAIN`: domain tanpa `https://` dan tanpa path, misalnya `mutu.example.org`.
- `SIMPADU_ADMIN_EMAIL`: email administrator yang menjadi username login.
- `SIMPADU_ADMIN_NAME`: nama administrator.
- `SIMPADU_PROXY_SECRET`: hasil hex acak 64 karakter.
- `SIMPADU_PASSWORD_HASH`: hash bcrypt. Pertahankan tanda petik tunggal agar karakter `$` literal.

Database pertama kali dibuka akan menerapkan migrasi dan contoh lengkap secara otomatis. Administrator yang dikonfigurasi mendapat peran Kajur. Pengisian contoh hanya berlaku pada basis data operasional kosong. Database yang telah berisi kegiatan tidak ditimpa.

## 2. Pilih reverse proxy sesuai kondisi VPS

### Port 80 dan 443 belum dipakai

Arahkan DNS A ke IP VPS. Jika memakai AAAA, pastikan alamat IPv6 benar-benar menuju server yang sama. Buka akses HTTP/HTTPS untuk penerbitan sertifikat. Jalankan:

```bash
docker compose --profile gateway up -d --build
docker compose --profile gateway logs --tail=100 app gateway
```

Caddy melayani domain dari `.env` dan memperoleh sertifikat HTTPS. Buka `https://DOMAIN_ANDA`, lalu masukkan email administrator dan password yang dibuat tadi. Halaman awal berisi contoh lengkap; Buka data aktual menampilkan data tersimpan di SQLite.

### VPS sudah memakai Nginx atau proxy untuk aplikasi lain

Jalankan aplikasi pada port loopback yang disediakan; pertahankan layanan dan domain lain:

```bash
docker compose up -d --build app
```

Upstream SIMPADU tersedia pada `127.0.0.1:3300`. Tambahkan virtual host HTTPS khusus domain SIMPADU pada Nginx yang sudah ada. `vps/nginx.conf.example` berisi blok `location` untuk ditempatkan pada server HTTPS tersebut. Isi rahasia proxy yang sama dengan `.env` dan siapkan htpasswd dengan username berupa email administrator. Sertifikat/HTTPS dikelola oleh Nginx yang sudah berjalan. Jangan menjalankan profil gateway yang memakai port 80/443 jika port itu masih dipakai layanan lain.

Untuk membuat pengguna htpasswd, gunakan utilitas `htpasswd` pada VPS, misalnya:

```bash
sudo htpasswd -cB /etc/nginx/simpadu.htpasswd admin@example.org
```

Ganti contoh email dengan email administrator. Opsi `-c` dipakai hanya saat membuat file baru; jangan memakainya untuk menambah pengguna pada file yang sudah berisi akun. Uji konfigurasi Nginx sebelum reload. Port 3300 tetap terikat ke loopback, sehingga identitas pengguna hanya diteruskan oleh proxy yang dikendalikan pengelola.

## 3. Pemeriksaan setelah aplikasi berjalan

1. Login melalui HTTPS. Pilih prodi dan periode 2026, Januari-Juni.
2. Periksa 25 catatan kegiatan per prodi dan penugasan umum pada Tugas & tupoksi.
3. Pada Audit alur indikator, contoh lengkap menunjukkan 56/56 kebutuhan dan analisis untuk masing-masing prodi.
4. Buka Laporan eviden dan Arsip evadi untuk membaca hasil kompilasi serta laporan akhir dummy.
5. Pada data aktual, pastikan nama akun, perubahan isian, riwayat versi serta arsip tetap tersimpan setelah container direstart.
6. Uji revisi satu catatan dummy: analisis yang terkait harus meminta tinjauan ulang; arsip yang sudah dibekukan tetap mempertahankan versi awal.

Label dummy tetap dicantumkan pada data simulasi. Tambahkan data nyata sebagai kegiatan baru dan gunakan sumber asli institusi.

## 4. Akun pelaksana dan otorisasi

Gateway pertama disiapkan untuk administrator. Untuk pengguna berikutnya, tambahkan email dan hash password pada gateway (Caddy atau htpasswd Nginx), kemudian daftarkan email yang sama pada Acuan & pengaturan di aplikasi. Tetapkan peran serta lingkup, ubah koordinator pada Cakupan indikator, dan ubah pelaksana umum pada Tugas & tupoksi. Peran umum `contoh.invalid` tidak menjadi akun login.

Aplikasi VPS memeriksa rahasia proxy sebelum mempercayai header identitas. Caddy/Nginx mengganti header identitas, membuang header nama yang berasal dari klien, dan meneruskan pengguna yang telah diautentikasi. Jangan membuka upstream langsung ke internet. Tombol login Sites pada distribusi ini diarahkan kembali ke halaman awal karena login sudah dilakukan gateway. HTTP Basic tidak memiliki alur logout seperti sesi aplikasi; gunakan profil peramban terpisah atau tutup sesi peramban ketika berganti pengguna.

## 5. Data, backup dan pembaruan

Data tersimpan pada volume Docker `simpadu_data`, bukan pada GitHub. Sertifikat Caddy tersimpan pada volume tersendiri. Untuk backup yang konsisten, hentikan penulisan aplikasi sementara:

```bash
docker compose stop app
docker compose run --rm --no-deps --user root --entrypoint sh app -c 'tar -C /data -czf - .' > simpadu-data-backup.tar.gz
docker compose up -d app
```

Simpan backup di lokasi berbeda dari VPS. Jangan menghapus volume ketika ingin mempertahankan transaksi. Migrasi dicatat beserta checksum; perubahan file migrasi yang sudah diterapkan memerlukan penanganan migrasi tersendiri.

Untuk memperbarui kode:

```bash
git pull --ff-only
docker compose --profile gateway up -d --build
```

Pada instalasi dengan Nginx, gunakan `docker compose up -d --build app`. Pertahankan `.env` dan volume yang sama. Perubahan nama domain setelah ada data memerlukan pemeriksaan ulang tautan sumber dummy yang telah tersimpan; tidak mengubah sumber institusi secara otomatis.

## 6. Pengujian pengembang

```bash
npm ci
node tests/semester.mjs
node tests/accreditation.mjs
node tests/workspace.mjs
node tests/dummy.mjs
node vps/test.mjs
node vps/prepare.mjs
cd .vps-build
npm ci
NEXT_TELEMETRY_DISABLED=1 node node_modules/next/dist/bin/next build --webpack
```

`vps/http-test.mjs` menguji API HTTP dari build standalone, termasuk penolakan header identitas tanpa rahasia, pembatasan peran/lingkup, penyimpanan, konflik versi, kompilasi dan arsip. Jalankan dari direktori utama setelah build tersedia.

Build standalone dan API diuji pada lingkungan pengembangan. Instalasi Docker, DNS, sertifikat serta konektivitas pada VPS tujuan harus diverifikasi saat penerapan; tidak ada perubahan VPS/domain yang dilakukan melalui push kode ini.

Referensi teknis: [Next.js self-hosting](https://nextjs.org/docs/app/guides/self-hosting), [Node.js SQLite](https://nodejs.org/api/sqlite.html), [Caddy basic_auth](https://caddyserver.com/docs/caddyfile/directives/basic_auth), dan [reverse_proxy](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy).


## Pembaruan login dan dasbor peran

Rute `/login` menampilkan identitas dan peran yang terdaftar. `/dashboard` membuka ruang kerja aktual secara langsung. Mode contoh tersedia pada `/demo`. Dosen dan Kalab melihat tugas akun masing-masing; Kaprodi menelaah prodi; Kajur melihat ringkasan dua prodi dan pengaturan akun.

Di Sites, autentikasi menggunakan ChatGPT dan email admin utama ditetapkan melalui secret `SIMPADU_ADMIN_EMAIL`. Pengunjung terautentikasi yang belum terdaftar tidak memperoleh akses data institusi. Aktivasi admin dibatasi ke email yang dikonfigurasi.

Distribusi VPS masih memakai gateway Basic Auth yang dikonfigurasi pada Caddyfile. Konfigurasi bawaan gateway menyediakan satu identitas admin. Login beberapa pelaksana pada VPS memerlukan penyedia identitas/gateway per pengguna yang mengirim identitas tervalidasi; menambahkan anggota di aplikasi belum membuat kata sandi gateway. Tombol keluar pada distribusi ini tidak menghapus kredensial Basic Auth yang disimpan browser.

Sebelum sinkronisasi GitHub, versi ini dibangun dan diterbitkan pada Sites. Pengujian lintas peran menggunakan simulasi data dummy dan pengujian API; uji masuk beberapa akun nyata perlu akses situs bagi akun terkait.
