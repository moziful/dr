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
import AdminPanel from '../components/AdminPanel';
import ContactLocation from '../components/ContactLocation';
import Footer from '../components/Footer';
import AppointmentBookingModal from '../components/AppointmentBookingModal';

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        onBookClick={() => setIsModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Areas based on activeTab */}
      <main className="flex-1">
        {activeTab === 'overview' && (
          <>
            <HeroSection
              onBookClick={() => setIsModalOpen(true)}
              onViewQueueClick={() => setActiveTab('queue')}
            />
            <DoctorProfile onBookClick={() => setIsModalOpen(true)} />
            <SymptomChecker onBookClick={() => setIsModalOpen(true)} />
            <ServicesSection onBookClick={() => setIsModalOpen(true)} />
            <HealthCalculator onBookClick={() => setIsModalOpen(true)} />
            <LiveQueueTracker onBookClick={() => setIsModalOpen(true)} />
            <Testimonials />
            <ContactLocation />
          </>
        )}

        {activeTab === 'triage' && (
          <div className="pt-6">
            <SymptomChecker onBookClick={() => setIsModalOpen(true)} />
            <HealthCalculator onBookClick={() => setIsModalOpen(true)} />
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="pt-6">
            <HealthCalculator onBookClick={() => setIsModalOpen(true)} />
          </div>
        )}

        {activeTab === 'services' && (
          <div className="pt-6">
            <ServicesSection onBookClick={() => setIsModalOpen(true)} />
            <ContactLocation />
          </div>
        )}

        {activeTab === 'queue' && (
          <div className="pt-6">
            <LiveQueueTracker onBookClick={() => setIsModalOpen(true)} />
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div className="pt-6">
            <PrescriptionViewer />
          </div>
        )}

        {activeTab === 'telemed' && (
          <div className="pt-6">
            <TelemedicineRoom />
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="pt-6">
            <AdminPanel />
          </div>
        )}
      </main>

      {/* Floating Quick Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-black text-xs shadow-2xl shadow-sky-500/40 border border-sky-400/30 flex items-center gap-2 transform hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          <span>📅</span>
          <span>Book Appointment</span>
        </button>
      </div>

      {/* Footer */}
      <Footer onBookClick={() => setIsModalOpen(true)} />

      {/* Interactive Booking Modal */}
      <AppointmentBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}
