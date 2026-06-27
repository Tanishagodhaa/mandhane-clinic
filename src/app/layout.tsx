import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mandhaneclinic.vercel.app";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mandhane Clinic | Best Dermatologist in Jalna",
    template: "%s | Mandhane Clinic",
  },
  description:
    "Mandhane Clinic is a modern dermatologist and skin clinic in Jalna for acne, hair loss, pigmentation, psoriasis, eczema, fungal infections, vitiligo, and hair transplant consultations.",
  keywords: [
    "Dermatologist in Jalna",
    "Best Skin Clinic in Jalna",
    "Hair Transplant in Jalna",
    "Mandhane Clinic",
    "Dr. Ambarish Mandhane",
    "Skin doctor Jalna",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mandhane Clinic | Best Dermatologist in Jalna",
    description:
      "A modern, trusted skin and hair clinic in Jalna led by Dr. Ambarish Mandhane.",
    url: siteUrl,
    siteName: "Mandhane Clinic",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mandhane Clinic | Best Dermatologist in Jalna",
    description:
      "Dermatology, hair loss, pigmentation, and hair restoration care in Jalna.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
