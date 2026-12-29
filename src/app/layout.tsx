import type { Metadata } from "next";
import {
  DM_Sans,
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TerasTech | AI Landing Page Generator",
  description:
    "TerasTech AI Landing Page Generator — Ubah tantangan bisnis klien menjadi platform web bisnis & landing page profesional melalui Mode Chat, Mode Voice dua arah, dan orkestrasi 3 AI Agent.",
  icons: {
    icon: "/ai-landing-generator/logo-terastech.png",
    shortcut: "/ai-landing-generator/logo-terastech.png",
    apple: "/ai-landing-generator/logo-terastech.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`dark ${plusJakarta.variable} ${playfairDisplay.variable} ${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen w-full overflow-x-hidden bg-slate-50 font-sans text-slate-900 antialiased transition-colors duration-300 selection:bg-cyan-500/20 selection:text-cyan-950 dark:bg-[#070b16] dark:text-slate-100 dark:selection:bg-cyan-500/30 dark:selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
