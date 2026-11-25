import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { internshipData } from "@/data/internshipData";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const { hero, biodata } = internshipData;

export const metadata: Metadata = {
  title: `${hero.judulLaporan} | ${biodata.namaLengkap}`,
  description: hero.tagline,
  applicationName: "Laporan Magang PKL",
  openGraph: {
    title: `${hero.judulLaporan} | ${biodata.namaLengkap}`,
    description: hero.tagline,
    locale: "id_ID",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-screen bg-obsidian font-sans text-ink antialiased">
        <div aria-hidden="true" className="ambient-layer" />
        <div className="relative z-10">
          <MotionProvider>{children}</MotionProvider>
        </div>
      </body>
    </html>
  );
}
