'use client';

import { useState, useEffect } from 'react';
import { fetchAppointments, updateAppointmentStatus, advanceQueue, fetchActiveQueue } from '../services/api';

export default function AdminPanel({ lang = 'bn' }) {
  const isBn = lang === 'bn';
  const [appointments, setAppointments] = useState([]);
  const [queueState, setQueueState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState('');

  const loadData = async () => {
    try {
      const [appts, q] = await Promise.all([
        fetchAppointments(),
        fetchActiveQueue()
      ]);
      setAppointments(appts || []);
      setQueueState(q || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdvanceQueue = async () => {
    try {
      const res = await advanceQueue();
      setActionMsg(isBn ? `সিরিয়াল অগ্রবর্তী হয়েছে! টোকেন #${res.servingToken} (${res.patientName})` : `Queue advanced! Serving token #${res.servingToken} (${res.patientName})`);
      await loadData();
    } catch (err) {
      setActionMsg(err.message || (isBn ? 'সিরিয়াল কল করা যায়নি' : 'Failed to advance queue'));
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateAppointmentStatus(id, newStatus);
      setActionMsg(isBn ? `সিরিয়াল #${id} এর স্ট্যাটাস পরিবর্তিত হয়ে ${newStatus} হয়েছে` : `Appointment #${id} updated to ${newStatus}`);
      await loadData();
    } catch (err) {
      setActionMsg(err.message || (isBn ? 'স্ট্যাটাস পরিবর্তন করা যায়নি' : 'Failed to update status'));
    }
  };

  return (
    <section className="py-14 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-950/70 text-amber-400 border border-amber-800/80 mb-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              {isBn ? 'ডাক্তার ও স্টাফ অ্যাডমিন প্যানেল' : 'Doctor & Staff Administration'}
            </div>
            <h2 className={`text-3xl font-extrabold text-white tracking-tight ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn ? 'চেম্বার অপারেশন ও লাইভ কিউ কন্ট্রোল' : 'Clinic Operations & Queue Control'}
            </h2>
            <p className={`text-slate-400 text-xs sm:text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn
                ? 'রোগীদের সিরিয়াল ম্যানেজ করুন, পরবর্তী টোকেন কল করুন এবং চেম্বারের স্ক্রিন আপডেট করুন।'
                : 'Manage patient appointments, call next tokens in real-time, and monitor IoT hardware.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleAdvanceQueue}
              className={`px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition cursor-pointer flex items-center gap-2 ${isBn ? 'font-bengali' : 'font-sans'}`}
            >
              📢 {isBn ? 'পরবর্তী রোগী কল করুন' : 'Call Next Patient'}
            </button>
            <button
              onClick={loadData}
              className="px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs transition"
            >
              🔄
            </button>
          </div>
        </div>

        {actionMsg && (
          <div className="p-3.5 rounded-2xl bg-sky-950/70 border border-sky-800/80 text-sky-300 text-xs flex items-center justify-between">
            <span>{actionMsg}</span>
            <button onClick={() => setActionMsg('')} className="text-slate-400 hover:text-white text-xs">✕</button>
          </div>
        )}

        {/* Live Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] uppercase font-bold text-slate-400">Currently Serving</span>
            <div className="text-3xl font-black text-emerald-400 mt-1">
              #{queueState?.servingToken || 0}
            </div>
            <p className="text-xs text-slate-300 mt-1 truncate">
              {queueState?.currentPatientName || 'No patient'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] uppercase font-bold text-slate-400">Waiting in Lobby</span>
            <div className="text-3xl font-black text-sky-400 mt-1">
              {queueState?.waitingCount || 0} Patients
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Estimated wait: ~{queueState?.estimatedWaitMinutes || 0} mins
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] uppercase font-bold text-slate-400">ESP32 Hardware Sync</span>
            <div className="text-sm font-bold text-white mt-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              REST API Endpoint Active
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Broadcasting to OLED / Matrix screens
            </p>
          </div>
        </div>

        {/* Appointments Management Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Daily Appointment Schedule</h3>
            <span className="text-xs text-slate-400">{appointments.length} Consultations</span>
          </div>

          {loading ? (
            <div className="p-8 text-center text-xs text-slate-500">Loading appointments...</div>
          ) : appointments.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">No appointments scheduled for today.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Token</th>
                    <th className="py-3 px-4">Patient</th>
                    <th className="py-3 px-4">Time Slot</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {appointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-slate-800/30 transition">
                      <td className="py-3 px-4 font-black text-sky-400">
                        #{appt.tokenNumber}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-white">{appt.patientName}</div>
                        <div className="text-[10px] text-slate-400">{appt.patientPhone}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-300 font-medium">{appt.timeSlot}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-300 capitalize">
                          {appt.type}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          appt.status === 'in-progress'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : appt.status === 'completed'
                            ? 'bg-sky-950 text-sky-400 border border-sky-800'
                            : appt.status === 'cancelled'
                            ? 'bg-rose-950 text-rose-400 border border-rose-800'
                            : 'bg-amber-950 text-amber-400 border border-amber-800'
                        }`}>
                          {appt.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1.5">
                        {appt.status !== 'in-progress' && appt.status !== 'completed' && (
                          <button
                            onClick={() => handleStatusChange(appt.id, 'in-progress')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] transition cursor-pointer"
                          >
                            Call
                          </button>
                        )}
                        {appt.status !== 'completed' && (
                          <button
                            onClick={() => handleStatusChange(appt.id, 'completed')}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-bold transition cursor-pointer"
                          >
                            Complete
                          </button>
                        )}
                        {appt.status !== 'cancelled' && appt.status !== 'completed' && (
                          <button
                            onClick={() => handleStatusChange(appt.id, 'cancelled')}
                            className="px-2 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 text-[10px] font-bold transition cursor-pointer"
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
