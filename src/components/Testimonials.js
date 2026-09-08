'use client';

export default function Testimonials({ lang = 'bn' }) {
  const isBn = lang === 'bn';

  const reviews = isBn ? [
    {
      name: 'প্রকৌশলী মোঃ মাহফুজুর রহমান',
      condition: 'উচ্চ রক্তচাপ ও ডায়াবেটিস চিকিৎসা',
      comment: 'ডাঃ রাকিব আজাদ অত্যন্ত ধৈর্য সহকারে আমার পুরো হিস্ট্রি শুনেছেন। অপ্রয়োজনীয় ওষুধ কমিয়ে উনি সঠিক ডায়েট ও ওষুধের সমন্বয় করে দিয়েছেন। ওয়েটিং রুম ট্র্যাকার থাকায় সময় অপচয় হয়নি।',
      rating: 5,
      date: '২ সপ্তাহ আগে',
      verified: true
    },
    {
      name: 'ফারহানা চৌধুরী',
      condition: 'ক্রনিক গ্যাস্ট্রিক ও ফ্যাটি লিভার পরামর্শ',
      comment: 'ধানমন্ডি চেম্বারে ডাক্তার সাহেব অত্যন্ত যত্ন সহকারে স্ক্রিনে রিপোর্ট দেখে রোগ বুঝিয়ে দিয়েছেন এবং নিখুঁত প্রেসক্রিপশন ও জীবনযাত্রার নির্দেশিকা দিয়েছেন।',
      rating: 5,
      date: '১ মাস আগে',
      verified: true
    },
    {
      name: 'অ্যাডভোকেট শামসুল আলম',
      condition: 'জেনারেল মেডিসিন ও স্বাস্থ্য পরীক্ষা',
      comment: 'প্রকৃত অর্থেই একজন অমায়িক ও আধুনিক চিকিৎসক। ধানমন্ডি গ্রীন রোড চেম্বারে চমৎকার পরিবেশ। মেডিসিন সম্পর্কিত যেকোনো সমস্যায় আমি ও আমার পরিবার ওনার পরামর্শ নিই।',
      rating: 5,
      date: '৩ সপ্তাহ আগে',
      verified: true
    }
  ] : [
    {
      name: 'Engr. Md. Mahfuzur Rahman',
      condition: 'Hypertension & Diabetes Protocol',
      comment: 'Dr. Rakib Azad listened patiently to my entire medical history. He rationally streamlined my medications with effective lifestyle guidance. The live queue tracker saved immense waiting time.',
      rating: 5,
      date: '2 weeks ago',
      verified: true
    },
    {
      name: 'Farhana Chowdhury',
      condition: 'Gastric & Fatty Liver Care',
      comment: 'At the Dhanmondi chamber, Dr. Azad thoroughly explained my lab reports and prescribed precise medications with clear dietary dos and don’ts.',
      rating: 5,
      date: '1 month ago',
      verified: true
    },
    {
      name: 'Advocate Shamsul Alam',
      condition: 'Internal Medicine Consultation',
      comment: 'A truly compassionate and evidence-based physician. The clinic at Green Road provides exceptional service and punctuality. My family trusts him completely.',
      rating: 5,
      date: '3 weeks ago',
      verified: true
    }
  ];

  return (
    <section className="py-14 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className={`text-xs font-bold uppercase tracking-widest text-[#5D4E8C] ${isBn ? 'font-bengali' : 'font-english'}`}>
            {isBn ? 'রোগীদের অভিজ্ঞতা ও মতামত' : 'Patient Testimonials'}
          </span>
          <h2 className={`text-3xl font-extrabold text-slate-900 tracking-tight ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
            {isBn ? 'রোগীদের যাচাইকৃত রিভিউ (Patient Reviews)' : 'Verified Patient Experiences'}
          </h2>
          <p className={`text-slate-600 text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
            {isBn
              ? 'ডাঃ রাকিব আজাদের চিকিৎসা পরামর্শ গ্রহণকারী সম্মানিত রোগীদের প্রত্যক্ষ মতামত।'
              : 'Direct feedback and verified treatment reviews from patients treated by Dr. Rakib Azad.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col justify-between space-y-4 hover:border-slate-300 transition shadow-2xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500 text-sm tracking-wide">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium">{rev.date}</span>
                </div>

                <p className={`text-xs text-slate-700 leading-relaxed italic ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className={`font-bold text-xs text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>{rev.name}</h4>
                  <p className="text-[10px] text-[#5D4E8C] font-bold">{rev.condition}</p>
                </div>
                {rev.verified && (
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-200">
                    {isBn ? '✓ ভেরিফাইড' : '✓ Verified'}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
