'use client';

export default function Footer({ onBookClick }) {
  return (
    <footer className="border-t border-slate-900 bg-slate-950 text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-black text-lg">
              Rx
            </div>
            <div>
              <span className="font-extrabold text-white text-sm block">Dr. Rakib Azad</span>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Internal Medicine &middot; Precision Health</span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <a href="https://www.facebook.com/drrakibazad" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition">
              Facebook
            </a>
            <button onClick={onBookClick} className="hover:text-sky-400 transition cursor-pointer">
              Book Visit
            </button>
            <a href="tel:+8801700000000" className="hover:text-rose-400 transition">
              Emergency Contact
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Dr. Rakib Azad Medical Practice. All rights reserved.
          </div>
          <div>
            Architected with Next.js (App Router) &amp; Express.js Backend.
          </div>
        </div>

      </div>
    </footer>
  );
}
