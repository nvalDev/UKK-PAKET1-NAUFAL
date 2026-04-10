<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Kategori;
use App\Models\Alat;
use App\Models\Peminjaman;
use App\Models\Pengembalian;
use App\Models\LogAktivitas;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Buat Kategori
        $kategori1 = Kategori::create(['id_kategori' => 1, 'nama_kategori' => 'Elektronik & Multimedia']);
        $kategori2 = Kategori::create(['id_kategori' => 2, 'nama_kategori' => 'Perkakas Mekanik']);
        $kategori3 = Kategori::create(['id_kategori' => 3, 'nama_kategori' => 'Alat Kebersihan']);

        // 2. Buat User (Sesuai SQL)
        User::create([
            'id_user' => 1,
            'username' => 'admin',
            'email'    => 'admin@demo.com',
            'password' => '$2y$12$9A4PxR8Ld5ia3E24HgTT6O5bw2QYnVyksib.Gr09YRrNyiJwPdxTS', // password
            'role'     => 'admin',
        ]);

        User::create([
            'id_user' => 2,
            'username' => 'petugas',
            'email'    => 'petugas@demo.com',
            'password' => '$2y$12$exKSRmiTumxVyrphIaxl7ejRXa76wg7MMAu5J2spvFT8PcSh10uzK', // password
            'role'     => 'petugas',
        ]);

        $userPeminjam = User::create([
            'id_user' => 3,
            'username' => 'peminjam',
            'email'    => 'peminjam@demo.com',
            'password' => '$2y$12$VRD9pdj0AFYVwu/M7o5aKe7nNIOjjAYjqF2ss6OH6JB9nujBJbY7G', // password
            'role'     => 'peminjam',
        ]);

        $userRudin = User::create([
            'id_user' => 4,
            'username' => 'rudin',
            'email'    => 'rudin@mail.com',
            'password' => '$2y$12$sUNloMJGyClTXf7565hJpum9h7Z4hL2jKvekSE1a.8Flwu777YpFO', // password
            'role'     => 'peminjam',
        ]);

        // 3. Buat Alat (Sesuai SQL)
        $alats = [
            ['id_alat' => 1, 'nama_alat' => 'Proyektor Epson X500', 'deskripsi' => 'Proyektor resolusi tinggi for rapat, 3000 lumens.', 'stok' => 4, 'harga' => 100000, 'gambar' => 'images/1775698180_Proyektor Epson X500.jpg', 'id_kategori' => 1],
            ['id_alat' => 2, 'nama_alat' => 'Kamera DSLR Canon', 'deskripsi' => 'Kamera lengkap dengan lensa kit untuk dokumentasi acara.', 'stok' => 8, 'harga' => 70000, 'gambar' => 'images/1775698381_Kamera DSLR Canon.jpg', 'id_kategori' => 1],
            ['id_alat' => 3, 'nama_alat' => 'Mikrofon Wireless JBL', 'deskripsi' => 'Mikrofon tanpa kabel, frekuensi UHF jernih.', 'stok' => 6, 'harga' => 30000, 'gambar' => 'images/1775698389_Mikrofon Wireless JBL.jpg', 'id_kategori' => 1],
            ['id_alat' => 4, 'nama_alat' => 'Speaker Aktif Polytron', 'deskripsi' => 'Speaker besar untuk outdoor ukuran 12 inch.', 'stok' => 3, 'harga' => 50000, 'gambar' => 'images/1775698401_Speaker Aktif Polytron.jpg', 'id_kategori' => 1],
            ['id_alat' => 5, 'nama_alat' => 'Bor Listrik Makita', 'deskripsi' => 'Bor tangan multifungsi untuk beton dan kayu.', 'stok' => 4, 'harga' => 20000, 'gambar' => 'images/1775698509_bor listrik.jpg', 'id_kategori' => 2],
            ['id_alat' => 6, 'nama_alat' => 'Set Obeng Lengkap (32 pcs)', 'deskripsi' => 'Obeng minus, plus, bintang, set lengkap magnetik.', 'stok' => 8, 'harga' => 50000, 'gambar' => 'images/1775698493_Set Obeng Lengkap.jpg', 'id_kategori' => 2],
            ['id_alat' => 7, 'nama_alat' => 'Tang Kombinasi Tekiro', 'deskripsi' => 'Tang kokoh untuk pengerjaan kabel dan logam.', 'stok' => 10, 'harga' => 5000, 'gambar' => 'images/1775698479_Tang Kombinasi Tekiro.jpg', 'id_kategori' => 2],
            ['id_alat' => 8, 'nama_alat' => 'Gergaji Mesin Kayu', 'deskripsi' => 'Mesin pemotong / circular saw kecepatan tinggi.', 'stok' => 2, 'harga' => 50000, 'gambar' => 'images/1775698452_Gergaji Mesin Kayu.jpg', 'id_kategori' => 2],
            ['id_alat' => 9, 'nama_alat' => 'Mesin Vacuum Cleaner', 'deskripsi' => 'Penyedot debu otomatis 1000 Watt.', 'stok' => 3, 'harga' => 25000, 'gambar' => 'images/1775698435_Mesin Vacuum Cleaner.jpg', 'id_kategori' => 3],
            ['id_alat' => 10, 'nama_alat' => 'Sapu dan Pengki Set', 'deskripsi' => 'Sapu lantai standar dengan serokan pengki.', 'stok' => 15, 'harga' => 10000, 'gambar' => 'images/1775698420_Sapu dan Pengki Set.jpg', 'id_kategori' => 3],
        ];

        foreach ($alats as $alat) {
            Alat::create($alat);
        }

        // 4. Buat Peminjaman (Contoh Representatif dari SQL)
        Peminjaman::create(['id_peminjaman' => 1, 'id_user' => 3, 'id_alat' => 1, 'tanggal_pinjam' => '2026-04-09', 'tanggal_kembali' => '2026-04-12', 'status' => 'ditolak']);
        Peminjaman::create(['id_peminjaman' => 2, 'id_user' => 3, 'id_alat' => 5, 'tanggal_pinjam' => '2026-04-07', 'tanggal_kembali' => '2026-04-11', 'status' => 'dikembalikan']);
        $pinjam3 = Peminjaman::create(['id_peminjaman' => 3, 'id_user' => 3, 'id_alat' => 3, 'tanggal_pinjam' => '2026-03-30', 'tanggal_kembali' => '2026-04-02', 'status' => 'dikembalikan']);
        Peminjaman::create(['id_peminjaman' => 4, 'id_user' => 4, 'id_alat' => 2, 'tanggal_pinjam' => '2026-04-09', 'tanggal_kembali' => '2026-04-12', 'status' => 'dikembalikan']);
        $pinjam5 = Peminjaman::create(['id_peminjaman' => 5, 'id_user' => 4, 'id_alat' => 2, 'tanggal_pinjam' => '2026-04-09', 'tanggal_kembali' => '2026-04-12', 'status' => 'dikembalikan']);
        Peminjaman::create(['id_peminjaman' => 6, 'id_user' => 4, 'id_alat' => 6, 'tanggal_pinjam' => '2026-04-09', 'tanggal_kembali' => '2026-04-10', 'status' => 'pending']);
        $pinjam7 = Peminjaman::create(['id_peminjaman' => 7, 'id_user' => 4, 'id_alat' => 5, 'tanggal_pinjam' => '2026-04-09', 'tanggal_kembali' => '2026-04-10', 'status' => 'dikembalikan']);

        // 5. Buat Pengembalian
        Pengembalian::create(['id_pengembalian' => 1, 'id_peminjaman' => 3, 'tanggal_kembali' => '2026-04-03', 'denda' => 5000]);
        Pengembalian::create(['id_pengembalian' => 2, 'id_peminjaman' => 5, 'tanggal_kembali' => '2026-04-09', 'denda' => 0]);
        Pengembalian::create(['id_pengembalian' => 3, 'id_peminjaman' => 2, 'tanggal_kembali' => '2026-04-09', 'denda' => 0]);
        Pengembalian::create(['id_pengembalian' => 4, 'id_peminjaman' => 7, 'tanggal_kembali' => '2026-04-09', 'denda' => 0]);
        Pengembalian::create(['id_pengembalian' => 5, 'id_peminjaman' => 4, 'tanggal_kembali' => '2026-04-09', 'denda' => 0]);

        // 6. Buat Log Aktivitas (Satu contoh penting dari SQL)
        LogAktivitas::create([
            'id_user'   => 1,
            'deskripsi' => 'Administrator setup database dengan 10 alat realistis',
            'waktu'     => '2026-04-09 01:24:51',
        ]);
    }
}
