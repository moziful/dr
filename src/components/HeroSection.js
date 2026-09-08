'use client';

export default function HeroSection({ onBookClick, onViewQueueClick, lang = 'bn' }) {
  const isBn = lang === 'bn';

  return (
    <div>

      {/* Top Hero Section */}
      <section className="relative bg-gradient-to-r from-[#FFF4EC] via-[#FFF8F3] to-[#FDEEE4] pt-12 pb-16 lg:pt-16 lg:pb-24">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

            {/* Left Column: Bold Typography & Pill CTAs */}
            <div className="lg:col-span-6 space-y-7 text-center lg:text-left">

              {isBn ? (
                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#211640] leading-[1.18] tracking-tight font-bengali">
                  অভিজ্ঞ ডাক্তারের <br />
                  নির্ভরযোগ্য ও সঠিক <br />
                  চিকিৎসা সেবা
                </h1>
              ) : (
                <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-normal text-[#211640] leading-[1.08] tracking-wide font-english uppercase">
                  Consult a doctor <br />
                  anytime, anywhere <br />
                  for expert care
                </h1>
              )}

              <p className={`text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed font-medium ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? (
                  <>
                    <strong className="text-[#211640] font-bold">ডাঃ মোঃ রাকিব আজাদ</strong> — এমবিবিএস (ডিএমসি), এফসিপিএস (মেডিসিন)। ঢাকা গ্রীন রোড চেম্বারে আধুনিক ও প্রমাণ-ভিত্তিক চিকিৎসা সেবা এবং সরাসরি লাইভ ডিজিটাল সিরিয়াল ট্র্যাকিং সুবিধা।
                  </>
                ) : (
                  <>
                    Book consultation with <strong className="text-[#211640] font-bold">Dr. Rakib Azad</strong> — MBBS (DMC), FCPS (Medicine) at Dhaka Green Road chamber with real-time digital serial queue tracking.
                  </>
                )}
              </p>

              {/* Two Rounded Pill Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={onBookClick}
                  className={`px-8 py-3.5 rounded-full text-sm font-bold text-white bg-[#5D4E8C] hover:bg-[#4D3F79] shadow-lg shadow-[#5D4E8C]/25 transition transform hover:-translate-y-0.5 active:scale-95 cursor-pointer ${isBn ? 'font-bengali text-base' : 'font-english uppercase tracking-wider'}`}
                >
                  {isBn ? 'সিরিয়াল বুকিং করুন' : 'Book Serial'}
                </button>

                <button
                  onClick={onViewQueueClick}
                  className={`px-8 py-3.5 rounded-full text-sm font-bold text-[#211640] bg-white border border-slate-200/80 hover:bg-slate-50 shadow-xs transition cursor-pointer ${isBn ? 'font-bengali text-base' : 'font-english uppercase tracking-wider'}`}
                >
                  {isBn ? 'লাইভ সিরিয়াল দেখুন' : 'Live Serial Queue'}
                </button>
              </div>

              {/* Bangladesh Medical Badges */}
              <div className={`flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-4 text-xs font-semibold text-slate-500 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  {isBn ? 'বিএমডিসি রেজিঃ A-78421' : 'BMDC Reg: A-78421'}
                </span>
                <span>&middot;</span>
                <span>{isBn ? 'ঢাকা মেডিকেল কলেজ অ্যালামনাই' : 'Dhaka Medical College Alumni'}</span>
                <span>&middot;</span>
                <span>{isBn ? 'বিসিপিএস ফেলো (মেডিসিন)' : 'BCPS Fellow (Medicine)'}</span>
              </div>

            </div>

            {/* Right Column: Pure Doctor Photo (No borders, no design overlays, no badges) */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full max-w-sm sm:max-w-md flex items-center justify-center">
                <img
                  src="/doctor.jpg"
                  alt="Dr. Rakib Azad"
                  className="w-full h-auto max-h-[500px] object-cover object-top"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section Header Directly Below Hero */}
      <section className="bg-white pt-16 pb-6 text-center space-y-2">
        <h2 className={`text-3xl sm:text-4xl text-[#211640] tracking-tight ${isBn ? 'font-black font-bengali' : 'font-normal font-english uppercase'}`}>
          {isBn ? 'কেন আমাদের ওপর আস্থা রাখবেন?' : 'Why you should trust us?'}
        </h2>
        <p className={`text-xl sm:text-2xl text-slate-700 ${isBn ? 'font-extrabold font-bengali' : 'font-normal font-english uppercase'}`}>
          {isBn ? 'আমাদের বিশেষত্ব ও চিকিৎসা সেবা সম্পর্কে জানুন' : 'Get to know about our specialized medical practice'}
        </p>
      </section>

    </div>
  );
}
