'use client';

import MainLayout from '../../components/MainLayout';
import HealthCalculator from '../../components/HealthCalculator';

export default function CalculatorPage() {
  return (
    <MainLayout>
      <div className="pt-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HealthCalculator onBookClick={() => {}} />
      </div>
    </MainLayout>
  );
}
