'use client';

export default function Navbar({ onBookClick, activeTab, setActiveTab }) {
  return (
    <header className="w-full bg-[#FFF7F2]/90 backdrop-blur-md border-b border-rose-100/60 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo / Brand (Docta inspired) */}
        <button
          onClick={() => setActiveTab('overview')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-200 via-rose-300 to-indigo-300 flex items-center justify-center p-0.5 shadow-sm">
            <div className="w-full h-full bg-white/90 rounded-full flex flex-col items-center justify-center">
              <span className="font-black text-xs text-[#2D2150] tracking-tighter leading-none">Docta</span>
              <span className="text-[7px] text-[#5D4E8C] font-bold uppercase tracking-widest leading-none mt-0.5">Azad</span>
            </div>
          </div>
          <div>
            <span className="font-extrabold text-lg text-[#2D2150] tracking-tight block group-hover:text-[#5D4E8C] transition">
              Dr. Rakib Azad
            </span>
            <span className="text-[10px] text-slate-500 font-semibold block -mt-0.5">
              MBBS (DMC), FCPS (Medicine) &middot; BMDC A-78421
            </span>
          </div>
        </button>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#3D3160]">
          <button
            onClick={() => setActiveTab('overview')}
            className={`transition cursor-pointer ${
              activeTab === 'overview' ? 'text-[#5D4E8C] font-bold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`transition cursor-pointer ${
              activeTab === 'services' ? 'text-[#5D4E8C] font-bold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            Services
          </button>
          <button
            onClick={() => setActiveTab('triage')}
            className={`transition cursor-pointer ${
              activeTab === 'triage' ? 'text-[#5D4E8C] font-bold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            Question &amp; Answers
          </button>
          <button
            onClick={() => setActiveTab('queue')}
            className={`transition cursor-pointer ${
              activeTab === 'queue' ? 'text-[#5D4E8C] font-bold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            Live Queue
          </button>
          <button
            onClick={() => setActiveTab('prescriptions')}
            className={`transition cursor-pointer ${
              activeTab === 'prescriptions' ? 'text-[#5D4E8C] font-bold' : 'hover:text-[#5D4E8C]'
            }`}
          >
            Prescriptions
          </button>
        </nav>

        {/* Right Call Now & Login / Book Serial */}
        <div className="flex items-center gap-5">
          <div className="hidden sm:block text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Call Now</span>
            <a href="tel:16263" className="text-xs font-bold text-[#2D2150] hover:text-[#5D4E8C]">
              16263 / (017) 000-0000
            </a>
          </div>

          <button
            onClick={onBookClick}
            className="px-6 py-2.5 rounded-full border border-slate-300 text-xs font-bold text-[#2D2150] bg-white hover:bg-[#5D4E8C] hover:text-white hover:border-[#5D4E8C] transition shadow-xs cursor-pointer"
          >
            Book Serial
          </button>
        </div>

      </div>
    </header>
  );
}
