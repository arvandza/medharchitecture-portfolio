# MedhArch

Landing page statis MedhArchitecture di rute `/`. Semua section, dari header hingga footer, berada di `src/pages/index.astro`.

## Menjalankan

```sh
npm install
npm run dev
```

Buka [pratinjau lokal](http://localhost:4321/).

```sh
npm run build
npm run preview
```

Hasil build berada di `dist/`.

## Struktur

- `src/pages/index.astro` memuat seluruh markup landing page.
- `src/content/medh.ts` memuat data layanan, proyek, tim, dan kontak.
- `src/components/MedhIcon.astro` memuat ikon SVG yang digunakan di beberapa bagian halaman.
- `public/assets/medh/` berisi logo, foto, CSS, dan skrip formulir WhatsApp.
- `public/assets/theme/` berisi CSS tema, ikon, dekorasi, dan Swiper.
- `public/assets/layout/` dan `public/assets/fonts/` berisi stylesheet layout dan font yang digunakan landing page.

Form kontak membuka draf pesan di WhatsApp. Peta kantor dimuat dari Google Maps.
