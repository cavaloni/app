import { NextRequest, NextResponse } from 'next/server';
import { ResumeData, CustomPrompts } from '@/store/useAppStore';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

interface GenerateRequest {
  jobDescription: string;
  currentResumeData: ResumeData;
  customPrompts: CustomPrompts;
}

async function callOpenRouter(model: string, messages: { role: string; content: string }[]) {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://resume.chadavalon.com',
      'X-Title': 'Chad Avalon Resume Generator'
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 4000
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenRouter API error: ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function POST(request: NextRequest) {
  try {
    if (!OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: 'OPENROUTER_API_KEY not configured' },
        { status: 500 }
      );
    }

    const body: GenerateRequest = await request.json();
    const { jobDescription, currentResumeData, customPrompts } = body;

    if (!jobDescription) {
      return NextResponse.json(
        { error: 'Job description is required' },
        { status: 400 }
      );
    }

    // Replace placeholders in prompts
    const coverLetterUserPrompt = customPrompts.coverLetterUser
      .replace('{{jobDescription}}', jobDescription);
    
    const resumeUserPrompt = customPrompts.resumeUser
      .replace('{{jobDescription}}', jobDescription)
      .replace('{{resumeData}}', JSON.stringify(currentResumeData, null, 2));

    // Generate cover letter and resume updates in parallel
    const [coverLetterResult, resumeResult] = await Promise.all([
      // Cover letter with Claude Opus 4.5
      callOpenRouter('anthropic/claude-sonnet-4', [
        { role: 'system', content: customPrompts.coverLetterSystem },
        { role: 'user', content: coverLetterUserPrompt }
      ]),

      // Resume optimization with llama
      callOpenRouter('meta-llama/llama-3.3-70b-instruct', [
        { role: 'system', content: customPrompts.resumeSystem },
        { role: 'user', content: resumeUserPrompt }
      ])
    ]);

    // Parse resume result as JSON
    let parsedResumeData: ResumeData;
    try {
      // Extract JSON from the response (handle markdown code blocks)
      let jsonStr = resumeResult;
      const jsonMatch = resumeResult.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (jsonMatch) {
        jsonStr = jsonMatch[1];
      }
      parsedResumeData = JSON.parse(jsonStr.trim());
    } catch {
      console.error('Failed to parse resume JSON:', resumeResult);
      // Fall back to current data if parsing fails
      parsedResumeData = currentResumeData;
    }

    return NextResponse.json({
      coverLetter: coverLetterResult,
      resumeData: parsedResumeData
    });

  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
