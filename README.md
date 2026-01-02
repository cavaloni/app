# Chad Avalon Resume & Cover Letter Generator

A Next.js application for generating personalized resumes and cover letters using AI.

## Features

- **Resume View**: ATS-friendly resume with optimizable skills ordering
- **Cover Letter View**: Professionally styled cover letter template
- **Region Toggle**: Switch between US and EU contact information
- **AI Generation**: Uses OpenRouter to generate tailored cover letters and optimize resume skills based on job descriptions
- **Print/PDF Export**: Print-friendly styling for saving as PDF

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env.local
```

3. Add your OpenRouter API key to `.env.local`:
```
OPENROUTER_API_KEY=your_api_key_here
```

Get your API key from [OpenRouter](https://openrouter.ai/keys)

4. Add your profile photo:
   - Place your photo at `public/profile.jpg`
   - The photo will appear in the cover letter header

5. Run the development server:
```bash
npm run dev
```

## Usage

1. **Switch Views**: Use the Resume/Cover Letter toggle to switch between documents
2. **Change Region**: Toggle US/EU to update location and phone number
3. **Generate Content**: Click "Add Job Description" to paste a job posting and generate:
   - A personalized cover letter (using sophosympatheia/midnight-miqu-70b-v1.5)
   - Optimized resume skills ordering (using meta-llama/llama-3.3-70b-instruct)
4. **Export**: Click "Print / Save as PDF" to open the print dialog

## AI Models Used

- **Cover Letter**: `sophosympatheia/midnight-miqu-70b-v1.5` - Generates non-generic, slightly casual cover letters
- **Resume Optimization**: `meta-llama/llama-3.3-70b-instruct` - Reorders skills and makes minimal bullet point adjustments
