# AKSARA · Annual Knowledge and Story Archive for Reading Analytics

## 1. Ringkasan Projek Portofolio

**AKSARA** adalah platform peramban (*browser-based*) modern yang dirancang khusus bagi pembaca buku untuk mencatat sesi membaca, menandai kutipan kalimat favorit pada foto halaman buku, serta menyusun rekap tahunan (*Reading Wrapped*) beresolusi tinggi. Projek ini menekankan privasi penuh dengan memproses seluruh data 100% di perangkat pengguna tanpa server eksternal ataupun basis data.

Dibangun menggunakan **Nuxt 4**, **Tailwind CSS**, dan **TypeScript**, AKSARA mengusung antarmuka **Liquid Glass UI** (estetika macOS modern) yang memberikan pengalaman visual yang tenang, jernih, dan reflektif. Fokus utama portofolio ini adalah membuktikan bahwa aplikasi kompleks seperti pengolahan gambar (Canvas API) dan pelacakan data dapat berjalan mulus langsung di peramban pengguna.

---

## 2. Dokumentasi & Alur Fitur

### Alur Kerja Pengguna
1. **Pelacakan Sesi Baca (`/track`)**:
   - Pengguna mencatat judul buku, progres halaman, dan durasi membaca. 
   - Data otomatis tersimpan di penyimpanan lokal (*localStorage*) dan diperbarui secara instan.
2. **Penanda Kutipan Buku (`/highlight`)**:
   - Pengguna mengunggah foto halaman buku (JPEG/PNG/WebP hingga 25 MB).
   - Melalui interaksi *pointer* atau sentuhan, pengguna menandai kalimat favorit dengan kotak sorotan (*translucent blue overlay*).
   - Fitur unduh merender ulang foto pada dimensi piksel asli (*natural width x natural height*) dalam format PNG untuk kualitas cetak/bagikan terbaik.
3. **Rekap Tahunan (`/wrapped`)**:
   - Menghasilkan ringkasan statistik membaca dalam format visual slide 1080 × 1920 piksel yang dioptimalkan untuk Instagram Story.

### Teknologi Utama
- **Framework**: Nuxt 4 (SSR/Prerender siap produksi).
- **Styling**: Tailwind CSS dengan token Liquid Glass kustom (`.panel`, `.glass`, `.btn-glass`).
- **State Management**: Pinia dengan persistensi `localStorage`.
- **Ekspor Media**: HTML5 Canvas API untuk resolusi penuh (*lossless PNG*).
- **Ikonografi**: Lucide (lokal).
