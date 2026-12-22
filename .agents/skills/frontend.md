# frontend.md  Standar UI/UX Maksimal & Responsif

- **Stack:** Next.js + React + TypeScript + Tailwind CSS.
- **Prinsip Revisi Klien:**
  - Setiap perubahan warna, font, jarak, atau layout wajib menggunakan utility class Tailwind yang konsisten.
  - Pastikan tampilan langsung proporsional di **HP (mobile-first)** maupun **Laptop (desktop)** karena klien sering meninjau lewat ponsel.
  - Gunakan transisi halus, kontras teks yang jelas, dan state interaktif lengkap (loading, empty state, hover, aktif).
- **Aset & Gambar:** Selalu gunakan `images: { unoptimized: true }` dan hindari path gambar absolut yang mengabaikan `basePath`.
