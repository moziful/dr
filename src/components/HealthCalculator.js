'use client';

import { useState } from 'react';

export default function HealthCalculator({ onBookClick }) {
  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(72);
  const [systolic, setSystolic] = useState(120);

  // BMI Calculation
  const heightM = heightCm / 100;
  const bmi = (weightKg / (heightM * heightM)).toFixed(1);

  let bmiCategory = 'স্বাভাবিক ওজন (Normal weight)';
  let bmiColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';

  if (bmi < 18.5) {
    bmiCategory = 'কম ওজন (Underweight)';
    bmiColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else if (bmi >= 25 && bmi < 30) {
    bmiCategory = 'অতিরিক্ত ওজন (Overweight)';
    bmiColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else if (bmi >= 30) {
    bmiCategory = 'স্থূলতা (Obese Tier)';
    bmiColor = 'text-rose-700 bg-rose-50 border-rose-200';
  }

  // BP Category
  let bpCategory = 'আদর্শ রক্তচাপ (Optimal BP)';
  let bpColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';

  if (systolic >= 130 && systolic < 140) {
    bpCategory = 'প্রি-হাইপারটেনশন (Pre-Hypertension)';
    bpColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else if (systolic >= 140) {
    bpCategory = 'উচ্চ রক্তচাপ (Hypertension)';
    bpColor = 'text-rose-700 bg-rose-50 border-rose-200';
  }

  return (
    <section className="py-14 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700">প্রিভেন্টিভ স্ক্রিনিং টুল</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">ইন্টারেক্টিভ হেলথ ক্যালকুলেটর</h2>
          <p className="text-slate-600 text-sm">
            আপনার উচ্চতা, ওজন ও রক্তচাপ দিয়ে বডি ম্যাস ইনডেক্স (BMI) ও কার্ডিয়াক রিস্ক তাৎক্ষণিক জেনে নিন।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            
            {/* Height Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700">উচ্চতা (Height):</span>
                <span className="text-teal-800">{heightCm} সেমি ({(heightCm / 30.48).toFixed(1)} ফুট)</span>
              </div>
              <input
                type="range"
                min="130"
                max="210"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />
            </div>

            {/* Weight Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700">ওজন (Weight):</span>
                <span className="text-teal-800">{weightKg} কেজি</span>
              </div>
              <input
                type="range"
                min="40"
                max="150"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />
            </div>

            {/* Blood Pressure Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700">সিস্টোলিক রক্তচাপ (Systolic BP):</span>
                <span className="text-teal-800">{systolic} mmHg</span>
              </div>
              <input
                type="range"
                min="90"
                max="190"
                value={systolic}
                onChange={(e) => setSystolic(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />
            </div>

          </div>

          {/* Results Output */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className="text-[11px] uppercase font-bold text-slate-500">আপনার BMI</span>
                <div className="text-3xl font-black text-slate-900 mt-1">{bmi}</div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md border inline-block mt-1 ${bmiColor}`}>
                  {bmiCategory}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className="text-[11px] uppercase font-bold text-slate-500">ব্লাড প্রেশার রেঞ্জ</span>
                <div className="text-3xl font-black text-slate-900 mt-1">{systolic} <span className="text-xs font-medium text-slate-500">mmHg</span></div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md border inline-block mt-1 ${bpColor}`}>
                  {bpCategory}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-700 space-y-1">
              <span className="font-bold text-teal-800">ডাঃ রাকিব আজাদের পরামর্শ:</span>
              <p className="text-[11px] leading-relaxed text-slate-600">
                BMI ১৮.৫ – ২৪.৯ এবং সিস্টোলিক রক্তচাপ ১২০ mmHg-এর নিচে রাখলে হার্ট অ্যাটাক, স্ট্রোক ও ফ্যাটি লিভারের ঝুঁকি বহুলাংশে হ্রাস পায়।
              </p>
            </div>

            <button
              onClick={onBookClick}
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition cursor-pointer"
            >
              ডাক্তারের সাথে আপনার রিপোর্ট নিয়ে পরামর্শ করুন &rarr;
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
