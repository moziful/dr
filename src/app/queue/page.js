'use client';

import MainLayout from '../../components/MainLayout';
import LiveQueueTracker from '../../components/LiveQueueTracker';

export default function QueuePage() {
  return (
    <MainLayout>
      <div className="pt-4">
        <LiveQueueTracker onBookClick={() => {}} />
      </div>
    </MainLayout>
  );
}
