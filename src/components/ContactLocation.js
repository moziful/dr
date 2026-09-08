'use client';

export default function ContactLocation({ lang = 'bn' }) {
  const isBn = lang === 'bn';

  const faqs = isBn ? [
    {
      q: 'চেম্বারের সিরিয়াল টোকেন কীভাবে কাজ করে?',
      a: 'ওয়েবসাইটে আপনার তথ্য দিয়ে বুকিং সম্পন্ন করলে একটি নির্দিষ্ট সিরিয়াল টোকেন নম্বর দেওয়া হয়। আপনি অনলাইনে এবং চেম্বারের ওয়েটিং রুমের এলইডি স্ক্রিনে রিয়েল-টাইমে দেখতে পাবেন বর্তমানে কত নম্বর টোকেন দেখা হচ্ছে।'
    },
    {
      q: 'বিকাশ বা নগদে কীভাবে কনসালটেশন ফি প্রদান করব?',
      a: 'অনলাইনে সিরিয়াল নেওয়ার সময় বিকাশ/নগদ সিলেক্ট করে সরাসরি পে করতে পারবেন। এছাড়া চেম্বার রিসেপশনে এসে সরাসরি ক্যাশ বা বিকাশ উভয় মাধ্যমে ফি পরিশোধ করা যায়।'
    },
    {
      q: 'চেম্বারের পরামর্শের জন্য কী কী সাথে আনা জরুরি?',
      a: 'আপনার পূর্ববর্তী সকল মেডিকেল ফাইল, প্রেসক্রিপশন, ডায়াবেটিস লগবুক ও সাম্প্রতিক রক্তের টেস্ট রিপোর্ট সাথে আনা পরামর্শযোগ্য।'
    },
    {
      q: 'চিকিৎসা শেষে ডিজিটাল প্রেসক্রিপশন কীভাবে পাব?',
      a: 'পরামর্শ সম্পন্ন হওয়ার সাথে সাথে আপনার প্রেসক্রিপশনটি এই ওয়েবসাইটের "প্রেসক্রিপশন" ট্যাবে চলে আসবে, যা আপনি যেকোনো সময় ডাউনলোড বা যেকোনো ফার্মেসিতে দেখিয়ে ওষুধ গ্রহণ করতে পারবেন।'
    }
  ] : [
    {
      q: 'How does the chamber serial token work?',
      a: 'Upon booking your appointment online, a designated token number is generated. You can monitor the live waiting queue status in real-time on our website and on the clinic’s waiting room digital display board.'
    },
    {
      q: 'How can I pay the consultation fee?',
      a: 'You can pay seamlessly via bKash or Nagad during online confirmation, or pay via cash/bKash directly at the Green Road clinic reception.'
    },
    {
      q: 'What documents should I bring to the chamber?',
      a: 'Please bring your previous prescriptions, diagnostic lab reports (CBC, ECG, Blood Sugar, Lipid Profile), and ongoing medication lists.'
    },
    {
      q: 'How do I access my e-prescription?',
      a: 'Once your consultation concludes, your official BMDC-compliant digital prescription is instantly accessible in the "Prescriptions" tab with PDF download capabilities.'
    }
  ];

  return (
    <section className="py-14 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Contact & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Clinic Contact Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className={`text-xs font-bold uppercase tracking-widest text-[#5D4E8C] ${isBn ? 'font-bengali' : 'font-english'}`}>
                {isBn ? 'ঢাকা চেম্বার ও যোগাযোগ' : 'Chamber Location & Contact'}
              </span>
              <h2 className={`text-3xl font-extrabold text-slate-900 tracking-tight mt-1 ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
                {isBn ? 'চেম্বার ঠিকানা ও হটলাইন' : 'Chamber Address & Hotlines'}
              </h2>
              <p className={`text-slate-600 text-xs sm:text-sm mt-1 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn
                  ? 'ধানমন্ডি ও গ্রীন রোড মেডিকেল জোনে অবস্থিত সুপরিসর চেম্বার ও আধুনিক সুযোগ-সুবিধা।'
                  : 'Centrally located in the Dhanmondi / Green Road medical hub with modern patient amenities.'}
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className={`text-slate-500 font-bold block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'সরাসরি চেম্বার ঠিকানা (Chamber Address)' : 'Chamber Address'}
                </span>
                <p className={`text-slate-900 font-extrabold text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn
                    ? 'চেম্বার ৩০৪ (৩য় তলা), গ্রীন লাইফ / গ্রীন রোড ডায়াগনস্টিক কমপ্লেক্স'
                    : 'Suite 304 (3rd Floor), Green Road Diagnostic Complex'}
                </p>
                <p className="text-slate-600">
                  {isBn
                    ? 'গ্রীন রোড (ধানমন্ডি সংলগ্ন), ঢাকা - ১২০৫, বাংলাদেশ।'
                    : 'Green Road (Adjacent to Dhanmondi), Dhaka - 1205, Bangladesh.'}
                </p>
                <p className="text-[#5D4E8C] font-bold pt-1">
                  {isBn
                    ? 'সময়সূচী: শনিবার হতে বুধবার (বিকাল ৫:০০ - রাত ৯:০০)'
                    : 'Hours: Saturday – Wednesday (05:00 PM – 09:00 PM)'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <span className={`text-slate-500 font-bold block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                    {isBn ? 'চেম্বার সিরিয়াল হটলাইন' : 'Serial Booking Hotline'}
                  </span>
                  <a href="tel:+8801700000000" className="text-[#5D4E8C] font-black block text-sm hover:underline">
                    +880 1700-000000
                  </a>
                  <span className="text-[10px] text-slate-500">
                    {isBn ? 'সকাল ৯টা হতে রাত ৯টা' : '9:00 AM – 9:00 PM'}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <span className={`text-slate-500 font-bold block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                    {isBn ? 'জরুরি জাতীয় হেল্পলাইন' : 'National Health Helpline'}
                  </span>
                  <a href="tel:16263" className="text-[#5D4E8C] font-black block text-sm hover:underline">
                    {isBn ? 'স্বাস্থ্য বাতায়ন: ১৬২৬৩' : 'Shastho Batayon: 16263'}
                  </a>
                  <span className="text-[10px] text-slate-500">
                    {isBn ? '২৪ ঘণ্টা সরকারি সেবা · ৯৯৯' : '24/7 Hotline · 999 Emergency'}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-between">
                <div>
                  <span className="text-slate-500 block text-[11px]">
                    {isBn ? 'অফিসিয়াল ফেসবুক পেজ' : 'Official Facebook Page'}
                  </span>
                  <strong className="text-slate-900 font-bold">facebook.com/drrakibazad</strong>
                </div>
                <a
                  href="https://www.facebook.com/drrakibazad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-[#5D4E8C]/10 text-[#5D4E8C] border border-[#5D4E8C]/20 font-bold text-xs hover:bg-[#5D4E8C]/20 transition"
                >
                  {isBn ? 'ভিজিট পেজ →' : 'Visit Page →'}
                </a>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className={`text-lg font-bold text-slate-900 flex items-center gap-2 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              <span className="w-2 h-2 rounded-full bg-[#5D4E8C]" />
              {isBn ? 'রোগীদের সাধারণ জিজ্ঞাসা (FAQs)' : 'Frequently Asked Questions (FAQs)'}
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
                  <h4 className={`text-xs font-bold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>{faq.q}</h4>
                  <p className={`text-xs text-slate-600 leading-relaxed ${isBn ? 'font-bengali' : 'font-sans'}`}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
