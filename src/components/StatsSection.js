'use client';

export default function StatsSection({ lang = 'bn' }) {
  const isBn = lang === 'bn';

  const stats = [
    {
      valueBn: '১৫,০০০+',
      valueEn: '15,000+',
      labelBn: 'সফল রোগী সেবা',
      labelEn: 'Patients Treated',
      descBn: 'মেডিসিন ও ডায়াবেটিসের সুনির্দিষ্ট চিকিৎসা',
      descEn: 'Internal medicine & diabetes care',
      icon: '🩺',
      color: 'from-teal-500 to-emerald-500'
    },
    {
      valueBn: '১০+ বছর',
      valueEn: '10+ Years',
      labelBn: 'ক্লিনিক্যাল অভিজ্ঞতা',
      labelEn: 'Clinical Experience',
      descBn: 'রাজশাহী মেডিকেল ও অন্যান্য হাসপাতালে',
      descEn: 'Rajshahi Medical & Tertiary Hospitals',
      icon: '🏛️',
      color: 'from-sky-500 to-blue-600'
    },
    {
      valueBn: '৯৯.৪%',
      valueEn: '99.4%',
      labelBn: 'রোগীর সন্তুষ্টি হার',
      labelEn: 'Patient Satisfaction',
      descBn: 'যাচাইকৃত রোগী রিভিউ ও আস্থা',
      descEn: 'Verified positive clinical feedback',
      icon: '⭐',
      color: 'from-amber-400 to-orange-500'
    },
    {
      valueBn: '১০০%',
      valueEn: '100%',
      labelBn: 'প্রমাণ-ভিত্তিক চিকিৎসা',
      labelEn: 'Evidence-Based Care',
      descBn: 'অপ্রয়োজনীয় এন্টিবায়োটিক ও টেস্টমুক্ত',
      descEn: 'Rational drug use & precision medicine',
      icon: '🛡️',
      color: 'from-emerald-500 to-teal-600'
    }
  ];

  return (
    <section className="py-14 bg-gradient-to-r from-teal-50/70 via-sky-50/50 to-emerald-50/70 border-y border-teal-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-3xl bg-white border border-teal-100/90 shadow-sm hover:shadow-lg hover:border-teal-300 transition-all duration-300 group text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center text-2xl mx-auto group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shadow-2xs">
                {item.icon}
              </div>

              <div className="text-3xl sm:text-4xl font-black tracking-tight text-teal-800">
                {isBn ? item.valueBn : item.valueEn}
              </div>

              <div className={`text-sm font-extrabold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? item.labelBn : item.labelEn}
              </div>

              <p className={`text-xs text-slate-600 leading-snug ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? item.descBn : item.descEn}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
