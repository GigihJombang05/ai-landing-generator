# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 14.49.46 |
| **Brand / Produk Klien** | Kopi Senja |
| **Slug Proyek** | `kopi-senja` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 3 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Kopi Senja
- **Tantangan Bisnis:** Menjangkau pelanggan lokal lebih luas secara online serta memudahkan pemesanan menu minuman dan makanan tanpa harus mengantre panjang di kasir kafe.
- **Target Pasar:** Anak muda, pekerja kantoran, dan mahasiswa pencinta kopi serta matcha yang menyukai tempat nongkrong estetik dan praktis memesan via digital.
- **Kebutuhan / Alur Utama:** Katalog menu interaktif (kopi dan matcha), fitur keranjang belanja, dan tombol checkout pesanan langsung ke WhatsApp.
- **Nuansa & Warna:** Nuansa hangat dan earthy dengan perpaduan warna hijau matcha, cokelat kopi susu, dan krem senja yang estetik.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Kopi Senja** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa hangat dan earthy dengan perpaduan warna hijau matcha, cokelat kopi susu, dan krem senja yang estetik.*.
- **Target Audiens:** Anak muda, pekerja kantoran, dan mahasiswa pencinta kopi serta matcha yang menyukai tempat nongkrong estetik dan praktis memesan via digital..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk Kopi Senja.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Kopi Senja.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (3)

### Revisi #3 — 14.49 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan untuk halaman keranjang berbentuk modal pop up yang muncul di tengah bukan di samping sebelah kanan, dan ubah nomor whatsaap jadi 082179783208, rubah semuanya yanga bersangkutan dengan whatsapp"
- **Perubahan Diterapkan:**
  - Subheadline Hero diperbarui
  - Daftar Keunggulan / Fitur diperbarui (4 item)
  - Testimoni pelanggan diperbarui (2 ulasan)

### Revisi #2 — 14.49 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan untuk halaman keranjang berbentuk modal pop up yang muncul di tengah, dan ubah nomor whatsaap jadi 082179783208, rubah semuanya yanga bersangkutan dengan whatsapp"
- **Perubahan Diterapkan:**
  - Daftar pertanyaan FAQ diperbarui
  - Daftar Keunggulan / Fitur diperbarui (4 item)
  - Testimoni pelanggan diperbarui (2 ulasan)

### Revisi #1 — 14.48 (Mode Chat • Fallback Lokal)
- **Instruksi Klien:** "buatkan untuk halaman keranjang berbentuk modal pop up yang muncul di tengah, dan ubah nomor whatsaap jadi 082179783208, rubah semuanya yanga bersangkutan dengan whatsapp"
- **Perubahan Diterapkan:**
  - Tombol CTA: "Pesan Menu via WhatsApp" → "Hubungi via WhatsApp"
  - Nomor WhatsApp: 6281234567890 → 6282179783208
