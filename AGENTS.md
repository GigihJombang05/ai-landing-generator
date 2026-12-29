# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 13.50.13 |
| **Brand / Produk Klien** | DapurKilat POS & Kitchen |
| **Slug Proyek** | `dapurkilat-pos-kitchen` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 1 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapurkilat-pos-kitchen |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapurkilat-pos-kitchen&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website percetakan digital dan produksi custom order bernama KaryaKilat Print bertema industrial modern kontras (Sunset), dilengkapi form spesifikasi ukuran, bahan, jumlah dengan diskon grosir otomatis, estimasi harga instan, dan konfirmasi order WhatsApp.
> Rencana Teknis 3 Lapis:
> - UI/UX: Palet industrial kontras tinggi (Sunset/Crimson), tipografi Space Grotesk + Mono untuk angka spesifikasi, hero full-bleed + galeri hasil produksi.
> - Frontend: Form kalkulator custom order interaktif (pilih produk, ukuran, bahan, qty dengan diskon grosir otomatis & validasi deadline).
> - Backend: Simpan katalog & spesifikasi ke public.sites (POST /api/sites), simpan order berkode ORD- ke POST /api/orders, dan bukti DP ke POST /api/payment-proofs.
> Permintaan Asli Klien: Buatkan saya aplikasi vos atau kasir yang metodenya adalah Customer datang kemudian dia memesan banyak menu kemudian diselamatkan banyak menu akan memilih meja Kemudian kami memilih meja dia akan memilih pembayarannya menggunakan tunai kemudian transfer atau juris yang tunai nanti membutuhkan juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10.000 Rp20.000 Rp20.000 Rp100.000 dengan adik model pembelajaran Kemudian pada saat saya pencet ee selesai atau check out maka akan masuk ke proses cetak printer thermal atau dan sekaligus masuk ke dashboard-nya saya untuk bisa itu akan mulai mengolah misalnya 10 invoice eee masing-masing voice lelenya itu ada tiga tujuh enam satu per info lebih beda-beda dan di dashboard-nya di-shot itu tidak langsung muncul otomatis untuk memisah dan mereka eee 10 itu sebenarnya butuh menggoreng lele berapa membuat SK berapa dan sebelumnya proses produksi menjadi lebih kecil karena tidak perlu memproduksi atau memproduksi Nah karena sudah per info seperti tadi eee Sehingga nantinya Setelah semua selesai maka dan saya akan memisah sesuai dengan invoice untuk diberikan ke media masing-masing seperti itu poes plus manajemen ee dapur dan juga layanan finansial rekab
> buatkan websitenya

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** DapurKilat POS & Kitchen
- **Tantangan Bisnis:** Restoran mengalami kesulitan dalam merekap pesanan manual dari meja pelanggan, membagi jenis menu per invoice secara otomatis ke printer thermal dapur, serta menghitung manajemen produksi bahan baku secara real-time.
- **Target Pasar:** Pemilik restoran, kafe, dan bisnis kuliner yang membutuhkan sistem POS kasir cepat dengan integrasi cetak struk dapur dan manajemen rekap finansial.
- **Kebutuhan / Alur Utama:** Sistem POS kasir interaktif, pemilihan meja, kalkulator uang tunai/transfer, integrasi cetak printer thermal otomatis terpisah per jenis menu ke dapur, dan dashboard rekapitulasi finansial.
- **Nuansa & Warna:** Nuansa merah crimson dan oranye sunset yang tegas, energik, dan kontras tinggi khas operasional dapur cepat.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **DapurKilat POS & Kitchen** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa merah crimson dan oranye sunset yang tegas, energik, dan kontras tinggi khas operasional dapur cepat.*.
- **Target Audiens:** Pemilik restoran, kafe, dan bisnis kuliner yang membutuhkan sistem POS kasir cepat dengan integrasi cetak struk dapur dan manajemen rekap finansial..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" dan tone "Hangat, Menggugah & Dekat dengan Pelanggan" ditetapkan sesuai industri DapurKilat POS & Kitchen.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** 5 blok komponen responsif (Desktop & Mobile) berhasil dirakit spesifik untuk DapurKilat POS & Kitchen.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (1)

### Revisi #1 — 13.50 (Mode Chat • Gemini AI (`gemini-3.8-flash`))
- **Instruksi Klien:** "Terapkan gaya referensi Emerald Prestige & Trust untuk DapurKilat POS & Kitchen: ubah tema warna ke hijau matcha/zamrud dengan aksen emas lembut (mode heritage terang), gunakan hero full-bleed berwibawa dengan tipografi Playfair Serif & Sans yang elegan serta section statistik kepercayaan yang rapi.

Rencana Teknis 3 Lapis:
- UI/UX: Gaya Emerald Prestige & Trust: Emerald Heritage, komposisi Full-Bleed + Stats, tipografi Playfair Serif + Sans.
- Frontend: Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya Emerald Prestige & Trust secara responsif.
- Backend: Simpan pembaruan paletteId (matcha), colorMode (heritage), dan fontPair ke PostgreSQL (POST /api/sites) & sinkronkan AGENTS.md/PRD.md."
- **Perubahan Diterapkan:**
  - Primary Color: #991B1B → #2F6B4F
  - Accent Color: → #EAB308
  - Subheadline Hero diperbarui
  - Badge Hero: "Freshly Crafted Every Day" → "Emerald Prestige & Trust"
  - Kuota "Cetak Stiker Kemasan Vinyl (per 100 pcs)": - → 12 seat
  - Kuota "Spanduk / Roll Banner HD": - → 10 seat
  - Kuota "Standing Pouch / Box Custom (per 250 pcs)": - → 8 seat
  - Kuota "Seragam / Kaos Sablon Custom (per 12 pcs)": - → 5 seat
  - Section ditambahkan: Statistik Mengambang
  - Konten Tentang Kami (About) diperbarui
  - Daftar pertanyaan FAQ diperbarui
  - Daftar Keunggulan / Fitur diperbarui (4 item)
