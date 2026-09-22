'use client';

import { useState } from 'react';

export default function ContactLocation({ lang = 'bn' }) {
  const isBn = lang === 'bn';
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className={`text-xs font-bold uppercase tracking-widest text-teal-700 ${isBn ? 'font-bengali' : 'font-english'}`}>
            {isBn ? 'যোগাযোগ ও চেম্বার তথ্য' : 'Get In Touch'}
          </span>
          <h2 className={`text-3xl sm:text-4xl font-black text-slate-900 tracking-tight ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
            {isBn ? 'আমাদের সাথে যোগাযোগ করুন' : 'Contact & Chamber Info'}
          </h2>
          <p className={`text-slate-600 text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
            {isBn
              ? 'চেম্বারের ঠিকানা, সিরিয়াল হটলাইন নম্বর অথবা সরাসরি বার্তা পাঠানোর মাধ্যমে যুক্ত থাকুন।'
              : 'Find chamber location, serial hotline numbers or send us a direct message.'}
          </p>
        </div>

        {/* Contact Info Cards (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Chamber Address */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-teal-500 hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center text-xl font-bold">
              📍
            </div>
            <h3 className={`text-lg font-bold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn ? 'রাজশাহী চেম্বার ঠিকানা' : 'Rajshahi Chamber Location'}
            </h3>
            <p className={`text-xs text-slate-600 leading-relaxed ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn
                ? 'ঝাউতলা মোড়, লক্ষ্মীপুর (পপুলার ডায়াগনস্টিক সেন্টার সংলগ্ন), রাজশাহী।'
                : 'Jhaw Tola Mor, Laxmipur (Near Popular Diagnostic Centre), Rajshahi.'}
            </p>
            <span className="text-[11px] font-bold text-teal-700 block">
              {isBn ? 'শনিবার - বুধবার (বিকাল ৪:০০ - রাত ৮:০০)' : 'Sat - Wed (4:00 PM - 8:00 PM)'}
            </span>
          </div>

          {/* Card 2: Hotlines */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-teal-500 hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-xl font-bold">
              📞
            </div>
            <h3 className={`text-lg font-bold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn ? 'সিরিয়াল ও হটলাইন' : 'Serial & Hotlines'}
            </h3>
            <div className="space-y-1 text-xs">
              <a href="tel:+8801700000000" className="block text-teal-700 font-extrabold text-sm hover:underline">
                +880 1700-000000
              </a>
              <p className="text-slate-500 text-[11px]">
                {isBn ? 'সিরিয়াল বুকিং হটলাইন (সকাল ৯টা - রাত ৯টা)' : 'Booking Hotline (9:00 AM - 9:00 PM)'}
              </p>
              <a href="tel:16263" className="block text-slate-800 font-bold text-xs hover:underline pt-1">
                {isBn ? 'জরুরি স্বাস্থ্য বাতায়ন: ১৬২৬৩' : 'Health Helpline: 16263'}
              </a>
            </div>
          </div>

          {/* Card 3: Email & Social */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-teal-500 hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center text-xl font-bold">
              ✉️
            </div>
            <h3 className={`text-lg font-bold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn ? 'ইমেইল ও সোশ্যাল মিডিয়া' : 'Email & Social'}
            </h3>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-900 block">info@drrakibazad.com</strong>
              {isBn ? 'যে কোনো তথ্যের জন্য ইমেইল পাঠাতে পারেন।' : 'Send us an email for general inquiries.'}
            </p>
            <div className="pt-1 flex items-center gap-2">
              <a
                href="https://www.facebook.com/drrakibazad"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 font-bold text-xs hover:bg-teal-100 transition"
              >
                {isBn ? 'ফেসবুক পেজ →' : 'Facebook Page →'}
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form & Interactive Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct Message Form */}
          <div className="lg:col-span-6 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <h3 className={`text-xl font-extrabold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'সরাসরি বার্তা পাঠান' : 'Send a Message'}
              </h3>
              <p className={`text-xs text-slate-500 mt-0.5 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'আপনার যেকোনো পরামর্শ বা তথ্যের জন্য বার্তা লিখুন' : 'Fill out the form below for any general query.'}
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold text-center space-y-1">
                <span className="text-xl">✅</span>
                <p>{isBn ? 'আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে! শীঘ্রই যোগাযোগ করা হবে।' : 'Your message has been sent successfully! We will get back to you soon.'}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">
                      {isBn ? 'আপনার নাম *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isBn ? 'যেমন: মোহাম্মদ আলী' : 'e.g. John Doe'}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">
                      {isBn ? 'মোবাইল নম্বর *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="017XXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">
                    {isBn ? 'বিষয় (Subject)' : 'Subject'}
                  </label>
                  <input
                    type="text"
                    placeholder={isBn ? 'যেমন: চেম্বারের সময়সূচী সংক্রান্ত' : 'e.g. Chamber timing inquiry'}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">
                    {isBn ? 'আপনার বার্তা *' : 'Message *'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={isBn ? 'এখানে আপনার মেসেজটি লিখুন...' : 'Write your message here...'}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold shadow-md shadow-teal-600/20 transition cursor-pointer ${isBn ? 'font-bengali text-sm' : 'font-sans'}`}
                >
                  {isBn ? 'বার্তা পাঠান →' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>

          {/* Chamber Location Details & Visual Photo Banner */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className={`text-xl font-extrabold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'চেম্বার লোকেশন ও পরিদর্শন' : 'Chamber Location & Visit'}
              </h3>
              <p className={`text-xs text-slate-600 leading-relaxed ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn
                  ? 'রাজশাহী মেডিকেল হাবের কেন্দ্রস্থল লক্ষ্মীপুর মোড়ে অবস্থিত। আধুনিক ও স্বাস্থ্যকর পরিবেশে পরামর্শ নিন।'
                  : 'Located centrally in Rajshahi medical hub at Laxmipur More near RMCH.'}
              </p>

              {/* Chamber Photo with interactive Overlay */}
              <div className="w-full h-64 rounded-2xl overflow-hidden border border-slate-200 relative group">
                <img
                  src="/chamber.jpg"
                  alt="Dr Chamber Location"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent flex flex-col justify-end p-5 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold text-teal-300">
                      {isBn ? 'পপুলার ডায়াগনস্টিক সংলগ্ন, রাজশাহী' : 'Popular Diagnostic Adjacent, Rajshahi'}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-base text-white">
                    {isBn ? 'ঝাউতলা মোড়, লক্ষ্মীপুর, রাজশাহী' : 'Jhaw Tola Mor, Laxmipur, Rajshahi'}
                  </h4>
                  <div className="pt-3 flex flex-wrap gap-2">
                    <a
                      href="https://maps.google.com/?q=Rajshahi+Laxmipur+More"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md transition inline-flex items-center gap-1.5"
                    >
                      <span>📍 {isBn ? 'গুগল ম্যাপে দেখুন' : 'Google Maps Direction'}</span>
                      <span>↗</span>
                    </a>
                    <a
                      href="tel:+8801700000000"
                      className="px-3.5 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-xs text-white font-bold text-xs transition inline-flex items-center gap-1"
                    >
                      <span>📞 {isBn ? 'সরাসরি কল করুন' : 'Call Chamber'}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

