# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 22.50.32 |
| **Brand / Produk Klien** | RestoPOS KDS Pro |
| **Slug Proyek** | `restopos-kds-pro` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 3 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds-pro |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds-pro&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi **POS (Point of Sale) / Kasir Restoran** yang terintegrasi dengan **Manajemen Dapur (Kitchen Display System / KDS)** dan **Rekap Finansial**.
> ### 1. Alur Pemesanan & Kasir (Front of House):
> - Customer datang dan memesan banyak menu sekaligus (keranjang pesanan dinamis dengan jumlah/qty dan catatan per item).
> - Setelah memilih menu, kasir memilih **nomor meja** tujuan.
> - Pilih **metode pembayaran**:
>   - **Tunai (Cash)**: sediakan tombol nominal cepat (**Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000**) plus input nominal manual dan perhitungan **kembalian otomatis**.
>   - **Transfer Bank**.
>   - **QRIS**.
> - Saat tombol **Selesai / Checkout** ditekan:
>   - Otomatis memicu tampilan **struk siap cetak untuk printer thermal** (58mm/80mm).
>   - Pesanan langsung tersimpan sebagai **invoice unik** dan otomatis terkirim ke **Dashboard Dapur**.
> ### 2. Dashboard Dapur & Rekap Produksi Massal (KDS):
> - Dapur menerima daftar seluruh invoice aktif (misalnya 10 invoice berbeda dengan jumlah pesanan lele masing-masing: 3, 7, 6, 1, dst.).
> - Sediakan fitur **Rekap Produksi Otomatis (Batch Summary)**: sistem menjumlahkan otomatis total bahan/menu yang harus dimasak sekaligus dari seluruh invoice yang sedang antre (contoh: total berapa ekor lele yang harus digoreng, total berapa gelas es teh yang harus dibuat, dll.).
> - Tujuannya agar proses produksi dapur jauh lebih cepat dan efisien (masak sekali untuk banyak pesanan), lalu setelah matang kasir/waiter tinggal **memisahkan kembali sesuai masing-masing invoice** untuk diantar ke **nomor meja** yang tepat.
> - Sertakan tombol status per invoice (Antre → Dimasak → Siap Antar → Selesai).
> ### 3. Rekap Finansial:
> - Ringkasan omzet harian/bulanan otomatis.
> - Pemisahan total pemasukan berdasarkan metode pembayaran (**Tunai, Transfer, QRIS**).
> - Riwayat invoice lengkap beserta jumlah menu terjual dan menu paling laris.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** RestoPOS KDS Pro
- **Tantangan Bisnis:** Restoran sering mengalami antrean panjang, kesalahan pencatatan menu, dan ketidakefisienan di dapur akibat resep massal yang tidak terkoordinasi dengan baik.
- **Target Pasar:** Pemilik restoran, kafe, rumah makan, dan bisnis F&B yang membutuhkan sistem kasir modern terintegrasi dapur.
- **Kebutuhan / Alur Utama:** Kasir POS dengan keranjang dinamis, manajemen meja, kalkulasi kembalian otomatis, Kitchen Display System (KDS) dengan rekap produksi massal, dan rekap finansial harian/bulanan.
- **Nuansa & Warna:** Nuansa profesional, modern, dan bersih dengan dominasi warna biru tua dan hijau operasional.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **RestoPOS KDS Pro** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Nuansa profesional, modern, dan bersih dengan dominasi warna biru tua dan hijau operasional.*.
- **Target Audiens:** Pemilik restoran, kafe, rumah makan, dan bisnis F&B yang membutuhkan sistem kasir modern terintegrasi dapur..
- **Keputusan Terakhir:** Design system "clean corporate" (#1E3A8A) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (41 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk RestoPOS KDS Pro.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (3)

### Revisi #3 — 22.50 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "kembalikan semula"
- **Perubahan Diterapkan:**
  - Mengembalikan kode HTML ke versi lengkap sebelumnya yang terpotong
  - Memperbaiki penutupan tag HTML dan integrasi fungsi backend
  - Menjaga seluruh fitur POS, KDS, dan Rekap Finansial tetap hidup

### Revisi #2 — 22.49 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Terjadi error di Console browser:
`Uncaught ReferenceError: clearCart is not defined at HTMLButtonElement.onclick`

Selain itu, area daftar menu layanan di bawah kotak pencarian & filter (Semua, Makanan, Minuman, Paket) juga masih kosong.

Tolong perbaiki `customHtml` ini secara menyeluruh:
1. Pastikan SELURUH script JavaScript lengkap dan tertutup rapat sampai `</script></body></html>` (jangan terpotong).
2. Definisikan seluruh fungsi yang dipanggil oleh atribut `onclick`/`oninput`/`onchange` di scope global (`window`), minimal:
   - `window.clearCart()` (untuk tombol Reset keranjang)
   - `window.renderMenu(filter, keyword)` (langsung dipanggil saat halaman dimuat)
   - `window.addToCart(id)` dan `window.updateQty(id, delta)`
   - `window.setQuickCash(amount)` (Uang Pas, 10rb, 20rb, 50rb, 100rb)
   - `window.checkoutOrder()` (cetak thermal + kirim invoice ke Dashboard Dapur/KDS & Rekap Finansial)
3. Isi array `menuItems` minimal 8-12 menu restoran lengkap (Lele Goreng Kriuk, Ayam Bakar, Nasi Goreng, Tahu/Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk, Kopi Susu, Paket Lele + Es Teh, dll.) lengkap dengan harga dan kategori.
4. Panggil `renderMenu('Semua', '')` di bagian akhir script agar daftar menu langsung muncul saat iframe terbuka."
- **Perubahan Diterapkan:**
  - Memperbaiki fungsi global clearCart, renderMenu, addToCart, updateQty, setQuickCash, dan checkoutOrder
  - Mengisi 12 menu restoran lengkap dengan kategori
  - Menjamin script tertutup rapat tanpa error console

### Revisi #1 — 22.47 (Mode Chat • Fallback Lokal)
- **Instruksi Klien:** "Area daftar menu layanan di bawah kotak pencarian dan filter kategori (Semua, Makanan, Minuman, Paket) saat ini masih kosong/tidak tampil.

Tolong perbaiki dengan langkah berikut:
1. Pastikan terdapat data array menu restoran lengkap (minimal 8-12 item) yang mencakup kategori Makanan (contoh: Lele Goreng Krispi, Ayam Bakar, Nasi Goreng, Tahu/Tempe Goreng), Minuman (contoh: Es Teh Manis, Es Jeruk, Kopi Susu), dan Paket (contoh: Paket Lele + Es Teh).
2. Pastikan fungsi `renderMenu()` langsung dipanggil saat halaman selesai dimuat (gunakan pengecekan `if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();`) agar kartu-kartu menu langsung muncul di dalam iframe.
3. Pastikan setiap kartu menu menampilkan foto/ikon, nama menu, kategori, harga Rupiah, dan tombol **+ Tambah** yang terhubung langsung ke panel **Keranjang Pesanan** di sebelah kanan.
4. Pastikan kotak pencarian dan tombol filter kategori (**Semua, Makanan, Minuman, Paket**) langsung memfilter daftar menu tersebut secara real-time tanpa error JavaScript."
- **Perubahan Diterapkan:**
  - Gagal merevisi customHtml via gemini-3.5-flash-lite: Kuota / rate limit Gemini API terlampaui (Gemini API (gemini-3.8-flash) HTTP 429 — You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-3.8-flash, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 16h12m13.610055677s.). Tunggu sebentar atau ganti API Key.. Silakan coba kirim ulang.
