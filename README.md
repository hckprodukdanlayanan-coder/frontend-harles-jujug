# Frontend Harles Jujug

Landing page layanan Harles Jujug menggunakan Astro, React, TypeScript, Sanity CMS, dan CSS responsive.

## Teknologi

- Astro untuk halaman, routing, dan static build.
- React untuk komponen interaktif di `src/components/LandingPage.tsx`.
- TypeScript untuk type props dan data CMS.
- Sanity untuk konten profil, layanan, rating, dan kontak.
- Vercel untuk deployment production.

## Menjalankan lokal

```powershell
npm install
astro dev --background
```

Buka `http://localhost:4321`. Kelola server menggunakan `astro dev status`, `astro dev logs`, dan `astro dev stop`.

## Build dan preview

```powershell
npm run build
npm run preview
```

Output production dibuat di folder `dist/`.

## Struktur penting

```text
src/pages/index.astro             Query Sanity dan entry page
src/components/LandingPage.tsx    UI React dan form order
src/lib/sanity.ts                 Client Sanity dan validasi URL
src/styles/global.css             Styling desktop/mobile
public/assets/                    Asset publik yang dipakai fallback
vercel.json                       Header keamanan Vercel
assets/                           Dokumentasi belajar lokal
```

## Deployment

Project terhubung ke Vercel. Deployment CLI:

```powershell
vercel login
vercel link
vercel --prod
```

Custom domain dapat ditambahkan dari **Vercel → Project → Settings → Domains**.

## Keamanan

Header keamanan dikonfigurasi di `vercel.json`. Jangan commit file `.env`, token, secret, folder `.vercel`, atau output `dist/`. Konten CMS dirender melalui React sehingga text content di-escape, dan URL eksternal melewati allowlist di `src/lib/sanity.ts`.

Dokumentasi pembelajaran lengkap tersedia di `assets/Panduan-Belajar-Harles-Jujug.doc`.
