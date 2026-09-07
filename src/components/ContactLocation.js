'use client';

export default function ContactLocation() {
  const faqs = [
    {
      q: 'চেম্বারের সিরিয়াল টোকেন কীভাবে কাজ করে?',
      a: 'ওয়েবসাইটে আপনার তথ্য দিয়ে বুকিং সম্পন্ন করলে একটি নির্দিষ্ট সিরিয়াল টোকেন নম্বর দেওয়া হয়। আপনি অনলাইনে এবং চেম্বারের ওয়েটিং রুমের এলইডি স্ক্রিনে রিয়েল-টাইমে দেখতে পাবেন বর্তমানে কত নম্বর টোকেন দেখা হচ্ছে।'
    },
    {
      q: 'বিকাশ বা নগদে কীভাবে কনসালটেশন ফি প্রদান করব?',
      a: 'অনলাইন ভিডিও টেলিমেডিসিনের ক্ষেত্রে সিরিয়াল নেওয়ার সময় বিকাশ/নগদ সিলেক্ট করে সরাসরি পে করতে পারবেন। চেম্বারে সরাসরি আসার ক্ষেত্রে চেম্বার রিসেপশনে ক্যাশ বা বিকাশ উভয় মাধ্যমে ফি পরিশোধ করা যায়।'
    },
    {
      q: 'ভিডিও কলে পরামর্শের জন্য কী করতে হবে?',
      a: 'টেলিমেডিসিন স্লট কনফার্ম হলে নির্ধারিত সময়ে ওয়েবসাইটে লগইন করে অথবা এসএমএসে পাওয়া লিংকে ক্লিক করে সরাসরি ব্রাউজার থেকেই ডাঃ রাকিব আজাদের ভিডিও চেম্বারে যুক্ত হতে পারবেন। কোনো বাড়তি অ্যাপ ডাউনলোডের প্রয়োজন নেই।'
    },
    {
      q: 'চিকিৎসা শেষে ডিজিটাল প্রেসক্রিপশন কীভাবে পাব?',
      a: 'পরামর্শ সম্পন্ন হওয়ার সাথে সাথে আপনার প্রেসক্রিপশনটি এই ওয়েবসাইটের "প্রেসক্রিপশন" ট্যাবে চলে আসবে, যা আপনি যেকোনো সময় ডাউনলোড বা যেকোনো ফার্মেসিতে দেখিয়ে ওষুধ গ্রহণ করতে পারবেন।'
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
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">ঢাকা চেম্বার ও যোগাযোগ</span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                চেম্বার ঠিকানা ও হটলাইন
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                ধানমন্ডি ও গ্রীন রোড মেডিকেল জোনে অবস্থিত সুপরিসর চেম্বার ও আধুনিক সুযোগ-সুবিধা।
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="text-slate-500 font-bold block">সরাসরি চেম্বার ঠিকানা (Chamber Address)</span>
                <p className="text-slate-900 font-extrabold text-sm">
                  চেম্বার ৩০৪ (৩য় তলা), গ্রীন লাইফ / গ্রীন রোড ডায়াগনস্টিক কমপ্লেক্স
                </p>
                <p className="text-slate-600">গ্রীন রোড (ধানমন্ডি সংলগ্ন), ঢাকা - ১২০৫, বাংলাদেশ।</p>
                <p className="text-teal-700 font-bold pt-1">সময়সূচী: শনিবার হতে বুধবার (বিকাল ৫:০০ - রাত ৯:০০)</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <span className="text-slate-500 font-bold block">চেম্বার সিরিয়াল হটলাইন</span>
                  <a href="tel:+8801700000000" className="text-teal-700 font-black block text-sm hover:underline">
                    +880 1700-000000
                  </a>
                  <span className="text-[10px] text-slate-500">সকাল ৯টা হতে রাত ৯টা</span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <span className="text-slate-500 font-bold block">জরুরি জাতীয় হেল্পলাইন</span>
                  <a href="tel:16263" className="text-teal-700 font-black block text-sm hover:underline">
                    স্বাস্থ্য বাতায়ন: ১৬২৬৩
                  </a>
                  <span className="text-[10px] text-slate-500">২৪ ঘণ্টা সরকারি সেবা &middot; ৯৯৯</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-between">
                <div>
                  <span className="text-slate-500 block text-[11px]">অফিসিয়াল ফেসবুক পেজ</span>
                  <strong className="text-slate-900 font-bold">facebook.com/drrakibazad</strong>
                </div>
                <a
                  href="https://www.facebook.com/drrakibazad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 font-bold text-xs hover:bg-teal-100 transition"
                >
                  ভিজিট পেজ &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-600" />
              রোগীদের সাধারণ জিজ্ঞাসা (FAQs)
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
                  <h4 className="text-xs font-bold text-slate-900">{faq.q}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
