import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ResumeData {
  skills: {
    proficient: string[];
    exposure: string[];
  };
  experience: {
    company: string;
    title: string;
    location: string;
    dates: string;
    bullets: string[];
  }[];
}

export interface CustomPrompts {
  coverLetterSystem: string;
  coverLetterUser: string;
  resumeSystem: string;
  resumeUser: string;
}

export interface AppState {
  // View toggle
  currentView: 'resume' | 'coverLetter';
  setCurrentView: (view: 'resume' | 'coverLetter') => void;

  // Region toggle
  region: 'US' | 'EU';
  setRegion: (region: 'US' | 'EU') => void;

  // Cover letter content
  coverLetterContent: string;
  setCoverLetterContent: (content: string) => void;

  // Resume data (for LLM modifications)
  resumeData: ResumeData;
  setResumeData: (data: ResumeData) => void;

  // Job description modal
  isJobModalOpen: boolean;
  setJobModalOpen: (open: boolean) => void;

  // Settings/prompts modal
  isSettingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;

  // Custom prompts
  customPrompts: CustomPrompts;
  setCustomPrompts: (prompts: Partial<CustomPrompts>) => void;

  // Edit mode
  isEditMode: boolean;
  setEditMode: (editing: boolean) => void;

  // Loading state
  isGenerating: boolean;
  setIsGenerating: (loading: boolean) => void;

  // Last job description (for re-generation)
  lastJobDescription: string;
  setLastJobDescription: (jd: string) => void;

  // Sync state
  isSyncing: boolean;
  lastSyncError: string | null;
  syncToServer: () => Promise<void>;
  loadFromServer: () => Promise<void>;

  // Reset resume only
  resetResumeData: () => void;

  // Reset to defaults
  resetToDefaults: () => void;
}

const defaultResumeData: ResumeData = {
  skills: {
    proficient: [
      'TypeScript', 'React', 'Redux', 'Next.js', 'Zustand', 'shadcn', 'SCSS', 'Node', 'Python', 'Django',
      'MongoDB', 'Prisma', 'Cypress', 'CI/CD', 'Docker', 'RunPod', 'Vercel', 'AWS (EC2, S3, CloudWatch, SQS)',
      'GCP (Compute Engine, Cloud Storage, Cloud Functions, BigQuery)', 'RabbitMQ'
    ],
    exposure: [
      'Redis', 'MSSQL', 'PostgreSQL', 'Supabase', 'Angular', 'Elm', 'three.js', 'GraphQL', 'Kubernetes',
      'Terraform', 'Figma', 'Photoshop', 'Sketch', 'vLLM', 'HuggingFace', 'Pinecone', 'LangChain'
    ]
  },
  experience: [
    {
      company: 'Routly',
      title: 'Founding Engineer',
      location: 'Remote',
      dates: 'Jan 2025 – Present',
      bullets: [
        'Built carbon-aware LLM router with Node.js and WattTime API that lowered average workload carbon intensity by ~40% using intelligent routing between GCP, RunPod, and Modal GPU clusters.',
        'Architected multi-region platform with AWS EC2/Lambda, Redis for session management, RunPod GPU instances, vLLM inference engine, HuggingFace model integration, Next.js API routes, and Vercel edge deployment.',
        'Next.js frontend with TypeScript, React hooks, and Vercel edge functions, implementing real-time model switching UI/UX that improved user response latency by 25%.'
      ]
    },
    {
      company: 'Somnology',
      title: 'Lead Frontend Engineer',
      location: 'Bay Area',
      dates: 'June 2023 – Feb 2025',
      bullets: [
        'Led development of a sleep apnea management dashboard for physicians using React/TypeScript/Node.js, integrating and aggregating data from 7 wearable device types (Fitbit, Oura, etc.) via REST APIs and Python/OpenAPI, implementing RAG for clinical data search.',
        'Built CPAP compliance charts in React/Redux that cut patient treatment onboarding time by 35%.',
        'Automated device data aggregation workflows with Python ETL pipelines, Node.js microservices, and MongoDB storage, reducing manual entry errors by over 60%.'
      ]
    },
    {
      company: 'Zulily',
      title: 'Software Engineer',
      location: 'Seattle',
      dates: 'Dec 2019 – Nov 2022',
      bullets: [
        'Built vendor onboarding portal with React/Redux that reduced product listing time for vendors by 150%.',
        'Developed performance-focused improvements with AWS (EC2, S3, CloudWatch) that enhanced logging and error reporting across 4 teams, reducing mean time to resolution by 70%.',
        'Led cross-team initiative to revive and standardize internal React component library, facilitating alignment meetings across 5 teams, reducing duplication rate within 6 months.'
      ]
    },
    {
      company: 'Syndio',
      title: 'Software Engineer',
      location: 'Santa Cruz',
      dates: 'Oct 2017 – Jun 2019',
      bullets: [
        'Implemented pay equity calculator that added ~$100K in new sales within the first three months.',
        'Built legal analytics dashboard (React, TypeScript, MongoDB, Python) with 5 views, cutting review time 40%.',
        'Built legal analytics dashboard with React/TypeScript frontend, Python/Django REST API, and MongoDB aggregation pipelines for analytical views, cutting review time by 40%.'
      ]
    },
    {
      company: 'Montaia Global',
      title: 'Frontend Dev (contract)',
      location: 'Santa Cruz',
      dates: 'Sep 2016 – May 2018',
      bullets: [
        'Built event and lodging management platform in React/Redux with Node.js/Express backend and MongoDB that increased event page hits by 300%.',
        'Designed frontend architecture that reduced component file size 3x and improved test coverage to 90%.'
      ]
    }
  ]
};

const defaultCoverLetter = '';

const defaultPrompts: CustomPrompts = {
  coverLetterSystem: `You are a professional cover letter writer. Write cover letters that:
- Sound genuine and non-generic, with a personal voice
- Have a slightly casual, conversational tone while remaining professional
- Are moderate length or shorter (3-4 paragraphs max)
- NEVER use em dashes (—) or regular dashes (-) as punctuation within sentences
- NEVER use the word "excited" or "exciting"
- Reference specific details from the job description
- Highlight relevant experience without being boastful
- Focus on what you can contribute to the company

Return ONLY the cover letter body paragraphs, without any greeting (no "Dear Hiring Manager"), closing, or signature. Just the main content paragraphs separated by blank lines.`,
  coverLetterUser: `Write a cover letter for this job:

{{jobDescription}}

My background (for reference):
{{resumeData}}`,
  resumeSystem: `You are a resume optimization expert. Your task is to:
1. Reorder the skills lists to showcase the most relevant skills for the position first
2. Make MINIMAL alterations to job bullet points - only very small tweaks if they make the experience more relevant to the position
3. Keep the essence and metrics of each bullet point intact

Return a JSON object with this exact structure:
{
  "skills": {
    "proficient": ["skill1", "skill2", ...],
    "exposure": ["skill1", "skill2", ...]
  },
  "experience": [
    {
      "company": "Company Name",
      "title": "Job Title",
      "location": "Location",
      "dates": "Date Range",
      "bullets": ["bullet1", "bullet2", ...]
    }
  ]
}

IMPORTANT: 
- Keep all original skills, just reorder them
- Keep all original experience entries
- Only make very minor word tweaks to bullets if absolutely necessary for relevance
- Preserve all metrics and achievements exactly as they are`,
  resumeUser: `Optimize this resume for the following job description:

JOB DESCRIPTION:
{{jobDescription}}

CURRENT RESUME DATA:
{{resumeData}}

Return the optimized resume data as a JSON object.`
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentView: 'resume',
      setCurrentView: (view) => set({ currentView: view }),

      region: 'US',
      setRegion: (region) => set({ region }),

      coverLetterContent: defaultCoverLetter,
      setCoverLetterContent: (content) => set({ coverLetterContent: content }),

      resumeData: defaultResumeData,
      setResumeData: (data) => set({ resumeData: data }),

      isJobModalOpen: false,
      setJobModalOpen: (open) => set({ isJobModalOpen: open }),

      isSettingsOpen: false,
      setSettingsOpen: (open) => set({ isSettingsOpen: open }),

      customPrompts: defaultPrompts,
      setCustomPrompts: (prompts) => set((state) => ({ 
        customPrompts: { ...state.customPrompts, ...prompts } 
      })),

      isEditMode: false,
      setEditMode: (editing) => set({ isEditMode: editing }),

      isGenerating: false,
      setIsGenerating: (loading) => set({ isGenerating: loading }),

      lastJobDescription: '',
      setLastJobDescription: (jd) => set({ lastJobDescription: jd }),

      isSyncing: false,
      lastSyncError: null,

      syncToServer: async () => {
        const state = useAppStore.getState();
        set({ isSyncing: true, lastSyncError: null });
        try {
          const response = await fetch('/api/sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              region: state.region,
              coverLetterContent: state.coverLetterContent,
              customPrompts: state.customPrompts,
              lastJobDescription: state.lastJobDescription,
            }),
          });
          if (!response.ok) throw new Error('Sync failed');
          set({ isSyncing: false });
        } catch (error) {
          set({ isSyncing: false, lastSyncError: error instanceof Error ? error.message : 'Sync failed' });
        }
      },

      loadFromServer: async () => {
        set({ isSyncing: true, lastSyncError: null });
        try {
          const response = await fetch('/api/sync');
          if (!response.ok) {
            if (response.status === 503) {
              // Redis not configured, use local storage only
              set({ isSyncing: false });
              return;
            }
            throw new Error('Load failed');
          }
          const data = await response.json();
          set({
            isSyncing: false,
            ...(data.region && { region: data.region }),
            ...(data.coverLetterContent && { coverLetterContent: data.coverLetterContent }),
            ...(data.customPrompts && { customPrompts: { ...defaultPrompts, ...data.customPrompts } }),
            ...(data.lastJobDescription && { lastJobDescription: data.lastJobDescription }),
          });
        } catch (error) {
          set({ isSyncing: false, lastSyncError: error instanceof Error ? error.message : 'Load failed' });
        }
      },

      resetResumeData: () => set({ resumeData: defaultResumeData }),

      resetToDefaults: () => set({
        coverLetterContent: defaultCoverLetter,
        resumeData: defaultResumeData,
        lastJobDescription: ''
      })
    }),
    {
      name: 'resume-app-storage',
      partialize: (state) => ({
        region: state.region,
        coverLetterContent: state.coverLetterContent,
        customPrompts: state.customPrompts,
        lastJobDescription: state.lastJobDescription
      })
    }
  )
);

export const defaultPromptsExport = defaultPrompts;

export const getContactInfo = (region: 'US' | 'EU') => {
  if (region === 'US') {
    return {
      location: 'Bay Area, California',
      phone: '+1 503 801 1095'
    };
  }
  return {
    location: 'Utrecht, Netherlands',
    phone: '+31 6 23 06 81 90 21'
  };
};
