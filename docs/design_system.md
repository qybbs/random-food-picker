# Design System: Terserah App

Dokumen ini menjadi acuan utama untuk pengembangan antarmuka (UI) dan pengalaman pengguna (UX) untuk aplikasi "Terserah".

## 1. Filosofi Desain & Branding
- **Nama Aplikasi**: "Terserah"
- **Vibe/Tema**: Modern, minimalis, terang (Light Mode), dan *playful*.
- **Palet Warna Utama**:
  - **Background Utama**: `putih gading` atau `abu-abu sangat muda` (contoh: `#F9FAFB`)
  - **Aksen Utama (Call-to-Action / Spin)**: `Coral` / `Oranye Terang` (contoh: `#FF6B6B` atau `#FF5722`) - Melambangkan energi dan selera makan.
  - **Aksen Sekunder (Tombol Add / Minor Actions)**: `Navy Muda` atau `Biru Elektrik Lembut` (contoh: `#4A90E2`).
  - **Teks Utama**: `Abu-abu Sangat Gelap` (contoh: `#1F2937`) - Tidak murni hitam `#000` agar lebih lembut di mata.
  - **Warna Peringatan/Hapus**: `Merah Pastel` (contoh: `#EF4444`).

## 2. Tipografi & Border
- **Font**: Menggunakan *sans-serif* bawaan sistem (`System` di iOS, `Roboto` di Android), namun dengan variasi ketebalan (Weight):
  - **Judul Layar**: Sangat tebal (`fontWeight: '900'`), ukuran ekstra besar (28px - 32px).
  - **Teks Reguler**: Berat medium (`fontWeight: '500'`), ukuran standar (16px).
- **Border Radius**: Semua elemen interaktif (tombol, kartu, input) harus terlihat membulat sempurna atau bersudut sangat tumpul (contoh: `borderRadius: 20` hingga `30`). Tidak ada sudut kaku (0px).

## 3. Komponen Utama (UI Elements)

### Header
- Menampilkan nama aplikasi "Terserah." (dengan titik) yang menonjol.
- *Subtitle*: Teks warna abu-abu sekunder (contoh: `#6B7280`) dengan gaya semi-informal. (contoh: "Karena mikir mau makan apa itu buang waktu.")

### Input Makanan
- Bentuk *pill* (kapsul) panjang.
- Background abu-abu muda (`#F3F4F6`), tanpa border tegas (`borderWidth: 0`).
- Diletakkan berdampingan (sebaris) dengan tombol "Add" yang memiliki warna aksen sekunder.
- Placeholder text: "Ketik makanan penggodamu..."

### Kartu List Makanan (`FoodItem`)
- Latar belakang putih murni (`#FFFFFF`).
- *Padding* yang lega (16px - 20px).
- Bayangan (*Box Shadow*): Sangat lembut, menggunakan `shadowOpacity: 0.05` dan `shadowRadius: 10`.
- Memuat nama makanan (kiri) dan ikon *Trash* (kanan) dengan warna merah pastel.
- Menyertakan ikon makanan bawaan (`fast-food-outline`).

### Call-to-Action (Tombol Spin)
- **Tombol Melayang (*Floating/Sticky*)** di bagian bawah layar.
- Menggunakan warna Aksen Utama (`#FF6B6B`).
- Teks tebal berwarna putih: **"Tentukan Nasibku!"**
- Bayangan lebih tegas dari kartu makanan agar menonjol.

### Modal Pemenang (`ResultModal`)
- Overlay: Hitam transparan (`rgba(0,0,0,0.6)`) dengan efek blur latar (jika memungkinkan).
- Kotak Modal: Melengkung (`borderRadius: 24`), putih bersih.
- Tipografi: Teks nama makanan sangat besar, tebal.
- Judul Modal: "Makan di sini aja:"
- Tombol Tutup: Kapsul, warna Aksen Utama, bertuliskan "Oke, Let's Go!".

## 4. Animasi (Micro-Interactions)
Fokus pada animasi "Dingdong / Roulette":
- Saat tombol "Tentukan Nasibku!" ditekan, list atau state aplikasi akan melakukan pergantian nama makanan secara acak dengan sangat cepat selama **1 hingga 2 detik**.
- Setelah itu berhenti di pilihan makanan final, lalu menampilkan `ResultModal`.
