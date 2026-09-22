'use client';

import MainLayout from '../../components/MainLayout';
import ServicesSection from '../../components/ServicesSection';
import ContactLocation from '../../components/ContactLocation';

export default function ServicesPage() {
  return (
    <MainLayout>
      <div className="pt-4">
        <ServicesSection onBookClick={() => {}} />
        <ContactLocation />
      </div>
    </MainLayout>
  );
}
