'use client';

import { useState } from 'react';

export default function HealthCalculator({ onBookClick, lang = 'bn' }) {
  const isBn = lang === 'bn';
  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(72);
  const [systolic, setSystolic] = useState(120);

  // BMI Calculation
  const heightM = heightCm / 100;
  const bmi = (weightKg / (heightM * heightM)).toFixed(1);

  let bmiCategory = isBn ? 'স্বাভাবিক ওজন (Normal weight)' : 'Normal Weight';
  let bmiColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';

  if (bmi < 18.5) {
    bmiCategory = isBn ? 'কম ওজন (Underweight)' : 'Underweight';
    bmiColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else if (bmi >= 25 && bmi < 30) {
    bmiCategory = isBn ? 'অতিরিক্ত ওজন (Overweight)' : 'Overweight';
    bmiColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else if (bmi >= 30) {
    bmiCategory = isBn ? 'স্থূলতা (Obese Tier)' : 'Obese Tier';
    bmiColor = 'text-rose-700 bg-rose-50 border-rose-200';
  }

  // BP Category
  let bpCategory = isBn ? 'আদর্শ রক্তচাপ (Optimal BP)' : 'Optimal BP';
  let bpColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';

  if (systolic >= 130 && systolic < 140) {
    bpCategory = isBn ? 'প্রি-হাইপারটেনশন (Pre-Hypertension)' : 'Pre-Hypertension';
    bpColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else if (systolic >= 140) {
    bpCategory = isBn ? 'উচ্চ রক্তচাপ (Hypertension)' : 'Hypertension';
    bpColor = 'text-rose-700 bg-rose-50 border-rose-200';
  }

  return (
    <section className="py-14 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className={`text-xs font-bold uppercase tracking-widest text-[#5D4E8C] ${isBn ? 'font-bengali' : 'font-english'}`}>
            {isBn ? 'প্রিভেন্টিভ স্ক্রিনিং টুল' : 'Preventive Screening Tool'}
          </span>
          <h2 className={`text-3xl font-extrabold text-slate-900 tracking-tight ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
            {isBn ? 'ইন্টারেক্টিভ হেলথ ক্যালকুলেটর' : 'Interactive Health Calculator'}
          </h2>
          <p className={`text-slate-600 text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
            {isBn
              ? 'আপনার উচ্চতা, ওজন ও রক্তচাপ দিয়ে বডি ম্যাস ইনডেক্স (BMI) ও কার্ডিয়াক রিস্ক তাৎক্ষণিক জেনে নিন।'
              : 'Calculate your Body Mass Index (BMI) and cardiovascular risk instantly with interactive controls.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            
            {/* Height Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className={`text-slate-700 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'উচ্চতা (Height):' : 'Height:'}
                </span>
                <span className="text-[#5D4E8C]">
                  {heightCm} {isBn ? 'সেমি' : 'cm'} ({(heightCm / 30.48).toFixed(1)} {isBn ? 'ফুট' : 'ft'})
                </span>
              </div>
              <input
                type="range"
                min="130"
                max="210"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#5D4E8C]"
              />
            </div>

            {/* Weight Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className={`text-slate-700 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'ওজন (Weight):' : 'Weight:'}
                </span>
                <span className="text-[#5D4E8C]">{weightKg} {isBn ? 'কেজি' : 'kg'}</span>
              </div>
              <input
                type="range"
                min="40"
                max="150"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#5D4E8C]"
              />
            </div>

            {/* Blood Pressure Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className={`text-slate-700 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'সিস্টোলিক রক্তচাপ (Systolic BP):' : 'Systolic Blood Pressure:'}
                </span>
                <span className="text-[#5D4E8C]">{systolic} mmHg</span>
              </div>
              <input
                type="range"
                min="90"
                max="190"
                value={systolic}
                onChange={(e) => setSystolic(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#5D4E8C]"
              />
            </div>

          </div>

          {/* Results Output */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className={`text-[11px] uppercase font-bold text-slate-500 ${isBn ? 'font-bengali' : 'font-english'}`}>
                  {isBn ? 'আপনার BMI' : 'Your BMI'}
                </span>
                <div className="text-3xl font-black text-slate-900 mt-1">{bmi}</div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md border inline-block mt-1 ${bmiColor}`}>
                  {bmiCategory}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className={`text-[11px] uppercase font-bold text-slate-500 ${isBn ? 'font-bengali' : 'font-english'}`}>
                  {isBn ? 'ব্লাড প্রেশার রেঞ্জ' : 'BP Status'}
                </span>
                <div className="text-3xl font-black text-slate-900 mt-1">
                  {systolic} <span className="text-xs font-medium text-slate-500">mmHg</span>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md border inline-block mt-1 ${bpColor}`}>
                  {bpCategory}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-700 space-y-1">
              <span className={`font-bold text-[#5D4E8C] ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'ডাঃ রাকিব আজাদের পরামর্শ:' : 'Clinical Advice by Dr. Azad:'}
              </span>
              <p className={`text-[11px] leading-relaxed text-slate-600 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn
                  ? 'BMI ১৮.৫ – ২৪.৯ এবং সিস্টোলিক রক্তচাপ ১২০ mmHg-এর নিচে রাখলে হার্ট অ্যাটাক, স্ট্রোক ও ফ্যাটি লিভারের ঝুঁকি বহুলাংশে হ্রাস পায়।'
                  : 'Maintaining a BMI between 18.5–24.9 and systolic BP below 120 mmHg substantially reduces stroke, coronary disease, and fatty liver risk.'}
              </p>
            </div>

            <button
              onClick={onBookClick}
              className={`w-full py-3 rounded-xl bg-[#5D4E8C] hover:bg-[#4D3E79] text-white font-bold text-xs shadow-md shadow-[#5D4E8C]/20 transition cursor-pointer ${isBn ? 'font-bengali' : 'font-sans'}`}
            >
              {isBn ? 'ডাক্তারের সাথে আপনার রিপোর্ট নিয়ে পরামর্শ করুন →' : 'Consult Doctor with Your Metrics →'}
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
