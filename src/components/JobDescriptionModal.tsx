'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function JobDescriptionModal() {
  const { 
    isJobModalOpen, 
    setJobModalOpen, 
    setIsGenerating,
    setCoverLetterContent,
    setResumeData,
    setCurrentView,
    resumeData,
    customPrompts,
    setLastJobDescription
  } = useAppStore();
  
  const [jobDescription, setJobDescription] = useState('');
  const [error, setError] = useState('');

  if (!isJobModalOpen) return null;

  const handleSubmit = async () => {
    if (!jobDescription.trim()) {
      setError('Please enter a job description');
      return;
    }

    setError('');
    setIsGenerating(true);
    setJobModalOpen(false);
    setLastJobDescription(jobDescription);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          jobDescription,
          currentResumeData: resumeData,
          customPrompts
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate content');
      }

      const data = await response.json();
      
      if (data.coverLetter) {
        setCoverLetterContent(data.coverLetter);
        setCurrentView('coverLetter');
      }
      
      if (data.resumeData) {
        setResumeData(data.resumeData);
      }

      setJobDescription('');
    } catch (err) {
      console.error('Generation error:', err);
      setError(err instanceof Error ? err.message : 'Failed to generate content. Please check your API key and try again.');
      setJobModalOpen(true);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClose = () => {
    setJobModalOpen(false);
    setError('');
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
          maxWidth: '600px',
          width: '100%',
          maxHeight: '80vh',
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
          Add Job Description
        </h2>
        <p style={{ 
          margin: '0 0 16px 0', 
          fontSize: '14px', 
          color: '#6b7280',
          lineHeight: 1.5
        }}>
          Paste the job description below. The AI will generate a tailored cover letter and optimize your resume skills ordering.
        </p>

        {error && (
          <div style={{
            background: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '6px',
            padding: '12px',
            marginBottom: '16px',
            color: '#dc2626',
            fontSize: '14px'
          }}>
            {error}
          </div>
        )}

        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the full job description here..."
          style={{
            width: '100%',
            height: '300px',
            padding: '12px',
            border: '1px solid #d1d5db',
            borderRadius: '8px',
            fontSize: '14px',
            fontFamily: 'inherit',
            resize: 'vertical',
            lineHeight: 1.5
          }}
        />

        <div style={{ 
          display: 'flex', 
          gap: '12px', 
          marginTop: '16px',
          justifyContent: 'flex-end'
        }}>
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
            onClick={handleSubmit}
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
            Generate
          </button>
        </div>
      </div>
    </div>
  );
}
