import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.abolfazl-abdi.ir"),
  title: {
    default: "Abolfazl Abdi | Frontend Engineer",
    template: "%s | ابوالفضل عبدی",
  },
  verification: {
    google: "O3dZygoqo5jZrcareKJtjWi_MlTwbHbqRCrUjn6rlTM",
  },
  description: "رزومه، نمونه‌کارها و راه‌های ارتباطی با ابوالفضل عبدی، توسعه‌دهنده وب.",
  keywords: ["ابوالفضل عبدی", "برنامه‌نویس وب", "توسعه دهنده", "Abolfazl Abdi", "Web Developer"],
  authors: [{ name: "Abolfazl Abdi", url: "https://www.abolfazl-abdi.ir" }],
  creator: "Abolfazl Abdi",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "https://www.abolfazl-abdi.ir",
    title: "ابوالفضل عبدی | برنامه‌نویس و توسعه‌دهنده وب",
    description: "رزومه و نمونه‌کارهای ابوالفضل عبدی",
    siteName: "ابوالفضل عبدی",
  },
  twitter: {
    card: "summary_large_image",
    title: "ابوالفضل عبدی | برنامه‌نویس و توسعه‌دهنده وب",
    description: "رزومه و نمونه‌کارهای ابوالفضل عبدی",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
