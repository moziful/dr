'use client';

export default function Navbar({ onBookClick, activeTab, setActiveTab, lang = 'bn', setLang }) {
  return (
    <header className="w-full bg-[#FFF7F2]/90 backdrop-blur-md border-b border-rose-100/60 sticky top-0 z-40 font-bengali">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo / Brand (Docta inspired) */}
        <button
          onClick={() => setActiveTab('overview')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-200 via-rose-300 to-indigo-300 flex items-center justify-center p-0.5 shadow-sm">
            <div className="w-full h-full bg-white/90 rounded-full flex flex-col items-center justify-center">
              <span className="font-black text-xs text-[#2D2150] font-english tracking-normal leading-none">DOCTA</span>
              <span className="text-[7px] text-[#5D4E8C] font-bold uppercase tracking-widest leading-none mt-0.5 font-english">AZAD</span>
            </div>
          </div>
          <div>
            <span className="font-extrabold text-lg text-[#2D2150] tracking-tight block group-hover:text-[#5D4E8C] transition">
              {lang === 'bn' ? 'ডাঃ মোঃ রাকিব আজাদ' : 'Dr. Rakib Azad'}
            </span>
            <span className="text-[11px] text-slate-500 font-semibold block -mt-0.5">
              {lang === 'bn' ? 'এমবিবিএস (ডিএমসি), এফসিপিএস (মেডিসিন) · বিএমডিসি A-78421' : 'MBBS (DMC), FCPS (Medicine) · BMDC A-78421'}
            </span>
          </div>
        </button>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-[#3D3160]">
          <button
            onClick={() => setActiveTab('overview')}
            className={`transition cursor-pointer ${
              activeTab === 'overview' ? 'text-[#5D4E8C] font-extrabold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            {lang === 'bn' ? 'হোম (Home)' : 'Home'}
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`transition cursor-pointer ${
              activeTab === 'services' ? 'text-[#5D4E8C] font-extrabold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            {lang === 'bn' ? 'সেবা সমূহ' : 'Services'}
          </button>
          <button
            onClick={() => setActiveTab('triage')}
            className={`transition cursor-pointer ${
              activeTab === 'triage' ? 'text-[#5D4E8C] font-extrabold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            {lang === 'bn' ? 'রোগের লক্ষণ যাচাই' : 'Symptom Checker'}
          </button>
          <button
            onClick={() => setActiveTab('queue')}
            className={`transition cursor-pointer ${
              activeTab === 'queue' ? 'text-[#5D4E8C] font-extrabold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            {lang === 'bn' ? 'লাইভ সিরিয়াল' : 'Live Queue'}
          </button>
          <button
            onClick={() => setActiveTab('prescriptions')}
            className={`transition cursor-pointer ${
              activeTab === 'prescriptions' ? 'text-[#5D4E8C] font-extrabold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            {lang === 'bn' ? 'প্রেসক্রিপশন' : 'Prescriptions'}
          </button>
        </nav>

        {/* Right Section: Language Toggle & Book Serial */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Language Switch Icon Button */}
          {setLang && (
            <button
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              title={lang === 'bn' ? 'Switch to English' : 'বাংলা ভাষায় দেখুন'}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-slate-200/90 bg-white/90 hover:bg-slate-50 text-slate-700 hover:text-[#5D4E8C] transition shadow-xs group cursor-pointer"
              aria-label="Toggle Language"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-[#5D4E8C] group-hover:scale-110 transition-transform duration-200"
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
              <span className="text-xs font-bold text-[#2D2150] tracking-wide">
                {lang === 'bn' ? 'EN' : 'বাং'}
              </span>
            </button>
          )}

          <div className="hidden lg:block text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
              {lang === 'bn' ? 'জরুরি কল' : 'Call Now'}
            </span>
            <a href="tel:16263" className="text-xs font-bold text-[#2D2150] hover:text-[#5D4E8C]">
              16263 / (017) 000-0000
            </a>
          </div>

          <button
            onClick={onBookClick}
            className="px-5 sm:px-6 py-2 rounded-full border border-slate-300 text-xs font-bold text-[#2D2150] bg-white hover:bg-[#5D4E8C] hover:text-white hover:border-[#5D4E8C] transition shadow-xs cursor-pointer"
          >
            {lang === 'bn' ? 'সিরিয়াল নিন' : 'Book Serial'}
          </button>
        </div>

      </div>
    </header>
  );
}
