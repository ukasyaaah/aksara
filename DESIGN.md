# ReadTrail Design Direction

**Reading Wrapped**: aplikasi rekap bacaan tahunan menjadi slide story Instagram, 1080×1920 px. Privasi first, browser-only.

---

## Identity

Editorial minimalis, tenang, percaya diri. Tanpa dekorasi berlebih, tanpa pola generik AI (garis vertikal, gradien biru-ungu, glassmorphism, blob melayang).

---

## Palette

- **Background / paper**: `#fffcff` — putih bersih bernuansa ungu sangat tipis
- **Accent utama**: `#9b8dc0` — ungu lembut untuk highlight, bar chart non-utama, elemen dekoratif besar
- **Accent dalam**: `#56477c` — ungu tua untuk angka besar, teks aksen, bar chart bulan tersibuk
- **Teks**: `#141314` — near-black netral

Skala turunan ungu `purple-50`…`purple-950` dan paper `paper-50`…`paper-950` hidup di `app/assets/css/main.css` (`@theme`).

Kontras:
- `accentDeep` di paper ≈ 8:1 (aman teks normal)
- Teks tombol memakai `ui-primary` (purple-600 terang / purple-300 gelap), bukan accent mentah

---

## Typography

- **Display**: Fraunces (serif editorial), bold/black, tracking rapat. Kata kunci italic memakai aksen ungu.
- **Body/UI**: Manrope.
- Angka tabular (`tabular-nums`) untuk semua statistik.

---

## Layout

- Kontainer maks `max-w-7xl`, ritme ruang lega.
- Kartu: border 1px `ui-border`, radius 16px (`rounded-2xl`), bayangan sangat tipis atau tanpa bayangan.
- Satu aksen per layar (badge, angka, underline italic). Tidak menumpuk dekorasi.

---

## Slide Wrapped (1080×1920)

- Latar `#fffcff`, teks `#141314`, angka/bulan tersibuk `#56477c`, bar lain `#9b8dc0`.
- Tanpa garis vertikal, tanpa kotak angka. Angka tahun/buku tampil telanjang sebesar mungkin.
- Area 250px atas/bawah untuk UI Instagram tetap kosong.
- Didefinisikan di `app/utils/wrappedTheme.ts`, tidak mengikuti color mode aplikasi.

---

## Motion

- Transisi hover halus saja. Hormati `prefers-reduced-motion`.
- Tanpa animasi template (marquee, fade-up menyeluruh, bounce).

---

## Accessibility

- Kontras teks ≥ 4.5:1, teks besar ≥ 3:1.
- Fokus terlihat jelas (`outline` ui-primary), target sentuh ≥ 44px.
- HTML semantik, label form terhubung.

---

**Dial**: ENERGY 1 / RHYTHM 1 / MOTION 1 — bersih, editorial, tenang.
**Reading this as**: reading-stats tool for readers who want clean, shareable cards. Identity: restrained editorial.
