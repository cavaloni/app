'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function ControlPanel() {
  const { 
    currentView, 
    setCurrentView, 
    region, 
    setRegion,
    setJobModalOpen,
    setSettingsOpen,
    isGenerating,
    resetToDefaults,
    resetResumeData,
    coverLetterContent,
    isEditMode,
    setEditMode,
    isSyncing,
    lastSyncError,
    syncToServer
  } = useAppStore();

  const [isOpen, setIsOpen] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  // Mobile toggle button
  const toggleButton = (
    <button
      className="no-print"
      onClick={() => setIsOpen(!isOpen)}
      style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        border: 'none',
        background: '#1e3a8a',
        color: 'white',
        fontSize: '24px',
        cursor: 'pointer',
        zIndex: 1001,
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {isOpen ? '✕' : '☰'}
    </button>
  );

  return (
    <>
      {toggleButton}
      <div 
        className="no-print"
        style={{
          position: 'fixed',
          top: '70px',
          right: '10px',
          display: isOpen ? 'flex' : 'none',
          flexDirection: 'column',
          gap: '8px',
          zIndex: 1000,
          background: 'white',
          padding: '15px',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          width: 'calc(100vw - 20px)',
          maxWidth: '280px',
          maxHeight: 'calc(100vh - 90px)',
          overflowY: 'auto'
        }}
      >
      {/* View Toggle */}
      <div style={{ marginBottom: '5px' }}>
        <label style={{ fontSize: '11px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          View
        </label>
        <div style={{ display: 'flex', gap: '5px', marginTop: '5px' }}>
          <button
            onClick={() => setCurrentView('resume')}
            style={{
              flex: 1,
              padding: '8px 12px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              background: currentView === 'resume' ? '#1e3a8a' : '#e5e7eb',
              color: currentView === 'resume' ? 'white' : '#374151',
              transition: 'all 0.2s'
            }}
          >
            Resume
          </button>
          <button
            onClick={() => setCurrentView('coverLetter')}
            disabled={!coverLetterContent}
            style={{
              flex: 1,
              padding: '8px 12px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: coverLetterContent ? 'pointer' : 'not-allowed',
              background: currentView === 'coverLetter' ? '#1e3a8a' : '#e5e7eb',
              color: currentView === 'coverLetter' ? 'white' : '#374151',
              opacity: coverLetterContent ? 1 : 0.5,
              transition: 'all 0.2s'
            }}
          >
            Cover Letter
          </button>
        </div>
      </div>

      {/* Region Toggle */}
      <div style={{ marginBottom: '5px' }}>
        <label style={{ fontSize: '11px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Region
        </label>
        <div style={{ display: 'flex', gap: '5px', marginTop: '5px' }}>
          <button
            onClick={() => setRegion('US')}
            style={{
              flex: 1,
              padding: '8px 12px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              background: region === 'US' ? '#059669' : '#e5e7eb',
              color: region === 'US' ? 'white' : '#374151',
              transition: 'all 0.2s'
            }}
          >
            🇺🇸 US
          </button>
          <button
            onClick={() => setRegion('EU')}
            style={{
              flex: 1,
              padding: '8px 12px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              background: region === 'EU' ? '#059669' : '#e5e7eb',
              color: region === 'EU' ? 'white' : '#374151',
              transition: 'all 0.2s'
            }}
          >
            🇪🇺 EU
          </button>
        </div>
      </div>

      {/* Edit Mode Toggle */}
      <button
        onClick={() => setEditMode(!isEditMode)}
        style={{
          padding: '10px 16px',
          border: 'none',
          borderRadius: '6px',
          fontSize: '13px',
          fontWeight: 600,
          cursor: 'pointer',
          background: isEditMode ? '#f59e0b' : '#e5e7eb',
          color: isEditMode ? 'white' : '#374151',
          transition: 'all 0.2s'
        }}
      >
        {isEditMode ? '✏️ Editing' : '✏️ Edit Mode'}
      </button>

      {/* Add Job Description Button */}
      <button
        onClick={() => setJobModalOpen(true)}
        disabled={isGenerating}
        style={{
          padding: '10px 16px',
          border: 'none',
          borderRadius: '6px',
          fontSize: '13px',
          fontWeight: 600,
          cursor: isGenerating ? 'not-allowed' : 'pointer',
          background: '#7c3aed',
          color: 'white',
          transition: 'all 0.2s',
          opacity: isGenerating ? 0.7 : 1
        }}
      >
        {isGenerating ? '⏳ Generating...' : '✨ Add Job Description'}
      </button>

      {/* Settings Button */}
      <button
        onClick={() => setSettingsOpen(true)}
        style={{
          padding: '10px 16px',
          border: '1px solid #d1d5db',
          borderRadius: '6px',
          fontSize: '13px',
          fontWeight: 600,
          cursor: 'pointer',
          background: 'white',
          color: '#374151',
          transition: 'all 0.2s'
        }}
      >
        ⚙️ Prompts
      </button>

      {/* Reset Resume Button */}
      <button
        onClick={resetResumeData}
        style={{
          padding: '8px 12px',
          border: '1px solid #fbbf24',
          borderRadius: '6px',
          fontSize: '12px',
          fontWeight: 500,
          cursor: 'pointer',
          background: '#fef3c7',
          color: '#92400e',
          transition: 'all 0.2s'
        }}
      >
        ↺ Reset Resume
      </button>

      {/* Reset Button */}
      {coverLetterContent && (
        <button
          onClick={resetToDefaults}
          style={{
            padding: '8px 12px',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: 500,
            cursor: 'pointer',
            background: 'white',
            color: '#6b7280',
            transition: 'all 0.2s'
          }}
        >
          Reset to Defaults
        </button>
      )}

      {/* Print/Download Button */}
      <button
        onClick={handlePrint}
        style={{
          padding: '10px 16px',
          border: 'none',
          borderRadius: '6px',
          fontSize: '13px',
          fontWeight: 600,
          cursor: 'pointer',
          background: '#1e3a8a',
          color: 'white',
          transition: 'all 0.2s'
        }}
      >
        🖨️ Print / Save as PDF
      </button>

      {/* Sync Status */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '8px 0',
        borderTop: '1px solid #e5e7eb',
        marginTop: '4px'
      }}>
        <span style={{ fontSize: '11px', color: '#6b7280' }}>
          {isSyncing ? '🔄 Syncing...' : lastSyncError ? '❌ Sync error' : '☁️ Synced'}
        </span>
        <button
          onClick={() => syncToServer()}
          disabled={isSyncing}
          style={{
            padding: '4px 8px',
            border: '1px solid #d1d5db',
            borderRadius: '4px',
            fontSize: '11px',
            cursor: isSyncing ? 'not-allowed' : 'pointer',
            background: 'white',
            color: '#374151'
          }}
        >
          Sync Now
        </button>
      </div>
    </div>
    </>
  );
}
