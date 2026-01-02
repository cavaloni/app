'use client';

import { useAppStore, getContactInfo, ResumeData } from '@/store/useAppStore';

export default function Resume() {
  const { resumeData, region, isEditMode, setResumeData } = useAppStore();
  const contact = getContactInfo(region);

  const updateSkills = (type: 'proficient' | 'exposure', value: string) => {
    const skills = value.split(',').map(s => s.trim()).filter(s => s);
    setResumeData({
      ...resumeData,
      skills: { ...resumeData.skills, [type]: skills }
    });
  };

  const updateExperience = (index: number, field: keyof ResumeData['experience'][0], value: string | string[]) => {
    const newExperience = [...resumeData.experience];
    newExperience[index] = { ...newExperience[index], [field]: value };
    setResumeData({ ...resumeData, experience: newExperience });
  };

  const updateBullet = (jobIndex: number, bulletIndex: number, value: string) => {
    const newExperience = [...resumeData.experience];
    const newBullets = [...newExperience[jobIndex].bullets];
    newBullets[bulletIndex] = value;
    newExperience[jobIndex] = { ...newExperience[jobIndex], bullets: newBullets };
    setResumeData({ ...resumeData, experience: newExperience });
  };

  const editableStyle = isEditMode ? {
    background: '#fefce8',
    border: '1px dashed #eab308',
    borderRadius: '2px',
    padding: '2px 4px',
    margin: '-2px -4px'
  } : {};

  return (
    <div className="page-container" style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '10.5pt', lineHeight: 1.35, color: '#1f2937' }}>
      {/* Header */}
      <header style={{ marginBottom: '7px' }}>
        <h1 style={{ fontSize: '19pt', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '3px' }}>
          Chad Avalon
        </h1>
        <div style={{ fontSize: '9.75pt', lineHeight: 1.28, marginBottom: '1.5px' }}>
          Senior Software Engineer | AI, Product Focused | Full Stack/Front End<br />
          {contact.location} {contact.phone} avalon.chad@gmail.com
        </div>
        <div style={{ fontSize: '9.75pt', lineHeight: 1.28 }}>
          LinkedIn: <a href="https://linkedin.com/in/chad-avalon" style={{ color: '#1f2937', textDecoration: 'none' }}>linkedin.com/in/chad-avalon</a> | 
          GitHub: <a href="https://github.com/cavaloni" style={{ color: '#1f2937', textDecoration: 'none' }}>github.com/cavaloni</a> | 
          Portfolio: <a href="https://dev.chadavalon.com" style={{ color: '#1f2937', textDecoration: 'none' }}>dev.chadavalon.com</a>
        </div>
      </header>

      {/* Technical Skills */}
      <section style={{ marginBottom: '7px' }}>
        <h2 style={{ fontSize: '10.75pt', fontWeight: 'bold', color: '#1e3a8a', textTransform: 'uppercase', letterSpacing: '0.45px', marginTop: '8px', marginBottom: '5px' }}>
          Technical Skills
        </h2>
        <div style={{ marginBottom: '3.5px' }}>
          <strong>Proficient:</strong>{' '}
          {isEditMode ? (
            <input
              type="text"
              value={resumeData.skills.proficient.join(', ')}
              onChange={(e) => updateSkills('proficient', e.target.value)}
              style={{ ...editableStyle, width: '100%', fontSize: 'inherit', fontFamily: 'inherit' }}
            />
          ) : (
            resumeData.skills.proficient.join(', ')
          )}
        </div>
        <div style={{ marginBottom: '3.5px' }}>
          <strong>Exposure:</strong>{' '}
          {isEditMode ? (
            <input
              type="text"
              value={resumeData.skills.exposure.join(', ')}
              onChange={(e) => updateSkills('exposure', e.target.value)}
              style={{ ...editableStyle, width: '100%', fontSize: 'inherit', fontFamily: 'inherit' }}
            />
          ) : (
            resumeData.skills.exposure.join(', ')
          )}
        </div>
      </section>

      {/* Professional Experience */}
      <section>
        <h2 style={{ fontSize: '10.75pt', fontWeight: 'bold', color: '#1e3a8a', textTransform: 'uppercase', letterSpacing: '0.45px', marginTop: '8px', marginBottom: '5px' }}>
          Professional Experience
        </h2>

        {resumeData.experience.map((job, jobIndex) => (
          <div key={jobIndex} style={{ marginBottom: '8px', pageBreakInside: 'avoid' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2.5px' }}>
              <div style={{ fontWeight: 'bold', fontSize: '10.5pt' }}>
                {isEditMode ? (
                  <>
                    <input
                      value={job.company}
                      onChange={(e) => updateExperience(jobIndex, 'company', e.target.value)}
                      style={{ ...editableStyle, fontWeight: 'bold', fontSize: 'inherit', fontFamily: 'inherit', width: '120px' }}
                    />
                    {' | '}
                    <input
                      value={job.title}
                      onChange={(e) => updateExperience(jobIndex, 'title', e.target.value)}
                      style={{ ...editableStyle, fontWeight: 'bold', fontSize: 'inherit', fontFamily: 'inherit', width: '150px' }}
                    />
                    {' | '}
                    <input
                      value={job.location}
                      onChange={(e) => updateExperience(jobIndex, 'location', e.target.value)}
                      style={{ ...editableStyle, fontWeight: 'bold', fontSize: 'inherit', fontFamily: 'inherit', width: '80px' }}
                    />
                  </>
                ) : (
                  <>{job.company} | {job.title} | {job.location}</>
                )}
              </div>
              <div style={{ fontWeight: 'bold', fontSize: '10.5pt', whiteSpace: 'nowrap' }}>
                {isEditMode ? (
                  <input
                    value={job.dates}
                    onChange={(e) => updateExperience(jobIndex, 'dates', e.target.value)}
                    style={{ ...editableStyle, fontWeight: 'bold', fontSize: 'inherit', fontFamily: 'inherit', width: '130px', textAlign: 'right' }}
                  />
                ) : (
                  job.dates
                )}
              </div>
            </div>
            <ul style={{ marginLeft: '17px', marginTop: '1.5px' }}>
              {job.bullets.map((bullet, bulletIndex) => (
                <li key={bulletIndex} style={{ marginBottom: '2.5px', lineHeight: 1.32 }}>
                  {isEditMode ? (
                    <textarea
                      value={bullet}
                      onChange={(e) => updateBullet(jobIndex, bulletIndex, e.target.value)}
                      style={{ ...editableStyle, width: '100%', fontSize: 'inherit', fontFamily: 'inherit', minHeight: '40px', resize: 'vertical' }}
                    />
                  ) : (
                    bullet
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Education */}
      <section>
        <h2 style={{ fontSize: '10.75pt', fontWeight: 'bold', color: '#1e3a8a', textTransform: 'uppercase', letterSpacing: '0.45px', marginTop: '8px', marginBottom: '5px' }}>
          Education
        </h2>
        <div style={{ marginBottom: '1.5px' }}>M.S. Computer Science – Sofia University, Palo Alto, CA — 2016</div>
        <div style={{ marginBottom: '1.5px' }}>M.A. Integral Psychology – JFK University — 2012</div>
      </section>
    </div>
  );
}
