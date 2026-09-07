'use client';

import { useState, useEffect } from 'react';
import { fetchAvailableSlots, createAppointment } from '../services/api';

export default function AppointmentBookingModal({ isOpen, onClose, onBookingSuccess }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [appointmentType, setAppointmentType] = useState('in-person');
  const [paymentMethod, setPaymentMethod] = useState('bKash');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [reason, setReason] = useState('');
  
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setConfirmedBooking(null);
      setErrorMsg('');
      return;
    }

    let isMounted = true;
    setLoadingSlots(true);
    fetchAvailableSlots(selectedDate)
      .then((data) => {
        if (isMounted) {
          setSlots(data);
          const firstAvailable = data.find((s) => s.available);
          setSelectedSlot(firstAvailable ? firstAvailable.timeSlot : '');
          setLoadingSlots(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setErrorMsg('স্লট লোড করা যায়নি (Failed to load slots from backend)');
          setLoadingSlots(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen, selectedDate]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!patientName || !patientPhone || !selectedSlot) {
      setErrorMsg('অনুগ্রহ করে নাম, মোবাইল নম্বর ও কাঙ্ক্ষিত টাইম স্লট নির্বাচন করুন।');
      return;
    }

    // Phone validation for BD
    const cleanPhone = patientPhone.replace(/[\s-]/g, '');
    if (!cleanPhone.match(/^(?:\+88|88)?01[3-9]\d{8}$/)) {
      setErrorMsg('অনুগ্রহ করে সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01712345678)।');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const payload = {
        patientName,
        patientPhone,
        patientEmail,
        date: selectedDate,
        timeSlot: selectedSlot,
        type: appointmentType,
        paymentMethod,
        reason: reason || 'জেনারেল মেডিসিন কনসালটেশন (General Checkup)'
      };

      const booking = await createAppointment(payload);
      setConfirmedBooking(booking);
      if (onBookingSuccess) {
        onBookingSuccess(booking);
      }
    } catch (err) {
      setErrorMsg(err.message || 'সিরিয়াল বুকিং ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/60 hover:bg-slate-800 transition cursor-pointer"
        >
          ✕
        </button>

        {!confirmedBooking ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">অনলাইন চেম্বার ও সিরিয়াল</span>
              <h3 className="text-2xl font-extrabold text-white">ডাঃ রাকিব আজাদ এর সিরিয়াল বুকিং</h3>
              <p className="text-xs text-slate-400 mt-1">
                গ্রীন রোড চেম্বার (ধানমন্ডি) ও অনলাইন ভিডিও টেলিমেডিসিনের তাৎক্ষণিক সিরিয়াল টোকেন।
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-900 text-rose-300 text-xs">
                {errorMsg}
              </div>
            )}

            {/* Consultation Type - In-Person Chamber */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">পরামর্শের মাধ্যম</span>
                <span className="text-emerald-400 font-extrabold">🏥 চেম্বারে সরাসরি (Suite 304, Green Road Dhaka)</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">
                In-Person
              </span>
            </div>

            {/* Date Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">তারিখ নির্বাচন করুন (Select Date)</label>
              <input
                type="date"
                min={todayStr}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Slots Grid */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                উপলব্ধ সময়সূচী (Available Slots) {loadingSlots && <span className="text-emerald-400 animate-pulse">(লোড হচ্ছে...)</span>}
              </label>

              {slots.length === 0 ? (
                <p className="text-xs text-slate-500">এই তারিখে কোনো স্লট খালি নেই। অন্য দিন চেষ্টা করুন।</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-36 overflow-y-auto pr-1">
                  {slots.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={!s.available}
                      onClick={() => setSelectedSlot(s.timeSlot)}
                      className={`p-2 rounded-xl text-[11px] font-medium border text-center transition cursor-pointer ${
                        selectedSlot === s.timeSlot
                          ? 'bg-emerald-600 text-white border-emerald-400 font-bold'
                          : s.available
                          ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          : 'bg-slate-950/40 border-slate-900 text-slate-600 line-through cursor-not-allowed'
                      }`}
                    >
                      {s.timeSlot}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Patient Info Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">রোগীর পুরো নাম (Full Name) *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: মোহাম্মদ রহিম"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">মোবাইল নম্বর (BD Mobile) *</label>
                <input
                  type="tel"
                  required
                  placeholder="01712-345678"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">পেমেন্ট মাধ্যম (Payment Method)</label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {['bKash (বিকাশ)', 'Nagad (নগদ)', 'চেম্বারে নগদ (Cash)'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`py-2 px-2 rounded-xl text-center border font-bold transition cursor-pointer ${
                      paymentMethod === method
                        ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">সমস্যা বা লক্ষণ (Symptoms / Reason)</label>
              <textarea
                rows={2}
                placeholder="আপনার শারীরিক সমস্যা, উচ্চ রক্তচাপ, ডায়াবেটিস বা পূর্বের টেস্ট সম্পর্কে লিখুন..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting || !selectedSlot}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-600 hover:from-emerald-400 hover:to-sky-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 active:scale-98 transition disabled:opacity-50 cursor-pointer"
            >
              {submitting ? 'সিরিয়াল নিশ্চিত করা হচ্ছে...' : 'সিরিয়াল নিশ্চিত করুন ও টোকেন গ্রহণ করুন'}
            </button>
          </form>
        ) : (
          /* Confirmation Screen */
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto text-3xl font-black">
              ✓
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-white">সিরিয়াল সফলভাবে নিশ্চিত হয়েছে!</h3>
              <p className="text-xs text-slate-400 mt-1">
                ডাঃ রাকিব আজাদ এর ঢাকা চেম্বার অ্যাপয়েন্টমেন্ট সংরক্ষিত হয়েছে।
              </p>
            </div>

            {/* Token Badge */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/40 shadow-inner space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">আপনার সিরিয়াল টোকেন নম্বর</span>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                টোকেন #{confirmedBooking.tokenNumber}
              </div>
              <p className="text-[11px] text-slate-400">
                চেম্বারের ওয়েটিং রুম স্ক্রিন ও ওয়েবসাইটে এই টোকেন লাইভ ট্র্যাক করা যাবে।
              </p>
            </div>

            <div className="text-left bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs space-y-1.5 text-slate-300">
              <div><strong className="text-white">রোগীর নাম:</strong> {confirmedBooking.patientName}</div>
              <div><strong className="text-white">মোবাইল:</strong> {confirmedBooking.patientPhone}</div>
              <div><strong className="text-white">তারিখ ও সময়:</strong> {confirmedBooking.date} ({confirmedBooking.timeSlot})</div>
              <div><strong className="text-white">পেমেন্ট মাধ্যম:</strong> {confirmedBooking.paymentMethod}</div>
              <div><strong className="text-white">স্ট্যাটাস:</strong> <span className="text-emerald-400 font-bold">নিশ্চিত (Confirmed)</span></div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition cursor-pointer"
            >
              সম্পন্ন / মূল পেজে ফিরে যান
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
