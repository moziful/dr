'use client';

import { useState } from 'react';

export default function HealthCalculator({ onBookClick }) {
  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(72);
  const [systolic, setSystolic] = useState(120);

  // BMI Calculation
  const heightM = heightCm / 100;
  const bmi = (weightKg / (heightM * heightM)).toFixed(1);

  let bmiCategory = 'Normal weight';
  let bmiColor = 'text-emerald-400';

  if (bmi < 18.5) {
    bmiCategory = 'Underweight';
    bmiColor = 'text-amber-400';
  } else if (bmi >= 25 && bmi < 30) {
    bmiCategory = 'Overweight';
    bmiColor = 'text-amber-400';
  } else if (bmi >= 30) {
    bmiCategory = 'Obese';
    bmiColor = 'text-rose-400';
  }

  // BP Category
  let bpCategory = 'Optimal Blood Pressure';
  let bpColor = 'text-emerald-400';

  if (systolic >= 130 && systolic < 140) {
    bpCategory = 'Pre-Hypertension (Elevated)';
    bpColor = 'text-amber-400';
  } else if (systolic >= 140) {
    bpCategory = 'Stage 1 / 2 Hypertension';
    bpColor = 'text-rose-400';
  }

  return (
    <section className="py-14 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">Preventive Diagnostics</span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Interactive Health Calculator</h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Check your Body Mass Index (BMI) and blood pressure risk tier in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            
            {/* Height Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-300">Height:</span>
                <span className="font-black text-white">{heightCm} cm ({(heightCm / 30.48).toFixed(1)} ft)</span>
              </div>
              <input
                type="range"
                min="130"
                max="210"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>

            {/* Weight Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-300">Weight:</span>
                <span className="font-black text-white">{weightKg} kg</span>
              </div>
              <input
                type="range"
                min="40"
                max="150"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>

            {/* Blood Pressure Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-300">Systolic Blood Pressure:</span>
                <span className="font-black text-white">{systolic} mmHg</span>
              </div>
              <input
                type="range"
                min="90"
                max="190"
                value={systolic}
                onChange={(e) => setSystolic(Number(e.target.value))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>

          </div>

          {/* Results Output */}
          <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400">Calculated BMI</span>
                <div className="text-3xl font-black text-white mt-1">{bmi}</div>
                <span className={`text-xs font-bold ${bmiColor} mt-0.5 block`}>{bmiCategory}</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400">Cardiovascular Risk</span>
                <div className="text-xl font-black text-white mt-1">{systolic} mmHg</div>
                <span className={`text-xs font-bold ${bpColor} mt-0.5 block truncate`}>{bpCategory}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800/80 text-xs text-slate-300 space-y-1.5">
              <span className="font-bold text-sky-400">Dr. Rakib Azad's Preventive Health Tip:</span>
              <p className="text-[11px] leading-relaxed text-slate-400">
                Maintaining a BMI between 18.5 - 24.9 and a systolic BP under 120 mmHg significantly reduces long-term risks of myocardial infarction, stroke, and metabolic syndrome.
              </p>
            </div>

            <button
              onClick={onBookClick}
              className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs shadow-lg shadow-sky-500/20 transition cursor-pointer"
            >
              Discuss Your Numbers in Consultation &rarr;
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
