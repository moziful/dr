'use client';

export default function Footer({ onBookClick, lang = 'bn' }) {
  const isBn = lang === 'bn';

  return (
    <footer className="relative bg-slate-900 text-slate-300 text-xs font-sans">
      {/* Top Accent Gradient Border */}
      <div className="h-1 w-full bg-gradient-to-r from-teal-500 via-sky-400 to-emerald-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand & Doctor Profile (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-white font-black text-xl shadow-md p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-[14px] flex flex-col items-center justify-center">
                  <span className="font-extrabold text-xs text-teal-400 font-english">DR</span>
                  <span className="text-[7px] text-slate-400 font-bold font-english uppercase">AZAD</span>
                </div>
              </div>
              <div>
                <h3 className={`font-extrabold text-white text-base block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'ডাঃ এম এ রাকিব আজাদ' : 'Dr. M A Rakib Azad'}
                </h3>
                <span className="text-[11px] text-teal-400 font-bold block">
                  MBBS (ShSMC), CCVD, CCD (BIRDEM), DMU & Doppler (CMUD)
                </span>
              </div>
            </div>

            <p className={`text-slate-400 text-xs leading-relaxed ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn
                ? 'মেডিসিন, উচ্চ রক্তচাপ, ডায়াবেটিস ও জটিল রোগ বিশেষজ্ঞ। রাজশাহী চেম্বারে আধুনিক প্রমাণ-ভিত্তিক চিকিৎসা এবং ই-প্রেসক্রিপশন সেবা প্রদান করা হয়।'
                : 'Consultant Physician in Internal Medicine, Diabetes & Cardio-Metabolic Care. Offering evidence-based treatment and smart live queue tracking at Rajshahi.'}
            </p>

            {/* Medical Reg Badge & Social Media Icons */}
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-slate-800 text-emerald-400 text-[11px] font-bold border border-slate-700/80">
                  BMDC Reg: A-78421
                </span>
              </div>

              {/* Social Media Buttons */}
              <div className="flex items-center gap-2 pt-1">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/drrakibazad"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Page"
                  title="Official Facebook Page"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#1877F2] text-slate-300 hover:text-white flex items-center justify-center border border-slate-700/80 transition-all duration-200 shadow-xs group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/8801700000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Channel"
                  title="Direct WhatsApp Helpline"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#25D366] text-slate-300 hover:text-white flex items-center justify-center border border-slate-700/80 transition-all duration-200 shadow-xs group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.099 4.019 4.04-1.059z"/>
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Health Channel"
                  title="Health Tips on YouTube"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#FF0000] text-slate-300 hover:text-white flex items-center justify-center border border-slate-700/80 transition-all duration-200 shadow-xs group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="Professional LinkedIn Profile"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#0A66C2] text-slate-300 hover:text-white flex items-center justify-center border border-slate-700/80 transition-all duration-200 shadow-xs group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.262-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation & Tools (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className={`text-xs font-bold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2 ${isBn ? 'font-bengali' : 'font-english'}`}>
              {isBn ? 'দ্রুত নেভিগেশন ও সেবা' : 'Patient Navigation & Tools'}
            </h4>
            <ul className={`space-y-2 text-slate-400 text-xs ${isBn ? 'font-bengali' : 'font-sans'}`}>
              <li>
                <button onClick={onBookClick} className="hover:text-teal-400 transition cursor-pointer flex items-center gap-2">
                  <span className="text-teal-500">›</span>
                  <span>{isBn ? 'অনলাইন সিরিয়াল বুকিং' : 'Online Serial Booking'}</span>
                </button>
              </li>
              <li>
                <a href="#triage" className="hover:text-teal-400 transition flex items-center gap-2">
                  <span className="text-teal-500">›</span>
                  <span>{isBn ? 'রোগের লক্ষণ ট্রায়াজ (Symptom Checker)' : 'Symptom Checker Triage'}</span>
                </a>
              </li>
              <li>
                <a href="#queue" className="hover:text-teal-400 transition flex items-center gap-2">
                  <span className="text-teal-500">›</span>
                  <span>{isBn ? 'লাইভ সিরিয়াল ট্র্যাকার (Live Queue)' : 'Live Chamber Queue Tracker'}</span>
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-teal-400 transition flex items-center gap-2">
                  <span className="text-teal-500">›</span>
                  <span>{isBn ? 'বিএমআই ও স্বাস্থ্য ক্যালকুলেটর' : 'BMI & Health Calculator'}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Chamber Location & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className={`text-xs font-bold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2 ${isBn ? 'font-bengali' : 'font-english'}`}>
              {isBn ? 'রাজশাহী চেম্বার সময়সূচী' : 'Rajshahi Chamber & Hours'}
            </h4>
            <div className="space-y-2 text-slate-400 text-xs">
              <div className="flex items-start gap-2">
                <span className="text-teal-400 mt-0.5">📍</span>
                <p className={isBn ? 'font-bengali' : 'font-sans'}>
                  {isBn
                    ? 'পপুলার ডায়াগনস্টিক সেন্টার, লক্ষ্মীপুর মোড়, রাজশাহী।'
                    : 'Popular Diagnostic Centre, Laxmipur More, Rajshahi.'}
                </p>
              </div>

              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-semibold text-slate-300">
                  <span>Sat – Wed:</span>
                  <span className="text-teal-400">04:00 PM – 08:00 PM</span>
                </div>
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span>Thursday:</span>
                  <span>04:00 PM – 07:00 PM</span>
                </div>
                <div className="flex justify-between text-rose-400 text-[11px] font-bold">
                  <span>Friday:</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Emergency & Booking CTA (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className={`text-xs font-bold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2 ${isBn ? 'font-bengali' : 'font-english'}`}>
              {isBn ? 'জরুরি কল' : 'Emergency Hotlines'}
            </h4>

            <div className="space-y-2">
              <a
                href="tel:16263"
                className="p-2.5 rounded-xl bg-teal-950/80 border border-teal-800/80 hover:bg-teal-900 block transition group"
              >
                <span className="text-[10px] text-teal-400 font-bold uppercase block">
                  {isBn ? 'স্বাস্থ্য বাতায়ন' : 'Health Helpline'}
                </span>
                <span className="text-sm font-black text-white group-hover:text-teal-300">
                  📞 16263
                </span>
              </a>

              <a
                href="tel:999"
                className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-900/60 hover:bg-rose-900/80 block transition group"
              >
                <span className="text-[10px] text-rose-400 font-bold uppercase block">
                  {isBn ? 'জাতীয় জরুরি সেবা' : 'Emergency Helpline'}
                </span>
                <span className="text-sm font-black text-white group-hover:text-rose-300">
                  🚑 999
                </span>
              </a>

              <button
                onClick={onBookClick}
                className={`w-full mt-2 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs shadow-md transition cursor-pointer ${isBn ? 'font-bengali' : 'font-sans'}`}
              >
                {isBn ? 'সিরিয়াল বুকিং করুন' : 'Book Chamber Serial'}
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div suppressHydrationWarning className={isBn ? 'font-bengali' : 'font-sans'}>
            {isBn
              ? `© ${new Date().getFullYear()} ডাঃ এম এ রাকিব আজাদের ক্লিনিক্যাল প্র্যাকটিস। সর্বস্বত্ব সংরক্ষিত।`
              : `© ${new Date().getFullYear()} Dr. M A Rakib Azad Medical Practice. All rights reserved.`}
          </div>
          <div className={`text-slate-400 text-center md:text-right ${isBn ? 'font-bengali' : 'font-sans'}`}>
            {isBn
              ? 'বিএমডিসি কোড অফ এথিক্স ও ডিজিটাল হেলথ স্ট্যান্ডার্ড অনুসরণকৃত।'
              : 'Compliant with BMDC Code of Medical Ethics & Digital Health Standards.'}
          </div>
        </div>

      </div>
    </footer>
  );
}
