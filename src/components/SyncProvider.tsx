'use client';

import { useEffect, useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function SyncProvider({ children }: { children: React.ReactNode }) {
  const { 
    loadFromServer, 
    syncToServer,
    region,
    coverLetterContent,
    customPrompts,
    lastJobDescription
  } = useAppStore();
  
  const isInitialMount = useRef(true);
  const syncTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Load from server on mount
  useEffect(() => {
    loadFromServer();
  }, [loadFromServer]);

  // Debounced sync to server when persisted data changes
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Debounce sync calls
    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current);
    }

    syncTimeoutRef.current = setTimeout(() => {
      syncToServer();
    }, 2000); // Sync 2 seconds after last change

    return () => {
      if (syncTimeoutRef.current) {
        clearTimeout(syncTimeoutRef.current);
      }
    };
  }, [region, coverLetterContent, customPrompts, lastJobDescription, syncToServer]);

  return <>{children}</>;
}
