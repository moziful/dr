'use client';

export default function DoctorProfile({ onBookClick }) {
  const credentials = [
    { title: 'MBBS', institution: 'ঢাকা মেডিকেল কলেজ (Dhaka Medical College - DMC)', year: 'ক্লিনিক্যাল মেডিসিন' },
    { title: 'FCPS (Medicine)', institution: 'বাংলাদেশ কলেজ অব ফিজিশিয়ান্স অ্যান্ড সার্জনস (BCPS)', year: 'ফেলোশিপ' },
    { title: 'MACP (USA)', institution: 'আমেরিকান কলেজ অব ফিজিশিয়ান্স (American College of Physicians)', year: 'মেম্বার' },
    { title: 'CCD (BIRDEM)', institution: 'বারডেম একাডেমি অব ডায়াবেটিস ও এন্ডোক্রাইনোলজি (BIRDEM)', year: 'উচ্চতর প্রশিক্ষণ' }
  ];

  const focusAreas = [
    'জেনারেল ও ইন্টারনাল মেডিসিন (Internal Medicine)',
    'উচ্চ রক্তচাপ ও হৃদরোগ ঝুঁকি মূল্যায়ন (Hypertension & Cardiac Care)',
    'ডায়াবেটিস নিয়ন্ত্রণ ও জটিলতা প্রতিরোধ (Diabetes & Glycemic Control)',
    'ডেঙ্গু, টাইফয়েড ও ভাইরাসজনিত জ্বর (Dengue & Infectious Diseases)',
    'ফ্যাটি লিভার ও পেটের গ্যাস/হজম সমস্যা (Fatty Liver & Gastro Health)',
    'বয়স্কদের দীর্ঘমেয়াদী শারীরিক রোগ ব্যবস্থাপনা (Geriatric Care)'
  ];

  return (
    <section className="py-14 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700">অভিজ্ঞ চিকিৎসক প্রোফাইল</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">ডাঃ মোঃ রাকিব আজাদ সম্পর্কে</h2>
          <p className="text-slate-600 text-sm">
            রোগীর সার্বিক সুস্থতা নিশ্চিত করতে বৈজ্ঞানিক ডায়াগনস্টিকস ও আন্তরিক স্বাস্থ্য পরামর্শে অঙ্গীকারবদ্ধ।
          </p>
        </div>

        {/* Doctor Spotlight Banner */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-slate-200 shadow-md flex-shrink-0 bg-slate-100">
            <img
              src="/doctor.jpg"
              alt="Dr. Rakib Azad"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900">ডাঃ মোঃ রাকিব আজাদ</h3>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  BMDC Reg: A-78421
                </span>
              </div>
              <p className="text-sm font-bold text-teal-700">
                MBBS (DMC), FCPS (Medicine), MACP (USA), CCD (BIRDEM)
              </p>
              <p className="text-xs text-slate-600">
                কনসালট্যান্ট — মেডিসিন, ডায়াবেটিস, উচ্চ রক্তচাপ ও থাইরয়েড রোগ বিশেষজ্ঞ
              </p>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed max-w-2xl">
              "অপ্রয়োজনীয় অতিরিক্ত টেস্ট বা মাত্রাতিরিক্ত অ্যান্টিবায়োটিক এড়িয়ে প্রমাণ-ভিত্তিক সঠিক চিকিৎসার মাধ্যমে রোগীর দ্রুত আরোগ্য নিশ্চিত করাই আমাদের লক্ষ্য।"
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <button
                onClick={onBookClick}
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition cursor-pointer"
              >
                পরামর্শের জন্য সিরিয়াল নিন
              </button>
              <a
                href="https://www.facebook.com/drrakibazad"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-teal-800 border border-slate-200 font-bold text-xs transition flex items-center gap-1.5"
              >
                অফিসিয়াল ফেসবুক পেজ &rarr;
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Credentials Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-600" />
              মেডিকেল ডিগ্রি ও প্রশিক্ষণ
            </h3>

            <div className="space-y-3">
              {credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-teal-500 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-teal-800">{cred.title}</span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {cred.year}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{cred.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Specializations & Consultation Schedule */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              বিশেষায়িত চিকিৎসা ক্ষেত্রসমূহ
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800 flex items-start gap-2"
                >
                  <span className="text-teal-600 font-bold">✦</span>
                  <span>{area}</span>
                </div>
              ))}
            </div>

            {/* Weekly Timetable */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                ঢাকা চেম্বার সময়সূচী (Chamber Timetable)
              </h4>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-2 flex justify-between">
                  <span className="text-slate-600">শনিবার – বুধবার (Sat - Wed)</span>
                  <span className="text-teal-800 font-bold">বিকাল ৫:০০ – রাত ৯:০০</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-600">বৃহস্পতিবার (Thursday)</span>
                  <span className="text-slate-900 font-semibold">বিকাল ৫:০০ – রাত ৮:০০</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-600">শুক্রবার (Friday)</span>
                  <span className="text-rose-600 font-bold">বন্ধ / শুধুমাত্র জরুরি অন-কল</span>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-slate-500">
                📍 চেম্বার ৩০৪, ৩য় তলা, গ্রীন লাইফ / গ্রীন রোড কমপেক্স, ধানমন্ডি, ঢাকা।
              </div>

              <button
                onClick={onBookClick}
                className="w-full mt-2 py-2.5 rounded-xl bg-slate-100 hover:bg-teal-600 hover:text-white text-teal-800 text-xs font-bold transition cursor-pointer border border-slate-200"
              >
                পছন্দের টাইম স্লট নির্বাচন করুন &rarr;
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
