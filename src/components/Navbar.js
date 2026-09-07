'use client';

export default function Navbar({ onBookClick, activeTab, setActiveTab }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <button
          onClick={() => setActiveTab('overview')}
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20 text-white font-black text-xl">
            Rx
          </div>
          <div>
            <div className="font-extrabold tracking-tight text-white flex items-center gap-2">
              Dr. Rakib Azad
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">
              Consultant Physician &middot; Clinical Specialist
            </p>
          </div>
        </button>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 border border-slate-800 p-1 rounded-xl">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'triage', label: 'Symptom Triage' },
            { id: 'calculator', label: 'Health Calculator' },
            { id: 'services', label: 'Services' },
            { id: 'queue', label: 'Live Queue' },
            { id: 'prescriptions', label: 'Prescriptions' },
            { id: 'telemed', label: 'Telemedicine' },
            { id: 'admin', label: 'Clinic Panel' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+8801700000000"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-400 bg-rose-950/40 border border-rose-900/60 hover:bg-rose-900/30 transition"
          >
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            Emergency: 10666
          </a>

          <button
            onClick={onBookClick}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-md shadow-sky-500/20 active:scale-95 transition cursor-pointer"
          >
            + Book Appointment
          </button>
        </div>

      </div>
    </header>
  );
}
