# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 11.08.58 |
| **Brand / Produk Klien** | Pondok Pesantren As Salafiyyah As Syafiiyyah |
| **Slug Proyek** | `pondok-pesantren-as-salafiyyah-as-syafiiyyah` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Published (Siap Live) |
| **Total Revisi** | 2 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah&mode=live |

---

## 2. Prompt Asli Klien

> Develop a comprehensive web platform for 'Pondok Pesantren As Salafiyyah As Syafiiyyah' utilizing a Professional Tosca Blue and Light Gray theme. Core functional features: 1. Dynamic Registration module with document upload capability and real-time status tracking. 2. Integrated Payment Gateway simulation for bank transfers supporting unique payment codes and verification workflow. 3. Functional Santri Book Store with search, category filter, cart, and order summary generation. 4. Clean dashboard interface optimized for both prospective santri guardians and administrative staff.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Pondok Pesantren As Salafiyyah As Syafiiyyah
- **Tantangan Bisnis:** Mengelola proses pendaftaran santri baru, simulasi pembayaran transparan, dan sistem pemesanan kitab secara digital yang terintegrasi dengan baik.
- **Target Pasar:** Orang tua santri, calon santri, serta masyarakat yang ingin mengakses informasi dan literatur pesantren secara online.
- **Kebutuhan / Alur Utama:** Modul pendaftaran dinamis dengan upload dokumen, simulasi payment gateway untuk transfer bank, toko kitab online dengan filter kategori, serta dashboard admin dan wali santri.
- **Nuansa & Warna:** Toska profesional dan abu-abu terang yang memberikan kesan modern, bersih, dan terpercaya.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Pondok Pesantren As Salafiyyah As Syafiiyyah** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Toska profesional dan abu-abu terang yang memberikan kesan modern, bersih, dan terpercaya.*.
- **Target Audiens:** Orang tua santri, calon santri, serta masyarakat yang ingin mengakses informasi dan literatur pesantren secara online..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk Pondok Pesantren As Salafiyyah As Syafiiyyah.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Pondok Pesantren As Salafiyyah As Syafiiyyah.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (2)

### Revisi #2 — 10.22 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Tambahkan section metode pembayaran pada alur registrasi, tampilkan pilihan QRIS dinamis untuk semua e-wallet dan logo bank utama (BCA, Mandiri, BNI, BRI) dengan nomor virtual account, serta tambahkan tombol konfirmasi pembayaran otomatis via WhatsApp."
- **Perubahan Diterapkan:**
  - Pesan otomatis WhatsApp diperbarui
  - Daftar pertanyaan FAQ diperbarui
  - Daftar Keunggulan / Fitur diperbarui (4 item)

### Revisi #1 — 09.50 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "rubah semua nomor whatsapp nya jadi nomor saya 082179783208, rubah semuanya yang bersangkutan dengan whatsapp"
- **Perubahan Diterapkan:**
  - Mengubah nomor WhatsApp tujuan menjadi 6282179783208 pada seluruh tombol dan integrasi pesan otomatis.
