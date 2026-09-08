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

export const metadata = {
  title: "ডাঃ রাকিব আজাদ | কনসালট্যান্ট ফিজিশিয়ান (মেডিসিন বিশেষজ্ঞ, ঢাকা)",
  description: "ডাঃ রাকিব আজাদ (MBBS, FCPS Medicine, BMDC Reg: A-78421) — মেডিসিন, ডায়াবেটিস ও উচ্চ রক্তচাপ বিশেষজ্ঞ। ঢাকা গ্রীন রোড চেম্বার সিরিয়াল, লাইভ ওয়েটিং রুম ও ভিডিও টেলিমেডিসিন।",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="bn"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-slate-50 text-slate-900`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-[#5D4E8C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
