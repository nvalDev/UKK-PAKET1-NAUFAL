# Dokumentasi Sistem Peminjaman Alat (PakaiAja) - Uji Kompetensi Keahlian
Dokumentasi ini menjelaskan secara rinci fungsionalitas, logika, prosedur, serta alur Sistem Peminjaman secara komprehensif, ditinjau dari Controller *(Backend & Frontend)*.

---

## 1. Modul Autentikasi (`AuthController`)
Modul ini menangani izin akses (Session/Cookie) maupun aktivitas pelacakan log masuk dan keluar aplikasi pengguna.

### a. Method: `login()` & `logout()`
*   **Proses:** Mengotentikasi kredensial pengguna, menerbitkan/mencabut sesi, dan secara otomatis merekam setiap manuver (Login/Logout) ke dalam entitas **Modul Log Aktivitas Pelacakan**.

---

## 2. Modul Manajemen Hak Akses User
Memiliki sistem Role-Based Access Control (RBAC) yang sangat ketat yang membedakan 3 entitas profil:
*   **Administrator**: Tingkat tertinggi. Mengelola seluruh master data pengguna, master alat (inventori), namun **TIDAK memiliki otorisasi** untuk memproses peminjaman dan pengembalian (Mencegah konflik kepentingan). Admin memiliki akses eksklusif memantau **Log Aktivitas** per-detik.
*   **Petugas**: Aktor Lapangan. Mengelola master alat (inventori), menyetujui/menolak pengajuan pinjaman, memproses pengembalian, dan menyetak bukti riwayat laporan transaksi barang logistik.
*   **Peminjam (Siswa)**: Aktor Pengguna. Dapat menelusuri katalog antarmuka gambar, berinteraksi dengan **AI Chatbot**, dan memantau status transaksinya berjalan.

---

## 3. Modul Katalog Alat & Kategori (`AlatController`)
Modul kontrol persediaan inventori gudang yang komprehensif.

### a. Upload dan Parsing Gambar
*   **Proses:** Controller menerima enkapsulasi berkas *Multipart Form-Data*. Laravel mengunduh/memindahkan data gambar mentah dari *Client* menuju lumbung memori `/public/images/`. Database akan disuntik URL/Path tersebut sehingga antarmuka Frontend Peminjam berhasil melakukan _Render Image_ produk secara Dinamis seolah Toko Daring.

### b. Fitur Valuasi Harga / Penetapan Denda Per-Hari
*   **Proses:** Mengamankan input `harga` yang bersifat fleksibel. Fitur "Harga" ini berfungsi mematok tarif pinjaman atau denda tunggal yang disesuaikan secara unik untuk setiap barang berbeda. Hal ini memastikan hukuman kehilangan proyektor akan lebih tinggi (misal: denda Rp 50.000/hari) ketimbang telat mengembalikan Sapu (Rp 1.000/hari).

---

## 4. Modul Peminjaman (Transaksi Barang Fisik)
Fungsi vital siklus perpindahan aset (Booking).

### a. Method: `store()` (Fungsi Mengajukan)
*   **Proses:** Peminjam mengirim parameter target hari. Backend menguji jika `$alat->stok < 1`, langsung terjadi interupsi HTTP 422 *(Insufficient Resource)* bertajuk stok habis. Request terekam di dalam status `'pending'`.

### b. Menyetujui dan Menolak Peminjaman (Khusus Petugas)
*   **Proses:** 
    1. Mengamankan alur, `admin` diblokir melakukan *patch*. Hanya token petugas lapangan yang menelan prosedur.
    2. Jika diterima (*Approve*), sistem melakukan *Decrement* menguras stok persediaan riil secara matematis (`$alat->decrement('stok')`), lalu menyegel transaksi ke dalam bingkai `'disetujui'`.

---

## 5. Modul Pengembalian & Perhitungan Kalkulasi Algoritma Dinamis
Memproses perhitungan logis matematis keterlambatan dan serah terima pengembalian aset.

### a. Penghitungan Titik Denda (Denda Akumulatif Cerdas)
*   **Proses:**
    1. Ketika Petugas memencet tombol "Proses Kembali", Controller memeriksa stempel waktu hari tersebut `now()` dikurangi dengan Target Jatuh Tempo `tanggal_kembali` milik peminjam.
    2. Apabila teridentifikasi Telat, parameter yang dihitung BUKAN LAGI HUKUMAN STATIS!
    3. Backend **Mengambil Dinamis Nilai `Harga` Denda milik Sang Alat** (contoh: Bor Listrik Rp 300.000/hari).
    4. Menyusun Formula Final: **(Jumlah Hari Keterlambatan) × (Harga Denda Alat Tersebut) = Nilai Total Denda**.

### b. Restorasi Persediaan (Reverse Logistics)
*   **Proses:** Sistem meluncurkan operator `increment` mendedikasikan penambahan stok aktual sebesar `+1` sebagai bentuk bahwa wujud barang asli telah dipulangkan ke sarang penyimpanan gudang inventori.

---

## 6. Integrasi Teknologi *Smart Bot Frontend* (PakaiaJa AI Bot)
*   **Mekanisme NLP Berbasis Regular Expression (REGEX):** Melibatkan integrasi Kecerdasan Buatan lokal (Bot). Seluruh susunan kata yang diinput (`stok`, `berapa`, `halo`, `gimana pinjem`) disedot ke dalam Modul Asisten AI. 
*   **Smart Fuzzy Keyword Filtering:** Saat peminjam menanyakan ketersediaan produk (cth: "Kak bor listrik harganya berapa/stok gimana msh ada?"), bot menjalankan regex _Punctuation Stripper_ dan membuang partikel *Stop-Words* tak berarti ("kak", "msh", "ada", "?"). Sisa kata benda (bor) langsung direlasikan terhadap *Database State* katalog. Lalu menyemburkan format ketersediaan secara ramah dan akurat!

*(Diresmikan dan Dibangun oleh Kecerdasan Agentic Google - Sistem tersusun siap menghadapi Uji Kompetensi Keahlian)*
