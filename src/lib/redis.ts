import { Redis } from '@upstash/redis';

// Initialize Redis client (will be null if env vars not set)
let redis: Redis | null = null;

if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
}

export { redis };

// Data keys
export const KEYS = {
  SETTINGS: 'resume-app:settings',
  COVER_LETTER: 'resume-app:cover-letter',
  LAST_JD: 'resume-app:last-jd',
} as const;
