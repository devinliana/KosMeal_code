# KosMeal

KosMeal merupakan aplikasi berbasis web yang membantu pengguna mengelola kebutuhan makan sehari-hari, mulai dari pencatatan menu makanan, penyusunan jadwal makan, hingga pengaturan anggaran mingguan.

## Fitur

- **Registrasi dan Login** : Pengguna dapat membuat akun dan masuk ke aplikasi.
- **Pengelolaan Menu** : Menambahkan, melihat, mengubah, dan menghapus menu makanan.
- **Jadwal Makan** : Mengatur menu makanan berdasarkan tanggal dan waktu makan.
- **Anggaran Mingguan** : Mengatur anggaran serta memantau perkiraan biaya makan.
- **Dashboard** : Menampilkan ringkasan menu, jadwal makan, dan anggaran pengguna.

## Teknologi yang Digunakan

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- Express Session
- bcryptjs
- JSON sebagai penyimpanan data

## Cara Menjalankan Aplikasi

1. Gunakan Node.js 24 dan npm. Versi mayor Node juga tercatat pada `.nvmrc`.
2. Clone repository ini:

   ```bash
   git clone https://github.com/devinliana/KosMeal_code.git
   ```

3. Masuk ke folder project:

   ```bash
   cd KosMeal_code
   ```

4. Instal dependency sesuai versi terkunci:

   ```bash
   npm ci
   ```

5. Siapkan font frontend dan konfigurasi development:

   ```bash
   npm run build
   npm run setup
   ```

6. Jalankan frontend dan backend dalam satu aplikasi:

   ```bash
   npm run dev
   ```

7. Buka browser dan akses:

   ```text
   http://localhost:3000
   ```

## Penyimpanan Data

Data aplikasi disimpan secara lokal menggunakan file JSON. File database dibuat di folder `data` ketika aplikasi pertama kali membutuhkan penyimpanan data.

## Tiga Prinsip untuk Tugas 13

### Codebase

Frontend pada `public/` dan backend pada `server.js` berasal dari satu repository Git. Konfigurasi development tidak memerlukan salinan kode aplikasi yang terpisah. Repository sumber: https://github.com/devinliana/KosMeal_code.

### Dependencies

Semua paket eksternal dicatat dengan versi pasti pada `package.json`. `package-lock.json` mengunci dependensi langsung dan turunannya, sedangkan `npm ci` memasangnya pada `node_modules` milik proyek. Dependensi frontend berupa font Poppins dicatat melalui `@fontsource/poppins`. Perintah `npm run build` menyalin empat bobot font beserta lisensinya ke `public/fonts`, sehingga halaman aplikasi dan profil memakai font lokal yang sama.

### Development Configuration

`config.js` membaca `NODE_ENV`, `HOST`, `PORT`, `DATA_FILE`, `SESSION_SECRET`, dan `TRUST_PROXY` dari environment. `npm run setup` membuat `.env` lokal berdasarkan `.env.example` dan menghasilkan kunci sesi acak. `npm run dev` memuatnya menggunakan dukungan env-file bawaan Node.js. Script setup mempertahankan `.env` yang sudah ada.

`.env.example` boleh masuk Git karena tidak berisi kunci sesi asli. `.env`, `node_modules`, dan data pengguna diabaikan oleh Git. Frontend menggunakan URL API relatif, sehingga tidak menyimpan alamat server development secara tetap di kode browser.

| Variabel | Fungsi | Contoh development |
| --- | --- | --- |
| NODE_ENV | Mode aplikasi | development |
| HOST | Alamat antarmuka server | 127.0.0.1 |
| PORT | Port server HTTP | 3000 |
| DATA_FILE | Lokasi file data | ./data/db.json |
| SESSION_SECRET | Kunci penandatangan sesi | Dibuat acak oleh npm run setup |
| TRUST_PROXY | Mempercayai satu reverse proxy di depan server | false |

## Pengujian

```bash
npm test
```

Pengujian memeriksa penolakan kunci sesi kosong, validasi konfigurasi, setup yang tidak menimpa konfigurasi lama, pemuatan aset frontend, registrasi, login, dan penyimpanan pada lokasi data yang diatur lewat environment.

## Menjalankan dengan Environment dari Hosting

Jalankan `npm ci` dan `npm run build`, isi variabel environment pada layanan hosting, lalu gunakan `npm start`. `npm start` membaca environment proses dan tidak memuat `.env` secara otomatis. Mode production memakai cookie sesi HTTPS. Atur `TRUST_PROXY=true` hanya bila server berada di belakang satu reverse proxy tepercaya.

Untuk deployment frontend statis dari folder `public`, sertakan juga hasil build pada `public/fonts`. Deployment statis tersebut hanya menjalankan frontend, sedangkan backend Node.js harus dijalankan pada layanan yang mendukung server.

Penyimpanan JSON lokal dan penyimpanan sesi bawaan masih digunakan untuk prototipe satu proses. Penerapan tugas ini mencakup tiga prinsip yang diminta dan belum mengubahnya menjadi sistem produksi yang mendukung banyak proses.
