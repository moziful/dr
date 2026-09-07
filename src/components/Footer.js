'use client';

export default function Footer({ onBookClick }) {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white font-black text-lg shadow-sm">
              Rx
            </div>
            <div>
              <span className="font-extrabold text-slate-900 text-sm block">ডাঃ মোঃ রাকিব আজাদ (Dr. Rakib Azad)</span>
              <span className="text-[11px] text-slate-500 font-medium">
                MBBS (DMC), FCPS (Medicine) &middot; BMDC Reg: A-78421
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs font-semibold">
            <a href="https://www.facebook.com/drrakibazad" target="_blank" rel="noopener noreferrer" className="hover:text-teal-700 transition">
              অফিসিয়াল ফেসবুক
            </a>
            <button onClick={onBookClick} className="hover:text-teal-700 transition cursor-pointer">
              সিরিয়াল বুকিং
            </button>
            <a href="tel:16263" className="text-teal-700 hover:text-teal-800 transition">
              স্বাস্থ্য বাতায়ন: ১৬২৬৩
            </a>
            <a href="tel:999" className="text-rose-600 hover:text-rose-700 transition">
              জরুরি: ৯৯৯
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div suppressHydrationWarning>
            &copy; {new Date().getFullYear()} ডাঃ মোঃ রাকিব আজাদ ক্লিনিক্যাল প্র্যাকটিস (Dhaka, Bangladesh). সর্বস্বত্ব সংরক্ষিত।
          </div>
          <div>
            ধানমন্ডি / গ্রীন রোড চেম্বার &middot; স্মার্ট ওয়েটিং রুম ও ই-প্রেসক্রিপশন পোর্টাল
          </div>
        </div>

      </div>
    </footer>
  );
}
