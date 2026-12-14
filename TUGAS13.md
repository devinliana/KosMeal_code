# Bukti Implementasi Nomor 4

Repository sumber: https://github.com/devinliana/KosMeal_code

Kode ini disiapkan dari branch `main` pada commit `43d7228d7d577655270dfdd4521de96a906075f7`.

| Prinsip | Implementasi | Berkas bukti |
| --- | --- | --- |
| Codebase | Satu repository untuk frontend dan backend KosMeal | public/, server.js, README.md |
| Dependencies | Deklarasi paket dan versi pasti, lockfile, instalasi lokal dengan npm ci | package.json, package-lock.json, .npmrc, scripts/build-assets.js |
| Development Configuration | Pengaturan melalui environment dengan contoh tanpa rahasia dan setup kunci acak | config.js, .env.example, scripts/setup-dev.js, .gitignore |

## Memasukkan Perubahan ke GitHub

Perubahan di dalam paket ini belum diunggah ke repository GitHub. Unggah berkas hasil perubahan ke repository yang sama dan commit setelah diperiksa. Jangan mengunggah `.env`, `node_modules`, atau data pengguna.

Melalui halaman repository GitHub, pilih Add file lalu Upload files. Seret seluruh isi folder kode dari paket ini, termasuk folder public, scripts, dan test. Berkas dengan nama sama akan diperbarui. Jika Windows tidak menampilkan berkas bertitik, tampilkan hidden items agar `.env.example`, `.gitignore`, `.nvmrc`, dan `.npmrc` ikut dipilih. Periksa berkas pada halaman konfirmasi lalu simpan commit dengan pesan `Apply three Twelve-Factor principles for Tugas 13`.

Setelah commit selesai, URL GitHub tersebut menjadi bukti kode terbaru. ZIP yang dikumpulkan dapat memakai paket ini atau unduhan repository sesudah commit tersebut.

## Menjalankan untuk Pemeriksaan

```bash
npm ci
npm run build
npm run setup
npm run dev
```

Buka http://127.0.0.1:3000 dan http://127.0.0.1:3000/profil.html. Untuk menguji perubahan konfigurasi, ubah PORT pada `.env`, hentikan server, lalu jalankan kembali `npm run dev` dan buka port baru.

Jalankan `npm test` untuk memeriksa konfigurasi dan alur aplikasi. Tanda tangan dan pernyataan kontribusi pada lembar tugas diisi sendiri oleh anggota yang benar-benar berkontribusi.
