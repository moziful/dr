'use client';

import { useState, useEffect } from 'react';
import { fetchPrescriptions } from '../services/api';

export default function PrescriptionViewer({ lang = 'bn' }) {
  const isBn = lang === 'bn';
  const [prescriptions, setPrescriptions] = useState([]);
  const [selectedRx, setSelectedRx] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrescriptions()
      .then((data) => {
        setPrescriptions(data);
        if (data.length > 0) {
          setSelectedRx(data[0]);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="py-14 border-t border-slate-900 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#5D4E8C]/20 text-[#A394D6] border border-[#5D4E8C]/40 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#A394D6] animate-pulse" />
              {isBn ? 'ডিজিটাল প্রেসক্রিপশন ও স্বাস্থ্য রেকর্ড' : 'Digital E-Prescriptions & Health Records'}
            </div>
            <h2 className={`text-3xl font-extrabold text-white tracking-tight ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn ? 'ই-প্রেসক্রিপশন ও চিকিৎসা রেকর্ড (E-Prescription)' : 'E-Prescriptions & Medical Records'}
            </h2>
            <p className={`text-slate-400 text-xs sm:text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn
                ? 'ডাঃ মোঃ রাকিব আজাদ কর্তৃক ইস্যুকৃত বিএমডিসি ফরম্যাট অনুযায়ী প্রেসক্রিপশন ও ওষুধ নির্দেশিকা।'
                : 'BMDC-compliant digital prescriptions and therapeutic advice issued by Dr. Md. Rakib Azad.'}
            </p>
          </div>

          {selectedRx && (
            <button
              onClick={handlePrint}
              className={`px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200 hover:text-white hover:bg-slate-800 transition flex items-center gap-2 cursor-pointer ${isBn ? 'font-bengali' : 'font-sans'}`}
            >
              🖨️ {isBn ? 'প্রিন্ট / পিডিএফ সংরক্ষণ' : 'Print / Download PDF'}
            </button>
          )}
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500 text-xs">প্রেসক্রিপশন লোড হচ্ছে...</div>
        ) : prescriptions.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400 text-xs">
            কোনো সংরক্ষিত প্রেসক্রিপশন পাওয়া যায়নি। কনসালটেশন সম্পন্ন হলে তা স্বয়ংক্রিয়ভাবে এখানে যুক্ত হবে।
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Selector List */}
            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                প্রেসক্রিপশন হিস্ট্রি (History)
              </h3>

              <div className="space-y-2">
                {prescriptions.map((rx) => (
                  <button
                    key={rx.id}
                    onClick={() => setSelectedRx(rx)}
                    className={`w-full p-4 rounded-2xl text-left border transition cursor-pointer ${
                      selectedRx?.id === rx.id
                        ? 'bg-slate-900 border-emerald-500 shadow-lg shadow-emerald-500/10'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">{rx.patientName}</span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-emerald-400">
                        Rx #{rx.id}
                      </span>
                    </div>
                    <div suppressHydrationWarning className="text-xs text-slate-400 mt-1">
                      {new Date(rx.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-2 truncate">
                      {rx.diagnosis?.join(', ')}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Formatted Prescription Document */}
            {selectedRx && (
              <div className="lg:col-span-8 bg-white text-slate-900 rounded-3xl p-8 shadow-2xl space-y-6 border border-slate-200">
                
                {/* Clinic Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b-2 border-slate-900 pb-4 gap-4">
                  <div>
                    <h4 className="text-2xl font-black tracking-tight text-slate-950">
                      {selectedRx.doctorName}
                    </h4>
                    <p className="text-xs font-bold text-emerald-800">{selectedRx.doctorSpecialty}</p>
                    <p className="text-[11px] font-semibold text-slate-700 mt-0.5">
                      {selectedRx.bmdcReg || 'BMDC Reg No: A-78421'}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      {selectedRx.chamber || 'Suite 304, Green Road Diagnostic Complex, Dhanmondi, Dhaka'}
                    </p>
                  </div>
                  <div className="text-left sm:text-right text-xs text-slate-600">
                    <div><strong className="text-slate-950">প্রেসক্রিপশন নং:</strong> #{selectedRx.id}</div>
                    <div suppressHydrationWarning>
                      <strong className="text-slate-950">তারিখ:</strong>{' '}
                      {new Date(selectedRx.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {/* Patient Demographics & Vitals */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-100 p-4 rounded-xl text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">রোগীর নাম</span>
                    <strong className="text-slate-900">{selectedRx.patientName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">বয়স ও লিঙ্গ</span>
                    <span className="text-slate-900 font-semibold">
                      {selectedRx.patientAge} বছর / {selectedRx.patientGender === 'Male' ? 'পুরুষ' : 'মহিলা'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">ব্লাড প্রেশার (BP)</span>
                    <span className="text-slate-900 font-semibold">{selectedRx.vitals?.bp || '120/80 mmHg'}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">পালস / সুগার</span>
                    <span className="text-slate-900 font-semibold">
                      {selectedRx.vitals?.pulse || '74 bpm'} / {selectedRx.vitals?.fbs || '7.8 mmol/L'}
                    </span>
                  </div>
                </div>

                {/* Diagnosis */}
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    রোগ নির্ণয় (Clinical Diagnosis)
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedRx.diagnosis?.map((d, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-bold"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Medications Table (Rx Symbol) */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-serif font-black text-emerald-800 italic">Rx</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      ওষুধের তালিকা ও সেবনবিধি (Medication Regimen)
                    </span>
                  </div>

                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                    {selectedRx.medicines?.map((med, idx) => (
                      <div key={idx} className="p-3.5 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div>
                          <strong className="text-slate-950 text-sm block">{med.name}</strong>
                          <span className="text-slate-800 font-semibold">{med.dosage}</span>
                          <span className="text-slate-500 block sm:inline sm:ml-2">({med.instructions})</span>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold self-start sm:self-auto text-[11px]">
                          {med.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Advice & Followup */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 text-xs">
                  <div>
                    <h6 className="font-bold text-slate-900 mb-1">চিকিৎসকের পরামর্শ (Advice):</h6>
                    <ul className="list-disc list-inside space-y-1 text-slate-700">
                      {selectedRx.advice?.map((adv, idx) => (
                        <li key={idx}>{adv}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-bold text-slate-900 mb-1">পরবর্তী সাক্ষাত (Next Visit):</h6>
                    <p className="text-slate-800 font-bold">{selectedRx.nextVisit}</p>
                    <div className="mt-4 pt-2 border-t border-slate-300 text-[10px] text-slate-500 italic text-right">
                      ডিজিটালভাবে স্বাক্ষরিত — ডাঃ রাকিব আজাদ (BMDC A-78421)
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
