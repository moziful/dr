'use client';

import { useState } from 'react';

export default function SymptomChecker({ onBookClick, lang = 'bn' }) {
  const isBn = lang === 'bn';

  const categories = isBn ? [
    {
      id: 'cardio',
      name: 'উচ্চ রক্তচাপ ও হৃদরোগ (Cardiovascular)',
      icon: '🫀',
      symptoms: [
        { name: 'বুকে ভারী ভাব বা অস্বস্তি (Chest tightness/discomfort)', urgency: 'জরুরি (Urgent)', advice: 'দেরি না করে দ্রুত ক্লিনিক্যাল মূল্যায়ন ও ইসিজি (ECG) করা জরুরি।' },
        { name: 'উচ্চ রক্তচাপ রিডিং (>140/90 mmHg)', urgency: 'গুরুত্বপূর্ণ (Moderate)', advice: 'বেসলাইন ব্লাড প্রেশার প্রোফাইলিং এবং ওষুধের সঠিক টাইট্রেশন প্রয়োজন।' },
        { name: 'বুক ধড়ফড় বা অতিরিক্ত দ্রুত পালস (Palpitations)', urgency: 'গুরুত্বপূর্ণ (Moderate)', advice: 'ইলেক্ট্রোলাইট, থাইরয়েড (TSH) ও ইসিজি পরীক্ষা প্রয়োজন।' },
        { name: 'পা বা গোড়ালি ফুলে যাওয়া (Ankle swelling)', urgency: 'সাধারণ (Routine)', advice: 'কিডনি ফাংশন টেস্ট (Serum Creatinine) ও প্রস্রাবে প্রোটিন মূল্যায়ন।' }
      ]
    },
    {
      id: 'metabolic',
      name: 'ডায়াবেটিস ও বিপাকীয় রোগ (Diabetes)',
      icon: '🩸',
      symptoms: [
        { name: 'অতিরিক্ত তৃষ্ণা ও ঘন ঘন প্রস্রাব (Frequent thirst/urination)', urgency: 'জরুরি (Urgent)', advice: 'রক্তে উচ্চ শর্করার লক্ষণ; অনতিবিলম্বে Fasting Sugar ও HbA1c টেস্ট করুন।' },
        { name: 'হঠাৎ ওজন হ্রাস ও অতিরিক্ত ক্লান্তি (Weight loss/fatigue)', urgency: 'গুরুত্বপূর্ণ (Moderate)', advice: 'ডায়াবেটিসের জটিলতা ও থাইরয়েড প্যানেল পরীক্ষা প্রয়োজন।' },
        { name: 'হাত বা পায়ে জ্বালাপোড়া ও অবশ ভাব (Diabetic Neuropathy)', urgency: 'সাধারণ (Routine)', advice: 'ডায়াবেটিক নিউরোপ্যাথি স্ক্রিনিং ও সুগার নিয়ন্ত্রণ পর্যালোচনা।' },
        { name: 'ক্ষত বা ইনফেকশন শুকাতে দেরি হওয়া (Slow healing)', urgency: 'গুরুত্বপূর্ণ (Moderate)', advice: 'সুগার নিয়ন্ত্রণ ও লোকাল উন্ড কেয়ার পরামর্শ প্রয়োজন।' }
      ]
    },
    {
      id: 'respiratory',
      name: 'শ্বাসকষ্ট ও ফুসফুস (Respiratory)',
      icon: '🫁',
      symptoms: [
        { name: 'সামান্য পরিশ্রমে শ্বাসকষ্ট (Shortness of breath)', urgency: 'জরুরি (Urgent)', advice: 'চেস্ট এক্স-রে, কার্ডিয়াক অ্যাসেসমেন্ট ও রক্তচাপ পরীক্ষা আবশ্যক।' },
        { name: '৩ সপ্তাহের বেশি স্থায়ী শুকনো বা কফযুক্ত কাশি', urgency: 'গুরুত্বপূর্ণ (Moderate)', advice: 'অ্যাজমা, অ্যালার্জিক ব্রঙ্কাইটিস বা সংক্রমণ পরীক্ষার পরামর্শ।' },
        { name: 'রাতে বুকে সাঁ সাঁ শব্দ বা কাশি বৃদ্ধি (Wheezing)', urgency: 'গুরুত্বপূর্ণ (Moderate)', advice: 'ব্রঙ্কোডাইলেটর ও ইনহেলার থেরাপির সঠিক ডোজ মূল্যায়ন।' }
      ]
    },
    {
      id: 'fever',
      name: 'ডেঙ্গু ও সংক্রামক জ্বর (Fever & Infections)',
      icon: '🌡️',
      symptoms: [
        { name: 'তীব্র জ্বর, চোখ-মাথা ব্যথা ও গায়ে র‍্যাশ (Dengue)', urgency: 'জরুরি (Urgent)', advice: 'CBC ও Dengue NS1 টেস্ট করে দৈনিক প্লাটিলেট পর্যবেক্ষণ করুন।' },
        { name: 'পেট ব্যথা, বমি বা দুর্বলতা (Dengue Warning Sign)', urgency: 'জরুরি (Urgent)', advice: 'তাত্ক্ষণিকভাবে স্যালাইন ও বিশেষজ্ঞ ফিজিশিয়ানের শরণাপন্ন হোন।' },
        { name: 'দীর্ঘমেয়াদী পেটের গ্যাস ও বদহজম (GERD / Gastric)', urgency: 'সাধারণ (Routine)', advice: 'খাদ্যাভ্যাস পরিবর্তন, অ্যাসিড সাপ্রেশন ও এইচ-পাইলোরি স্ক্রিনিং।' }
      ]
    }
  ] : [
    {
      id: 'cardio',
      name: 'Hypertension & Cardiac Care',
      icon: '🫀',
      symptoms: [
        { name: 'Chest tightness, pain or pressure', urgency: 'Urgent', advice: 'Seek prompt clinical evaluation and 12-lead ECG without delay.' },
        { name: 'High blood pressure readings (>140/90 mmHg)', urgency: 'Moderate', advice: 'Baseline blood pressure profiling and appropriate medication titration needed.' },
        { name: 'Heart palpitations or rapid pulse', urgency: 'Moderate', advice: 'Serum electrolytes, thyroid panel (TSH), and resting ECG recommended.' },
        { name: 'Ankle swelling or peripheral edema', urgency: 'Routine', advice: 'Renal function evaluation (Serum Creatinine) and urine analysis.' }
      ]
    },
    {
      id: 'metabolic',
      name: 'Diabetes & Metabolic Health',
      icon: '🩸',
      symptoms: [
        { name: 'Excessive thirst & frequent urination (Polyuria)', urgency: 'Urgent', advice: 'Signs of elevated blood glucose; perform immediate Fasting Sugar & HbA1c.' },
        { name: 'Unexplained weight loss & chronic fatigue', urgency: 'Moderate', advice: 'Screening for glycemic complications and thyroid hormonal disorders.' },
        { name: 'Burning or numbness in feet/hands (Neuropathy)', urgency: 'Routine', advice: 'Diabetic peripheral neuropathy screening and glycemic control review.' },
        { name: 'Delayed wound healing or skin infection', urgency: 'Moderate', advice: 'Requires tight glycemic regulation and localized medical wound care.' }
      ]
    },
    {
      id: 'respiratory',
      name: 'Respiratory & Cough',
      icon: '🫁',
      symptoms: [
        { name: 'Shortness of breath on minimal exertion', urgency: 'Urgent', advice: 'Chest X-ray, cardiovascular evaluation, and oxygen saturation check needed.' },
        { name: 'Persistent cough > 3 weeks (dry/productive)', urgency: 'Moderate', advice: 'Investigation for bronchial asthma, allergic bronchitis, or infection.' },
        { name: 'Nocturnal wheezing & chest tightness', urgency: 'Moderate', advice: 'Proper bronchodilator and anti-inflammatory inhaler regimen review.' }
      ]
    },
    {
      id: 'fever',
      name: 'Dengue & Infectious Fevers',
      icon: '🌡️',
      symptoms: [
        { name: 'High fever, retro-orbital pain & rash (Dengue)', urgency: 'Urgent', advice: 'Obtain CBC and Dengue NS1; monitor platelet counts and hematocrit daily.' },
        { name: 'Severe abdominal pain, persistent vomiting', urgency: 'Urgent', advice: 'Dengue warning signs; immediate oral/IV hydration and clinic consult required.' },
        { name: 'Chronic dyspepsia, acid reflux & bloating', urgency: 'Routine', advice: 'Dietary adjustments, rational acid suppression, and H. Pylori screening.' }
      ]
    }
  ];

  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const currentCat = categories.find((c) => c.id === activeCategory) || categories[0];
  const [selectedSymptom, setSelectedSymptom] = useState(currentCat.symptoms[0]);

  return (
    <section className="py-14 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className={`text-xs font-bold uppercase tracking-widest text-teal-700 ${isBn ? 'font-bengali' : 'font-english'}`}>
            {isBn ? 'ক্লিনিক্যাল ট্রায়াজ গাইড' : 'Clinical Triage Guide'}
          </span>
          <h2 className={`text-3xl font-extrabold text-slate-900 tracking-tight ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
            {isBn ? 'ইন্টারেক্টিভ লক্ষণ নির্দেশিকা (Symptom Triage)' : 'Interactive Symptom Triage'}
          </h2>
          <p className={`text-slate-600 text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
            {isBn
              ? 'আপনার শারীরিক সমস্যার ধরণ বেছে নিন এবং উপযুক্ত চিকিৎসার প্রয়োজনীয়তা মূল্যায়ন করুন।'
              : 'Select your symptoms to evaluate urgency levels and receive evidence-based clinical recommendations.'}
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setSelectedSymptom(cat.symptoms[0]);
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold border transition flex items-center gap-2 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300'
              } ${isBn ? 'font-bengali' : 'font-sans'}`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Symptom Explorer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Symptoms List */}
          <div className="lg:col-span-6 space-y-2.5">
            <h3 className={`text-xs font-bold uppercase tracking-wider text-slate-600 px-1 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn ? 'পরিলক্ষিত শারীরিক লক্ষণ নির্বাচন করুন' : 'Select Observed Symptom'}
            </h3>

            {currentCat.symptoms.map((symptom, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedSymptom(symptom)}
                className={`w-full p-4 rounded-2xl text-left border transition flex items-center justify-between gap-3 cursor-pointer ${
                  selectedSymptom?.name === symptom.name
                    ? 'bg-white border-teal-600 shadow-sm ring-1 ring-teal-600'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                }`}
              >
                <div className={`font-bold text-xs text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {symptom.name}
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold flex-shrink-0 ${
                    symptom.urgency.includes('জরুরি') || symptom.urgency.includes('Urgent')
                      ? 'bg-rose-100 text-rose-800 border border-rose-200'
                      : symptom.urgency.includes('গুরুত্বপূর্ণ') || symptom.urgency.includes('Moderate')
                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                      : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {symptom.urgency}
                </span>
              </button>
            ))}
          </div>

          {/* Clinical Advice Box */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className={`text-xs font-bold uppercase tracking-widest text-teal-700 ${isBn ? 'font-bengali' : 'font-english'}`}>
                {isBn ? 'চিকিৎসক মূল্যায়ন ও সুপারিশ' : 'Clinical Evaluation & Advice'}
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  selectedSymptom?.urgency.includes('জরুরি') || selectedSymptom?.urgency.includes('Urgent')
                    ? 'bg-rose-100 text-rose-800'
                    : selectedSymptom?.urgency.includes('গুরুত্বপূর্ণ') || selectedSymptom?.urgency.includes('Moderate')
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {selectedSymptom?.urgency} {isBn ? 'পরামর্শ' : 'Recommendation'}
              </span>
            </div>

            <div>
              <h4 className={`text-lg font-bold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {selectedSymptom?.name}
              </h4>
              <p className={`text-xs text-slate-700 mt-2 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {selectedSymptom?.advice}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200/80 text-xs text-slate-900 space-y-1">
              <span className="font-bold block text-teal-800">💡 {isBn ? 'চেম্বার পরামর্শ নির্দেশনা:' : 'Chamber Consultation Guidance:'}</span>
              <p className="text-[11px] text-slate-700 leading-relaxed">
                {isBn
                  ? 'ডাঃ এম এ রাকিব আজাদ রাজশাহী লক্ষ্মীপুর চেম্বারে এই লক্ষণের সুনির্দিষ্ট ডায়াগনস্টিক চিকিৎসা প্রদান করে থাকেন।'
                  : 'Dr. M A Rakib Azad provides tailored diagnostics and targeted therapeutic plans at Rajshahi Laxmipur Chamber.'}
              </p>
            </div>

            <button
              onClick={onBookClick}
              className={`w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs shadow-md shadow-teal-600/20 active:scale-98 transition cursor-pointer ${isBn ? 'font-bengali' : 'font-sans'}`}
            >
              {isBn ? 'এই সমস্যার জন্য সরাসরি সিরিয়াল বুক করুন →' : 'Book Consultation for This Issue →'}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
