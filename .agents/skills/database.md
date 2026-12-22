# database.md  Manajemen Data Statis & LocalStorage

- Tidak menggunakan Prisma, SQLite, atau database eksternal yang membutuhkan setup server.
- **Data Master:** Disimpan di file TypeScript/JSON lokal (`src/data/*.ts`). Saat klien meminta tambah/ubah/hapus item, cukup edit file data ini.
- **Data Pengguna (Favorit/Keranjang/State):** Disimpan di `localStorage` browser dengan pengaman `typeof window !== 'undefined'` dan diakses di dalam `useEffect` atau event handler agar tidak error saat static build.
