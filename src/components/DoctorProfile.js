'use client';

export default function DoctorProfile({ onBookClick, lang = 'bn' }) {
  const isBn = lang === 'bn';

  const credentials = isBn ? [
    { title: 'MBBS (ShSMC)', institution: 'শহীদ সোহরাওয়ার্দী মেডিকেল কলেজ, ঢাকা (ShSMC, Dhaka)', year: 'ক্লিনিক্যাল মেডিসিন' },
    { title: 'CCVD', institution: 'সার্টিফিকেট কোর্স ইন ভাস্কুলার / কার্ডিওভাস্কুলার ডিজিজেস', year: 'বিশেষায়িত প্রশিক্ষণ' },
    { title: 'CCD (BIRDEM)', institution: 'বারডেম ডায়াবেটিস একাডেমি (BIRDEM)', year: 'ডায়াবেটোলজি কোর্স' },
    { title: 'DMU & Doppler (CMUD)', institution: 'সেন্টার ফর মেডিকেল আল্ট্রাসাউন্ড অ্যান্ড ডপলার (CMUD)', year: 'আল্ট্রাসোনোগ্রাফি ও ডপলার' }
  ] : [
    { title: 'MBBS (ShSMC)', institution: 'Shaheed Suhrawardy Medical College, Dhaka (ShSMC)', year: 'Clinical Medicine' },
    { title: 'CCVD', institution: 'Certificate Course in Vascular & Cardiovascular Diseases', year: 'Vascular Care Cert.' },
    { title: 'CCD (BIRDEM)', institution: 'BIRDEM Academy of Diabetes & Endocrine Disorders', year: 'Diabetology Cert.' },
    { title: 'DMU & Doppler (CMUD)', institution: 'Center for Medical Ultrasound & Doppler Imaging (CMUD)', year: 'Ultrasonography & Doppler' }
  ];

  const focusAreas = isBn ? [
    'মেডিসিন ও জটিল রোগ মূল্যায়ন (General Internal Medicine)',
    'ডায়াবেটিস নিয়ন্ত্রণ ও জটিলতা প্রতিরোধ (Diabetes & Glycemic Control)',
    'রক্তনালী ও হৃদরোগ সংক্রান্ত সেবা (Vascular & Cardiac Risk Assessment)',
    'মেডিকেল আল্ট্রাসোনোগ্রাফি ও কালার ডপলার স্টাডি (USG & Doppler Imaging)',
    'ডেঙ্গু, টাইফয়েড ও ভাইরাসজনিত জ্বর (Dengue & Seasonal Infectious Diseases)',
    'ফ্যাটি লিভার ও পেটের হজম সমস্যা (Fatty Liver & Gastro Health Care)'
  ] : [
    'General Internal Medicine & Diagnostic Workup',
    'Diabetes Control & Glycemic Complication Prevention',
    'Vascular & Cardiovascular Risk Assessment',
    'Medical Ultrasonography & Color Doppler Evaluation',
    'Dengue, Typhoid & Seasonal Infectious Disease Care',
    'Fatty Liver, Dyspepsia & Gastrointestinal Health'
  ];

  return (
    <section className="py-14 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className={`text-xs font-bold uppercase tracking-widest text-teal-700 ${isBn ? 'font-bengali' : 'font-english'}`}>
            {isBn ? 'অভিজ্ঞ চিকিৎসক প্রোফাইল' : 'Physician Profile & Credentials'}
          </span>
          <h2 className={`text-3xl font-extrabold text-slate-900 tracking-tight ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
            {isBn ? 'ডাঃ এম এ রাকিব আজাদ সম্পর্কে' : 'About Dr. M A Rakib Azad'}
          </h2>
          <p className={`text-slate-600 text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
            {isBn
              ? 'রোগীর সার্বিক সুস্থতা নিশ্চিত করতে বৈজ্ঞানিক ডায়াগনস্টিকস ও আন্তরিক স্বাস্থ্য পরামর্শে অঙ্গীকারবদ্ধ।'
              : 'Committed to evidence-based diagnostics, compassionate clinical evaluation, and holistic patient wellness.'}
          </p>
        </div>

        {/* Doctor Spotlight Banner */}
        <div className="bg-white border border-teal-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-teal-200 shadow-md flex-shrink-0 bg-teal-50">
            <img
              src="/doctor.jpg"
              alt="Dr. M A Rakib Azad"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <h3 className={`text-2xl sm:text-3xl font-black text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'ডাঃ এম এ রাকিব আজাদ' : 'Dr. M A Rakib Azad'}
                </h3>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {isBn ? 'রাজশাহী' : 'Rajshahi'}
                </span>
              </div>
              <p className="text-sm font-bold text-teal-700">
                MBBS (ShSMC, Dhaka), CCVD, CCD (BIRDEM), DMU & Doppler (USG - CMUD)
              </p>
              <p className={`text-xs text-slate-600 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn
                  ? 'মেডিসিন, ডায়াবেটিস, হরমোন, ভাস্কুলার রোগ ও আল্ট্রাসোনোগ্রাফি বিশেষজ্ঞ'
                  : 'Physician & Specialist — Medicine, Diabetes, Vascular Care & Ultrasonography'}
              </p>
            </div>

            <p className={`text-xs text-slate-700 leading-relaxed max-w-2xl ${isBn ? 'font-bengali' : 'font-sans italic'}`}>
              {isBn
                ? '"অপ্রয়োজনীয় অতিরিক্ত টেস্ট বা মাত্রাতিরিক্ত অ্যান্টিবায়োটিক এড়িয়ে প্রমাণ-ভিত্তিক সঠিক চিকিৎসার মাধ্যমে রোগীর দ্রুত আরোগ্য নিশ্চিত করাই আমাদের লক্ষ্য।"'
                : '"Our clinical practice prioritizes accurate evidence-based medicine, rational drug use, and patient-centered empathy over unnecessary testing."'}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <button
                onClick={onBookClick}
                className={`px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition cursor-pointer ${isBn ? 'font-bengali' : 'font-sans'}`}
              >
                {isBn ? 'পরামর্শের জন্য সিরিয়াল নিন' : 'Book Chamber Serial'}
              </button>
              <a
                href="https://www.facebook.com/drrakibazad"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-bold text-xs transition flex items-center gap-1.5"
              >
                {isBn ? 'অফিসিয়াল ফেসবুক পেজ →' : 'Official Facebook Page →'}
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Credentials Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className={`text-lg font-bold text-slate-900 flex items-center gap-2 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              <span className="w-2 h-2 rounded-full bg-teal-600" />
              {isBn ? 'মেডিকেল ডিগ্রি ও প্রশিক্ষণ' : 'Degrees & Clinical Qualifications'}
            </h3>

            <div className="space-y-3">
              {credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-teal-500 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-teal-700">{cred.title}</span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-100">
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
            <h3 className={`text-lg font-bold text-slate-900 flex items-center gap-2 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              {isBn ? 'বিশেষায়িত চিকিৎসা ক্ষেত্রসমূহ' : 'Specialized Clinical Areas'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800 flex items-start gap-2 ${isBn ? 'font-bengali' : 'font-sans'}`}
                >
                  <span className="text-teal-600 font-bold">✦</span>
                  <span>{area}</span>
                </div>
              ))}
            </div>

            {/* Weekly Timetable */}
            <div className="bg-white border border-teal-100 rounded-2xl p-5 space-y-3 shadow-2xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                {isBn ? 'রাজশাহী চেম্বার সময়সূচী (Chamber Timetable)' : 'Rajshahi Chamber Schedule'}
              </h4>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-2 flex justify-between">
                  <span className="text-slate-600">{isBn ? 'শনিবার – বুধবার (Sat - Wed)' : 'Saturday – Wednesday'}</span>
                  <span className="text-teal-700 font-bold">{isBn ? 'বিকাল ৪:০০ – রাত ৮:০০' : '04:00 PM – 08:00 PM'}</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-600">{isBn ? 'বৃহস্পতিবার (Thursday)' : 'Thursday'}</span>
                  <span className="text-slate-900 font-semibold">{isBn ? 'বিকাল ৪:০০ – রাত ৭:০০' : '04:00 PM – 07:00 PM'}</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-600">{isBn ? 'শুক্রবার (Friday)' : 'Friday'}</span>
                  <span className="text-rose-600 font-bold">{isBn ? 'বন্ধ / শুধুমাত্র জরুরি অন-কল' : 'Closed / Emergency Call Only'}</span>
                </div>
              </div>

              <div className="pt-2 text-[11px] font-semibold text-teal-800">
                {isBn
                  ? '📍 ঝাউতলা মোড়, লক্ষ্মীপুর (পপুলার ডায়াগনস্টিক সেন্টার সংলগ্ন), রাজশাহী।'
                  : '📍 Jhaw Tola Mor, Laxmipur (Near Popular Diagnostic Centre), Rajshahi.'}
              </div>

              <button
                onClick={onBookClick}
                className="w-full mt-2 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-800 text-xs font-bold transition cursor-pointer border border-teal-200"
              >
                {isBn ? 'পছন্দের টাইম স্লট নির্বাচন করুন →' : 'Select Time Slot & Book →'}
              </button>
            </div>

          </div>

        </div>

        {/* Visual Gallery / Chamber Environment (Bangladesh Context) */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {isBn ? 'চেম্বার ও ক্লিনিক্যাল পরিবেশ' : 'Chamber & Diagnostic Environment'}
              </span>
              <h3 className={`text-xl font-black text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'আধুনিক ডায়াগনস্টিক ও চেম্বার গ্যালারি' : 'Modern Consultation & Diagnostic Facilities'}
              </h3>
            </div>
            <span className="text-xs text-slate-500">
              {isBn ? 'ঝাউতলা মোড়, লক্ষ্মীপুর, রাজশাহী' : 'Laxmipur, Rajshahi'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="relative rounded-2xl overflow-hidden group border border-slate-200 aspect-video sm:aspect-4/3">
              <img
                src="/rakib_consult.jpg"
                alt="Dr. Rakib Azad Chamber Consultation"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-xs font-bold block">{isBn ? 'পরামর্শ ও রোগ নির্ণয়' : 'Clinical Consultation'}</span>
                <span className="text-[11px] text-teal-200">{isBn ? 'আন্তরিক ও নির্ভেজাল চিকিৎসা পরামর্শ' : 'Evidence-based patient care'}</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group border border-slate-200 aspect-video sm:aspect-4/3">
              <img
                src="/rakib_usg.jpg"
                alt="Dr. Rakib Azad Ultrasound & Doppler Examination"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-xs font-bold block">{isBn ? 'ইউএসজি ও কালার ডপলার (CMUD)' : 'Ultrasound & Doppler Imaging'}</span>
                <span className="text-[11px] text-teal-200">{isBn ? 'ডিজিটাল হাই-রেজোলিউশন ডায়াগনস্টিকস' : 'Precision Diagnostic Imaging'}</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group border border-slate-200 aspect-video sm:aspect-4/3">
              <img
                src="/rakib_diabetes.jpg"
                alt="Dr. Rakib Azad Diabetes Counseling & Glycemic Control"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-xs font-bold block">{isBn ? 'ডায়াবেটিস ও ডায়েট কাউন্সেলিং' : 'Diabetes & Diet Care'}</span>
                <span className="text-[11px] text-teal-200">{isBn ? 'বারডেম নির্দেশিত প্রটোকল সেবা' : 'BIRDEM Glycemic Management'}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
