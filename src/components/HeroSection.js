'use client';

export default function HeroSection({ onBookClick, onViewQueueClick, lang = 'bn' }) {
  const isBn = lang === 'bn';

  return (
    <section className="relative overflow-hidden bg-white text-slate-900 py-10 sm:py-14 lg:py-20 border-b border-slate-200/80">
      {/* Subtle Light Ambient Accent Blurs */}
      <div className="absolute top-0 right-1/4 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-teal-50/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-emerald-50/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-10">
        
        {/* Top Live Ticker Badge */}
        <div className="flex justify-center lg:justify-start">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-teal-50/90 border border-teal-200 text-teal-800 text-xs sm:text-sm font-semibold shadow-xs hover:border-teal-300 transition">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className={isBn ? 'font-bengali' : 'font-sans'}>
              {isBn
                ? '📍 গ্রীন রোড চেম্বারে সরাসরি সিরিয়াল গ্রহণ চলছে • লাইভ ট্র্যাকিং সক্রিয়'
                : '📍 Direct chamber serial open at Green Road • Real-time live queue active'}
            </span>
          </div>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7 text-center lg:text-left">
            
            {/* Title & Tagline */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-50 border border-teal-200/70 text-teal-800 text-xs font-bold uppercase tracking-wider">
                <span>🩺</span>
                <span>{isBn ? 'মেডিসিন, ভাস্কুলার ও ডায়াবেটিস বিশেষজ্ঞ' : 'Internal Medicine & Diabetology Specialist'}</span>
              </div>

              <h1 className={`text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.18] text-slate-900 ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
                {isBn ? (
                  <>
                    স্বাস্থ্যে সুনির্দিষ্ট ও <br className="hidden sm:inline" />
                    <span className="text-teal-600">
                      আধুনিক প্রমাণ-ভিত্তিক
                    </span> <br className="hidden sm:inline" />
                    চিকিৎসা সেবা
                  </>
                ) : (
                  <>
                    Evidence-Based Care for <br className="hidden sm:inline" />
                    <span className="text-teal-600">
                      A Healthier Life
                    </span>
                  </>
                )}
              </h1>

              <p className={`text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 font-medium ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? (
                  <>
                    <strong className="text-slate-900 font-bold">ডাঃ এম এ রাকিব আজাদ</strong> — এমবিবিএস (এসএইচএসএমসি), সিসিভিডি, সিসিডি (বারডেম), ডিএমইউ (CMUD)। অপ্রয়োজনীয় ওষুধ ও অতিরিক্ত টেস্টমুক্ত বৈজ্ঞানিক ডায়াগনস্টিক চিকিৎসা।
                  </>
                ) : (
                  <>
                    Consultation by <strong className="text-slate-900 font-bold">Dr. M A Rakib Azad</strong> — MBBS (ShSMC), CCVD, CCD (BIRDEM), DMU. Rational prescription & patient-centered care.
                  </>
                )}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <button
                onClick={onBookClick}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/25 transition transform hover:-translate-y-0.5 active:scale-95 cursor-pointer flex items-center justify-center gap-2 ${isBn ? 'font-bengali text-base' : 'font-english uppercase tracking-wider'}`}
              >
                <span>📅</span>
                <span>{isBn ? 'সিরিয়াল বুকিং করুন' : 'Book Serial'}</span>
              </button>

              <button
                onClick={onViewQueueClick}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-bold text-slate-800 bg-white border border-slate-200/90 hover:bg-slate-50 shadow-xs transition cursor-pointer flex items-center justify-center gap-2 ${isBn ? 'font-bengali text-base' : 'font-english uppercase tracking-wider'}`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>{isBn ? 'লাইভ সিরিয়াল দেখুন' : 'Live Serial Queue'}</span>
              </button>
            </div>

            {/* Bangladesh Medical Badges */}
            <div className={`flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-4 pt-2 text-xs font-semibold text-teal-800 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              <span className="flex items-center gap-1.5 bg-teal-50/80 px-3 py-1 rounded-full border border-teal-100">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {isBn ? 'বিএমডিসি রেজিঃ A-78421' : 'BMDC Reg: A-78421'}
              </span>
              <span className="hidden sm:inline text-slate-300">&middot;</span>
              <span className="bg-teal-50/80 px-3 py-1 rounded-full border border-teal-100">{isBn ? 'মেডিসিন ও ডায়াবেটিস বিশেষজ্ঞ' : 'Medicine & Diabetes Specialist'}</span>
              <span className="hidden sm:inline text-slate-300">&middot;</span>
              <span className="bg-teal-50/80 px-3 py-1 rounded-full border border-teal-100">{isBn ? 'বারডেম সিসিডি সার্টিফাইড' : 'BIRDEM CCD Certified'}</span>
            </div>

          </div>

          {/* Right Column: Doctor Photo with 2 Badges */}
          <div className="lg:col-span-6 flex items-center justify-center mt-4 lg:mt-0 relative">
            <div className="relative w-full max-w-xs sm:max-w-md flex items-center justify-center">
              
              {/* Doctor Image */}
              <img
                src="/doctor.jpg"
                alt="Dr. M A Rakib Azad"
                className="w-full h-auto max-h-[380px] sm:max-h-[500px] object-cover object-top rounded-3xl shadow-lg border border-slate-100"
              />

              {/* Badge 1: Top-Right Open Status Badge */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-emerald-500/90 backdrop-blur-md text-white text-[11px] sm:text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2 shadow-md border border-emerald-400/50">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>
                <span>{isBn ? 'আজ চেম্বার খোলা' : 'Chamber Open Today'}</span>
              </div>

              {/* Badge 2: Bottom-Left Verified Clinical Rating Badge */}
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-white/95 backdrop-blur-md border border-teal-100 p-2.5 sm:p-3 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center text-lg sm:text-xl font-bold shrink-0">
                  ⭐
                </div>
                <div className="text-left space-y-0.5">
                  <div className="text-xs sm:text-sm font-black text-slate-900">
                    {isBn ? '১০+ বছর অভিজ্ঞতা' : '10+ Years Exp.'}
                  </div>
                  <div className="text-[10px] sm:text-xs text-teal-700 font-bold">
                    {isBn ? '১৫,০০০+ সফল রোগী' : '15,000+ Treated Patients'}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
