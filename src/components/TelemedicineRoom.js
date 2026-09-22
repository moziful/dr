'use client';

import { useState, useRef, useEffect } from 'react';

export default function TelemedicineRoom() {
  const [inCall, setInCall] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [activeTool, setActiveTool] = useState('pen'); // 'pen' | 'highlighter' | 'eraser'
  const [penColor, setPenColor] = useState('#38bdf8');
  
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [inCall]);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    isDrawing.current = true;
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');

    if (activeTool === 'eraser') {
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 16;
    } else if (activeTool === 'highlighter') {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.4)';
      ctx.lineWidth = 12;
    } else {
      ctx.strokeStyle = penColor;
      ctx.lineWidth = 3;
    }

    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const clearWhiteboard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <section className="py-14 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-950/70 text-indigo-300 border border-indigo-800/80 mb-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              WebRTC &middot; End-to-End Encrypted Consultation
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Virtual Telemedicine Suite
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Secure HD video room with synchronized diagnostic whiteboard and instant e-prescriptions.
            </p>
          </div>

          {!inCall ? (
            <button
              onClick={() => setInCall(true)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 transition cursor-pointer"
            >
              Start Consultation Room
            </button>
          ) : (
            <button
              onClick={() => setInCall(false)}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/25 transition cursor-pointer"
            >
              End Call
            </button>
          )}
        </div>

        {/* Video & Whiteboard Workspace */}
        {!inCall ? (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center space-y-4 max-w-2xl mx-auto shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto text-2xl font-bold">
              📹
            </div>
            <h3 className="text-xl font-bold text-white">Telemedicine Consultation Chamber</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              Dr. M A Rakib Azad uses high-definition WebRTC video with peer-to-peer encryption for remote patient consultations, lab reviews, and follow-ups.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setInCall(true)}
                className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs transition cursor-pointer"
              >
                Launch Virtual Chamber Preview &rarr;
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Video Streams */}
            <div className="lg:col-span-6 space-y-4">
              
              {/* Doctor Video Feed */}
              <div className="relative aspect-video rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl flex items-center justify-center group">
                <img
                  src="/doctor.jpg"
                  alt="Dr. M A Rakib Azad"
                  className="w-full h-full object-cover object-top filter brightness-95"
                />

                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-semibold text-emerald-400 border border-slate-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Dr. M A Rakib Azad (Host)
                </div>

                <div className="absolute bottom-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded-lg text-[10px] font-semibold text-slate-200 border border-slate-800">
                  Doctor Video &middot; 1080p 60fps
                </div>
              </div>

              {/* Patient Video Preview & Controls */}
              <div className="relative aspect-video rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl flex items-center justify-center">
                {camOff ? (
                  <div className="text-slate-500 text-xs">Camera is Off</div>
                ) : (
                  <div className="text-center space-y-1">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 font-bold mx-auto">
                      PT
                    </div>
                    <p className="text-xs font-bold text-slate-200">Patient Feed</p>
                  </div>
                )}

                <div className="absolute bottom-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded-lg text-[10px] font-semibold text-slate-200 border border-slate-800">
                  Patient &middot; {micMuted ? 'Muted' : 'Mic Live'}
                </div>

                {/* Call Action Bar */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button
                    onClick={() => setMicMuted(!micMuted)}
                    className={`p-2 rounded-xl text-xs font-bold transition ${
                      micMuted ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {micMuted ? '🔇 Unmute' : '🎙️ Mute'}
                  </button>
                  <button
                    onClick={() => setCamOff(!camOff)}
                    className={`p-2 rounded-xl text-xs font-bold transition ${
                      camOff ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {camOff ? '📷 Turn On' : '🚫 Cam Off'}
                  </button>
                </div>
              </div>

            </div>

            {/* Diagnostic Digital Whiteboard */}
            <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-400" />
                    Synchronized Medical Whiteboard
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Draw over anatomical sketches or highlight test observations live.
                  </p>
                </div>

                <button
                  onClick={clearWhiteboard}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 font-semibold transition"
                >
                  Clear Board
                </button>
              </div>

              {/* Toolbar */}
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <button
                  onClick={() => setActiveTool('pen')}
                  className={`px-3 py-1 rounded-lg font-bold transition ${
                    activeTool === 'pen' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  ✏️ Pen
                </button>
                <button
                  onClick={() => setActiveTool('highlighter')}
                  className={`px-3 py-1 rounded-lg font-bold transition ${
                    activeTool === 'highlighter' ? 'bg-amber-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🖍️ Highlight
                </button>
                <button
                  onClick={() => setActiveTool('eraser')}
                  className={`px-3 py-1 rounded-lg font-bold transition ${
                    activeTool === 'eraser' ? 'bg-rose-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🧹 Eraser
                </button>

                <div className="ml-auto flex items-center gap-1.5">
                  {['#38bdf8', '#34d399', '#f87171', '#fbbf24'].map((color) => (
                    <button
                      key={color}
                      onClick={() => {
                        setPenColor(color);
                        setActiveTool('pen');
                      }}
                      className={`w-5 h-5 rounded-full border-2 transition ${
                        penColor === color ? 'border-white scale-110' : 'border-transparent opacity-70'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Canvas Area */}
              <div className="relative border border-slate-800 rounded-2xl bg-slate-950 overflow-hidden">
                <canvas
                  ref={canvasRef}
                  width={500}
                  height={320}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  className="w-full h-80 cursor-crosshair touch-none"
                />
              </div>

              <div className="text-[11px] text-slate-400 flex items-center justify-between">
                <span>🔐 256-bit TLS encrypted WebRTC signaling</span>
                <span className="text-sky-400 font-semibold">Live Interactive Mode</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
