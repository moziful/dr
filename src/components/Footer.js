'use client';

export default function Footer({ onBookClick, lang = 'bn' }) {
  const isBn = lang === 'bn';

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#5D4E8C] flex items-center justify-center text-white font-black text-lg shadow-sm">
              Rx
            </div>
            <div>
              <span className={`font-extrabold text-slate-900 text-sm block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'ডাঃ মোঃ রাকিব আজাদ (Dr. Rakib Azad)' : 'Dr. Md. Rakib Azad'}
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                MBBS (DMC), FCPS (Medicine) &middot; BMDC Reg: A-78421
              </span>
            </div>
          </div>

          <div className={`flex flex-wrap items-center justify-center gap-6 text-xs font-semibold ${isBn ? 'font-bengali' : 'font-sans'}`}>
            <a href="https://www.facebook.com/drrakibazad" target="_blank" rel="noopener noreferrer" className="hover:text-[#5D4E8C] transition">
              {isBn ? 'অফিসিয়াল ফেসবুক' : 'Official Facebook'}
            </a>
            <button onClick={onBookClick} className="hover:text-[#5D4E8C] transition cursor-pointer">
              {isBn ? 'সিরিয়াল বুকিং' : 'Book Serial'}
            </button>
            <a href="tel:16263" className="text-[#5D4E8C] hover:text-[#4D3E79] transition">
              {isBn ? 'স্বাস্থ্য বাতায়ন: ১৬২৬৩' : 'Shastho Batayon: 16263'}
            </a>
            <a href="tel:999" className="text-rose-600 hover:text-rose-700 transition">
              {isBn ? 'জরুরি: ৯৯৯' : 'Emergency: 999'}
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div suppressHydrationWarning>
            {isBn
              ? `© ${new Date().getFullYear()} ডাঃ মোঃ রাকিব আজাদ ক্লিনিক্যাল প্র্যাকটিস (Dhaka, Bangladesh)। সর্বস্বত্ব সংরক্ষিত।`
              : `© ${new Date().getFullYear()} Dr. Md. Rakib Azad Clinical Practice (Dhaka, Bangladesh). All rights reserved.`}
          </div>
          <div>
            {isBn
              ? 'ধানমন্ডি / গ্রীন রোড চেম্বার · স্মার্ট ওয়েটিং রুম ও ই-প্রেসক্রিপশন পোর্টাল'
              : 'Dhanmondi / Green Road Chamber · Smart Live Queue & E-Prescription Portal'}
          </div>
        </div>

      </div>
    </footer>
  );
}
