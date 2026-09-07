'use client';

export default function ServicesSection({ onBookClick }) {
  const services = [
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
  ];

  return (
    <section className="py-14 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700">স্বাস্থ্য সেবা ও ফি তালিকা</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">কনসালটেশন সেবা ও ফিস (BDT)</h2>
          <p className="text-slate-600 text-sm">
            বিকাশ (bKash), নগদ (Nagad) অথবা চেম্বারে সরাসরি নগদ প্রদানের সুবিধা।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="bg-slate-50 border border-slate-200 hover:border-teal-500 rounded-3xl p-6 flex flex-col justify-between transition-all hover:shadow-lg group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-teal-100 text-teal-800">
                    {srv.duration}
                  </span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-slate-900 block">{srv.fee}</span>
                    <span className="text-[10px] text-slate-500">প্রতি ভিজিট</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition">
                    {srv.title}
                  </h3>
                  <p className="text-[11px] text-slate-500">{srv.titleEn}</p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {srv.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-200">
                  {srv.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="text-teal-600 font-bold mt-0.5">✓</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onBookClick}
                className="mt-6 w-full py-2.5 rounded-xl bg-white hover:bg-teal-600 hover:text-white text-slate-800 border border-slate-300 font-bold text-xs transition cursor-pointer"
              >
                এই সেবা বুক করুন &rarr;
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
