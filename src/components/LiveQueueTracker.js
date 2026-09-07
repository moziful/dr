'use client';

import { useState, useEffect } from 'react';
import { fetchActiveQueue } from '../services/api';

export default function LiveQueueTracker({ onBookClick }) {
  const [queue, setQueue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncTime, setSyncTime] = useState('');

  const loadQueue = async () => {
    try {
      const data = await fetchActiveQueue();
      if (data) {
        setQueue(data);
        setSyncTime(new Date().toLocaleTimeString());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue();
    const timer = setInterval(loadQueue, 5000); // 5s polling for queue sync
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-14 border-t border-slate-900 bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/60 text-emerald-400 border border-emerald-800/80 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Clinic &amp; ESP32 Hardware Broadcast
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Smart Waiting Room Queue
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Synced with clinic waiting room OLED displays and Dr. Rakib Azad's consultation chamber.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadQueue}
              className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition flex items-center gap-1.5 cursor-pointer"
            >
              🔄 Refresh Queue
            </button>
            <button
              onClick={onBookClick}
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs shadow-md shadow-sky-500/20 transition cursor-pointer"
            >
              Get My Token
            </button>
          </div>
        </div>

        {/* Live Token Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Serving Display */}
          <div className="lg:col-span-7 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/5 blur-3xl pointer-events-none rounded-full" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  {queue?.clinicRoom || 'Room 304 - Consultation Suite'}
                </span>
                <span suppressHydrationWarning className="text-[11px] font-medium text-slate-500">
                  {syncTime ? `Sync: ${syncTime}` : 'Syncing...'}
                </span>
              </div>

              <div>
                <p className="text-xs text-sky-400 font-semibold uppercase tracking-wider">Now Serving</p>
                <div className="text-6xl sm:text-7xl font-black text-white tracking-tight mt-1 flex items-baseline gap-4">
                  {loading ? (
                    <span className="text-slate-600 animate-pulse">Loading...</span>
                  ) : queue?.servingToken > 0 ? (
                    <>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400">
                        #{queue.servingToken}
                      </span>
                      <span className="text-xs font-normal text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800">
                        In Chamber
                      </span>
                    </>
                  ) : (
                    <span className="text-slate-500 text-3xl font-bold">No Active Patient</span>
                  )}
                </div>
                <p className="text-sm font-medium text-slate-300 mt-2">
                  Patient: <span className="text-white font-bold">{queue?.currentPatientName || 'Waiting for call'}</span>
                </p>
              </div>
            </div>

            {/* Waiting Metrics */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-800/80">
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80">
                <span className="text-xs text-slate-400 font-medium block">Patients in Waiting Line</span>
                <span className="text-2xl font-extrabold text-white mt-1 block">
                  {queue?.waitingCount ?? 0} Patients
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80">
                <span className="text-xs text-slate-400 font-medium block">Est. Wait for Next Token</span>
                <span className="text-2xl font-extrabold text-sky-400 mt-1 block">
                  ~{queue?.estimatedWaitMinutes ?? 0} Mins
                </span>
              </div>
            </div>

          </div>

          {/* Upcoming Tokens List */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between space-y-4 shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-400" />
                  Upcoming In Line
                </h3>
                <span className="text-[11px] text-slate-400 font-medium">Daily Tokens</span>
              </div>

              {!queue?.upcomingTokens || queue.upcomingTokens.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-slate-950/40 border border-slate-800/60 text-xs text-slate-500">
                  No upcoming tokens in queue.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {queue.upcomingTokens.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 flex items-center justify-between text-xs transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-sky-950 border border-sky-800/80 text-sky-300 font-extrabold flex items-center justify-center text-xs">
                          #{item.tokenNumber}
                        </span>
                        <div>
                          <div className="font-bold text-white">{item.patientName}</div>
                          <div className="text-[10px] text-slate-400">{item.timeSlot}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-300 capitalize">
                        {item.type}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* IoT Device Integration Notice */}
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <span>📡</span>
                <span>ESP32 Hardware Display Integration</span>
              </div>
              <p>
                Tokens broadcast via <code className="text-sky-300">/api/queue/active</code> to clinic waiting room OLED matrices.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
