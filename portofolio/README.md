# AKSARA · Annual Knowledge and Story Archive for Reading Analytics

## 1. Ringkasan Projek Portofolio

**AKSARA** adalah platform peramban (browser-only) modern yang dirancang khusus bagi pembaca buku untuk mencatat sesi membaca, menandai kutipan kalimat favorit pada foto halaman buku, serta menyusun rekap tahunan (*Reading Wrapped*) beresolusi tinggi tanpa memerlukan akun ataupun server eksternal.

Dibangun menggunakan **Nuxt 4**, **Tailwind CSS**, dan **TypeScript**, AKSARA mengusung antarmuka **Liquid Glass UI** (estetika macOS modern) dengan dukungan penuh mode terang dan gelap (*light/dark mode*). Seluruh pemrosesan data, mulai dari penyimpanan sesi baca lokal (*Pinia localStorage*) hingga rendering gambar beresolusi penuh menggunakan HTML5 Canvas, berjalan 100% di perangkat pengguna demi menjaga privasi penuh.

---

## 2. Dokumentasi & Alur Fitur

### Alur Kerja Pengguna (User Workflow)
1. **Pelacakan Bacaan (`/track`)**: 
   - Pengguna mencatat judul buku, halaman yang diselesaikan, dan durasi membaca.
   - Sistem secara otomatis menghitung statistik dan memperbarui progres tahunan.
2. **Penanda Kutipan Buku (`/highlight`)**:
   - Pengguna mengunggah foto halaman buku (JPEG, PNG, atau WebP hingga 25 MB).
   - Melalui pointer atau sentuhan, pengguna menarik kotak pada baris kalimat favorit. Kotak sorotan dirender secara presisi menggunakan efek transparan biru multiply (`#5b9bf0`).
   - Tombol unduh merender ulang foto pada dimensi piksel asli (*natural width x natural height*) dalam format PNG.
3. **Rekap Tahunan (`/wrapped`)**:
   - Menghasilkan ringkasan statistik membaca sepanjang tahun dalam format visual 1080 × 1920 piksel yang siap dibagikan ke media sosial.

### Struktur Direktori & Teknologi Utama
- **Framework**: Nuxt 4 (SSR/Prerender siap produksi)
- **Styling**: Tailwind CSS dengan token Liquid Glass kustom (`.panel`, `.glass`, `.btn-glass`)
- **State Management**: Pinia dengan persistensi `localStorage`
- **Ekspor Media**: HTML5 Canvas API untuk resolusi penuh tanpa kehilangan kualitas (*lossless PNG*)
