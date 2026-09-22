'use client';

import MainLayout from '../../components/MainLayout';
import FAQSection from '../../components/FAQSection';

export default function FAQPage() {
  return (
    <MainLayout>
      <div className="pt-4">
        <FAQSection onBookClick={() => {}} />
      </div>
    </MainLayout>
  );
}
