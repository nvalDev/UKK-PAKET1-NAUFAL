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
        // 1. Buat User Akses
        $admin = User::create([
            'username' => 'admin',
            'email'    => 'admin@demo.com',
            'password' => Hash::make('password'),
            'role'     => 'admin',
        ]);

        $petugas = User::create([
            'username' => 'petugas',
            'email'    => 'petugas@demo.com',
            'password' => Hash::make('password'),
            'role'     => 'petugas',
        ]);

        $peminjam = User::create([
            'username' => 'peminjam',
            'email'    => 'peminjam@demo.com',
            'password' => Hash::make('password'),
            'role'     => 'peminjam',
        ]);

        // 2. Buat Kategori Realistis
        $kategoriElektronik = Kategori::create(['nama_kategori' => 'Elektronik & Multimedia']);
        $kategoriMekanik = Kategori::create(['nama_kategori' => 'Perkakas Mekanik']);
        $kategoriKebersihan = Kategori::create(['nama_kategori' => 'Alat Kebersihan']);

        // 3. Buat Persis 10 Alat Asli Berdasarkan Kategori
        $alats = [
            ['nama_alat' => 'Proyektor Epson X500', 'deskripsi' => 'Proyektor resolusi tinggi untuk rapat, 3000 lumens.', 'stok' => 4, 'id_kategori' => $kategoriElektronik->id_kategori],
            ['nama_alat' => 'Kamera DSLR Canon', 'deskripsi' => 'Kamera lengkap dengan lensa kit untuk dokumentasi acara.', 'stok' => 2, 'id_kategori' => $kategoriElektronik->id_kategori],
            ['nama_alat' => 'Mikrofon Wireless JBL', 'deskripsi' => 'Mikrofon tanpa kabel, frekuensi UHF jernih.', 'stok' => 6, 'id_kategori' => $kategoriElektronik->id_kategori],
            ['nama_alat' => 'Speaker Aktif Polytron', 'deskripsi' => 'Speaker besar untuk outdoor ukuran 12 inch.', 'stok' => 3, 'id_kategori' => $kategoriElektronik->id_kategori],
            
            ['nama_alat' => 'Bor Listrik Makita', 'deskripsi' => 'Bor tangan multifungsi untuk beton dan kayu.', 'stok' => 3, 'id_kategori' => $kategoriMekanik->id_kategori],
            ['nama_alat' => 'Set Obeng Lengkap (32 pcs)', 'deskripsi' => 'Obeng minus, plus, bintang, set lengkap magnetik.', 'stok' => 8, 'id_kategori' => $kategoriMekanik->id_kategori],
            ['nama_alat' => 'Tang Kombinasi Tekiro', 'deskripsi' => 'Tang kokoh untuk pengerjaan kabel dan logam.', 'stok' => 10, 'id_kategori' => $kategoriMekanik->id_kategori],
            ['nama_alat' => 'Gergaji Mesin Kayu', 'deskripsi' => 'Mesin pemotong / circular saw kecepatan tinggi.', 'stok' => 2, 'id_kategori' => $kategoriMekanik->id_kategori],

            ['nama_alat' => 'Mesin Vacuum Cleaner', 'deskripsi' => 'Penyedot debu otomatis 1000 Watt.', 'stok' => 3, 'id_kategori' => $kategoriKebersihan->id_kategori],
            ['nama_alat' => 'Sapu dan Pengki Set', 'deskripsi' => 'Sapu lantai standar dengan serokan pengki.', 'stok' => 15, 'id_kategori' => $kategoriKebersihan->id_kategori],
        ];

        $alatEntities = [];
        foreach ($alats as $alat) {
            $alatEntities[] = Alat::create($alat);
        }

        // 4. Buat Beberapa Transaksi Peminjaman Logis
        $peminjamanPending = Peminjaman::create([
            'id_user'         => $peminjam->id_user,
            'id_alat'         => $alatEntities[0]->id_alat,
            'tanggal_pinjam'  => Carbon::now()->format('Y-m-d'),
            'tanggal_kembali' => Carbon::now()->addDays(3)->format('Y-m-d'),
            'status'          => 'pending',
        ]);

        $peminjamanDisetujui = Peminjaman::create([
            'id_user'         => $peminjam->id_user,
            'id_alat'         => $alatEntities[4]->id_alat,
            'tanggal_pinjam'  => Carbon::now()->subDays(2)->format('Y-m-d'),
            'tanggal_kembali' => Carbon::now()->addDays(2)->format('Y-m-d'),
            'status'          => 'disetujui',
        ]);

        $peminjamanSelesai = Peminjaman::create([
            'id_user'         => $peminjam->id_user,
            'id_alat'         => $alatEntities[2]->id_alat,
            'tanggal_pinjam'  => Carbon::now()->subDays(10)->format('Y-m-d'),
            'tanggal_kembali' => Carbon::now()->subDays(7)->format('Y-m-d'),
            'status'          => 'dikembalikan',
        ]);

        Pengembalian::create([
            'id_peminjaman'  => $peminjamanSelesai->id_peminjaman,
            'tanggal_kembali' => Carbon::now()->subDays(6)->format('Y-m-d'),
            'denda'          => 5000,
        ]);

        // 5. Buat Log Aktivitas
        LogAktivitas::create([
            'id_user'   => $admin->id_user,
            'deskripsi' => 'Administrator setup database dengan 10 alat realistis',
            'waktu'     => now(),
        ]);
    }
}
