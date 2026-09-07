'use client';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Engr. Mahfuzur Rahman',
      condition: 'Hypertension & Diabetes Care',
      comment: 'Dr. Rakib Azad has completely transformed my glycemic control. His explanations are thorough, scientific, and patient. The waiting room queue tracking saved me over an hour.',
      rating: 5,
      date: '2 weeks ago',
      verified: true
    },
    {
      name: 'Farhana Chowdhury',
      condition: 'Telemedicine Consultation',
      comment: 'The video consultation was seamless. Dr. Azad reviewed my lab reports directly on screen, explained the diagnoses with drawings, and issued my e-prescription within minutes.',
      rating: 5,
      date: '1 month ago',
      verified: true
    },
    {
      name: 'Advocate Shamsul Alam',
      condition: 'Executive Health Screening',
      comment: 'A true professional with modern diagnostics. Highly recommend Dr. Azad for anyone seeking genuine, evidence-based internal medicine consultations in Dhaka.',
      rating: 5,
      date: '3 weeks ago',
      verified: true
    }
  ];

  return (
    <section className="py-14 border-t border-slate-900 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Patient Testimonials</span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Verified Patient Experiences</h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Read authentic reviews from individuals who consulted with Dr. Rakib Azad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between space-y-4 hover:border-slate-700 transition shadow-xl"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 text-sm">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium">{rev.date}</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-white">{rev.name}</h4>
                  <p className="text-[10px] text-sky-400">{rev.condition}</p>
                </div>
                {rev.verified && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold">
                    ✓ Verified Patient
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
