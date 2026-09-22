'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileBottomNav({ onBookClick, lang = 'bn' }) {
  const pathname = usePathname();

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-teal-100/90 shadow-2xl px-2 py-1.5 font-bengali">
      <div className="flex items-center justify-around max-w-md mx-auto">
        
        {/* Home */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition ${
            isActive('/') && !pathname.includes('/about') && !pathname.includes('/services') && !pathname.includes('/queue') && !pathname.includes('/contact') && !pathname.includes('/calculator')
              ? 'text-teal-600 font-extrabold'
              : 'text-slate-500 hover:text-teal-600 font-medium'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-[10px] mt-0.5">{lang === 'bn' ? 'হোম' : 'Home'}</span>
        </Link>

        {/* Profile */}
        <Link
          href="/about"
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition ${
            isActive('/about') ? 'text-teal-600 font-extrabold' : 'text-slate-500 hover:text-teal-600 font-medium'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-[10px] mt-0.5">{lang === 'bn' ? 'প্রোফাইল' : 'Profile'}</span>
        </Link>

        {/* Book Appointment Main Floating Circle Button */}
        <button
          onClick={onBookClick}
          className="flex flex-col items-center justify-center -mt-5 cursor-pointer group"
          aria-label="Book Serial"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-lg shadow-teal-600/40 border-2 border-white group-hover:scale-105 transition transform">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="text-[10px] font-bold text-teal-700 mt-0.5">{lang === 'bn' ? 'সিরিয়াল' : 'Book'}</span>
        </button>

        {/* Live Queue */}
        <Link
          href="/queue"
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition ${
            isActive('/queue') ? 'text-teal-600 font-extrabold' : 'text-slate-500 hover:text-teal-600 font-medium'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span className="text-[10px] mt-0.5">{lang === 'bn' ? 'লাইভ' : 'Queue'}</span>
        </Link>

        {/* Contact */}
        <Link
          href="/contact"
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition ${
            isActive('/contact') ? 'text-teal-600 font-extrabold' : 'text-slate-500 hover:text-teal-600 font-medium'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-[10px] mt-0.5">{lang === 'bn' ? 'যোগাযোগ' : 'Contact'}</span>
        </Link>

      </div>
    </div>
  );
}
