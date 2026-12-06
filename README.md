# Portofolio — Shantita Prometta

Website portofolio pribadi bertema **Editorial Warm Light Mode** dengan Next.js 15 (App Router), TypeScript, Tailwind CSS, dan GSAP + ScrollTrigger.

## Fitur & Struktur

- **Hero**: Tipografi editorial (`DM Sans` + `Instrument Serif` *italic*), foto kapsul, dan ringkasan fokus organisasi & proyek.
- **01 / Proyek Teknis (`#proyek`)**: Sorotan **BudCat** (`budcat.vercel.app`) beserta grid 3 kolom untuk **LockIn**, **Poker 5-Card Draw**, dan **Toko Buah Hash Table**.
- **02 / Organisasi & Galeri (`#organisasi`)**: Sticky scrollytelling 2 tahap (**HIMTIKA** & **CARAKADITA**) yang sinkron dengan scroll, diikuti galeri kolase 7 foto dokumentasi dengan lightbox modal.
- **03 / Skill (`#skill`)**: Tech stack & soft skills dalam 2 kolom.
- **04 / Berikutnya (`#kontak`)**: Ringkasan penutup, tautan GitHub, dan info akademik (Informatika · Angkatan 2025 · Universitas Pradita).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy ke Vercel

Proyek ini siap di-deploy ke Vercel tanpa konfigurasi berbayar atau environment variable khusus:

1. Buka [vercel.com/new](https://vercel.com/new) dan login dengan akun GitHub.
2. Pilih repository `portfolio` dari daftar repo.
3. Biarkan **Framework Preset: Next.js**, **Build Command: `npm run build`**, dan **Output Directory** default.
4. Klik **Deploy**.
