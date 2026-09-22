'use client';

import MainLayout from '../../components/MainLayout';
import ContactLocation from '../../components/ContactLocation';

export default function ContactPage() {
  return (
    <MainLayout>
      <div className="pt-4">
        <ContactLocation />
      </div>
    </MainLayout>
  );
}
