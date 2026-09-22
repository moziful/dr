'use client';

import { useState } from 'react';

export default function FAQSection({ onBookClick, lang = 'bn' }) {
  const isBn = lang === 'bn';
  const [openIdx, setOpenIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = isBn ? [
    { id: 'all', label: 'সকল প্রশ্ন' },
    { id: 'chamber', label: 'চেম্বার ও সময়সূচী' },
    { id: 'booking', label: 'সিরিয়াল ও পেমেন্ট' },
    { id: 'services', label: 'চিকিৎসা ও পরামর্শ' },
    { id: 'queue', label: 'লাইভ সিরিয়াল ও ই-প্রেসক্রিপশন' }
  ] : [
    { id: 'all', label: 'All Questions' },
    { id: 'chamber', label: 'Chamber & Hours' },
    { id: 'booking', label: 'Booking & Fees' },
    { id: 'services', label: 'Medical Care' },
    { id: 'queue', label: 'Live Queue & Records' }
  ];

  const faqData = [
    {
      cat: 'chamber',
      qBn: 'ডাঃ এম এ রাকিব আজাদের চেম্বার কোথায় এবং সময়সূচী কী?',
      qEn: 'Where is Dr. M A Rakib Azad’s clinic located and what are the hours?',
      aBn: 'চেম্বারটি রাজশাহী লক্ষ্মীপুর মোড়ে অবস্থিত — পপুলার ডায়াগনস্টিক সেন্টার, রাজশাহী। চেম্বার সময়সূচী: শনিবার হতে বুধবার বিকাল ৪:০০ – রাত ৮:০০ এবং বৃহস্পতিবার বিকাল ৪:০০ – রাত ৭:০০ (শুক্রবার বন্ধ)।',
      aEn: 'The clinic is located at Popular Diagnostic Centre, Laxmipur More, Rajshahi. Hours: Saturday to Wednesday 4:00 PM – 8:00 PM and Thursday 4:00 PM – 7:00 PM (Closed on Fridays).'
    },
    {
      cat: 'booking',
      qBn: 'অনলাইনে সিরিয়াল বুক করার নিয়ম কী?',
      qEn: 'How can I book an appointment serial online?',
      aBn: 'ওয়েবসাইটের "সিরিয়াল বুকিং" বাটনে ক্লিক করে কাঙ্ক্ষিত তারিখ ও খালি টাইম স্লট নির্বাচন করুন। রোগীর নাম ও মোবাইল নম্বর দিয়ে নিশ্চিত করলে তাৎক্ষণিকভাবে ডিজিটাল টোকেন নম্বর পেয়ে যাবেন।',
      aEn: 'Click the "Book Serial" button on our website, pick a date and an open time slot, enter patient details, and instantly receive your confirmation token.'
    },
    {
      cat: 'booking',
      qBn: 'কনসালটেশন ফি কত এবং পেমেন্ট মাধ্যম কী কী?',
      qEn: 'What is the consultation fee and accepted payment methods?',
      aBn: 'নতুন রোগীর প্রথম কনসালটেশন ফি ১,০০০ টাকা এবং ৩০ দিনের মধ্যে ফলো-আপ ফি ৬০০ টাকা। বিকাশ (bKash), নগদ (Nagad) অথবা চেম্বার কাউন্টারে সরাসরি ক্যাশ দেওয়া যাবে।',
      aEn: 'The initial consultation fee is BDT 1,000 and follow-up (within 30 days) is BDT 600. Payments are accepted via bKash, Nagad, or Cash at the clinic.'
    },
    {
      cat: 'queue',
      qBn: 'লাইভ সিরিয়াল ট্র্যাকার কীভাবে কাজ করে?',
      qEn: 'How does the Live Queue Tracker work?',
      aBn: 'চেম্বার ওয়েটিং রুমের স্মার্ট এলইডি স্ক্রিনের সাথে ওয়েবসাইট সরাসরি সিনক্রোনাইজড। আপনি ঘরে বসে বা চেম্বারে আসার পথে ওয়েবসাইটে লাইভ দেখতে পাবেন কত নম্বর টোকেন এখন দেখছেন ডাক্তার।',
      aEn: 'Our system directly syncs with the clinic waiting room LED screens. Patients can view current token numbers in real-time from anywhere.'
    },
    {
      cat: 'services',
      qBn: 'কোন ধরনের শারীরিক সমস্যায় ডাঃ রাকিব আজাদের পরামর্শ নেওয়া উচিত?',
      qEn: 'What conditions does Dr. Rakib Azad treat?',
      aBn: 'মেডিসিন বিশেষজ্ঞ হিসেবে তিনি অনিয়ন্ত্রিত ডায়াবেটিস, উচ্চ রক্তচাপ (Hypertension), থাইরয়েড সমস্যা, ফ্যাটি লিভার, ডেঙ্গু/টাইফয়েড জ্বর, দীর্ঘমেয়াদী কাশি ও পেটের বিভিন্ন জটিলতার আধুনিক চিকিৎসা দেন।',
      aEn: 'As an Internal Medicine consultant, Dr. Azad specializes in diabetes, hypertension, thyroid, fatty liver, fever, infectious diseases, and complex internal medical issues.'
    },
    {
      cat: 'services',
      qBn: 'চেম্বারে আসার সময় সাথে কী কী আনতে হবে?',
      qEn: 'What should I bring to my chamber consultation?',
      aBn: 'আপনার পূর্বের সকল ডাক্তারের প্রেসক্রিপশন, প্যাথলজিক্যাল রক্ত পরীক্ষা, ইসিজি, ইকো ও আল্ট্রাসোনোোগ্রাফির পূর্বের সকল রিপোর্ট ফাইল সাথে আনা জরুরি।',
      aEn: 'Please bring all previous prescriptions, lab reports, blood test history, ECGs, and relevant medical imaging files.'
    },
    {
      cat: 'queue',
      qBn: 'ডিজিটাল ই-প্রেসক্রিপশন কীভাবে পাব?',
      qEn: 'How do I access my digital e-prescription?',
      aBn: 'পরামর্শের পরপরই প্রেসক্রিপশনটি ডিজিটাল ই-প্রেসক্রিপশন পোর্টালে যুক্ত হয়ে যায়। আপনি ওয়েবসাইট থেকে আপনার রেজিস্টার্ড মোবাইল নম্বর দিয়ে ই-প্রেসক্রিপশন দেখতে ও ডাউনলোড করতে পারবেন।',
      aEn: 'Once generated, your e-prescription is stored digitally in our portal. You can view, print, or download PDF records anytime using your mobile number.'
    },
    {
      cat: 'chamber',
      qBn: 'জরুরি পরিস্থিতিতে যোগাযোগ করার ব্যবস্থা কী?',
      qEn: 'What should I do in case of a medical emergency?',
      aBn: 'জরুরি সংকটাপন্ন রোগীর ক্ষেত্রে অবিলম্বে নিকটস্থ হাসপাতালের ইমার্জেন্সিতে নিয়ে যান বা জাতীয় জরুরি সেবা ৯৯৯ এবং স্বাস্থ্য বাতায়ন ১৬২৬৩ এ ফ্রিতে কল করুন।',
      aEn: 'For urgent medical emergencies, immediately visit the nearest hospital ER or dial national helpline 999 or Shastho Batayon 16263.'
    }
  ];

  const filteredFaqs = faqData.filter((item) => {
    const matchesCat = activeCategory === 'all' || item.cat === activeCategory;
    const qText = isBn ? item.qBn : item.qEn;
    const aText = isBn ? item.aBn : item.aEn;
    const matchesSearch =
      searchQuery.trim() === '' ||
      qText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      aText.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="faq" className="py-16 border-b border-slate-200 bg-gradient-to-b from-white via-teal-50/20 to-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-teal-100/70 text-teal-800 border border-teal-200/80 ${isBn ? 'font-bengali' : 'font-english'}`}>
            {isBn ? 'সাধারণ জিজ্ঞাসা ও প্রশ্নোত্তর' : 'Frequently Asked Questions'}
          </span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
            {isBn ? 'প্রায়শই জিজ্ঞাসিত প্রশ্নাবলী (FAQ)' : 'Frequently Asked Questions'}
          </h2>
          <p className={`text-slate-600 text-sm leading-relaxed ${isBn ? 'font-bengali' : 'font-sans'}`}>
            {isBn
              ? 'ডাঃ মোঃ রাকিব আজাদের চেম্বার সময়সূচী, সিরিয়াল বুকিং, লাইভ ট্র্যাকার ও চিকিৎসা সেবা সম্পর্কিত প্রয়োজনীয় উত্তর।'
              : 'Find quick answers regarding clinic appointments, consultation fees, live queue tracking, and patient services.'}
          </p>
        </div>

        {/* Search Bar & Category Filters */}
        <div className="space-y-4">
          
          {/* Search Box */}
          <div className="relative max-w-lg mx-auto">
            <input
              type="text"
              placeholder={isBn ? 'প্রশ্ন বা বিষয় দিয়ে খুঁজুন (যেমন: ফিস, সময়সূচী, সিরিয়াল)...' : 'Search questions (e.g., fee, serial, location)...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 shadow-sm text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 ${isBn ? 'font-bengali' : 'font-sans'}`}
            />
            <span className="absolute left-3.5 top-3.5 text-slate-400 text-sm">
              🔍
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-3.5 text-xs text-slate-400 hover:text-slate-700 font-bold cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border ${
                  activeCategory === cat.id
                    ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-teal-300 hover:bg-teal-50/40'
                } ${isBn ? 'font-bengali' : 'font-sans'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Accordion List */}
        {filteredFaqs.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 text-slate-500 text-xs sm:text-sm">
            {isBn ? 'আপনার খোঁজা প্রশ্নের কোনো ফলাফল পাওয়া যায়নি।' : 'No matching questions found for your query.'}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`bg-white border rounded-2xl transition-all duration-200 overflow-hidden ${
                    isOpen ? 'border-teal-500 shadow-md ring-1 ring-teal-500/20' : 'border-slate-200 hover:border-teal-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className={`font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2.5 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                      <span className="w-2 h-2 rounded-full bg-teal-600 flex-shrink-0" />
                      <span>{isBn ? faq.qBn : faq.qEn}</span>
                    </span>
                    <span className={`w-7 h-7 rounded-full bg-teal-50 text-teal-700 font-extrabold flex items-center justify-center text-xs flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-teal-600 text-white' : ''}`}>
                      ↓
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      <div className={`p-4 rounded-xl bg-slate-50 border border-slate-100 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                        {isBn ? faq.aBn : faq.aEn}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* CTA Box at Bottom of FAQs */}
        <div className="bg-white border border-teal-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className={`text-lg font-bold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn ? 'আরও কোনো প্রশ্ন বা সরাসরি সিরিয়াল প্রয়োজন?' : 'Have more questions or need direct booking?'}
            </h4>
            <p className={`text-xs text-slate-600 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn
                ? 'অনলাইনে তাৎক্ষণিক সিরিয়াল টোকেন নিন অথবা চেম্বার হটলাইনে কল করুন।'
                : 'Book an instant serial token online or contact our chamber hotline.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
            <button
              onClick={onBookClick}
              className={`px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition cursor-pointer ${isBn ? 'font-bengali' : 'font-sans'}`}
            >
              {isBn ? 'সিরিয়াল বুকিং করুন' : 'Book Serial'}
            </button>
            <a
              href="tel:+8801700000000"
              className="px-5 py-3 rounded-full bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-bold text-xs transition"
            >
              📞 01700-000000
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
