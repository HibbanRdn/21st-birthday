# Saffa 21st Birthday

Interactive birthday experience untuk ulang tahun ke-21 Saffa. Project ini dibuat dengan vibe romantis, soft, playful, dan personal ala Saffa-Hibban.

## Tech Stack

- React + Vite
- Tailwind CSS
- GSAP + @gsap/react
- Three.js + @react-three/fiber + @react-three/drei
- lucide-react

## Install

```bash
npm install
```

## Run Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

Output production akan dibuat di folder `dist/`.

## Deploy ke Vercel

1. Push project ke GitHub.
2. Import repository di Vercel.
3. Set framework preset ke `Vite`.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

## Struktur Folder Singkat

```text
src/
  components/        Komponen experience ulang tahun
  data/content.js    Semua konten teks, foto, timeline, jokes, surat
  hooks/             Hook kecil untuk preferensi user
  utils/             Konfigurasi animasi umum
public/
  images/            Placeholder image lama
  images/memories/   Foto memory web yang sudah dirapikan
  audio/             File musik opsional
private/
  original-images/   Arsip lokal foto asli, tidak ikut commit
```
