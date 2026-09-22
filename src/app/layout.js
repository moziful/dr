import "./globals.css";

export const metadata = {
  title: "ডাঃ এম এ রাকিব আজাদ | মেডিসিন, ডায়াবেটিস, ভাস্কুলার ও আল্ট্রাসাউন্ড বিশেষজ্ঞ (রাজশাহী)",
  description: "ডাঃ এম এ রাকিব আজাদ (MBBS ShSMC, CCVD, CCD BIRDEM, DMU & Doppler CMUD) — রাজশাহী লক্ষ্মীপুর চেম্বার সিরিয়াল, লাইভ ওয়েটিং কোয়ে ও অনলাইন অ্যাপয়েন্টমেন্ট।",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className="h-full antialiased bg-slate-50 text-slate-900"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-600 selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
