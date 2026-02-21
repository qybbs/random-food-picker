# Random Food Picker App - Project Plan

## Tinjauan Proyek
Aplikasi mobile "Random Food Picker" dirancang untuk menyelesaikan masalah umum: kebingungan saat memutuskan ingin makan apa. Aplikasi ini akan memilihkan makanan atau tempat makan secara acak untuk pengguna.

## Pilihan Teknologi (Tech Stack)
- **Framework**: React Native
- **Toolchain**: Expo
- **Bahasa**: JavaScript / TypeScript

## Fitur Minimum (MVP - Minimum Viable Product)
Fokus rilis pertama adalah fungsionalitas inti:
1. **Daftar Makanan Manual**: Pengguna dapat menambahkan, mengedit, dan menghapus daftar makanan atau restoran favorit mereka secara manual (misal: Nasi Goreng, Mie Ayam, Burger).
2. **Tombol "Pilih Acak"**: Sebuah aksi (tombol besar) yang memicu pemilihan acak dari daftar yang telah dibuat.
3. **Hasil Pemilihan**: Tampilan yang menarik untuk menunjukkan hasil makanan yang terpilih.

## Rencana Fitur Masa Depan (Versi Selanjutnya)
Fitur-fitur ini akan ditambahkan setelah MVP stabil:
- **Lokasi Terdekat**: Integrasi dengan layanan peta (Google Maps/Yelp) untuk mencari restoran terdekat dan mengacak pilihan dari hasil pencarian tersebut.
- **Kategori Makanan**: Mengelompokkan makanan berdasarkan kategori (Berkuah, Pedas, Cepat Saji) dan mengacak pilihan hanya dalam kategori yang dipilih.
- **Roda Putar (Roulette Wheel)**: Animasi UI interaktif berbentuk roda keberuntungan yang bisa diputar oleh pengguna untuk pengalaman yang lebih gamified.
- **Riwayat Pilihan**: Menyimpan riwayat makanan apa saja yang sudah dipilih sebelumnya.

## Struktur Rencana Pengembangan
1. **Fase Inisiasi**: Setup proyek React Native (Expo).
2. **Fase Pengembangan UI**: Membuat antarmuka pengguna untuk daftar makanan dan layar pengacakan.
3. **Fase Logika**: Mengimplementasikan state management (menyimpan daftar makanan secara lokal) dan algoritma pengacakan.
4. **Fase Penyempurnaan**: Menambahkan animasi dasar dan memastikan aplikasi berjalan mulus.
