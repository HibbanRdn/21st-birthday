# Deployment

## Deploy ke Vercel

1. Pastikan project bisa build lokal:

```bash
npm run build
```

2. Push project ke GitHub.
3. Buka Vercel dan import repository.
4. Pilih framework preset `Vite`.
5. Gunakan setting berikut:

```text
Build command: npm run build
Output directory: dist
```

6. Klik deploy.

## Catatan

- Tidak ada backend, database, atau authentication.
- Semua asset publik berada di folder `public/`.
- Jangan deploy `_chat.txt`, `raw-chat.txt`, atau folder `private/`.
