# PARKIRIFY - Sistem Pengelolaan Parkiran Mobil Terpadu

**PARKIRIFY** adalah antarmuka pengguna (UI) modern berbentuk dasbor portal untuk sistem pengelolaan parkir mobil secara real-time. Aplikasi ini dirancang dengan estetika premium menggunakan **tema gelap hijau estetik** (_deep forest emerald & neon mint_) dengan sentuhan _glassmorphic panels_ yang memanjakan mata.

Denah parkir 2D yang interaktif dibuat menggunakan **Konva.js** (HTML5 Canvas) yang sepenuhnya responsif, didukung oleh data persisten lokal di browser, jam sistem real-time, hitung mundur sesi aktif, deteksi lembur (_overtime_), kalkulator tarif otomatis, dan synthesizer audio internal.

---

## Fitur-Fitur Unggulan

1. **Tampilan Utama Denah Parkir 2D**:
   - Visualisasi denah parkiran interaktif dengan penunjuk arah jalan (jalur masuk & jalur keluar).
   - Indikator visual slot parkir:
     - **Hijau (Tersedia)**: Slot kosong dan siap dipesan.
     - **Merah (Terisi)**: Diisi dengan visualisasi model mobil 2D top-down.
     - **Garis Ungu (Terpilih)**: Slot yang sedang dipilih untuk tindakan.
     - **Garis Putus-Putus Kuning (Sorotan)**: Highlight instan saat slot dicari di kolom pencarian.
   - Penskalan denah responsif (_stage scaling_) secara otomatis agar pas di layar ponsel pintar hingga monitor ultra-lebar.

2. **Sistem Pemesanan Real-time**:
   - Formulir input dinamis (Nama Pemesan, Nomor Plat Kendaraan, dan Ukuran Mobil).
   - Tombol durasi cepat (+15m, -15m, 1 Jam, 2 Jam, 3 Jam) serta tombol demo **1 Menit** untuk uji coba sisa waktu cepat.
   - Estimasi biaya otomatis berdasarkan tipe slot (VIP, EV Charging, atau Reguler).
   - Tampilan konfirmasi checkmark animasi sukses saat slot berhasil dipesan.

3. **Detail Sesi Aktif & Hitung Mundur Lembur**:
   - Tampilan _live-countdown_ timer sesi parkir per detik.
   - Deteksi lembur otomatis (timer berubah menjadi warna merah berkedip bertuliskan **WAKTU LEMBUR**).
   - Kalkulasi biaya lembur real-time dengan denda 1.5x dari tarif normal.

4. **Pencarian & Penyaringan**:
   - Cari nomor slot spesifik secara instan.
   - Saring ketersediaan berdasarkan status slot, tipe slot (VIP/EV/Reguler), dan ukuran kendaraan (Kecil/Sedang/Besar).

5. **Efek Suara Premium (Web Audio API)**:
   - Notifikasi chime keberhasilan pesanan, checkout cash-register, klik ringan, dan buzzer peringatan kesalahan yang dibuat secara dinamis menggunakan sintesis gelombang audio.

---

## Teknologi yang Digunakan

- **React 19 & TypeScript**
- **Vite** (Build Tool)
- **Konva.js** & **React-Konva** (Denah 2D Canvas)
- **Vanilla CSS** (Premium Glassmorphism & Custom Responsive Grid)
- **Lucide React** (Ikon SVG)
- **Web Audio API** (Sound Synthesizer)

---

## Struktur Folder Proyek

```text
Frontend/
├── dist/                  # Folder build produksi statis siap deploy
├── src/
│   ├── assets/            # Aset gambar penunjang
│   ├── components/        # Komponen fungsional UI React
│   │   ├── BookingPanel.tsx   # Panel booking & countdown lembur
│   │   ├── Navbar.tsx         # Header atas & jam real-time
│   │   ├── ParkingMap.tsx     # Kanvas denah interaktif 2D
│   │   ├── SearchFilter.tsx   # Input pencarian & tombol filter
│   │   └── StatsBar.tsx       # Kartu statistik dasbor
│   ├── utils/             # Logika utilitas
│   │   ├── audio.ts           # Synthesizer audio (Web Audio API)
│   │   └── storage.ts         # Sinkronisasi localStorage & tarif
│   ├── types.ts           # Definisi tipe TypeScript global
│   ├── index.css          # Desain sistem tema hijau kustom CSS
│   ├── main.tsx           # Entry point root React
│   └── App.tsx            # Koordinator state global & timer detik
├── index.html             # Index HTML dengan optimasi meta SEO
├── package.json           # Dependensi & skrip npm
├── tsconfig.json          # Konfigurasi TypeScript
└── vite.config.ts         # Konfigurasi Vite compiler
```

---

## Petunjuk Pemasangan & Menjalankan Aplikasi

### Prasyarat

Instal **Node.js** (Versi 16+) dan **npm** di komputer Anda.

### Langkah-Langkah:

1. **Instal dependensi**:
   ```bash
   npm install
   ```
2. **Jalankan aplikasi di mode pengembangan**:
   ```bash
   npm run dev
   ```
3. **Buka peramban** di alamat yang tertera (Contoh: `http://localhost:5173`).

---

## Panduan Penggunaan Aplikasi (User Guide)

1. **Melihat Ketersediaan**:
   - Buka dasbor. Periksa bilah **StatsBar** di bagian atas untuk melihat rangkuman slot tersedia, slot terisi, dan tingkat kepadatan parkir.
2. **Pemesanan Tempat Parkir**:
   - Klik salah satu slot hijau (Tersedia) di denah parkir.
   - Isi formulir di panel sebelah kanan:
     - Ketik Nama Anda.
     - Ketik Nomor Kendaraan (Plat Nomor).
     - Pilih Ukuran Kendaraan.
     - Pilih durasi parkir (untuk uji coba cepat lembur, Anda bisa memilih tombol **1 MNT (DEMO)**).
   - Klik **Konfirmasi & Pesan Slot**. Suara notifikasi keberhasilan akan dimainkan dan slot akan berubah menjadi merah serta digambari mobil di atas peta.
3. **Pencarian Slot**:
   - Ketik label slot (misal: "A1") pada kolom pencarian. Slot yang cocok akan berkedip dengan garis kuning di peta.
   - Anda juga dapat memfilter slot berdasarkan spesifik "VIP" atau "EV Charging" menggunakan dropdown filter.
4. **Mengakhiri Sesi & Pembayaran**:
   - Klik slot yang berwarna merah (Terisi) pada denah.
   - Detail pemesanan, sisa waktu hitung mundur, dan akumulasi biaya akan tampil.
   - Jika sisa waktu telah habis, timer berubah menjadi **WAKTU LEMBUR** (berwarna merah berkedip) dan biaya lembur otomatis ditambahkan ke total tagihan.
   - Klik tombol **Selesai Parkir & Bayar** untuk menyelesaikan sesi. Slot akan langsung kosong kembali (berubah menjadi hijau) dan data di-update di `localStorage`.
