'use client';

import MainLayout from '../../components/MainLayout';
import PrescriptionViewer from '../../components/PrescriptionViewer';

export default function PrescriptionsPage() {
  return (
    <MainLayout>
      <div className="pt-4">
        <PrescriptionViewer />
      </div>
    </MainLayout>
  );
}
