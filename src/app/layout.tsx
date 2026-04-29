import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZZJT - Premium Hat Manufacturing, Embroidery & Custom Packaging in Shenzhen",
  description:
    "Shenzhen Zezhong Xincheng Electronics Co., Ltd. — Leading manufacturer of custom hats, embroidery, hot-fix rhinestone decoration, perfume boxes, and premium gift boxes. 15+ years of excellence serving global brands.",
  keywords:
    "hat manufacturer, custom hats, embroidery services, hot-fix rhinestone, custom packaging, gift boxes, perfume boxes, Shenzhen manufacturer, OEM headwear, custom embroidery China",
  openGraph: {
    title: "ZZJT - Premium Hat Manufacturing & Custom Solutions",
    description:
      "Trusted manufacturer of custom hats, embroidery, rhinestone decoration, and luxury packaging since 2010.",
    type: "website",
    locale: "en_US",
    url: "https://zzjt.net",
    siteName: "ZZJT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable}`}>
      <body className="font-inter antialiased bg-white text-slate-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
