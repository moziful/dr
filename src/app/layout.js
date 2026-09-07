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
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
