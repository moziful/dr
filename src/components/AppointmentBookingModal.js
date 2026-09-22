'use client';

import { useState, useEffect } from 'react';
import { fetchAvailableSlots, createAppointment } from '../services/api';

export default function AppointmentBookingModal({ isOpen, onClose, onBookingSuccess, lang = 'bn' }) {
  const isBn = lang === 'bn';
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
          setErrorMsg(isBn ? 'স্লট লোড করা যায়নি।' : 'Failed to load slots from backend.');
          setLoadingSlots(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen, selectedDate, isBn]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!patientName || !patientPhone || !selectedSlot) {
      setErrorMsg(isBn ? 'অনুগ্রহ করে নাম, মোবাইল নম্বর ও কাঙ্ক্ষিত টাইম স্লট নির্বাচন করুন।' : 'Please enter name, mobile number, and select a time slot.');
      return;
    }

    // Phone validation for BD
    const cleanPhone = patientPhone.replace(/[\s-]/g, '');
    if (!cleanPhone.match(/^(?:\+88|88)?01[3-9]\d{8}$/)) {
      setErrorMsg(isBn ? 'অনুগ্রহ করে সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01712345678)।' : 'Please provide a valid 11-digit Bangladeshi mobile number (e.g. 01712345678).');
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
        reason: reason || (isBn ? 'জেনারেল মেডিসিন কনসালটেশন' : 'General Internal Medicine Consultation')
      };

      const booking = await createAppointment(payload);
      setConfirmedBooking(booking);
      if (onBookingSuccess) {
        onBookingSuccess(booking);
      }
    } catch (err) {
      setErrorMsg(err.message || (isBn ? 'সিরিয়াল বুকিং ব্যর্থ হয়েছে। আবার চেষ্টা করুন।' : 'Booking failed. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white border border-teal-100 rounded-3xl p-5 sm:p-6 shadow-2xl overflow-y-auto max-h-[92vh] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition flex items-center justify-center cursor-pointer text-xs font-bold"
          aria-label="Close modal"
        >
          ✕
        </button>

        {!confirmedBooking ? (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200/80 ${isBn ? 'font-bengali' : 'font-english'}`}>
                  {isBn ? 'অনলাইন অ্যাপয়েন্টমেন্ট' : 'Online Serial Booking'}
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  🏥 {isBn ? 'রাজশাহী চেম্বার' : 'Rajshahi Chamber'}
                </span>
              </div>
              <h3 className={`text-xl font-black text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'ডাঃ রাকিব আজাদ এর সিরিয়াল বুকিং' : 'Book Serial with Dr. Rakib Azad'}
              </h3>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                ⚠️ {errorMsg}
              </div>
            )}

            {/* Date & Mode Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className={`text-[11px] font-bold text-slate-800 block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'তারিখ (Date) *' : 'Select Date *'}
                </label>
                <input
                  type="date"
                  min={todayStr}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                />
              </div>

              <div className="space-y-1">
                <label className={`text-[11px] font-bold text-slate-800 block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'পরামর্শের স্থান' : 'Consultation Place'}
                </label>
                <div className="px-3 py-2 bg-emerald-50/80 border border-emerald-200/80 rounded-xl text-xs text-slate-900 font-bold flex items-center justify-between">
                  <span>Laxmipur More, Rajshahi</span>
                  <span className="text-[9px] bg-emerald-600 text-white font-bold px-1.5 py-0.5 rounded-md">
                    In-Person
                  </span>
                </div>
              </div>
            </div>

            {/* Slots Grid */}
            <div className="space-y-1">
              <label className={`text-[11px] font-bold text-slate-800 block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'টাইম স্লট নির্বাচন করুন (Available Slots) *' : 'Select Time Slot *'}{' '}
                {loadingSlots && <span className="text-teal-600 animate-pulse text-[10px]">({isBn ? 'লোড হচ্ছে...' : 'loading...'})</span>}
              </label>

              {slots.length === 0 ? (
                <p className="text-xs text-slate-500 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  {isBn ? 'এই তারিখে কোনো স্লট খালি নেই। অন্য দিন চেষ্টা করুন।' : 'No slots available for this date. Please select another date.'}
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-28 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pr-0.5">
                  {slots.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={!s.available}
                      onClick={() => setSelectedSlot(s.timeSlot)}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-semibold border text-center transition cursor-pointer ${
                        selectedSlot === s.timeSlot
                          ? 'bg-teal-600 text-white border-teal-600 font-bold shadow-xs'
                          : s.available
                          ? 'bg-white border-slate-200 text-slate-700 hover:border-teal-400 hover:bg-teal-50/50'
                          : 'bg-slate-100 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                      }`}
                    >
                      {s.timeSlot}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Patient Info Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className={`text-[11px] font-bold text-slate-800 block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'রোগীর নাম (Full Name) *' : 'Patient Name *'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isBn ? 'যেমন: মোহাম্মদ রহিম' : 'e.g. Mohammad Rahim'}
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                />
              </div>

              <div className="space-y-1">
                <label className={`text-[11px] font-bold text-slate-800 block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'মোবাইল নম্বর (BD Mobile) *' : 'BD Mobile Number *'}
                </label>
                <input
                  type="tel"
                  required
                  placeholder="01712-345678"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-1">
              <label className={`text-[11px] font-bold text-slate-800 block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'পেমেন্ট মাধ্যম (Payment Method)' : 'Payment Method'}
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {['bKash', 'Nagad', 'Cash'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`py-1.5 px-2 rounded-xl text-center border text-xs font-bold transition cursor-pointer ${
                      paymentMethod === method
                        ? 'bg-teal-50 border-teal-500 text-teal-800 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {method === 'Cash' ? (isBn ? 'ক্যাশ (Cash)' : 'Cash') : method}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className={`text-[11px] font-bold text-slate-800 block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'সমস্যা বা লক্ষণ (Symptoms / Reason)' : 'Reason / Symptoms (Optional)'}
              </label>
              <input
                type="text"
                placeholder={isBn ? 'আপনার শারীরিক সমস্যা বা লক্ষণ...' : 'Briefly describe your symptoms...'}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting || !selectedSlot}
              className={`w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-teal-600/25 active:scale-98 transition disabled:opacity-50 cursor-pointer ${isBn ? 'font-bengali' : 'font-sans uppercase tracking-wider'}`}
            >
              {submitting
                ? (isBn ? 'সিরিয়াল নিশ্চিত করা হচ্ছে...' : 'Confirming Serial...')
                : (isBn ? 'সিরিয়াল নিশ্চিত করুন ও টোকেন গ্রহণ করুন' : 'Confirm Booking & Get Token')}
            </button>
          </form>
        ) : (
          /* Confirmation Screen */
          <div className="space-y-4 text-center py-2">
            <div className="w-12 h-12 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto text-2xl font-black shadow-sm">
              ✓
            </div>

            <div>
              <h3 className={`text-xl font-extrabold text-slate-900 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn ? 'সিরিয়াল সফলভাবে নিশ্চিত হয়েছে!' : 'Serial Confirmed Successfully!'}
              </h3>
              <p className={`text-xs text-slate-600 mt-0.5 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                {isBn
                  ? 'ডাঃ মোঃ রাকিব আজাদ এর রাজশাহী চেম্বার অ্যাপয়েন্টমেন্ট সংরক্ষিত হয়েছে।'
                  : 'Your chamber appointment with Dr. Md. Rakib Azad in Rajshahi has been scheduled.'}
              </p>
            </div>

            {/* Token Badge */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-teal-50 via-sky-50 to-emerald-50 border border-teal-200 shadow-sm space-y-0.5">
              <span className={`text-[11px] font-bold uppercase tracking-widest text-teal-800 ${isBn ? 'font-bengali' : 'font-english'}`}>
                {isBn ? 'আপনার সিরিয়াল টোকেন নম্বর' : 'Your Serial Token Number'}
              </span>
              <div className="text-3xl font-black text-teal-800 tracking-tight">
                {isBn ? `টোকেন #${confirmedBooking.tokenNumber}` : `Token #${confirmedBooking.tokenNumber}`}
              </div>
            </div>

            <div className="text-left bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1 text-slate-700">
              <div><strong className="text-slate-900">{isBn ? 'রোগীর নাম:' : 'Patient Name:'}</strong> {confirmedBooking.patientName}</div>
              <div><strong className="text-slate-900">{isBn ? 'মোবাইল:' : 'Phone:'}</strong> {confirmedBooking.patientPhone}</div>
              <div><strong className="text-slate-900">{isBn ? 'তারিখ ও সময়:' : 'Date & Time:'}</strong> {confirmedBooking.date} ({confirmedBooking.timeSlot})</div>
              <div><strong className="text-slate-900">{isBn ? 'পেমেন্ট:' : 'Payment:'}</strong> {confirmedBooking.paymentMethod}</div>
            </div>

            <button
              onClick={onClose}
              className={`w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition cursor-pointer ${isBn ? 'font-bengali' : 'font-sans'}`}
            >
              {isBn ? 'সম্পন্ন / মূল পেজে ফিরে যান' : 'Done / Return to Home'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
