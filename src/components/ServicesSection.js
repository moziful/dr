'use client';

export default function ServicesSection({ onBookClick }) {
  const services = [
    {
      id: 'internal-med',
      title: 'Comprehensive Internal Medicine',
      description: 'Thorough clinical diagnosis and tailored therapeutic plans for acute and chronic adult illnesses.',
      fee: '৳ 1,500',
      duration: '30 mins',
      features: ['Detailed medical history', 'Physical examination', 'Customized treatment regimen', 'Lab requisition analysis']
    },
    {
      id: 'telehealth',
      title: 'Digital Telemedicine Consultation',
      description: 'Encrypted remote video consultation with digital prescription generation and lab review.',
      fee: '৳ 1,200',
      duration: '25 mins',
      features: ['Browser-based HD video call', 'Digital e-prescription PDF', 'Chat & record attachment', 'Follow-up within 7 days']
    },
    {
      id: 'chronic-care',
      title: 'Diabetes & Hypertension Care',
      description: 'Long-term glycemic management, BP monitoring, diet planning, and organ complication screening.',
      fee: '৳ 2,000',
      duration: '40 mins',
      features: ['HbA1c & lipid monitoring', 'Diet & lifestyle protocol', 'Drug titration & safety reviews', 'Emergency SOS hotline']
    },
    {
      id: 'health-check',
      title: 'Executive Health Screening',
      description: 'Annual preventive health assessment, cardiac risk stratification, and metabolic profile evaluation.',
      fee: '৳ 3,500',
      duration: '60 mins',
      features: ['Full body organ profiling', 'Cardiac stress analysis review', 'Nutritional consultation', 'Personalized wellness plan']
    }
  ];

  return (
    <section className="py-14 border-t border-slate-900 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">Clinical Offerings</span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Services &amp; Consultation Fees</h2>
          <p className="text-slate-400 text-sm">
            Transparent pricing with dedicated slots to ensure unhurried medical consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="bg-slate-900/80 border border-slate-800 hover:border-sky-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-sky-500/5 group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-sky-950 text-sky-300 border border-sky-800/80">
                    {srv.duration}
                  </span>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-white block">{srv.fee}</span>
                    <span className="text-[10px] text-slate-400">per visit</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition">
                  {srv.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {srv.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-800/70">
                  {srv.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="text-sky-400 font-bold">✓</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onBookClick}
                className="mt-6 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-sky-500 text-slate-200 hover:text-white text-xs font-bold transition cursor-pointer"
              >
                Book This Service
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
