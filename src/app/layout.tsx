import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Hendri – Barista & Coffee Professional",
  description:
    "Portfolio profesional Hendri – Barista berpengalaman, promotor, dan customer service profesional dengan lebih dari 5 tahun pengalaman di industri F&B.",
  keywords: ["hendri", "barista", "portfolio", "coffee", "customer service"],
  openGraph: {
    title: "Hendri – Barista & Coffee Professional",
    description: "Portfolio profesional Hendri",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-full antialiased bg-white text-slate-800">
        {children}
      </body>
    </html>
  );
}
