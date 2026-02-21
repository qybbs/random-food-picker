# Terserah. 🍕🎲

Aplikasi Random Food Picker untuk membantumu memutuskan mau makan apa hari ini karena mikir mau makan apa itu buang waktu!

## Fitur Utama ✨

- 🎰 **Roulette Makanan Acak**: Putar roda nasib untuk menentukan menu makanmu.
- 🏷️ **Kategori Makanan**: Filter pilihan berdasarkan kategori (Semua, Berkuah, Gorengan, Pedas, Cepat Saji, Jepang, Nusantara, Terdekat).
- 📍 **Cari yang Terdekat**: Integrasi dengan lokasi untuk merekomendasikan tempat makan terdekat sesuai koordinat GPS pengguna.
- 📜 **Riwayat Pilihan**: Lacak 10 makanan terakhir yang direkomendasikan aplikasi untukmu.
- 🎨 **UI/UX Modern & Playful**: Desain *clean* dan menarik dengan animasi *roulette/dingdong*.

## Teknologi yang Digunakan 💻

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/) (menggunakan sistem *File-based Routing* Expo Router)
- `@react-native-async-storage/async-storage` - Penyimpanan lokal riwayat makanan
- `expo-location` - Mengambil titik koordinat GPS pengguna

## Cara Menjalankan Proyek 🚀

**1. Instalasi Dependensi**

```bash
npm install
```

**2. Jalankan Aplikasi**

```bash
npx expo start
```

Setelah berjalan, kamu memiliki beberapa opsi untuk membuka aplikasi:
- Buka via **Expo Go** menggunakan perangkat fisik (iOS/Android)
- Jalankan di **Android Emulator**
- Jalankan di **iOS Simulator**

## Struktur Proyek 📁

Proyek ini telah disusun menggunakan standar Expo dan React Native:
- `app/` - Meliputi *routing* utama layar aplikasi (contoh: `index.tsx` sebagai beranda).
- `components/` - Bagian antarmuka yang dipecah menjadi komponen *reusable* (seperti `RouletteWheel`, `ResultModal`, `HistoryModal`).
- `utils/` - Tempat penyimpanan fungsi-fungsi *helper* atau data pendukung seperti `mockData.ts`.
- `docs/` - Dokumentasi pelengkap seperti pedoman `design_system.md`.

## Kontak / Komunitas

Aplikasi ini masih dikembangkan, masukan dan saran sangat diapresiasi!
