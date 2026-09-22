'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import DoctorProfile from '../components/DoctorProfile';
import SymptomChecker from '../components/SymptomChecker';
import HealthCalculator from '../components/HealthCalculator';
import ServicesSection from '../components/ServicesSection';
import LiveQueueTracker from '../components/LiveQueueTracker';
import TelemedicineRoom from '../components/TelemedicineRoom';
import PrescriptionViewer from '../components/PrescriptionViewer';
import Testimonials from '../components/Testimonials';
import FAQSection from '../components/FAQSection';
import AdminPanel from '../components/AdminPanel';
import ContactLocation from '../components/ContactLocation';
import Footer from '../components/Footer';
import AppointmentBookingModal from '../components/AppointmentBookingModal';
import StatsSection from '../components/StatsSection';

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lang, setLang] = useState('bn');

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-teal-600 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        onBookClick={() => setIsModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Content Areas based on activeTab */}
      <main className="flex-1">
        {activeTab === 'overview' && (
          <>
            <HeroSection
              onBookClick={() => setIsModalOpen(true)}
              onViewQueueClick={() => setActiveTab('queue')}
              lang={lang}
            />
            <StatsSection lang={lang} />
            <DoctorProfile onBookClick={() => setIsModalOpen(true)} lang={lang} />
            <SymptomChecker onBookClick={() => setIsModalOpen(true)} lang={lang} />
            <ServicesSection onBookClick={() => setIsModalOpen(true)} lang={lang} />
            <HealthCalculator onBookClick={() => setIsModalOpen(true)} lang={lang} />
            <LiveQueueTracker onBookClick={() => setIsModalOpen(true)} lang={lang} />
            <Testimonials lang={lang} />
            <FAQSection onBookClick={() => setIsModalOpen(true)} lang={lang} />
            <ContactLocation lang={lang} />
          </>
        )}

        {activeTab === 'about' && (
          <div className="pt-6">
            <DoctorProfile onBookClick={() => setIsModalOpen(true)} lang={lang} />
            <ContactLocation lang={lang} />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="pt-6">
            <ContactLocation lang={lang} />
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="pt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <HealthCalculator onBookClick={() => setIsModalOpen(true)} lang={lang} />
          </div>
        )}

        {activeTab === 'services' && (
          <div className="pt-6">
            <ServicesSection onBookClick={() => setIsModalOpen(true)} lang={lang} />
            <ContactLocation lang={lang} />
          </div>
        )}

        {activeTab === 'queue' && (
          <div className="pt-6">
            <LiveQueueTracker onBookClick={() => setIsModalOpen(true)} lang={lang} />
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div className="pt-6">
            <PrescriptionViewer lang={lang} />
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="pt-6">
            <FAQSection onBookClick={() => setIsModalOpen(true)} lang={lang} />
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="pt-6">
            <AdminPanel lang={lang} />
          </div>
        )}
      </main>

      {/* Floating Quick Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <button
          onClick={() => setIsModalOpen(true)}
          className={`px-6 py-3.5 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xl shadow-teal-600/30 flex items-center gap-2 transform hover:scale-105 active:scale-95 transition cursor-pointer ${lang === 'bn' ? 'font-bengali text-sm' : 'font-english uppercase tracking-wider'}`}
        >
          <span>📅</span>
          <span>{lang === 'bn' ? 'সিরিয়াল বুকিং' : 'Book Appointment'}</span>
        </button>
      </div>

      {/* Footer */}
      <Footer onBookClick={() => setIsModalOpen(true)} lang={lang} />

      {/* Interactive Booking Modal */}
      <AppointmentBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        lang={lang}
      />

    </div>
  );
}
