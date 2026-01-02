'use client';

import { useAppStore } from '@/store/useAppStore';
import Resume from '@/components/Resume';
import CoverLetter from '@/components/CoverLetter';
import ControlPanel from '@/components/ControlPanel';
import JobDescriptionModal from '@/components/JobDescriptionModal';
import SettingsModal from '@/components/SettingsModal';
import SyncProvider from '@/components/SyncProvider';

export default function Home() {
  const { currentView } = useAppStore();

  return (
    <SyncProvider>
      <ControlPanel />
      <JobDescriptionModal />
      <SettingsModal />
      {currentView === 'resume' ? <Resume /> : <CoverLetter />}
    </SyncProvider>
  );
}
