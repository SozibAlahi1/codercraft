import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coder Craft - আধুনিক ডিজিটাল সলিউশন",
  description: "Coder Craft-এ আমরা আধুনিক টেকনোলজি ব্যবহার করে আপনার ব্যবসার জন্য তৈরি করি ফাস্ট, সিকিউর এবং রেসপন্সিভ ওয়েবসাইট ও অ্যাপ্লিকেশন।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="scroll-smooth">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body
        className={`${hindSiliguri.variable} font-sans antialiased bg-darker text-light overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
