# LAPORIN — Platform Pelaporan Masalah Fasilitas Umum

**LAPORIN** adalah aplikasi web prototype simulasi pelaporan masalah fasilitas umum yang memungkinkan pengguna membuat laporan kerusakan fasilitas, mengunggah foto bukti, serta memantau perkembangan status penanganannya secara interaktif.

> **Catatan Penting (Prototype Frontend):**
> Aplikasi ini merupakan simulasi sisi klien (*frontend prototype*) yang menyimpan seluruh data di penyimpanan lokal browser (`LocalStorage`). Laporan yang dibuat **tidak dikirimkan** ke server eksternal maupun instansi pemerintah terkait.

---

## 1. Teknologi yang Digunakan

Website ini dibangun secara murni menggunakan teknologi web dasar tanpa framework JavaScript, tanpa framework CSS, tanpa TypeScript, dan tanpa backend:

- **HTML5** (`index.html`): Struktur semantik aplikasi, navigasi sidebar, header, seluruh tampilan halaman (*Single Page Application*), modal konfirmasi, lightbox gambar, dan kontainer notifikasi toast.
- **CSS3** (`style.css`): Sistem desain responsif menggunakan *CSS Custom Properties*, Flexbox, CSS Grid, tabel/kartu adaptif, lencana status (*status badge*), dan dukungan aksesibilitas (`:focus-visible`, `prefers-reduced-motion`).
- **Vanilla JavaScript** (`script.js`): Manajemen state aplikasi, navigasi SPA tanpa *reload*, validasi formulir, kompresi foto bukti via HTML5 Canvas ke Base64, grafik statistik dinamis, serta penyimpanan dan sinkronisasi data ke `LocalStorage`.
- **Vite** (`vite.config.ts`, `package.json`): Digunakan sebagai *dev server* lokal dan *bundler* statis untuk menyajikan serta menyalin aset gambar demo saat build.

### Skema Warna Desain

| Elemen | Kode Warna |
| --- | --- |
| Primary | `#2563EB` |
| Background | `#F8FAFC` |
| White / Surface | `#FFFFFF` |
| Text | `#1E293B` |
| Secondary | `#64748B` |
| Success | `#16A34A` |
| Warning | `#F59E0B` |
| Danger | `#DC2626` |

---

## 2. Struktur File Proyek

```text
/
├── index.html          # Kerangka utama HTML5 dan seluruh view aplikasi
├── style.css           # Stylesheet CSS3 (layout, tema warna, komponen, responsif)
├── script.js           # Logika aplikasi Vanilla JS, CRUD, grafik, dan LocalStorage
├── metadata.json       # Metadata nama dan deskripsi aplikasi
├── package.json        # Konfigurasi skrip dev/build Vite
├── vite.config.ts      # Konfigurasi Vite dan penyalinan aset ke dist/
├── .nojekyll           # Menonaktifkan pemrosesan Jekyll di GitHub Pages
├── README.md           # Dokumentasi pembuatan dan fitur aplikasi
└── src/
    └── assets/
        └── images/     # Aset foto dokumentasi untuk 4 laporan demo awal
```

---

## 3. Proses Pembuatan Website dari Awal

Website LAPORIN dirancang dan disusun melalui tahapan berikut:

1. **Perancangan Arsitektur & Penyimpanan Lokal (`LocalStorage`)**
   - Menentukan struktur objek laporan yang mencakup `id`, `title`, `category`, `description`, `location`, `photo`, `createdAt`, `status`, `reporterName`, `adminNote`, dan array `history` untuk melacak riwayat perubahan status.
   - Menyiapkan 5 kunci penyimpanan lokal:
     - `laporin_reports_v1`: Daftar seluruh laporan.
     - `laporin_seeded_v1`: Penanda bahwa data contoh awal sudah pernah dibuat (bernilai `'true'` agar data contoh tidak muncul kembali bila dihapus pengguna).
     - `laporin_profile_v1`: Profil pengguna demo (nama, email, wilayah, status sesi).
     - `laporin_admin_session_v1`: Status sesi login demo admin.
     - `laporin_theme_v1`: Preferensi tema tampilan (`light` atau `dark`).

2. **Penyusunan Kerangka Semantik (`index.html`)**
   - Membangun tata letak *workspace* dengan sidebar navigasi tetap di sisi kiri (berubah menjadi *slide-out drawer* di layar tablet/smartphone), header atas dengan judul halaman aktif dan profil pengguna, serta area `<main>` yang menampung 7 tampilan halaman secara dinamis tanpa memuat ulang browser.
   - Menambahkan modal konfirmasi kustom (`#confirm-modal`), *lightbox* pratinjau foto (`#lightbox-modal`), dan area toast (`#toast-container`) untuk menggantikan dialog bawaan browser.

3. **Penerapan Sistem Desain CSS3 (`style.css`)**
   - Mendefinisikan variabel CSS pada `:root` sesuai palet warna utama.
   - Merancang komponen kartu KPI, tabel data responsif, tampilan kartu grid, zona unggah foto *drag-and-drop*, lini masa riwayat status (*timeline*), serta *media queries* pada breakpoint `1180px`, `1024px`, dan `680px`.

4. **Implementasi Logika Interaktif (`script.js`)**
   - **Routing SPA**: Berpindah antar menu (`Dashboard`, `Buat Laporan`, `Daftar Laporan`, `Detail Laporan`, `Statistik`, `Panel Admin`, `Pengaturan`) melalui atribut `data-route` dan `data-nav`.
   - **Data Demo Sekali Pakai**: Mengisi 4 laporan contoh saat aplikasi dibuka pertama kali (`!localStorage.getItem('laporin_seeded_v1')`).
   - **Penanganan Foto Bukti**: Memvalidasi format (`JPG`, `PNG`, `WEBP`) serta batas ukuran maksimal 2 MB, lalu mengompresi gambar menggunakan `<canvas>` sebelum disimpan sebagai Base64 agar kapasitas `LocalStorage` tetap aman.
   - **Keamanan Konten**: Menjalankan sanitasi teks dengan fungsi `escapeHtml()` sebelum merender input pengguna ke DOM.

---

## 4. Penjelasan Fitur-Fitur Utama

### A. Dashboard
- Menampilkan 4 kartu ringkasan statistik: **Total Laporan**, **Laporan Baru** (*Menunggu*), **Sedang Diproses** (*Diverifikasi* & *Sedang Diproses*), dan **Laporan Selesai**.
- Menampilkan **Grafik Statistik Laporan per Kategori** dan **Proporsi Status Penanganan**.
- Menyajikan **Daftar Laporan Terbaru** (maksimal 5 laporan terakhir) yang dapat diklik langsung untuk membuka halaman detail.

### B. Buat Laporan
- Menyediakan formulir pembuatan laporan baru dengan validasi pada setiap kolom:
  - **Judul Laporan** (wajib, minimal 5 karakter).
  - **Kategori Masalah**: *Jalan Rusak*, *Lampu Jalan Mati*, *Sampah Menumpuk*, *Drainase Tersumbat*, *Fasilitas Umum Rusak*, dan *Lainnya*.
  - **Tanggal Laporan Otomatis**: Terisi otomatis sesuai waktu perangkat saat laporan dibuat.
  - **Lokasi Kejadian** (wajib, minimal 4 karakter).
  - **Deskripsi Masalah** (wajib, minimal 15 karakter dengan penghitung karakter hingga 1000 karakter).
  - **Upload Foto Bukti** (opsional, mendukung klik maupun *drag-and-drop*, pratinjau instan, dan tombol hapus foto).
- Setiap laporan baru otomatis mendapat ID berurutan (format `LPR-YYYY-XXXX`), berstatus awal **Menunggu**, dan mencatat entri pertama pada riwayat status.

### C. Daftar Laporan
- Menampilkan seluruh laporan lengkap dengan ID, judul, kategori, lokasi, tanggal, dan badge status.
- Mendukung **mode tampilan Tabel dan Kartu** (*segmented control*).
- Dilengkapi fitur **pencarian kata kunci** (mencakup ID, judul, lokasi, dan deskripsi), **filter kategori**, **filter status**, serta **pengurutan berdasarkan tanggal** (*Terbaru* / *Terlama*).
- Menampilkan status kosong (*empty state*) yang informatif beserta tombol cepat untuk mereset filter atau membuat laporan baru.

### D. Detail Laporan
- Terbuka saat pengguna mengklik baris tabel atau kartu laporan dari Dashboard, Daftar Laporan, maupun Panel Admin.
- Menampilkan informasi lengkap laporan: ID, kategori, tanggal dibuat, nama pelapor, foto bukti (dapat diklik untuk diperbesar melalui *lightbox*), lokasi kejadian, deskripsi lengkap, catatan tindak lanjut admin, dan **Riwayat Perubahan Status** secara kronologis.

### E. Status Laporan
Setiap laporan memiliki 4 status dengan warna badge yang berbeda:
- **Menunggu** (Kuning/Amber) — Laporan baru tercatat dan menunggu pemeriksaan.
- **Diverifikasi** (Biru) — Laporan telah diperiksa dan dikonfirmasi.
- **Sedang Diproses** (Indigo) — Tindak lanjut penanganan sedang berlangsung.
- **Selesai** (Hijau) — Penanganan masalah telah diselesaikan.

### F. Statistik & Analisis
- Halaman khusus untuk menganalisis data pelaporan secara menyeluruh:
  - Kartu metrik: Total Laporan, Tingkat Penyelesaian (%), Laporan Aktif, dan Kategori Terbanyak.
  - Grafik batang distribusi laporan per kategori.
  - Grafik donat SVG distribusi status laporan lengkap dengan persentase.
  - Grafik tren laporan masuk per tanggal.
  - Daftar ringkasan lokasi yang paling baru dilaporkan.

### G. Panel Admin (Dengan Login Demo)
- Dilindungi layar **Login Demo Admin**:
  - **Username:** `admin`
  - **Kata Sandi:** `admin123`
  - Tersedia tombol **Isi Kredensial Demo** untuk mempermudah pengujian.
- Setelah masuk, admin dapat:
  - Mencari dan menyaring seluruh laporan berdasarkan status.
  - Mengubah status laporan (`Menunggu`, `Diverifikasi`, `Sedang Diproses`, `Selesai`).
  - Menambahkan atau memperbarui **catatan tindak lanjut** (otomatis tercatat di riwayat status laporan).
  - Melihat detail laporan.
  - Menghapus laporan melalui **modal konfirmasi** agar terhindar dari penghapusan tidak sengaja.
  - Keluar dari sesi admin melalui tombol **Keluar Admin**.

### H. Pengaturan & Mode Gelap / Terang
- Memungkinkan pengguna memperbarui **Nama Pengguna**, **Email Kontak** (opsional), dan **Wilayah / Kelurahan** dengan pratinjau avatar inisial secara langsung.
- Menyediakan pilihan **Mode Terang** dan **Mode Gelap** (juga dapat diakses langsung melalui tombol ikon di header kanan atas) yang tersimpan otomatis di `LocalStorage`.
- Menyediakan informasi status sesi pengguna maupun admin, serta tombol **Logout Demo** untuk mengakhiri sesi demo tanpa menghapus data laporan yang sudah tersimpan.

---

## 5. Data Demo Awal

Saat pertama kali dibuka, aplikasi otomatis mengisi 4 laporan contoh:
1. `LPR-2026-0001` — *Jalan berlubang di area permukiman* (Status: **Sedang Diproses**)
2. `LPR-2026-0002` — *Lampu jalan tidak menyala* (Status: **Diverifikasi**)
3. `LPR-2026-0003` — *Sampah menumpuk di pinggir jalan* (Status: **Menunggu**)
4. `LPR-2026-0004` — *Saluran drainase tersumbat* (Status: **Selesai**)

Sesuai ketentuan, data contoh ini hanya diinisialisasi satu kali. Jika pengguna menghapusnya dari Panel Admin, data tersebut tidak akan dimuat ulang ketika halaman di-refresh.

---

## 6. Cara Menjalankan & Deploy ke GitHub Pages

### Menjalankan Secara Lokal
1. Pastikan Node.js sudah terpasang (jika menjalankan melalui Vite dev server), lalu jalankan:
   ```bash
   npm install
   npm run dev
   ```
2. Buka browser ke alamat `http://localhost:3000`.
3. Untuk membuat versi produksi statis ke folder `dist/`:
   ```bash
   npm run build
   ```

### Deploy ke GitHub Pages
Karena proyek ini menggunakan HTML5, CSS3, Vanilla JavaScript, serta path relatif (`./`), aplikasi dapat langsung di-deploy dari root repository:
1. Push seluruh file proyek ke repository GitHub Anda (`main` branch).
2. Buka tab **Settings** → **Pages** pada repository GitHub.
3. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu beberapa saat hingga tautan GitHub Pages aktif dan dapat diakses.

