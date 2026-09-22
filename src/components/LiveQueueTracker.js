'use client';

import { useState, useEffect } from 'react';
import { fetchActiveQueue } from '../services/api';

export default function LiveQueueTracker({ onBookClick, lang = 'bn' }) {
  const isBn = lang === 'bn';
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
    const timer = setInterval(loadQueue, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-14 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200/60 mb-2">
              <span className="w-2 h-2 rounded-full bg-teal-600 animate-pulse" />
              {isBn ? 'রাজশাহী চেম্বার ও ESP32 ডিজিটাল ডিসপ্লে লাইভ ব্রডকাস্ট' : 'Rajshahi Chamber & ESP32 Digital Display Live Broadcast'}
            </div>
            <h2 className={`text-3xl font-extrabold text-slate-900 tracking-tight ${isBn ? 'font-bengali' : 'font-english uppercase'}`}>
              {isBn ? 'স্মার্ট ওয়েটিং রুম লাইভ সিরিয়াল (Live Queue)' : 'Smart Waiting Room Live Queue Tracker'}
            </h2>
            <p className={`text-slate-600 text-xs sm:text-sm ${isBn ? 'font-bengali' : 'font-sans'}`}>
              {isBn
                ? 'রাজশাহী লক্ষ্মীপুর মোড় চেম্বারের ওয়েটিং রুম এলইডি স্ক্রিনের সাথে সরাসরি সিনক্রোনাইজড।'
                : 'Directly synchronized with the Rajshahi Laxmipur chamber physical LED queue board.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadQueue}
              className={`px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition shadow-2xs cursor-pointer flex items-center gap-1.5 ${isBn ? 'font-bengali' : 'font-sans'}`}
            >
              🔄 {isBn ? 'রিফ্রেশ (Refresh)' : 'Refresh'}
            </button>
            <button
              onClick={onBookClick}
              className={`px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition cursor-pointer ${isBn ? 'font-bengali' : 'font-sans'}`}
            >
              {isBn ? 'আজকের সিরিয়াল নিন' : 'Get Serial Token'}
            </button>
          </div>
        </div>

        {/* Live Token Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Serving Display */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  {queue?.clinicRoom || 'Jhawtola More, Laxmipur, Rajshahi'}
                </span>
                <span suppressHydrationWarning className="text-[11px] font-bold text-slate-500">
                  {syncTime ? `Sync: ${syncTime}` : 'Syncing...'}
                </span>
              </div>

              <div>
                <p className={`text-xs text-teal-700 font-bold uppercase tracking-wider ${isBn ? 'font-bengali' : 'font-english'}`}>
                  {isBn ? 'বর্তমানে ডাক্তার দেখছেন' : 'Now Serving Patient'}
                </p>
                <div className="text-6xl sm:text-7xl font-black text-slate-900 tracking-tight mt-1 flex items-baseline gap-4">
                  {loading ? (
                    <span className="text-slate-400 animate-pulse text-3xl">
                      {isBn ? 'লোড হচ্ছে...' : 'Loading...'}
                    </span>
                  ) : queue?.servingToken > 0 ? (
                    <>
                      <span className="text-teal-700">
                        {isBn ? `টোকেন #${queue.servingToken}` : `Token #${queue.servingToken}`}
                      </span>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                        {isBn ? 'চেম্বারে আছেন' : 'In Consultation'}
                      </span>
                    </>
                  ) : (
                    <span className="text-slate-400 text-3xl font-bold">
                      {isBn ? 'বর্তমানে রোগী নেই' : 'No Patient in Session'}
                    </span>
                  )}
                </div>
                <p className={`text-sm font-medium text-slate-700 mt-2 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'রোগীর নাম: ' : 'Patient Name: '}
                  <span className="text-slate-900 font-extrabold">
                    {queue?.currentPatientName || (isBn ? 'অপেক্ষমান' : 'Standby')}
                  </span>
                </p>
              </div>
            </div>

            {/* Waiting Metrics */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-100">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className={`text-xs text-slate-500 font-bold block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'চেম্বারে অপেক্ষমান রোগী' : 'Patients Waiting'}
                </span>
                <span className="text-2xl font-black text-slate-900 mt-1 block">
                  {queue?.waitingCount ?? 0} {isBn ? 'জন' : 'in queue'}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className={`text-xs text-slate-500 font-bold block ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  {isBn ? 'আনুমানিক অপেক্ষার সময়' : 'Est. Wait Time'}
                </span>
                <span className="text-2xl font-black text-teal-700 mt-1 block">
                  ~{queue?.estimatedWaitMinutes ?? 0} {isBn ? 'মিনিট' : 'mins'}
                </span>
              </div>
            </div>

          </div>

          {/* Upcoming Tokens List */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between space-y-4 shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-bold text-slate-900 flex items-center gap-2 ${isBn ? 'font-bengali' : 'font-sans'}`}>
                  <span className="w-2 h-2 rounded-full bg-teal-600" />
                  {isBn ? 'পরবর্তী অপেক্ষমান সিরিয়াল তালিকা' : 'Upcoming Queue Standby'}
                </h3>
                <span className="text-[11px] text-slate-500 font-bold">
                  {isBn ? 'আজকের টোকেন' : 'Today Tokens'}
                </span>
              </div>

              {!queue?.upcomingTokens || queue.upcomingTokens.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500 font-medium">
                  {isBn ? 'লাইনে কোনো অপেক্ষমান টোকেন নেই।' : 'No patients currently in queue.'}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {queue.upcomingTokens.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 flex items-center justify-between text-xs transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 border border-teal-100 font-black flex items-center justify-center text-xs">
                          #{item.tokenNumber}
                        </span>
                        <div>
                          <div className="font-extrabold text-slate-900">{item.patientName}</div>
                          <div className="text-[10px] text-slate-500">{item.timeSlot}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-slate-700 border border-slate-200">
                        {isBn ? (item.type === 'in-person' ? 'চেম্বারে' : 'অনলাইন') : item.type}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* IoT Device Integration Notice */}
            <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200/80 text-[11px] text-slate-900 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-teal-800">
                <span>📡</span>
                <span>{isBn ? 'ESP32 হার্ডওয়্যার ডিসপ্লে সিঙ্ক' : 'ESP32 Hardware Display Synced'}</span>
              </div>
              <p className="text-slate-600">
                {isBn
                  ? 'টোকেন নম্বর স্বয়ংক্রিয়ভাবে চেম্বারের ওয়েটিং রুম এলইডি ডিসপ্লেতে প্রচারিত হয়।'
                  : 'Token sequence is automatically broadcast to chamber OLED / LED hardware displays.'}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
