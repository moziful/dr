'use client';

import { useState, useEffect } from 'react';
import { fetchAvailableSlots, createAppointment } from '../services/api';

export default function AppointmentBookingModal({ isOpen, onClose, onBookingSuccess }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [appointmentType, setAppointmentType] = useState('in-person');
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
      .catch((err) => {
        if (isMounted) {
          setErrorMsg('Failed to load slots from backend');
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
      setErrorMsg('Please fill in all mandatory fields and select a slot.');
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
        reason: reason || 'General Consultation'
      };

      const booking = await createAppointment(payload);
      setConfirmedBooking(booking);
      if (onBookingSuccess) {
        onBookingSuccess(booking);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Booking failed');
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
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/60 hover:bg-slate-800 transition"
        >
          ✕
        </button>

        {!confirmedBooking ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Direct Consultation</span>
              <h3 className="text-2xl font-extrabold text-white">Book with Dr. Rakib Azad</h3>
              <p className="text-xs text-slate-400 mt-1">
                Real-time slot locking with automated waiting room queue token assignment.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-900 text-rose-300 text-xs">
                {errorMsg}
              </div>
            )}

            {/* Consultation Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Consultation Format</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setAppointmentType('in-person')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition ${
                    appointmentType === 'in-person'
                      ? 'bg-sky-500/10 border-sky-500 text-sky-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  🏥 In-Person Clinic Visit
                </button>
                <button
                  type="button"
                  onClick={() => setAppointmentType('telemedicine')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition ${
                    appointmentType === 'telemedicine'
                      ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  💻 Video Telemedicine
                </button>
              </div>
            </div>

            {/* Date Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Select Date</label>
              <input
                type="date"
                min={todayStr}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            {/* Slots Grid */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Available Slots {loadingSlots && <span className="text-sky-400 animate-pulse">(Loading...)</span>}
              </label>

              {slots.length === 0 ? (
                <p className="text-xs text-slate-500">No slots available for this date.</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-36 overflow-y-auto pr-1">
                  {slots.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={!s.available}
                      onClick={() => setSelectedSlot(s.timeSlot)}
                      className={`p-2 rounded-xl text-[11px] font-medium border text-center transition ${
                        selectedSlot === s.timeSlot
                          ? 'bg-sky-500 text-white border-sky-400 font-bold'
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
                <label className="text-xs font-semibold text-slate-300">Patient Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+8801..."
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Email Address (Optional)</label>
              <input
                type="email"
                placeholder="patient@example.com"
                value={patientEmail}
                onChange={(e) => setPatientEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Symptoms / Consultation Reason</label>
              <textarea
                rows={2}
                placeholder="Briefly describe your symptoms or existing conditions..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting || !selectedSlot}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-sky-500/20 active:scale-98 transition disabled:opacity-50 cursor-pointer"
            >
              {submitting ? 'Confirming with Doctor Engine...' : 'Confirm & Generate Queue Token'}
            </button>
          </form>
        ) : (
          /* Confirmation Screen */
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto text-3xl font-black">
              ✓
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-white">Appointment Confirmed!</h3>
              <p className="text-xs text-slate-400 mt-1">
                Your consultation slot with Dr. Rakib Azad has been reserved.
              </p>
            </div>

            {/* Token Badge */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-sky-500/40 shadow-inner space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Waiting Room Token</span>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-300">
                #{confirmedBooking.tokenNumber}
              </div>
              <p className="text-[11px] text-slate-400">
                Synced with clinic waiting room display and ESP32 status boards.
              </p>
            </div>

            <div className="text-left bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs space-y-1.5 text-slate-300">
              <div><strong className="text-white">Patient:</strong> {confirmedBooking.patientName}</div>
              <div><strong className="text-white">Date &amp; Slot:</strong> {confirmedBooking.date} ({confirmedBooking.timeSlot})</div>
              <div><strong className="text-white">Format:</strong> {confirmedBooking.type}</div>
              <div><strong className="text-white">Status:</strong> <span className="text-emerald-400 font-bold">{confirmedBooking.status}</span></div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition cursor-pointer"
            >
              Done / Return to Platform
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
