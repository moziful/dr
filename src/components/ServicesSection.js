'use client';

export default function ServicesSection({ onBookClick, lang = 'bn' }) {
  const isBn = lang === 'bn';

  const services = isBn ? [
    {
      id: 'general-med',
      title: 'জেনারেল মেডিসিন ও রোগ নির্ণয়',
      titleEn: 'Comprehensive Internal Medicine',
      image: '/rakib_consult.jpg',
      description: 'যেকোনো তীব্র বা দীর্ঘস্থায়ী শারীরিক সমস্যা, জ্বর, পেটের সমস্যা ও সামগ্রিক শারীরিক পরীক্ষা।',
      fee: '৳ ১,৫০০',
      duration: '৩০ মিনিট',
      features: ['সম্পূর্ণ শারীরিক হিস্ট্রি গ্রহণ', 'প্রয়োজনীয় প্রেসক্রিপশন ও নির্দেশনা', 'ল্যাব টেস্ট পর্যালোচনা', '৩০ দিনের মধ্যে ১ বার ফলোআপ']
    },
    {
      id: 'diabetes-htn',
      title: 'ডায়াবেটিস ও হরমোন ব্যবস্থাপনা (CCD BIRDEM)',
      titleEn: 'Diabetes Care & Glycemic Protocol',
      image: '/rakib_diabetes.jpg',
      description: 'বারডেম সার্টিফাইড ডায়াবেটিস চিকিৎসা, রক্তের শর্করা নিয়ন্ত্রণ, কিডনি ও হৃদরোগ ঝুঁকি মূল্যায়ন।',
      fee: '৳ ২,০০০',
      duration: '৪০ মিনিট',
      features: ['HbA1c ও লিপিড প্রোফাইল পর্যালোচনা', 'ব্যক্তিগত খাদ্য ও ডায়েট চার্ট পরামর্শ', 'অতিরিক্ত ওষুধ হ্রাসকরণ পর্যালোচনা', 'জরুরি SOS গাইডলাইন']
    },
    {
      id: 'doppler-usg',
      title: 'আল্ট্রাসোনোগ্রাফি ও কালার ডপলার স্টাডি (CMUD)',
      titleEn: 'Ultrasound & Color Doppler Review',
      image: '/rakib_usg.jpg',
      description: 'মেডিকেল আল্ট্রাসাউন্ড (DMU) ও ভাস্কুলার ডপলার (CCVD) রিপোর্ট পর্যবেক্ষণ ও ডায়াগনস্টিক সিদ্ধান্ত।',
      fee: '৳ ১,৫০০',
      duration: '৩০ মিনিট',
      features: ['পেট ও থাইরয়েড ইউএসজি পর্যালোচনা', 'ভাস্কুলার ও রক্তনালী ডপলার স্টাডি', 'নিখুঁত রোগ নির্ণয় গাইডেন্স', 'ই-রিপোর্ট ইন্টিগ্রেশন']
    },
    {
      id: 'followup-review',
      title: 'রিপোর্ট পর্যালোচনা ও চেম্বার ফলোআপ',
      titleEn: 'Diagnostic Report Review & Follow-Up',
      image: '/rakib_consult.jpg',
      description: 'পূর্বের টেস্ট রিপোর্ট (ECG, CBC, USG, Lipid, Sugar) পর্যালোচনা ও ওষুধের ডোজ পুনর্বিন্যাস।',
      fee: '৳ ১,০০০',
      duration: '২০ মিনিট',
      features: ['ল্যাব ও ইউএসজি রিপোর্ট নিখুঁত বিশ্লেষণ', 'ওষুধের ডোজ সমন্বয় ও নিরাপত্তা পর্যালোচনা', 'প্রেসক্রিপশন নবায়ন', 'পরবর্তী চেম্বার নির্দেশনা']
    }
  ] : [
    {
      id: 'general-med',
      title: 'Comprehensive Internal Medicine',
      titleEn: 'General Physical & Diagnostics',
      image: '/rakib_consult.jpg',
      description: 'In-depth diagnostic workup for acute or chronic illness, fever, gastric distress, and full physical evaluation.',
      fee: 'BDT 1,500',
      duration: '30 mins',
      features: ['Complete Medical History Assessment', 'Prescription & Lifestyle Guidance', 'Diagnostic Lab Report Review', '1 Follow-up Visit within 30 Days']
    },
    {
      id: 'diabetes-htn',
      title: 'Diabetes & Endocrine Care (CCD BIRDEM)',
      titleEn: 'BIRDEM Glycemic Care Protocol',
      image: '/rakib_diabetes.jpg',
      description: 'BIRDEM certified diabetology evaluation, blood sugar monitoring, kidney & cardiovascular risk prevention.',
      fee: 'BDT 2,000',
      duration: '40 mins',
      features: ['HbA1c & Lipid Profile Analysis', 'Custom Nutrition & Diet Plan', 'Rational Polypharmacy De-escalation', 'Emergency SOS Guidelines']
    },
    {
      id: 'doppler-usg',
      title: 'Ultrasonography & Color Doppler (CMUD)',
      titleEn: 'Medical Ultrasound Diagnostics',
      image: '/rakib_usg.jpg',
      description: 'Medical Ultrasound (DMU) & Vascular Doppler (CCVD) evaluation and specialized diagnostic guidance.',
      fee: 'BDT 1,500',
      duration: '30 mins',
      features: ['Abdominal & Thyroid USG Review', 'Vascular & Doppler Study Evaluation', 'Precision Diagnostic Guidance', 'E-Report Storage']
    },
    {
      id: 'followup-review',
      title: 'Report Review & Follow-Up Visit',
      titleEn: 'Diagnostic Investigation Review',
      image: '/rakib_consult.jpg',
      description: 'Review of existing lab tests (ECG, CBC, USG, Lipid, Blood Sugar) with medication dosage adjustment.',
      fee: 'BDT 1,000',
      duration: '20 mins',
      features: ['Precision Lab & USG Analysis', 'Dosage Adjustments & Safety Check', 'Prescription Renewal', 'Chamber Follow-up Plan']
    }
  ];

  return (
    <section className="py-14 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className={`text-xs font-bold uppercase tracking-widest text-teal-700 ${isBn ? 'font-bengali' : 'font-english'}`}>
            {isBn ? 'স্বাস্থ্য সেবা ও ফি তালিকা' : 'Clinical Services & Fee Schedule'}
          </span>
          <h2 className={`text-3xl font-extrabold text-slate-900 tracking-tight ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
            {isBn ? 'কনসালটেশন সেবা ও ফিস (BDT)' : 'Consultation Services & Fees'}
          </h2>
          <p className={`text-slate-600 text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
            {isBn
              ? 'বিকাশ (bKash), নগদ (Nagad) অথবা চেম্বারে সরাসরি নগদ প্রদানের সুবিধা।'
              : 'Flexible payment options via bKash, Nagad, or direct cash at the clinic reception.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="bg-slate-50 border border-slate-200 hover:border-teal-500 rounded-3xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-xl group"
            >
              {/* Service Card Image */}
              <div className="relative h-44 w-full overflow-hidden bg-slate-200">
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-xs text-teal-800 border border-teal-200/50 shadow-xs">
                    ⏱️ {srv.duration}
                  </span>
                </div>
                <div className="absolute bottom-2.5 right-3 text-right">
                  <span className="text-xl font-black text-white drop-shadow-md">{srv.fee}</span>
                  <span className="text-[10px] text-teal-200 block drop-shadow-xs">{isBn ? 'প্রতি ভিজিট' : 'per visit'}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div>
                    <h3 className={`text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition ${isBn ? 'font-bengali' : 'font-sans'}`}>
                      {srv.title}
                    </h3>
                    <p className="text-[11px] text-slate-500">{srv.titleEn}</p>
                  </div>

                  <p className={`text-xs text-slate-600 leading-relaxed ${isBn ? 'font-bengali' : 'font-sans'}`}>
                    {srv.description}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-slate-200">
                    {srv.features.map((feat, fIdx) => (
                      <div key={fIdx} className={`flex items-start gap-2 text-xs text-slate-700 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                        <span className="text-teal-600 font-bold mt-0.5">✓</span>
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onBookClick}
                  className={`mt-4 w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs transition cursor-pointer flex items-center justify-center gap-1.5 ${isBn ? 'font-bengali' : 'font-sans'}`}
                >
                  <span>{isBn ? 'এই সেবা বুক করুন' : 'Book This Service'}</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
