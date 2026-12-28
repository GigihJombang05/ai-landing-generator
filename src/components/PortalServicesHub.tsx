"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  CreditCard,
  Database,
  Download,
  FileText,
  GraduationCap,
  Loader2,
  LogIn,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCheck,
  X,
} from "lucide-react";
import { APP_CONFIG } from "@/config/appConfig";
import {
  isPesantrenText,
  resolveBusinessFlow,
  resolveCtaHref,
} from "@/lib/agentEngine";
import {
  formatRupiah,
  getBusinessOrders,
  searchOrdersAsync,
  syncBusinessOrders,
} from "@/lib/orderStorage";
import { savePaymentProofAsync } from "@/lib/siteStorage";
import type {
  BusinessOrderRecord,
  LandingPageData,
  PaymentProofRecord,
  ThemePalette,
} from "@/types/generator";

export type PortalModalKind =
  | null
  | "status"
  | "payment"
  | "schedule"
  | "portal_login";

interface PortalServicesHubProps {
  page: LandingPageData;
  palette: ThemePalette;
  accentColor: string;
  isMobile: boolean;
  hideCardGrid?: boolean;
  activeModal: PortalModalKind;
  onOpenModal: (modal: PortalModalKind) => void;
  onCloseModal: () => void;
}

interface DailyScheduleRow {
  time: string;
  activity: string;
  detail: string;
}

interface DownloadableDocItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  content: string;
  filename: string;
}

function downloadTextDocument(filename: string, content: string): void {
  if (typeof window === "undefined") return;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function formatOrderTimestamp(iso?: string): string {
  if (!iso) return "-";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function PortalServicesHub({
  page,
  palette,
  accentColor,
  isMobile,
  hideCardGrid = false,
  activeModal,
  onOpenModal,
  onCloseModal,
}: PortalServicesHubProps) {
  const flow = useMemo(() => resolveBusinessFlow(page), [page]);
  const slug = page.seo.slug || "client-site";
  const combinedContext = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline}`;
  const isPesantren = isPesantrenText(combinedContext);
  const ctaHref = resolveCtaHref(page);

  // Live orders for status lookup & payment code selector
  const [recentOrders, setRecentOrders] = useState<BusinessOrderRecord[]>([]);
  const [ordersFromApi, setOrdersFromApi] = useState(false);

  // Modal 1: Status Lookup
  const [statusQuery, setStatusQuery] = useState("");
  const [statusResults, setStatusResults] = useState<BusinessOrderRecord[]>([]);
  const [statusSearched, setStatusSearched] = useState(false);
  const [isSearchingStatus, setIsSearchingStatus] = useState(false);

  // Modal 2: Payment & Upload Proof (POST /api/payment-proofs)
  const [paymentCode, setPaymentCode] = useState("");
  const [senderName, setSenderName] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [proofFileName, setProofFileName] = useState("");
  const [proofFileSizeKb, setProofFileSizeKb] = useState(0);
  const [proofPreviewUrl, setProofPreviewUrl] = useState<string | undefined>(
    undefined
  );
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isUploadingProof, setIsUploadingProof] = useState(false);
  const [submittedProof, setSubmittedProof] =
    useState<PaymentProofRecord | null>(null);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Modal 3: Schedule & Documents tab
  const [scheduleTab, setScheduleTab] = useState<"schedule" | "docs">(
    "schedule"
  );

  // Modal 4: Portal Login (Quick Session via REG-... / Name)
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loggedInOrder, setLoggedInOrder] =
    useState<BusinessOrderRecord | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Sync live orders whenever a modal opens
  useEffect(() => {
    if (!activeModal) return;
    let cancelled = false;
    setRecentOrders(getBusinessOrders(slug));
    void syncBusinessOrders(slug).then(({ orders, apiConnected }) => {
      if (!cancelled) {
        setRecentOrders(orders);
        setOrdersFromApi(apiConnected);
        if (orders.length > 0 && !paymentCode) {
          setPaymentCode(orders[0].bookingCode);
          setSenderName(orders[0].customerName);
          if (orders[0].totalAmount > 0) {
            setTransferAmount(String(orders[0].totalAmount));
          }
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeModal, slug, paymentCode]);

  const primaryServiceCard = useMemo(() => {
    if (isPesantren) {
      return {
        title: "Pendaftaran Santri Baru (PSB)",
        badge: "Kuota Real-Time",
        description:
          "Formulir PSB online lengkap pilihan program Salafiyah, Tahfidz & Madrasah dengan kode REG-... otomatis.",
        cta: "Mulai Daftar PSB",
        icon: GraduationCap,
      };
    }
    switch (flow.businessFlowType) {
      case "package_registration":
        return {
          title: "Pendaftaran Paket & Program",
          badge: "Kuota Live",
          description:
            "Pilih paket/program sesuai kebutuhan, hitung total biaya peserta, dan amankan kuota seat langsung.",
          cta: "Daftar Paket",
          icon: ClipboardCheck,
        };
      case "booking_schedule":
        return {
          title: "Booking Jadwal & Slot Jam",
          badge: "Slot Real-Time",
          description:
            "Cek ketersediaan jadwal kosong per jam, kunci slot pilihan Anda, dan terima E-Tiket booking instan.",
          cta: "Pilih Jadwal",
          icon: CalendarClock,
        };
      case "catalog_cart":
        return {
          title: "Katalog Produk & Keranjang",
          badge: "Order Online",
          description:
            "Jelajahi menu/produk unggulan, atur jumlah pesanan di keranjang, dan checkout otomatis.",
          cta: "Buka Katalog",
          icon: Sparkles,
        };
      case "custom_order":
        return {
          title: "Kalkulator & Custom Order",
          badge: "Estimasi Instan",
          description:
            "Tentukan ukuran, bahan, dan kuantitas produksi untuk melihat estimasi biaya otomatis.",
          cta: "Hitung Estimasi",
          icon: Sparkles,
        };
      case "appointment":
        return {
          title: "Reservasi & Janji Temu",
          badge: "Tanpa Antre",
          description:
            "Pilih layanan, tanggal, dan jam kedatangan untuk konfirmasi jadwal secara langsung.",
          cta: "Buat Janji",
          icon: CalendarClock,
        };
      default:
        return {
          title: "Pengajuan Paket & Proposal",
          badge: "Respon Cepat",
          description:
            "Pilih paket layanan yang sesuai target bisnis Anda dan kirimkan brief kebutuhan proyek.",
          cta: "Ajukan Proposal",
          icon: ClipboardCheck,
        };
    }
  }, [flow.businessFlowType, isPesantren]);

  const dailySchedule: DailyScheduleRow[] = useMemo(() => {
    if (isPesantren) {
      return [
        {
          time: "04:00 – 05:30",
          activity: "Sholat Subuh Berjamaah & Ngaji Al-Qur'an",
          detail: "Setoran hafalan tahfidz & tadarus pagi bersama asatidz.",
        },
        {
          time: "07:30 – 12:00",
          activity: "Madrasah Diniyah & Kajian Kitab Kuning",
          detail: "Pendalaman Fiqh Syafi'i, Nahwu Shorof, Tauhid & Akhlak.",
        },
        {
          time: "13:30 – 15:00",
          activity: "Sorogan Kitab & Muthola'ah Mandiri",
          detail: "Bimbingan baca kitab per santri dan persiapan materi.",
        },
        {
          time: "16:00 – 17:30",
          activity: "Pengajian Bandongan & Ekstrakurikuler",
          detail: "Kajian kitab bersama pengasuh, khitobah & bahasa Arab.",
        },
        {
          time: "19:30 – 21:30",
          activity: "Sholat Isya, Lalaran Nadzom & Musyawarah",
          detail: "Diskusi fiqh (Bahtsul Masail) dan evaluasi harian asrama.",
        },
      ];
    }

    return [
      {
        time: "08:00 – 10:00",
        activity: "Sesi Pembukaan & Verifikasi Pesanan Pagi",
        detail: `Tim ${page.brandName} memverifikasi booking, registrasi & antrean masuk.`,
      },
      {
        time: "10:00 – 15:00",
        activity: "Layanan Utama & Konsultasi Aktif",
        detail: `Pelaksanaan layanan inti ${flow.businessFlowTitle} dan pendampingan pelanggan.`,
      },
      {
        time: "15:00 – 18:00",
        activity: "Konfirmasi Pembayaran & Pembaruan Status",
        detail:
          "Verifikasi bukti transfer, pembaruan kuota/slot, dan pengiriman dokumen konfirmasi.",
      },
      {
        time: "18:00 – 21:00",
        activity: "Layanan Online & Sekretariat WhatsApp",
        detail:
          "Pendaftaran, booking jadwal besok, serta konsultasi cepat melalui portal digital 24/7.",
      },
    ];
  }, [flow.businessFlowTitle, isPesantren, page.brandName]);

  const downloadableDocs: DownloadableDocItem[] = useMemo(() => {
    const itemsSummary = flow.businessFlowItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.category}) — ${formatRupiah(item.price)} ${item.unitLabel}\n   ${item.durationOrQuota}\n   ${item.description}`
      )
      .join("\n\n");

    if (isPesantren) {
      return [
        {
          id: "doc-brosur-psb",
          title: "Brosur Resmi PSB & Rincian Biaya Pendidikan",
          badge: "Brosur PSB",
          description:
            "Informasi lengkap program Salafiyah, Tahfidz, Madrasah, rincian biaya awal, dan alur daftar ulang.",
          filename: `brosur-psb-${slug}.txt`,
          content: `BROSUR RESMI PENDAFTARAN SANTRI BARU (PSB)\n${page.brandName}\n=====================================================\n\nTentang Lembaga:\n${page.aboutDescription || page.hero.subheadline}\n\nDaftar Program & Rincian Biaya:\n${itemsSummary}\n\nAlur Pendaftaran:\n${flow.businessFlowSteps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\nKontak Sekretariat PSB:\nWhatsApp: +${page.ctaWhatsappNumber || "6281234567890"}\n`,
        },
        {
          id: "doc-kurikulum-kitab",
          title: "Daftar Kitab Kuning & Jadwal Harian Santri",
          badge: "Kurikulum Salaf",
          description:
            "Ringkasan kurikulum kitab turats (Safinatun Najah, Fathul Qorib, Jurumiyah, Imriti, Ta'lim Muta'allim) & jadwal mukim.",
          filename: `kurikulum-jadwal-${slug}.txt`,
          content: `KURIKULUM KITAB KUNING & JADWAL HARIAN SANTRI\n${page.brandName}\n=====================================================\n\nKajian Kitab Utama:\n- Fiqh Madzhab Syafi'i: Safinatun Najah, Fathul Qorib, Fathul Mu'in\n- Nahwu & Shorof: Al-Ajurumiyah, Al-Imriti, Amtsilah Tashrifiyah\n- Akhlak & Adab: Ta'limul Muta'allim, Washoya Al-Abaa'\n- Al-Qur'an: Tahsin, Tajwid & Tahfidz Bersanad\n\nJadwal Kegiatan Harian:\n${dailySchedule.map((row) => `${row.time} | ${row.activity} — ${row.detail}`).join("\n")}\n`,
        },
        {
          id: "doc-berkas-syarat",
          title: "Checklist Persyaratan Berkas & Tata Tertib Asrama",
          badge: "Persyaratan",
          description:
            "Daftar dokumen yang wajib dibawa saat daftar ulang santri baru serta pedoman tata tertib mukim.",
          filename: `persyaratan-berkas-${slug}.txt`,
          content: `PERSYARATAN BERKAS DAFTAR ULANG SANTRI BARU\n${page.brandName}\n=====================================================\n\n1. Bukti Kode Registrasi Online (REG-...)\n2. Fotokopi Kartu Keluarga (KK) & Akta Kelahiran (2 lembar)\n3. Fotokopi KTP Orang Tua / Wali Santri\n4. Pas Foto Berwarna 3x4 (4 lembar, latar belakang merah/biru)\n5. Surat Keterangan Sehat & Bukti Pembayaran Administrasi\n`,
        },
      ];
    }

    return [
      {
        id: "doc-katalog",
        title: `Brosur & Daftar Harga Resmi ${page.brandName}`,
        badge: "Daftar Harga",
        description:
          "Ringkasan lengkap paket layanan, harga transparan, dan keunggulan utama dalam format dokumen.",
        filename: `brosur-layanan-${slug}.txt`,
        content: `BROSUR & DAFTAR LAYANAN RESMI\n${page.brandName}\n=====================================================\n\n${page.hero.headline}\n${page.hero.subheadline}\n\nDaftar Layanan & Harga:\n${itemsSummary}\n\nLangkah Pemesanan:\n${flow.businessFlowSteps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\nWhatsApp Resmi: +${page.ctaWhatsappNumber || "6281234567890"}\n`,
      },
      {
        id: "doc-panduan",
        title: "Panduan Transaksi, Jadwal & Konfirmasi Pembayaran",
        badge: "Panduan",
        description:
          "Jam operasional, alur verifikasi bukti transfer, serta kontak layanan pelanggan resmi.",
        filename: `panduan-layanan-${slug}.txt`,
        content: `PANDUAN LAYANAN & JADWAL OPERASIONAL\n${page.brandName}\n=====================================================\n\nJadwal Layanan:\n${dailySchedule.map((row) => `${row.time} | ${row.activity} — ${row.detail}`).join("\n")}\n\nKonfirmasi Pembayaran:\nBank ${APP_CONFIG.bankName} • No. Rek ${APP_CONFIG.bankAccountNumber}\n`,
      },
    ];
  }, [dailySchedule, flow, isPesantren, page, slug]);

  const handleRunStatusSearch = async (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = statusQuery.trim();
    if (!cleaned) return;
    setIsSearchingStatus(true);
    setStatusSearched(true);
    const { orders, fromApi } = await searchOrdersAsync(slug, cleaned);
    setStatusResults(orders);
    setOrdersFromApi(fromApi);
    setIsSearchingStatus(false);
  };

  const handleProofFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setPaymentError("Ukuran file bukti transfer maksimal 5 MB.");
      return;
    }
    setPaymentError(null);
    setProofFileName(file.name);
    setProofFileSizeKb(Math.max(1, Math.round(file.size / 1024)));

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setProofPreviewUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setProofPreviewUrl(undefined);
    }
  };

  const handleSubmitPaymentProof = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!senderName.trim()) {
      setPaymentError("Mohon isi nama pengirim / wali / pemesan.");
      return;
    }
    if (!proofFileName) {
      setPaymentError("Mohon pilih file bukti transfer (.jpg, .png, atau .pdf).");
      return;
    }
    setPaymentError(null);
    setIsUploadingProof(true);

    const metaPrefix = [
      paymentCode.trim() ? `[${paymentCode.trim().toUpperCase()}]` : "",
      senderName.trim(),
      transferAmount.trim() ? `Rp${transferAmount.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" - ");

    const record: PaymentProofRecord = {
      fileName: metaPrefix ? `${metaPrefix} | ${proofFileName}` : proofFileName,
      fileSizeKb: proofFileSizeKb,
      uploadedAt: new Date().toISOString(),
      status: "pending_verification",
      previewDataUrl: proofPreviewUrl,
    };

    await savePaymentProofAsync(slug, record);
    setSubmittedProof(record);
    setIsUploadingProof(false);
  };

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(APP_CONFIG.bankAccountNumber);
    } catch {
      const el = document.createElement("textarea");
      el.value = APP_CONFIG.bankAccountNumber;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedAccount(true);
    window.setTimeout(() => setCopiedAccount(false), 2000);
  };

  const handlePortalLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    const clean = loginIdentifier.trim();
    if (!clean) {
      setLoginError("Masukkan kode registrasi (contoh: REG-...) atau nama Anda.");
      return;
    }
    setLoginError(null);
    setIsLoggingIn(true);
    const { orders } = await searchOrdersAsync(slug, clean);
    setIsLoggingIn(false);
    if (orders.length === 0) {
      setLoggedInOrder(null);
      setLoginError(
        `Data dengan kode/nama "${clean}" belum ditemukan. Silakan lakukan pendaftaran terlebih dahulu di form utama.`
      );
      return;
    }
    setLoggedInOrder(orders[0]);
  };

  const serviceCards = [
    {
      id: "main-flow",
      title: primaryServiceCard.title,
      badge: primaryServiceCard.badge,
      description: primaryServiceCard.description,
      ctaLabel: primaryServiceCard.cta,
      icon: primaryServiceCard.icon,
      onClick: () => {
        const el = document.getElementById("layanan");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      },
    },
    {
      id: "check-status",
      title: isPesantren
        ? "Cek Data & Status Santri"
        : "Cek Status Pendaftaran / Pesanan",
      badge: "Sinkron Database",
      description: isPesantren
        ? "Lacak status berkas PSB, jadwal tes masuk, dan nomor registrasi santri berdasarkan kode REG-... atau nama."
        : "Cari status transaksi, kode booking, atau konfirmasi registrasi Anda secara real-time dari server.",
      ctaLabel: "Lihat Detail",
      icon: Search,
      onClick: () => onOpenModal("status"),
    },
    {
      id: "payment-proof",
      title: isPesantren
        ? "Pembayaran & Unggah Bukti PSB"
        : "Pembayaran & Unggah Bukti",
      badge: "Verifikasi Cepat",
      description: isPesantren
        ? "Lihat rekening resmi pondok dan unggah bukti transfer administrasi santri baru agar segera diverifikasi panitia."
        : "Konfirmasi transfer pembayaran dengan mengunggah bukti transaksi langsung ke sistem administrasi.",
      ctaLabel: "Lihat Detail",
      icon: CreditCard,
      onClick: () => {
        setSubmittedProof(null);
        setPaymentError(null);
        onOpenModal("payment");
      },
    },
    {
      id: "docs-schedule",
      title: isPesantren
        ? "Brosur PSB & Jadwal Harian Santri"
        : "Dokumen, Brosur & Jadwal Layanan",
      badge: "Unduh Gratis",
      description: isPesantren
        ? "Akses jadwal kegiatan harian asrama, daftar kitab kuning yang dikaji, persyaratan berkas, dan brosur resmi."
        : "Lihat jadwal operasional layanan serta unduh brosur resmi, rincian paket, dan panduan pelanggan.",
      ctaLabel: "Lihat Detail",
      icon: BookOpen,
      onClick: () => {
        setScheduleTab("schedule");
        onOpenModal("schedule");
      },
    },
  ];

  const brandGradient = `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`;

  return (
    <>
      {/* Section Layanan Utama — 4 Interactive Production Cards (Rendered on Institution Portal) */}
      {!hideCardGrid && (
      <section
        id="layanan-utama"
        className="scroll-mt-24 border-b transition-colors duration-300"
        style={{
          backgroundColor: palette.pageBg,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto max-w-6xl ${
            isMobile ? "px-5 py-12" : "px-6 py-16 md:py-20"
          }`}
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
                <span>
                  {isPesantren
                    ? "Portal Digital Terpadu"
                    : "Akses Cepat Layanan"}
                </span>
              </div>
              <h2
                className={`mt-2 font-extrabold leading-tight tracking-tight ${
                  isMobile ? "text-2xl" : "text-3xl md:text-4xl"
                }`}
                style={{ color: palette.headingText }}
              >
                Layanan Utama {page.brandName}
              </h2>
              <p
                className="mt-2.5 text-sm leading-relaxed md:text-base"
                style={{ color: palette.mutedText }}
              >
                {isPesantren
                  ? "Seluruh layanan pendaftaran santri baru, pengecekan status berkas, konfirmasi pembayaran, hingga informasi jadwal kegiatan tersedia dalam satu portal."
                  : "Klik salah satu layanan di bawah untuk langsung melakukan transaksi, mengecek status pesanan, mengunggah bukti bayar, atau mengunduh brosur resmi."}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal("portal_login")}
              className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-extrabold shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.primary,
                color: palette.primary,
              }}
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>
                {isPesantren ? "Masuk Portal Santri / Wali" : "Masuk Portal"}
              </span>
            </button>
          </div>

          <div
            className={`mt-10 grid gap-5 ${
              isMobile
                ? "grid-cols-1"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {serviceCards.map((card, idx) => {
              const Icon = card.icon;
              const isPrimaryCard = idx === 0;
              return (
                <div
                  key={card.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: isPrimaryCard
                      ? palette.primary
                      : palette.borderColor,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1"
                    style={{
                      background: isPrimaryCard
                        ? `linear-gradient(90deg, ${palette.primary}, ${accentColor})`
                        : palette.borderColor,
                    }}
                  />

                  <div>
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background: isPrimaryCard
                            ? brandGradient
                            : palette.badgeBg,
                          color: isPrimaryCard
                            ? palette.onPrimaryText
                            : palette.primary,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
                        style={{
                          backgroundColor: isPrimaryCard
                            ? `${accentColor}22`
                            : palette.subtleBg,
                          color: isPrimaryCard
                            ? palette.headingText
                            : palette.primary,
                        }}
                      >
                        {card.badge}
                      </span>
                    </div>

                    <h3
                      className="text-base font-extrabold leading-snug tracking-tight"
                      style={{ color: palette.headingText }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="mt-2 text-xs leading-relaxed sm:text-[13px]"
                      style={{ color: palette.mutedText }}
                    >
                      {card.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={card.onClick}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold transition-all group-hover:gap-2.5"
                    style={{ color: palette.primary }}
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* Interactive Functional Modal Layer */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={onCloseModal}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border shadow-2xl"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.borderColor,
              color: palette.bodyText,
            }}
          >
            {/* Modal Header */}
            <div
              className="flex shrink-0 items-center justify-between gap-3 border-b px-6 py-4"
              style={{
                background: brandGradient,
                color: palette.onPrimaryText,
                borderColor: palette.borderColor,
              }}
            >
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold uppercase tracking-widest opacity-85">
                  {page.brandName}
                </div>
                <h3 className="truncate text-base font-extrabold sm:text-lg">
                  {activeModal === "status"
                    ? isPesantren
                      ? "Cek Data & Status Pendaftaran Santri"
                      : "Cek Status Pendaftaran & Pesanan"
                    : activeModal === "payment"
                      ? "Konfirmasi Pembayaran & Unggah Bukti"
                      : activeModal === "schedule"
                        ? isPesantren
                          ? "Jadwal Harian Santri & Brosur PSB"
                          : "Jadwal Layanan & Dokumen Resmi"
                        : isPesantren
                          ? "Masuk Portal Santri / Wali Santri"
                          : "Masuk Portal Pelanggan"}
                </h3>
              </div>

              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Tutup jendela layanan"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="min-h-0 flex-1 overflow-y-auto p-6">
              {/* 1. CEK STATUS PENDAFTARAN / PESANAN (GET /api/orders/:slug) */}
              {activeModal === "status" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-xs"
                    style={{
                      backgroundColor: palette.subtleBg,
                      borderColor: palette.borderColor,
                    }}
                  >
                    <span>
                      Masukkan kode registrasi (<strong>REG-...</strong> /{" "}
                      <strong>BKG-...</strong> / <strong>INV-...</strong>) atau{" "}
                      <strong>nama lengkap</strong>.
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      <Database className="h-3 w-3" />
                      {ordersFromApi ? "Terhubung Database" : "Cache Lokal"}
                    </span>
                  </div>

                  <form
                    onSubmit={handleRunStatusSearch}
                    className="flex flex-col gap-2.5 sm:flex-row"
                  >
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
                      <input
                        type="text"
                        value={statusQuery}
                        onChange={(e) => setStatusQuery(e.target.value)}
                        placeholder={
                          isPesantren
                            ? "Ketik kode REG-... atau nama calon santri..."
                            : "Ketik kode registrasi/booking atau nama..."
                        }
                        className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:ring-2"
                        style={{
                          backgroundColor: palette.pageBg,
                          borderColor: palette.borderColor,
                          color: palette.headingText,
                        }}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSearchingStatus}
                      className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold shadow-sm transition hover:brightness-110 disabled:opacity-60"
                      style={{
                        backgroundColor: palette.primary,
                        color: palette.onPrimaryText,
                      }}
                    >
                      {isSearchingStatus ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Search className="h-4 w-4" />
                      )}
                      <span>Cek Data</span>
                    </button>
                  </form>

                  {/* Search Results */}
                  {statusSearched && (
                    <div className="space-y-3">
                      {statusResults.length === 0 ? (
                        <div
                          className="rounded-2xl border border-dashed p-5 text-center text-xs"
                          style={{
                            borderColor: palette.borderColor,
                            color: palette.mutedText,
                          }}
                        >
                          Data untuk <strong>&ldquo;{statusQuery}&rdquo;</strong>{" "}
                          belum ditemukan. Pastikan penulisan kode/nama sesuai
                          atau lakukan pendaftaran baru di formulir utama.
                        </div>
                      ) : (
                        statusResults.map((ord) => (
                          <div
                            key={ord.id}
                            className="rounded-2xl border p-4 shadow-xs"
                            style={{
                              backgroundColor: palette.pageBg,
                              borderColor: palette.primary,
                            }}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className="rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold"
                                style={{
                                  backgroundColor: palette.badgeBg,
                                  color: palette.primary,
                                }}
                              >
                                {ord.bookingCode}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                                <CheckCircle2 className="h-3 w-3" />
                                {ord.status || "Tercatat / Menunggu Konfirmasi"}
                              </span>
                            </div>

                            <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                              <div>
                                <div className="text-[10px] uppercase opacity-65">
                                  {isPesantren ? "Nama Santri / Wali" : "Nama"}
                                </div>
                                <div
                                  className="font-bold"
                                  style={{ color: palette.headingText }}
                                >
                                  {ord.customerName} ({ord.customerPhone})
                                </div>
                              </div>
                              <div>
                                <div className="text-[10px] uppercase opacity-65">
                                  Program / Layanan
                                </div>
                                <div
                                  className="font-bold"
                                  style={{ color: palette.headingText }}
                                >
                                  {ord.itemName || flow.businessFlowTitle}
                                </div>
                              </div>
                              <div>
                                <div className="text-[10px] uppercase opacity-65">
                                  Total Biaya
                                </div>
                                <div
                                  className="font-extrabold"
                                  style={{ color: palette.primary }}
                                >
                                  {ord.totalAmount > 0
                                    ? formatRupiah(ord.totalAmount)
                                    : "Sesuai Konfirmasi"}
                                </div>
                              </div>
                              <div>
                                <div className="text-[10px] uppercase opacity-65">
                                  Waktu Pendaftaran
                                </div>
                                <div className="font-medium">
                                  {formatOrderTimestamp(ord.createdAt)}
                                </div>
                              </div>
                            </div>

                            <div className="mt-3.5 flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setPaymentCode(ord.bookingCode);
                                  setSenderName(ord.customerName);
                                  if (ord.totalAmount > 0) {
                                    setTransferAmount(String(ord.totalAmount));
                                  }
                                  onOpenModal("payment");
                                }}
                                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[11px] font-bold"
                                style={{
                                  backgroundColor: palette.primary,
                                  color: palette.onPrimaryText,
                                }}
                              >
                                <Upload className="h-3.5 w-3.5" />
                                <span>Unggah Bukti Bayar</span>
                              </button>
                              <a
                                href={ord.whatsappUrl || ctaHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-[11px] font-bold"
                                style={{
                                  borderColor: palette.borderColor,
                                  color: palette.headingText,
                                }}
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span>Konfirmasi via WA</span>
                              </a>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* Recent Registered List */}
                  {recentOrders.length > 0 && (
                    <div className="border-t pt-4" style={{ borderColor: palette.borderColor }}>
                      <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider opacity-70">
                        Data Pendaftaran Terbaru ({recentOrders.length})
                      </div>
                      <div className="space-y-2">
                        {recentOrders.slice(0, 4).map((ord) => (
                          <button
                            key={`recent-${ord.id}`}
                            type="button"
                            onClick={() => {
                              setStatusQuery(ord.bookingCode);
                              setStatusResults([ord]);
                              setStatusSearched(true);
                            }}
                            className="flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition hover:opacity-85"
                            style={{
                              backgroundColor: palette.pageBg,
                              borderColor: palette.borderColor,
                            }}
                          >
                            <div className="min-w-0">
                              <span
                                className="font-mono font-extrabold"
                                style={{ color: palette.primary }}
                              >
                                {ord.bookingCode}
                              </span>
                              <span className="mx-1.5 opacity-40">•</span>
                              <span className="font-semibold">
                                {ord.customerName}
                              </span>
                            </div>
                            <span className="shrink-0 text-[10px] opacity-70">
                              Klik cek &rarr;
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 2. PEMBAYARAN & UNGGAH BUKTI TRANSFER (POST /api/payment-proofs) */}
              {activeModal === "payment" && (
                <div className="space-y-5">
                  {/* Bank Transfer Info */}
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      backgroundColor: palette.subtleBg,
                      borderColor: palette.borderColor,
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div
                          className="text-[10px] font-extrabold uppercase tracking-wider"
                          style={{ color: palette.primary }}
                        >
                          Rekening Transfer Resmi ({APP_CONFIG.bankName})
                        </div>
                        <div
                          className="mt-1 font-mono text-lg font-extrabold tracking-wide"
                          style={{ color: palette.headingText }}
                        >
                          {APP_CONFIG.bankAccountNumber}
                        </div>
                        <div className="text-xs opacity-80">
                          a.n. Bendahara {page.brandName}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold shadow-xs transition"
                        style={{
                          backgroundColor: palette.surfaceBg,
                          borderColor: palette.borderColor,
                          color: palette.headingText,
                        }}
                      >
                        {copiedAccount ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin No. Rek</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {submittedProof ? (
                    <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
                      <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                      <h4
                        className="mt-2 text-base font-extrabold"
                        style={{ color: palette.headingText }}
                      >
                        Bukti Pembayaran Berhasil Dikirim!
                      </h4>
                      <p className="mt-1 text-xs opacity-85">
                        File <strong>{submittedProof.fileName}</strong> atas nama{" "}
                        <strong>{senderName || "Pemesan"}</strong> telah tercatat
                        dengan status <strong>Menunggu Verifikasi</strong>.
                      </p>
                      <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                        <a
                          href={ctaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold"
                          style={{
                            backgroundColor: palette.primary,
                            color: palette.onPrimaryText,
                          }}
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Konfirmasi ke Admin via WA</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedProof(null);
                            setProofFileName("");
                            setProofPreviewUrl(undefined);
                          }}
                          className="rounded-xl border px-4 py-2.5 text-xs font-bold"
                          style={{ borderColor: palette.borderColor }}
                        >
                          Unggah Bukti Lain
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmitPaymentProof}
                      className="space-y-3.5"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-bold">
                            Kode Registrasi / Pesanan
                          </label>
                          <input
                            type="text"
                            value={paymentCode}
                            onChange={(e) => setPaymentCode(e.target.value)}
                            placeholder="Contoh: REG-2026-001"
                            className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                            style={{
                              backgroundColor: palette.pageBg,
                              borderColor: palette.borderColor,
                              color: palette.headingText,
                            }}
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold">
                            Nama Pengirim / Wali *
                          </label>
                          <input
                            type="text"
                            required
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder="Nama sesuai rekening pengirim"
                            className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                            style={{
                              backgroundColor: palette.pageBg,
                              borderColor: palette.borderColor,
                              color: palette.headingText,
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold">
                          Nominal Transfer (Rp)
                        </label>
                        <input
                          type="text"
                          value={transferAmount}
                          onChange={(e) => setTransferAmount(e.target.value)}
                          placeholder="Contoh: 1850000"
                          className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                          style={{
                            backgroundColor: palette.pageBg,
                            borderColor: palette.borderColor,
                            color: palette.headingText,
                          }}
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-bold">
                          Unggah Bukti Transfer (.jpg, .png, .pdf) *
                        </label>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                          onChange={handleProofFileSelect}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-5 text-center transition hover:opacity-85"
                          style={{
                            backgroundColor: palette.pageBg,
                            borderColor: proofFileName
                              ? palette.primary
                              : palette.borderColor,
                          }}
                        >
                          {proofPreviewUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={proofPreviewUrl}
                              alt="Pratinjau bukti transfer"
                              className="h-24 w-auto rounded-xl object-contain shadow-xs"
                            />
                          ) : (
                            <Upload
                              className="h-6 w-6"
                              style={{ color: palette.primary }}
                            />
                          )}
                          <span className="text-xs font-bold">
                            {proofFileName
                              ? `${proofFileName} (${proofFileSizeKb} KB)`
                              : "Klik untuk memilih foto struk / bukti transfer"}
                          </span>
                        </button>
                      </div>

                      {paymentError && (
                        <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300">
                          {paymentError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isUploadingProof}
                        className="flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold shadow-md transition hover:brightness-110 disabled:opacity-60"
                        style={{
                          background: brandGradient,
                          color: palette.onPrimaryText,
                        }}
                      >
                        {isUploadingProof ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <ShieldCheck className="h-4 w-4" />
                        )}
                        <span>Kirim Bukti Pembayaran</span>
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* 3. DOKUMEN, BROSUR & JADWAL HARIAN */}
              {activeModal === "schedule" && (
                <div className="space-y-5">
                  <div
                    className="grid grid-cols-2 gap-1.5 rounded-xl border p-1"
                    style={{
                      backgroundColor: palette.pageBg,
                      borderColor: palette.borderColor,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setScheduleTab("schedule")}
                      className="rounded-lg py-2 text-xs font-extrabold transition"
                      style={
                        scheduleTab === "schedule"
                          ? {
                              backgroundColor: palette.primary,
                              color: palette.onPrimaryText,
                            }
                          : { color: palette.mutedText }
                      }
                    >
                      {isPesantren
                        ? "Jadwal Harian Santri"
                        : "Jadwal Operasional"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setScheduleTab("docs")}
                      className="rounded-lg py-2 text-xs font-extrabold transition"
                      style={
                        scheduleTab === "docs"
                          ? {
                              backgroundColor: palette.primary,
                              color: palette.onPrimaryText,
                            }
                          : { color: palette.mutedText }
                      }
                    >
                      Dokumen &amp; Brosur ({downloadableDocs.length})
                    </button>
                  </div>

                  {scheduleTab === "schedule" ? (
                    <div className="space-y-2.5">
                      {dailySchedule.map((row, idx) => (
                        <div
                          key={`sched-${idx}`}
                          className="flex flex-col gap-1.5 rounded-2xl border p-4 sm:flex-row sm:items-center sm:gap-4"
                          style={{
                            backgroundColor: palette.pageBg,
                            borderColor: palette.borderColor,
                          }}
                        >
                          <span
                            className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-extrabold"
                            style={{
                              backgroundColor: palette.badgeBg,
                              color: palette.primary,
                            }}
                          >
                            <CalendarClock className="h-3.5 w-3.5" />
                            {row.time}
                          </span>
                          <div className="min-w-0">
                            <div
                              className="text-sm font-extrabold"
                              style={{ color: palette.headingText }}
                            >
                              {row.activity}
                            </div>
                            <p
                              className="mt-0.5 text-xs"
                              style={{ color: palette.mutedText }}
                            >
                              {row.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {downloadableDocs.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center"
                          style={{
                            backgroundColor: palette.pageBg,
                            borderColor: palette.borderColor,
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                              style={{
                                backgroundColor: palette.badgeBg,
                                color: palette.primary,
                              }}
                            >
                              <FileText className="h-5 w-5" />
                            </div>
                            <div>
                              <span
                                className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                                style={{
                                  backgroundColor: `${accentColor}22`,
                                  color: palette.headingText,
                                }}
                              >
                                {doc.badge}
                              </span>
                              <div
                                className="mt-1 text-sm font-extrabold"
                                style={{ color: palette.headingText }}
                              >
                                {doc.title}
                              </div>
                              <p
                                className="mt-0.5 text-xs"
                                style={{ color: palette.mutedText }}
                              >
                                {doc.description}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              downloadTextDocument(doc.filename, doc.content)
                            }
                            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold transition hover:brightness-110"
                            style={{
                              backgroundColor: palette.primary,
                              color: palette.onPrimaryText,
                            }}
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Unduh</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 4. MASUK PORTAL / LOGIN CEPAT */}
              {activeModal === "portal_login" && (
                <div className="space-y-5">
                  {loggedInOrder ? (
                    <div className="space-y-4">
                      <div
                        className="rounded-2xl border p-5"
                        style={{
                          backgroundColor: palette.subtleBg,
                          borderColor: palette.primary,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div
                              className="flex h-10 w-10 items-center justify-center rounded-full"
                              style={{
                                backgroundColor: palette.primary,
                                color: palette.onPrimaryText,
                              }}
                            >
                              <UserCheck className="h-5 w-5" />
                            </div>
                            <div>
                              <div
                                className="text-sm font-extrabold"
                                style={{ color: palette.headingText }}
                              >
                                {loggedInOrder.customerName}
                              </div>
                              <div className="font-mono text-xs opacity-75">
                                {loggedInOrder.bookingCode} •{" "}
                                {loggedInOrder.customerPhone}
                              </div>
                            </div>
                          </div>
                          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                            Aktif
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                          <div
                            className="rounded-xl border p-3"
                            style={{
                              backgroundColor: palette.surfaceBg,
                              borderColor: palette.borderColor,
                            }}
                          >
                            <div className="text-[10px] opacity-65">
                              Program / Layanan
                            </div>
                            <div
                              className="mt-0.5 font-bold"
                              style={{ color: palette.headingText }}
                            >
                              {loggedInOrder.itemName || flow.businessFlowTitle}
                            </div>
                          </div>
                          <div
                            className="rounded-xl border p-3"
                            style={{
                              backgroundColor: palette.surfaceBg,
                              borderColor: palette.borderColor,
                            }}
                          >
                            <div className="text-[10px] opacity-65">
                              Status Administrasi
                            </div>
                            <div
                              className="mt-0.5 font-bold"
                              style={{ color: palette.primary }}
                            >
                              {loggedInOrder.status || "Terdaftar"}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => {
                            setPaymentCode(loggedInOrder.bookingCode);
                            setSenderName(loggedInOrder.customerName);
                            onOpenModal("payment");
                          }}
                          className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-extrabold"
                          style={{
                            backgroundColor: palette.primary,
                            color: palette.onPrimaryText,
                          }}
                        >
                          <CreditCard className="h-4 w-4" />
                          <span>Konfirmasi Pembayaran</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenModal("schedule")}
                          className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-extrabold"
                          style={{
                            borderColor: palette.borderColor,
                            color: palette.headingText,
                          }}
                        >
                          <BookOpen className="h-4 w-4" />
                          <span>Lihat Jadwal &amp; Brosur</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setLoggedInOrder(null)}
                        className="w-full text-center text-xs font-semibold underline opacity-75"
                      >
                        Keluar / Cek Akun Lain
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handlePortalLogin} className="space-y-4">
                      <p className="text-xs leading-relaxed opacity-85">
                        {isPesantren
                          ? "Masuk menggunakan Kode Registrasi PSB (REG-...) atau nama calon santri yang sudah didaftarkan untuk melihat status berkas & administrasi."
                          : "Masuk cepat menggunakan kode pendaftaran/booking atau nama Anda untuk melihat ringkasan status pesanan."}
                      </p>

                      <div>
                        <label className="mb-1.5 block text-xs font-bold">
                          Kode Registrasi / Nama Lengkap
                        </label>
                        <input
                          type="text"
                          required
                          value={loginIdentifier}
                          onChange={(e) => setLoginIdentifier(e.target.value)}
                          placeholder="Contoh: REG-2026-001 atau Ahmad Fauzi"
                          className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                          style={{
                            backgroundColor: palette.pageBg,
                            borderColor: palette.borderColor,
                            color: palette.headingText,
                          }}
                        />
                      </div>

                      {loginError && (
                        <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 px-3.5 py-2.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                          {loginError}
                        </div>
                      )}

                      <div className="flex flex-col gap-2.5 sm:flex-row">
                        <button
                          type="submit"
                          disabled={isLoggingIn}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold shadow-sm transition hover:brightness-110 disabled:opacity-60"
                          style={{
                            background: brandGradient,
                            color: palette.onPrimaryText,
                          }}
                        >
                          {isLoggingIn ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <LogIn className="h-4 w-4" />
                          )}
                          <span>Masuk Portal</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onCloseModal();
                            const el = document.getElementById("layanan");
                            el?.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            });
                          }}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border px-4 py-3 text-xs font-bold"
                          style={{
                            borderColor: palette.borderColor,
                            color: palette.headingText,
                          }}
                        >
                          <span>Belum Daftar? Isi Formulir</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
