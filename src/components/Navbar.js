'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar({ onBookClick, activeTab, setActiveTab, lang = 'bn', setLang }) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (tab, path) => {
    if (activeTab) return activeTab === tab;
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  const handleClick = (tab, path, e) => {
    setIsMobileMenuOpen(false);
    if (setActiveTab) {
      e.preventDefault();
      setActiveTab(tab);
    }
  };

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b border-teal-100 sticky top-0 z-50 font-bengali shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
        
        {/* Logo / Brand (Medical Doctor style) */}
        <Link
          href="/"
          onClick={(e) => handleClick('overview', '/', e)}
          className="flex items-center gap-2 sm:gap-3 text-left group cursor-pointer min-w-0 shrink"
        >
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-teal-500 via-sky-500 to-emerald-400 flex items-center justify-center p-0.5 shadow-sm shrink-0">
            <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center">
              <span className="font-black text-[9px] sm:text-xs text-teal-800 font-english tracking-normal leading-none">DOCTOR</span>
              <span className="text-[5px] sm:text-[7px] text-teal-600 font-bold uppercase tracking-widest leading-none mt-0.5 font-english">AZAD</span>
            </div>
          </div>
          <div className="min-w-0">
            <span className="font-extrabold text-sm sm:text-base lg:text-lg text-slate-900 tracking-tight block group-hover:text-teal-600 transition truncate">
              {lang === 'bn' ? 'ডাঃ এম এ রাকিব আজাদ' : 'Dr. M A Rakib Azad'}
            </span>
            <span className="text-[9px] sm:text-[11px] text-teal-700 font-medium block -mt-0.5 truncate max-w-[150px] xs:max-w-[210px] sm:max-w-xs md:max-w-none">
              {lang === 'bn' ? 'এমবিবিএস (এসএইচএসএমসি), সিসিভিডি, সিসিডি, ডিএমইউ' : 'MBBS (ShSMC), CCVD, CCD (BIRDEM), DMU'}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 text-xs sm:text-sm font-bold text-slate-700">
          <Link
            href="/"
            onClick={(e) => handleClick('overview', '/', e)}
            className={`transition cursor-pointer ${
              isActive('overview', '/') ? 'text-teal-600 font-extrabold border-b-2 border-teal-600 pb-0.5' : 'hover:text-teal-600'
            }`}
          >
            {lang === 'bn' ? 'হোম' : 'Home'}
          </Link>
          <Link
            href="/about"
            onClick={(e) => handleClick('about', '/about', e)}
            className={`transition cursor-pointer ${
              isActive('about', '/about') ? 'text-teal-600 font-extrabold border-b-2 border-teal-600 pb-0.5' : 'hover:text-teal-600'
            }`}
          >
            {lang === 'bn' ? 'প্রোফাইল' : 'About'}
          </Link>
          <Link
            href="/services"
            onClick={(e) => handleClick('services', '/services', e)}
            className={`transition cursor-pointer ${
              isActive('services', '/services') ? 'text-teal-600 font-extrabold border-b-2 border-teal-600 pb-0.5' : 'hover:text-teal-600'
            }`}
          >
            {lang === 'bn' ? 'সেবা সমূহ' : 'Services'}
          </Link>
          <Link
            href="/queue"
            onClick={(e) => handleClick('queue', '/queue', e)}
            className={`transition cursor-pointer ${
              isActive('queue', '/queue') ? 'text-teal-600 font-extrabold border-b-2 border-teal-600 pb-0.5' : 'hover:text-teal-600'
            }`}
          >
            {lang === 'bn' ? 'লাইভ সিরিয়াল' : 'Live Queue'}
          </Link>
          <Link
            href="/calculator"
            onClick={(e) => handleClick('calculator', '/calculator', e)}
            className={`transition cursor-pointer ${
              isActive('calculator', '/calculator') ? 'text-teal-600 font-extrabold border-b-2 border-teal-600 pb-0.5' : 'hover:text-teal-600'
            }`}
          >
            {lang === 'bn' ? 'ক্যালকুলেটর' : 'Calculator'}
          </Link>
          <Link
            href="/contact"
            onClick={(e) => handleClick('contact', '/contact', e)}
            className={`transition cursor-pointer ${
              isActive('contact', '/contact') ? 'text-teal-600 font-extrabold border-b-2 border-teal-600 pb-0.5' : 'hover:text-teal-600'
            }`}
          >
            {lang === 'bn' ? 'যোগাযোগ' : 'Contact'}
          </Link>
        </nav>

        {/* Right Section: Language Toggle, Book Serial & Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
          
          {/* Language Switch Icon Button */}
          {setLang && (
            <button
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              title={lang === 'bn' ? 'Switch to English' : 'বাংলা ভাষায় দেখুন'}
              className="flex items-center gap-1 px-2 py-1 sm:px-3 sm:py-2 rounded-full border border-teal-200/80 bg-teal-50/50 hover:bg-teal-100/60 text-slate-700 hover:text-teal-800 transition shadow-xs group cursor-pointer"
              aria-label="Toggle Language"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600 group-hover:scale-110 transition-transform duration-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21a9 9 0 100-18 9 9 0 000 18z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.6 9h16.8M3.6 15h16.8"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11.5 3a17 17 0 000 18M12.5 3a17 17 0 010 18"
                />
              </svg>
              <span className="text-[11px] sm:text-xs font-bold text-slate-800 tracking-wide">
                {lang === 'bn' ? 'EN' : 'বাং'}
              </span>
            </button>
          )}

          <div className="hidden lg:block text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
              {lang === 'bn' ? 'জরুরি কল' : 'Call Now'}
            </span>
            <a href="tel:16263" className="text-xs font-bold text-teal-800 hover:text-teal-600">
              16263 / (017) 000-0000
            </a>
          </div>

          <button
            onClick={onBookClick}
            className="hidden sm:block px-4 sm:px-6 py-2 rounded-full border border-teal-600 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 transition shadow-sm shadow-teal-600/20 cursor-pointer"
          >
            {lang === 'bn' ? 'সিরিয়াল নিন' : 'Book Serial'}
          </button>

          {/* Mobile Hamburger Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 rounded-xl border border-teal-200 bg-teal-50/60 text-teal-800 hover:bg-teal-100 transition cursor-pointer"
            aria-label="Toggle Mobile Menu"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

        </div>

      </div>

      {/* Mobile Animated Dropdown Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-teal-100 px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-1.5">
            <Link
              href="/"
              onClick={(e) => handleClick('overview', '/', e)}
              className={`px-4 py-2.5 rounded-xl font-bold text-sm transition ${
                isActive('overview', '/') ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? '🏠 হোম (Home)' : '🏠 Home'}
            </Link>
            <Link
              href="/about"
              onClick={(e) => handleClick('about', '/about', e)}
              className={`px-4 py-2.5 rounded-xl font-bold text-sm transition ${
                isActive('about', '/about') ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? '🩺 ডাক্তার প্রোফাইল (About)' : '🩺 Doctor Profile'}
            </Link>
            <Link
              href="/services"
              onClick={(e) => handleClick('services', '/services', e)}
              className={`px-4 py-2.5 rounded-xl font-bold text-sm transition ${
                isActive('services', '/services') ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? '🔬 সেবা সমূহ ও ফিস (Services)' : '🔬 Services & Fees'}
            </Link>
            <Link
              href="/queue"
              onClick={(e) => handleClick('queue', '/queue', e)}
              className={`px-4 py-2.5 rounded-xl font-bold text-sm transition ${
                isActive('queue', '/queue') ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? '📡 লাইভ সিরিয়াল (Live Queue)' : '📡 Live Serial Queue'}
            </Link>
            <Link
              href="/calculator"
              onClick={(e) => handleClick('calculator', '/calculator', e)}
              className={`px-4 py-2.5 rounded-xl font-bold text-sm transition ${
                isActive('calculator', '/calculator') ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? '🧮 স্বাস্থ্য ক্যালকুলেটর (Calculator)' : '🧮 Health Calculator'}
            </Link>
            <Link
              href="/contact"
              onClick={(e) => handleClick('contact', '/contact', e)}
              className={`px-4 py-2.5 rounded-xl font-bold text-sm transition ${
                isActive('contact', '/contact') ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? '📍 যোগাযোগ ও চেম্বার (Contact)' : '📍 Contact & Chamber'}
            </Link>
          </nav>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm shadow-md transition cursor-pointer text-center"
            >
              📅 {lang === 'bn' ? 'অনলাইন সিরিয়াল বুকিং করুন' : 'Book Appointment Serial'}
            </button>

            <a
              href="tel:16263"
              className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs text-center block"
            >
              📞 {lang === 'bn' ? 'জরুরি কল: ১৬২৬৩' : 'Emergency Call: 16263'}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}


