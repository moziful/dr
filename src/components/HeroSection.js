'use client';

export default function HeroSection({ onBookClick, onViewQueueClick }) {
  return (
    <section className="relative overflow-hidden pt-8 pb-14 sm:pt-14 sm:pb-20">
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-sky-500/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-indigo-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sky-950/80 text-sky-300 border border-sky-800/80 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              Accepting New Patients &middot; In-Person &amp; Telehealth
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Evidence-Based <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-400">
                Patient-Centered
              </span> Care.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Led by <strong className="text-white font-semibold">Dr. Rakib Azad</strong>, our clinic provides precision diagnostics, personalized treatment protocols, and smart queue-integrated consultations designed around your time and health.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onBookClick}
                className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-sky-500 via-sky-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-xl shadow-sky-500/25 transition transform active:scale-95 cursor-pointer"
              >
                Book Instant Appointment
              </button>

              <button
                onClick={onViewQueueClick}
                className="px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800 hover:border-slate-600 transition cursor-pointer flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live Waiting Queue
              </button>

              <a
                href="https://www.facebook.com/drrakibazad"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3.5 rounded-xl font-medium text-xs text-sky-400 hover:text-sky-300 hover:bg-slate-900/60 transition flex items-center gap-1.5"
              >
                Official Facebook &rarr;
              </a>
            </div>

            {/* Key Statistics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/70 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">10+</div>
                <div className="text-xs text-slate-400 font-medium">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">15k+</div>
                <div className="text-xs text-slate-400 font-medium">Consultations</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">99.4%</div>
                <div className="text-xs text-slate-400 font-medium">Patient Satisfaction</div>
              </div>
            </div>

          </div>

          {/* Right Doctor Highlight Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
              
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-sky-500/50 shadow-xl shadow-sky-500/20 flex-shrink-0">
                  <img
                    src="/doctor.jpg"
                    alt="Dr. Rakib Azad"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">Dr. Rakib Azad</h3>
                  <p className="text-xs text-sky-400 font-semibold">MBBS, FCPS (Medicine), MACP (USA)</p>
                  <p className="text-xs text-slate-400 mt-0.5">Consultant Internal Medicine &amp; Diagnostics</p>
                </div>
              </div>

              {/* Status Pills */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Today's Clinic</span>
                  <span className="text-emerald-400 font-bold">10:00 AM – 06:00 PM</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Consultation Suite</span>
                  <span className="text-white font-bold">Suite 304, 3rd Floor</span>
                </div>
              </div>

              {/* Verified Badges */}
              <div className="space-y-2 text-xs text-slate-300 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/60">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>BMDC Registered &amp; Board Certified Specialist</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>Direct Encrypted E-Prescriptions &amp; Follow-up</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>Real-Time Digital Token Tracking</span>
                </div>
              </div>

              {/* Direct Booking Trigger */}
              <button
                onClick={onBookClick}
                className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs shadow-lg shadow-sky-500/20 active:scale-98 transition cursor-pointer"
              >
                Schedule Appointment with Dr. Azad &rarr;
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
