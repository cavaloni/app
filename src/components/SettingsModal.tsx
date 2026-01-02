'use client';

import { useState, useEffect } from 'react';
import { useAppStore, defaultPromptsExport } from '@/store/useAppStore';

export default function SettingsModal() {
  const { 
    isSettingsOpen, 
    setSettingsOpen, 
    customPrompts,
    setCustomPrompts
  } = useAppStore();
  
  const [localPrompts, setLocalPrompts] = useState(customPrompts);
  const [activeTab, setActiveTab] = useState<'coverLetter' | 'resume'>('coverLetter');

  useEffect(() => {
    setLocalPrompts(customPrompts);
  }, [customPrompts, isSettingsOpen]);

  if (!isSettingsOpen) return null;

  const handleSave = () => {
    setCustomPrompts(localPrompts);
    setSettingsOpen(false);
  };

  const handleReset = () => {
    setLocalPrompts(defaultPromptsExport);
  };

  const handleClose = () => {
    setSettingsOpen(false);
  };

  return (
    <div 
      className="no-print"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: '20px'
      }}
      onClick={handleClose}
    >
      <div 
        style={{
          background: 'white',
          borderRadius: '12px',
          padding: '24px',
          maxWidth: '900px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ 
          margin: '0 0 8px 0', 
          fontSize: '20px', 
          fontWeight: 700,
          color: '#1f2937'
        }}>
          Custom Prompts
        </h2>
        <p style={{ 
          margin: '0 0 16px 0', 
          fontSize: '14px', 
          color: '#6b7280',
          lineHeight: 1.5
        }}>
          Customize the prompts sent to the AI. Use <code style={{ background: '#f3f4f6', padding: '2px 6px', borderRadius: '4px' }}>{'{{jobDescription}}'}</code> and <code style={{ background: '#f3f4f6', padding: '2px 6px', borderRadius: '4px' }}>{'{{resumeData}}'}</code> as placeholders.
        </p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button
            onClick={() => setActiveTab('coverLetter')}
            style={{
              padding: '8px 16px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              background: activeTab === 'coverLetter' ? '#7c3aed' : '#e5e7eb',
              color: activeTab === 'coverLetter' ? 'white' : '#374151'
            }}
          >
            Cover Letter Prompts
          </button>
          <button
            onClick={() => setActiveTab('resume')}
            style={{
              padding: '8px 16px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              background: activeTab === 'resume' ? '#7c3aed' : '#e5e7eb',
              color: activeTab === 'resume' ? 'white' : '#374151'
            }}
          >
            Resume Prompts
          </button>
        </div>

        {activeTab === 'coverLetter' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                System Prompt
              </label>
              <textarea
                value={localPrompts.coverLetterSystem}
                onChange={(e) => setLocalPrompts({ ...localPrompts, coverLetterSystem: e.target.value })}
                style={{
                  width: '100%',
                  height: '150px',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontFamily: 'monospace',
                  resize: 'vertical',
                  lineHeight: 1.5
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                User Prompt
              </label>
              <textarea
                value={localPrompts.coverLetterUser}
                onChange={(e) => setLocalPrompts({ ...localPrompts, coverLetterUser: e.target.value })}
                style={{
                  width: '100%',
                  height: '200px',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontFamily: 'monospace',
                  resize: 'vertical',
                  lineHeight: 1.5
                }}
              />
            </div>
          </div>
        )}

        {activeTab === 'resume' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                System Prompt
              </label>
              <textarea
                value={localPrompts.resumeSystem}
                onChange={(e) => setLocalPrompts({ ...localPrompts, resumeSystem: e.target.value })}
                style={{
                  width: '100%',
                  height: '150px',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontFamily: 'monospace',
                  resize: 'vertical',
                  lineHeight: 1.5
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                User Prompt
              </label>
              <textarea
                value={localPrompts.resumeUser}
                onChange={(e) => setLocalPrompts({ ...localPrompts, resumeUser: e.target.value })}
                style={{
                  width: '100%',
                  height: '200px',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontFamily: 'monospace',
                  resize: 'vertical',
                  lineHeight: 1.5
                }}
              />
            </div>
          </div>
        )}

        <div style={{ 
          display: 'flex', 
          gap: '12px', 
          marginTop: '20px',
          justifyContent: 'space-between'
        }}>
          <button
            onClick={handleReset}
            style={{
              padding: '10px 20px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              background: 'white',
              color: '#dc2626'
            }}
          >
            Reset to Defaults
          </button>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={handleClose}
              style={{
                padding: '10px 20px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                background: 'white',
                color: '#374151'
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              style={{
                padding: '10px 20px',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                background: '#7c3aed',
                color: 'white'
              }}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
