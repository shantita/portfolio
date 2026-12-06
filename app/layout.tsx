import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Shantita Prometta — Portofolio Informatika",
  description:
    "Portofolio editorial Shantita Prometta, mahasiswa Informatika Universitas Pradita — proyek teknis, organisasi, dan dokumentasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${dmSans.variable} ${instrumentSerif.variable} ${dmMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#proyek">
          Lewati navigasi
        </a>
        {children}
      </body>
    </html>
  );
}
