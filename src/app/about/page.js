'use client';

import MainLayout from '../../components/MainLayout';
import DoctorProfile from '../../components/DoctorProfile';
import ContactLocation from '../../components/ContactLocation';

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="pt-4">
        <DoctorProfile onBookClick={() => {}} />
        <ContactLocation />
      </div>
    </MainLayout>
  );
}
