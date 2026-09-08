'use client';

export default function ServicesSection({ onBookClick, lang = 'bn' }) {
  const isBn = lang === 'bn';

  const services = isBn ? [
    {
      id: 'general-med',
      title: 'জেনারেল মেডিসিন ও রোগ নির্ণয়',
      titleEn: 'Comprehensive Internal Medicine',
      description: 'যেকোনো তীব্র বা দীর্ঘস্থায়ী শারীরিক সমস্যা, জ্বর, পেটের সমস্যা ও সামগ্রিক শারীরিক পরীক্ষা।',
      fee: '৳ ১,৫০০',
      duration: '৩০ মিনিট',
      features: ['সম্পূর্ণ শারীরিক হিস্ট্রি গ্রহণ', 'প্রয়োজনীয় প্রেসক্রিপশন ও নির্দেশনা', 'ল্যাব টেস্ট পর্যালোচনা', '৩০ দিনের মধ্যে ১ বার ফলোআপ']
    },
    {
      id: 'diabetes-htn',
      title: 'ডায়াবেটিস ও উচ্চ রক্তচাপ ব্যবস্থাপনা',
      titleEn: 'Diabetes & Hypertension Protocol',
      description: 'রক্তচাপ নিয়ন্ত্রণ, সুগার মনিটরিং, কিডনি ও হার্ট জটিলতা স্ক্রিনিং এবং আধুনিক ওষুধ টাইট্রেশন।',
      fee: '৳ ২,০০০',
      duration: '৪০ মিনিট',
      features: ['HbA1c ও লিপিড প্রোফাইল পর্যালোচনা', 'ব্যক্তিগত খাদ্য ও ডায়েট চার্ট পরামর্শ', 'অতিরিক্ত ওষুধ হ্রাসকরণ পর্যালোচনা', 'জরুরি SOS গাইডলাইন']
    },
    {
      id: 'followup-review',
      title: 'রিপোর্ট পর্যালোচনা ও ফলোআপ কনসালটেশন',
      titleEn: 'Diagnostic Report Review & Follow-Up',
      description: 'পূর্বের টেস্ট রিপোর্ট (ECG, CBC, Lipid, Sugar) পর্যালোচনা ও ওষুধের ডোজ পুনর্বিন্যাস।',
      fee: '৳ ১,০০০',
      duration: '২০ মিনিট',
      features: ['ল্যাব রিপোর্ট নিখুঁত বিশ্লেষণ', 'ওষুধের ডোজ সমন্বয় ও নিরাপত্তা পর্যালোচনা', 'প্রেসক্রিপশন নবায়ন', 'পরবর্তী চেম্বার নির্দেশনা']
    },
    {
      id: 'fever-dengue',
      title: 'ডেঙ্গু, টাইফয়েড ও সংক্রামক রোগ প্যাকেজ',
      titleEn: 'Seasonal Fever & Infectious Care',
      description: 'মৌসুমি ভাইরাল জ্বর, ডেঙ্গু শক সিন্ড্রোম প্রতিরোধ, প্লাটিলেট পর্যবেক্ষণ ও পোস্ট-ভাইরাল দুর্বলতা নিরসন।',
      fee: '৳ ১,৫০০',
      duration: '৩০ মিনিট',
      features: ['CBC ও ডেঙ্গু NS1 / আইজিজি পর্যালোচনা', 'ডিহাইড্রেশন মূল্যায়ন ও স্যালাইন নির্দেশনা', 'দৈনিক প্লাটিলেট মনিটরিং নির্দেশিকা', 'জরুরি রেড-ফ্ল্যাগ অ্যালার্ট']
    }
  ] : [
    {
      id: 'general-med',
      title: 'Comprehensive Internal Medicine',
      titleEn: 'General Physical & Diagnostics',
      description: 'In-depth diagnostic workup for acute or chronic illness, fever, gastric distress, and full physical evaluation.',
      fee: 'BDT 1,500',
      duration: '30 mins',
      features: ['Complete Medical History Assessment', 'Prescription & Lifestyle Guidance', 'Diagnostic Lab Report Review', '1 Follow-up Visit within 30 Days']
    },
    {
      id: 'diabetes-htn',
      title: 'Diabetes & Hypertension Management',
      titleEn: 'Cardio-Metabolic Protocol',
      description: 'Blood pressure control, continuous glycemic monitoring, kidney & cardiovascular risk prevention, and drug titration.',
      fee: 'BDT 2,000',
      duration: '40 mins',
      features: ['HbA1c & Lipid Profile Analysis', 'Custom Nutrition & Diet Plan', 'Rational Polypharmacy De-escalation', 'Emergency SOS Guidelines']
    },
    {
      id: 'followup-review',
      title: 'Report Review & Follow-Up Visit',
      titleEn: 'Diagnostic Investigation Review',
      description: 'Review of existing lab tests (ECG, CBC, Lipid, Blood Sugar) with medication dosage adjustment.',
      fee: 'BDT 1,000',
      duration: '20 mins',
      features: ['Precision Lab Report Analysis', 'Dosage Adjustments & Safety Check', 'Prescription Renewal', 'Chamber Follow-up Plan']
    },
    {
      id: 'fever-dengue',
      title: 'Dengue, Typhoid & Fever Package',
      titleEn: 'Seasonal Infectious Care',
      description: 'Management of seasonal viral fevers, dengue shock syndrome prevention, platelet tracking, and recovery.',
      fee: 'BDT 1,500',
      duration: '30 mins',
      features: ['CBC & Dengue NS1/IgG Evaluation', 'Hydration & Saline Protocol', 'Daily Platelet Monitoring Schedule', 'Emergency Red-Flag Alerts']
    }
  ];

  return (
    <section className="py-14 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className={`text-xs font-bold uppercase tracking-widest text-[#5D4E8C] ${isBn ? 'font-bengali' : 'font-english'}`}>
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
              className="bg-slate-50 border border-slate-200 hover:border-[#5D4E8C] rounded-3xl p-6 flex flex-col justify-between transition-all hover:shadow-lg group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[#5D4E8C]/10 text-[#5D4E8C]">
                    {srv.duration}
                  </span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-slate-900 block">{srv.fee}</span>
                    <span className="text-[10px] text-slate-500">{isBn ? 'প্রতি ভিজিট' : 'per visit'}</span>
                  </div>
                </div>

                <div>
                  <h3 className={`text-base font-extrabold text-slate-900 group-hover:text-[#5D4E8C] transition ${isBn ? 'font-bengali' : 'font-sans'}`}>
                    {srv.title}
                  </h3>
                  <p className="text-[11px] text-slate-500">{srv.titleEn}</p>
                </div>

                <p className={`text-xs text-slate-600 leading-relaxed ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {srv.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-200">
                  {srv.features.map((feat, fIdx) => (
                    <div key={fIdx} className={`flex items-start gap-2 text-xs text-slate-700 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                      <span className="text-[#5D4E8C] font-bold mt-0.5">✓</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onBookClick}
                className={`mt-6 w-full py-2.5 rounded-xl bg-white hover:bg-[#5D4E8C] hover:text-white text-slate-800 border border-slate-300 font-bold text-xs transition cursor-pointer ${isBn ? 'font-bengali' : 'font-sans'}`}
              >
                {isBn ? 'এই সেবা বুক করুন →' : 'Book This Service →'}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
