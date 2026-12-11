# ReadTrail Design Direction

**Reading Wrapped**: aplikasi rekap bacaan tahunan menjadi kartu dan slide story 1080×1920 px. Privasi first, browser-only.

---

## Identity

Ruang baca malam dengan kaca bening. ReadTrail terasa seperti meja baca di balik jendela besar: latar gelap yang tenang, cahaya biru dingin dari satu sisi, lampu baca hangat dari sisi lain, dan panel kaca yang memantulkan cahaya itu. Bukan dashboard gelap generik, bukan pelangi neon.

Arah visual ini dipilih eksplisit oleh pemilik produk: **macOS 27 Liquid Glass**.

---

## Palette

| Swatch | Hex | Peran |
|---|---|---|
| Ink | `#050507` | Latar lingkungan, ruang kosong |
| Ink raised | `#101016` | Panel dan kontrol |
| Mist | `#f5f5f7` | Teks utama |
| Mist muted | `#a1a1aa` | Teks sekunder |
| Lens blue | `#0a84ff` | Aksen utama, fokus, progres |
| Lens cyan | `#64d2ff` | Aksen terang, garis dan angka penting |
| Lens amber | `#ffb340` | Cahaya lampu latar, status peringatan |
| Lens green | `#30d158` | Status sukses |

- Cahaya violet (`#bf5af2`) hanya muncul samar di latar untuk memberi kedalaman kaca, tidak dipakai sebagai warna UI.
- Teks kecil memakai `mist-100` atau `mist-500` di atas panel gelap; tidak ada teks abu muda di atas abu muda.
- Aksen biru dan cyan adalah satu keluarga warna, dipakai hemat: satu aksi utama dan satu titik perhatian per layar.

---

## Typography

- **Display dan UI**: Manrope (fallback `-apple-system`, `SF Pro`), alasan: aperture terbuka dan ritme lebar membuat angka bacaan tetap jelas, tanpa terasa seperti font startup default.
- Heading memakai tracking rapat (`-0.04em` sampai `-0.055em`), teks isi `-0.011em`.
- Semua statistik memakai `tabular-nums`.
- Label kecil memakai sentence case, bukan uppercase ber-tracking ekstrem.

---

## Layout

- Kontainer maksimum `max-w-6xl`, ritme section lega (80 sampai 112 px vertikal).
- Panel konten: radius 24 sampai 32 px, border 1px putih transparan, satu garis specular di tepi atas.
- Dock navigasi mengambang, bukan navbar penuh lebar.
- Di mobile semua grid turun menjadi satu kolom; target sentuh minimal 44 px.
- Pratinjau kartu dan slide tetap bisa dipakai di layar sempit.

---

## Material Rules

- **Glass blur** hanya untuk elemen yang benar-benar mengambang di atas halaman: dock navigasi, dialog, dan toast. Panel konten memakai material translusen tanpa `backdrop-filter` agar halaman tidak penuh blur.
- **Specular edge**: garis 1px terang di tepi atas setiap permukaan kaca, meniru pantulan cahaya pada kaca.
- **Ambient light** di latar memakai radial gradient biru, violet, dan amber dengan opasitas rendah; tujuannya memberi sesuatu yang bisa dibiaskan kaca, bukan dekorasi.
- **Shadow** dipakai untuk elevasi dock dan dialog, bukan pada setiap kartu.
- **Glow** hanya pada fokus keyboard dan satu aksi utama.

---

## Slide Wrapped (1080×1920)

- Latar `#06060b` dengan cahaya radial biru di kanan atas dan violet di kiri bawah.
- Teks `#f5f5f7`, teks sekunder `rgba(245,245,247,0.58)`.
- Aksen angka dan rating `#64d2ff`, garis intro memakai gradasi biru ke cyan.
- Kartu di dalam slide memakai permukaan translusen dan border tipis, bukan blur, agar ekspor tetap tajam.
- Area 250 px atas dan bawah dibiarkan kosong untuk UI Instagram.
- Didefinisikan di `app/utils/wrappedTheme.ts`, tidak mengikuti color mode aplikasi.

---

## Motion

- Hanya transisi hover dan perubahan state (180 sampai 220 ms).
- Tanpa animasi masuk, parallax, atau bounce.
- Hormati `prefers-reduced-motion`.

---

## Accessibility

- Kontras teks minimal 4.5:1, teks besar minimal 3:1.
- Fokus keyboard terlihat jelas dengan outline cyan.
- Target sentuh minimal 44 px.
- HTML semantik, label form terhubung, status toast diumumkan.

---

**Dial**: ENERGY 2 / RHYTHM 2 / MOTION 1. Kaca dan cahaya memberi karakter, tetapi komposisi tetap tenang dan dapat dipindai.

**Reading this as**: alat rekap bacaan untuk pembaca yang ingin kartu rapi, dengan bahasa visual macOS Liquid Glass yang gelap, tenang, dan reflektif.

**Purpose notes**: ambient glow memberi kedalaman agar kaca punya sesuatu untuk dipantulkan; glass blur dibatasi pada chrome mengambang; aksen biru dan cyan menandai aksi dan angka, bukan menghias seluruh halaman.
