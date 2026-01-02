import { NextRequest, NextResponse } from 'next/server';
import { redis, KEYS } from '@/lib/redis';

export interface SyncData {
  region?: 'US' | 'EU';
  coverLetterContent?: string;
  customPrompts?: {
    coverLetterSystem: string;
    coverLetterUser: string;
    resumeSystem: string;
    resumeUser: string;
  };
  lastJobDescription?: string;
}

// GET - Load data from Redis
export async function GET() {
  if (!redis) {
    return NextResponse.json({ error: 'Redis not configured' }, { status: 503 });
  }

  try {
    const [settings, coverLetter, lastJd] = await Promise.all([
      redis.get<Omit<SyncData, 'coverLetterContent' | 'lastJobDescription'>>(KEYS.SETTINGS),
      redis.get<string>(KEYS.COVER_LETTER),
      redis.get<string>(KEYS.LAST_JD),
    ]);

    const data: SyncData = {
      ...(settings || {}),
      coverLetterContent: coverLetter || '',
      lastJobDescription: lastJd || '',
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error('Redis GET error:', error);
    return NextResponse.json({ error: 'Failed to load data' }, { status: 500 });
  }
}

// POST - Save data to Redis
export async function POST(request: NextRequest) {
  if (!redis) {
    return NextResponse.json({ error: 'Redis not configured' }, { status: 503 });
  }

  try {
    const body: SyncData = await request.json();
    const { coverLetterContent, lastJobDescription, ...settings } = body;

    const pipeline = redis.pipeline();
    
    if (Object.keys(settings).length > 0) {
      pipeline.set(KEYS.SETTINGS, settings);
    }
    
    if (coverLetterContent !== undefined) {
      pipeline.set(KEYS.COVER_LETTER, coverLetterContent);
    }
    
    if (lastJobDescription !== undefined) {
      pipeline.set(KEYS.LAST_JD, lastJobDescription);
    }

    await pipeline.exec();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Redis POST error:', error);
    return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
  }
}
