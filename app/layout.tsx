import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Mandhane Clinic | Best Dermatologist in Jalna",
  description:
    "Mandhane Clinic in Jalna offers expert dermatology, hair loss care, pigmentation treatment, and hair transplant consultations led by Dr. Ambarish Mandhane.",
  keywords: [
    "Best Dermatologist in Jalna",
    "Best Skin Clinic in Jalna",
    "Best Hair Transplant in Jalna",
    "Dermatologist in Jalna",
    "Skin clinic Jalna",
    "Hair loss treatment Jalna",
  ],
  authors: [{ name: "Mandhane Clinic" }],
  creator: "Mandhane Clinic",
  publisher: "Mandhane Clinic",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable}`}>
        {children}
      </body>
    </html>
  );
}
