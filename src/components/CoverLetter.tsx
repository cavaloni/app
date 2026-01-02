'use client';

import { useAppStore, getContactInfo } from '@/store/useAppStore';

export default function CoverLetter() {
  const { coverLetterContent, setCoverLetterContent, region, isEditMode } = useAppStore();
  const contact = getContactInfo(region);

  // Parse cover letter content into paragraphs
  const paragraphs = coverLetterContent
    .split('\n\n')
    .filter(p => p.trim())
    .map(p => p.trim());

  const editableStyle = isEditMode ? {
    background: '#fefce8',
    border: '1px dashed #eab308',
    borderRadius: '4px',
    padding: '8px'
  } : {};

  return (
    <div 
      className="page-container" 
      style={{ 
        fontFamily: 'Arial, Helvetica, sans-serif',
        fontSize: '11pt',
        lineHeight: 1.5,
        color: '#1f2937',
        padding: '50px 60px',
        maxWidth: '800px',
        margin: '0 auto',
        background: 'white'
      }}
    >
      {/* Header with photo and name */}
      <header style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '15px', gap: '20px' }}>
        {/* Profile Photo */}
        <div 
          style={{ 
            width: '130px', 
            height: '130px', 
            borderRadius: '50%', 
            overflow: 'hidden',
            flexShrink: 0,
            border: '4px solid #e5e7eb',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/profile.jpg" 
            alt="Chad Avalon"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).parentElement!.style.background = '#d1d5db';
            }}
          />
        </div>

        {/* Name and Title */}
        <div style={{ paddingTop: '5px' }}>
          <h1 
            style={{ 
              fontSize: '48pt', 
              fontWeight: 900, 
              color: '#000000', 
              margin: 0,
              lineHeight: 0.95,
              letterSpacing: '-1px',
              fontFamily: '"Arial Black", "Helvetica Bold", Arial, sans-serif'
            }}
          >
            CHAD<br />AVALON
          </h1>
          <p 
            style={{ 
              fontSize: '9.5pt', 
              fontWeight: 700, 
              color: '#000000', 
              margin: '10px 0 0 0',
              letterSpacing: '0.3px',
              lineHeight: 1.35,
              textTransform: 'uppercase'
            }}
          >
            Senior Software Engineer | AI,<br />
            Product Focused | Full<br />
            Stack/Front End
          </p>
        </div>
      </header>

      {/* Contact Bar */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          background: '#5D4037',
          borderRadius: '30px',
          padding: '12px 25px',
          marginBottom: '30px',
          color: 'white',
          fontSize: '10pt'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <span>{contact.location}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
          <span>{contact.phone}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
          <span>avalon.chad@gmail.com</span>
        </div>
      </div>

      {/* Letter Body */}
      <div style={{ textAlign: 'justify', lineHeight: 1.6 }}>
        <p style={{ margin: '0 0 0 0' }}>
          <strong>Dear</strong>
        </p>
        <p style={{ margin: '0 0 15px 0' }}>
          <strong>Hiring Manager</strong>
        </p>

        {isEditMode ? (
          <textarea
            value={coverLetterContent}
            onChange={(e) => setCoverLetterContent(e.target.value)}
            placeholder="Enter your cover letter content here. Use blank lines to separate paragraphs."
            style={{
              ...editableStyle,
              width: '100%',
              minHeight: '300px',
              fontSize: 'inherit',
              fontFamily: 'inherit',
              lineHeight: 1.6,
              resize: 'vertical',
              textAlign: 'justify'
            }}
          />
        ) : paragraphs.length > 0 ? (
          <>
            {paragraphs.map((paragraph, index) => (
              <p key={index} style={{ margin: '0 0 15px 0' }}>
                {paragraph}
              </p>
            ))}
            <p style={{ margin: '30px 0 15px 0' }}>
              I hope to find a time to talk and discover more about my potential ways in which I can contribute.
            </p>
          </>
        ) : (
          <p style={{ margin: '0 0 15px 0', color: '#9ca3af', fontStyle: 'italic' }}>
            No cover letter content generated yet. Add a job description to generate a personalized cover letter.
          </p>
        )}
      </div>

      {/* Signature */}
      <div style={{ marginTop: '40px' }}>
        <p 
          style={{ 
            fontFamily: '"Brush Script MT", "Segoe Script", cursive',
            fontSize: '28pt',
            margin: '0 0 5px 0',
            color: '#000'
          }}
        >
          Chad Avalon
        </p>
        <p 
          style={{ 
            fontWeight: 700,
            fontSize: '11pt',
            margin: 0,
            color: '#5D4037',
            letterSpacing: '0.5px'
          }}
        >
          CHAD AVALON
        </p>
      </div>
    </div>
  );
}
