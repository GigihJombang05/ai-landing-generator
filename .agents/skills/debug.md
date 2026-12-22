# debug.md  Protokol Build & Fix Cepat

- **Satu Sumber Kebenaran:** Gunakan `npm run build` sebagai pengecekan wajib setelah revisi. Perbaiki seluruh error TypeScript, ESLint, atau Next.js static export sebelum melapor selesai.
- **Error `window is not defined`:** Pastikan komponen memakai `'use client'` dan akses `localStorage` aman dari SSR.
- **Error 404/CSS Rusak di GitHub Pages:** Periksa `basePath` di `next.config.ts` sudah sama persis dengan nama repository GitHub.
- Jangan membuang waktu menyalakan dev server atau polling port saat proses verifikasi.
