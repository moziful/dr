'use client';

import { useState } from 'react';

export default function SymptomChecker({ onBookClick }) {
  const categories = [
    {
      id: 'cardio',
      name: 'Cardiovascular & BP',
      icon: '🫀',
      symptoms: [
        { name: 'Chest tightness or discomfort', urgency: 'Urgent', advice: 'Recommended immediate clinical evaluation with ECG.' },
        { name: 'High blood pressure readings (>140/90)', urgency: 'Moderate', advice: 'Requires baseline blood pressure profiling and medication review.' },
        { name: 'Palpitations or rapid pulse', urgency: 'Moderate', advice: 'Holter monitoring or thyroid & electrolyte panel recommended.' },
        { name: 'Swelling in ankles/feet', urgency: 'Routine', advice: 'Evaluate renal function, salt intake, and venous circulation.' }
      ]
    },
    {
      id: 'metabolic',
      name: 'Diabetes & Metabolism',
      icon: '🩸',
      symptoms: [
        { name: 'Unexplained weight loss or severe fatigue', urgency: 'Moderate', advice: 'Fasting blood glucose & HbA1c test needed.' },
        { name: 'Frequent thirst and excessive urination', urgency: 'Moderate', advice: 'Classic hyperglycemic indicator; schedule a consultation.' },
        { name: 'Tingling sensation or numbness in feet', urgency: 'Routine', advice: 'Diabetic neuropathy screening and glycemic control adjustment.' },
        { name: 'Slow-healing cuts or skin infections', urgency: 'Moderate', advice: 'Check blood glucose levels and local wound care.' }
      ]
    },
    {
      id: 'respiratory',
      name: 'Respiratory & Lungs',
      icon: '🫁',
      symptoms: [
        { name: 'Shortness of breath on mild exertion', urgency: 'Urgent', advice: 'Spirometry, chest X-ray, and cardiac risk assessment required.' },
        { name: 'Persistent dry or productive cough (> 3 weeks)', urgency: 'Moderate', advice: 'Rule out post-viral bronchial reactivity, asthma, or infection.' },
        { name: 'Wheezing or nocturnal breathing difficulty', urgency: 'Moderate', advice: 'Evaluate for asthma or allergic airway inflammation.' }
      ]
    },
    {
      id: 'gastro',
      name: 'Gastrointestinal & Liver',
      icon: '🩺',
      symptoms: [
        { name: 'Chronic acid reflux or upper stomach burning', urgency: 'Routine', advice: 'H. pylori screening and dietary acid suppression therapy.' },
        { name: 'Persistent bloating or irregular bowel habits', urgency: 'Routine', advice: 'Evaluate irritable bowel spectrum and dietary triggers.' },
        { name: 'Yellowing of eyes or dark urine', urgency: 'Urgent', advice: 'Liver function test (LFT) and ultrasound abdomen required.' }
      ]
    }
  ];

  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [selectedSymptom, setSelectedSymptom] = useState(categories[0].symptoms[0]);

  const currentCat = categories.find((c) => c.id === activeCategory);

  return (
    <section className="py-14 border-t border-slate-900 bg-gradient-to-b from-slate-950 via-slate-900/40 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">Interactive Clinical Triage</span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Smart Symptom Explorer</h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Select your health concern category to see clinical recommendations and determine consultation urgency with Dr. Rakib Azad.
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
                  ? 'bg-sky-500/10 border-sky-400 text-white shadow-lg shadow-sky-500/15'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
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
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
              Select Observed Symptom
            </h3>

            {currentCat.symptoms.map((symptom, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedSymptom(symptom)}
                className={`w-full p-4 rounded-2xl text-left border transition flex items-center justify-between gap-3 cursor-pointer ${
                  selectedSymptom?.name === symptom.name
                    ? 'bg-slate-900 border-sky-500 shadow-lg shadow-sky-500/10'
                    : 'bg-slate-950/80 border-slate-800/80 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="font-semibold text-xs text-white">
                  {symptom.name}
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold flex-shrink-0 ${
                    symptom.urgency === 'Urgent'
                      ? 'bg-rose-950 text-rose-400 border border-rose-800'
                      : symptom.urgency === 'Moderate'
                      ? 'bg-amber-950 text-amber-400 border border-amber-800'
                      : 'bg-sky-950 text-sky-400 border border-sky-800'
                  }`}
                >
                  {symptom.urgency}
                </span>
              </button>
            ))}
          </div>

          {/* Clinical Advice Box */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-400">Doctor's Assessment Protocol</span>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  selectedSymptom?.urgency === 'Urgent'
                    ? 'bg-rose-950/80 text-rose-400 border border-rose-800'
                    : selectedSymptom?.urgency === 'Moderate'
                    ? 'bg-amber-950/80 text-amber-400 border border-amber-800'
                    : 'bg-sky-950/80 text-sky-400 border border-sky-800'
                }`}
              >
                {selectedSymptom?.urgency} Care Recommended
              </span>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white">{selectedSymptom?.name}</h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
                {selectedSymptom?.advice}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-sky-950/30 border border-sky-900/40 text-xs text-sky-200 space-y-1">
              <span className="font-bold block">💡 Consultation Recommendation:</span>
              <p className="text-[11px] text-slate-300">
                Dr. Rakib Azad performs targeted diagnostics in Chamber 304 or via encrypted Telemedicine consultation.
              </p>
            </div>

            <button
              onClick={onBookClick}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-sky-500/20 active:scale-98 transition cursor-pointer"
            >
              Book Priority Consultation for this Symptom &rarr;
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
