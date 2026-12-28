# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 10.08.40 |
| **Brand / Produk Klien** | PrintLab Modern |
| **Slug Proyek** | `printlab-modern` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 7 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printlab-modern |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printlab-modern&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan landing page e-commerce percetakan modern dengan warna dasar dark gray dan aksen neon cyan. Fitur utama: katalog produk cetak (banner, stiker, kartu nama), kalkulator harga otomatis berdasarkan ukuran dan kuantitas, tombol upload file desain pelanggan (.pdf/.cdr/.ai), serta integrasi keranjang belanja dan checkout pembayaran otomatis via Midtrans.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** PrintLab Modern
- **Tantangan Bisnis:** Kesulitan mengelola pesanan cetak custom dengan spesifikasi ukuran dan file desain yang bervariasi tanpa proses konfirmasi manual yang memakan waktu.
- **Target Pasar:** Pelaku UMKM, desainer grafis, corporate procurement, dan penyelenggara event yang membutuhkan layanan cetak cepat secara online.
- **Kebutuhan / Alur Utama:** Katalog produk cetak interaktif, kalkulator harga otomatis berdasarkan ukuran dan kuantitas, fitur upload file desain (.pdf/.cdr/.ai), serta integrasi keranjang belanja dan checkout otomatis via Midtrans.
- **Nuansa & Warna:** Dark gray modern dengan aksen neon cyan yang futuristis dan profesional

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **PrintLab Modern** dengan palet **Sunset Energetic** (`sunset` — Primary `#EA580C`, Secondary `#F59E0B`) dan nuansa *Dark gray modern dengan aksen neon cyan yang futuristis dan profesional*.
- **Target Audiens:** Pelaku UMKM, desainer grafis, corporate procurement, dan penyelenggara event yang membutuhkan layanan cetak cepat secara online..
- **Keputusan Terakhir:** Palet "Sunset Energetic" & arsitektur 9 section dirancang khusus untuk PrintLab Modern.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk PrintLab Modern.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (7)

### Revisi #7 — 10.08 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Sediakan dua tombol berdampingan di dalam Featured Payment Banner: tombol primer 'Bayar Sekarang' untuk membuka modal pop-up pembayaran secara instan, dan tombol sekunder 'Detail' untuk melihat rincian order, dengan styling yang sangat kontras agar mudah ditekan."
- **Perubahan Diterapkan:**
  - Menambahkan tombol sekunder 'Detail' berdampingan dengan tombol primer 'Bayar Sekarang' pada hero banner untuk akses rincian order.

### Revisi #6 — 10.07 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Tambahkan tombol 'Bayar Sekarang' dengan warna aksen utama berikon kartu/dompet di samping tombol 'Kirim ke WhatsApp' pada setiap kartu pesanan di area daftar pesanan. Ketika diklik, tombol ini harus memicu komponen modal/pop-up pembayaran instan yang menampilkan ringkasan nominal dan opsi metode pembayaran (QRIS & Transfer Bank)."
- **Perubahan Diterapkan:**
  - Menambahkan integrasi tombol 'Bayar Sekarang' berikon dompet/kartu pada setiap kartu produk di section transaksi untuk membuka popup modal pembayaran instan QRIS & Transfer Bank.

### Revisi #5 — 10.06 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Tambahkan tombol 'Bayar Sekarang' dengan warna aksen utama berikon kartu/dompet di samping tombol 'Kirim ke WhatsApp' pada setiap kartu pesanan di area daftar pesanan. Ketika diklik, tombol ini harus memicu komponen modal/pop-up pembayaran instan yang menampilkan ringkasan nominal dan opsi metode pembayaran (QRIS & Transfer Bank).

tolong revisi dengan baik dan teliti"
- **Perubahan Diterapkan:**
  - Menambahkan integrasi tombol 'Bayar Sekarang' berikon dompet/kartu pada setiap kartu pesanan di area katalog/transaksi.
  - Mengonfigurasi tombol tersebut untuk memicu modal pop-up pembayaran instan QRIS dan Transfer Bank.

### Revisi #4 — 10.04 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Pada kartu konfirmasi order di screenshot, ubah tombol oranye 'Kirim Order ke WhatsApp' menjadi 'Bayar Sekarang' dengan warna oranye aksen gradient (sesuai palet sunset). Saat tombol diklik, trigger modal/pop-up interaktif yang menampilkan pilihan metode pembayaran online (QRIS dan Transfer Bank) serta tombol konfirmasi pembayaran."
- **Perubahan Diterapkan:**
  - Mengubah teks tombol konfirmasi order/CTA menjadi 'Bayar Sekarang' dengan gaya gradasi palet sunset.
  - Mengonfigurasi aksi klik tombol untuk menampilkan modal interaktif pilihan metode pembayaran QRIS dan Transfer Bank.

### Revisi #3 — 10.03 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Pada kartu konfirmasi order di screenshot, pertahankan tombol 'Kirim Order ke WhatsApp' di sebelah kiri, lalu tambahkan tombol baru berwarna hijau/oranye kontras bertuliskan 'Bayar Sekarang' di sebelahnya. Ketika tombol 'Bayar Sekarang' diklik, tampilkan modal/pop-up pembayaran online yang memuat opsi QRIS dan transfer bank."
- **Perubahan Diterapkan:**
  - Menambahkan tombol 'Bayar Sekarang' di sebelah tombol 'Kirim Order ke WhatsApp' pada kartu konfirmasi pesanan.
  - Mengonfigurasi modal/pop-up pembayaran online yang memuat opsi QRIS dan transfer bank saat tombol 'Bayar Sekarang' diklik.

### Revisi #2 — 10.00 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Implementasikan sistem modal popup interaktif untuk halaman pembayaran yang muncul secara mulus ketika tombol 'Pesan Sekarang' atau 'Checkout' diklik pada keranjang/halaman kustomisasi. Integrasikan opsi QRIS dengan kode QR dinamis dan nomor rekening transfer bank langsung di dalam modal tersebut."
- **Perubahan Diterapkan:**
  - Menambahkan konfigurasi sistem modal popup interaktif untuk halaman pembayaran QRIS dan transfer bank pada modul transaksi produk.

### Revisi #1 — 09.57 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Tambahkan modul pilihan pembayaran QRIS dan transfer bank pada halaman checkout, serta sediakan tombol 'Konfirmasi Pembayaran via WhatsApp' yang terhubung langsung ke nomor 082179783208. Pastikan seluruh elemen footer, halaman contact, dan floating button WhatsApp telah menggunakan nomor 082179783208."
- **Perubahan Diterapkan:**
  - Menambahkan opsi modul pembayaran QRIS dan transfer bank pada halaman checkout.
  - Mengubah teks tombol CTA utama dan footer menjadi 'Konfirmasi Pembayaran via WhatsApp'.
  - Memperbarui nomor WhatsApp tujuan dan floating button ke nomor 6282179783208.
