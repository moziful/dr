'use client';

import { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import AppointmentBookingModal from './AppointmentBookingModal';
import MobileBottomNav from './MobileBottomNav';

export default function MainLayout({ children }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lang, setLang] = useState('bn');

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-teal-600 selection:text-white pb-16 lg:pb-0">
      {/* Top Navigation Bar */}
      <Navbar
        onBookClick={() => setIsModalOpen(true)}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Floating Phone Call Hotline Button */}
      <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2">
        <a
          href="tel:16263"
          title="Emergency Hotline 16263"
          className="w-12 h-12 rounded-full bg-slate-900 hover:bg-teal-700 text-white flex items-center justify-center shadow-lg transition transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span className="text-xl">📞</span>
        </a>
      </div>

      {/* Mobile Bottom Navigation Bar (Small devices navigation) */}
      <MobileBottomNav
        onBookClick={() => setIsModalOpen(true)}
        lang={lang}
      />

      {/* Footer */}
      <Footer onBookClick={() => setIsModalOpen(true)} lang={lang} />

      {/* Appointment Booking Modal */}
      <AppointmentBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}

