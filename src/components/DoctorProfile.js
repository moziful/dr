'use client';

export default function DoctorProfile({ onBookClick }) {
  const credentials = [
    { title: 'MBBS', institution: 'Dhaka Medical College', year: 'Clinical Medicine' },
    { title: 'FCPS (Medicine)', institution: 'Bangladesh College of Physicians and Surgeons', year: 'Fellowship' },
    { title: 'MACP (USA)', institution: 'American College of Physicians', year: 'Member' },
    { title: 'Clinical Fellowship in Diabetology & Endocrinology', institution: 'International Diabetes Center', year: 'Advanced Training' }
  ];

  const focusAreas = [
    'Comprehensive Internal Medicine',
    'Hypertension & Cardiovascular Health',
    'Diabetes Mellitus & Metabolic Disorders',
    'Preventive Health Screenings & Geriatric Care',
    'Infectious Disease Management',
    'Respiratory & Gastrointestinal Diagnostics'
  ];

  return (
    <section className="py-14 border-t border-slate-900 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">Clinical Leadership</span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">About Dr. Rakib Azad</h2>
          <p className="text-slate-400 text-sm">
            Dedicated to delivering holistic medical care with a combination of clinical precision, advanced diagnostics, and compassionate patient communication.
          </p>
        </div>

        {/* Doctor Spotlight Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border-2 border-sky-500/40 shadow-2xl shadow-sky-500/20 flex-shrink-0">
            <img
              src="/doctor.jpg"
              alt="Dr. Rakib Azad"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-800 text-[10px] text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Verified
            </div>
          </div>

          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="space-y-1">
              <h3 className="text-2xl sm:text-3xl font-black text-white">Dr. Rakib Azad</h3>
              <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-300">
                MBBS, FCPS (Medicine), MACP (USA)
              </p>
              <p className="text-xs text-slate-400">
                Consultant Physician &middot; Specialist in Internal Medicine, Cardiovascular &amp; Metabolic Care
              </p>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
              "My practice emphasizes early diagnostic precision, personalized therapeutic regimens, and patient education to achieve long-term wellness and disease prevention."
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <button
                onClick={onBookClick}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs shadow-md shadow-sky-500/20 transition cursor-pointer"
              >
                Schedule Consultation
              </button>
              <a
                href="https://www.facebook.com/drrakibazad"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 hover:text-sky-300 font-bold text-xs transition flex items-center gap-1.5"
              >
                Official Facebook Profile &rarr;
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Credentials Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              Medical Credentials &amp; Certifications
            </h3>

            <div className="space-y-3">
              {credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-sky-300">{cred.title}</span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {cred.year}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{cred.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Specializations & Consultation Schedule */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Areas of Specialization
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80 text-xs font-medium text-slate-200 flex items-start gap-2.5"
                >
                  <span className="text-emerald-400 font-bold mt-0.5">✦</span>
                  <span>{area}</span>
                </div>
              ))}
            </div>

            {/* Weekly Timetable */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Weekly Consultation Timetable
              </h4>
              <div className="divide-y divide-slate-800 text-xs">
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Sunday – Wednesday</span>
                  <span className="text-white font-semibold">10:00 AM – 02:00 PM &middot; 05:00 PM – 08:00 PM</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Thursday</span>
                  <span className="text-white font-semibold">10:00 AM – 02:00 PM</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Friday</span>
                  <span className="text-rose-400 font-medium">Emergency / On-Call Only</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Saturday</span>
                  <span className="text-white font-semibold">10:00 AM – 06:00 PM</span>
                </div>
              </div>

              <button
                onClick={onBookClick}
                className="w-full mt-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-bold transition cursor-pointer"
              >
                Select Preferred Slot &rarr;
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
