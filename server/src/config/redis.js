import Redis from 'ioredis';
import { env } from './env.js';

// Normalize Upstash URLs (force rediss://)
const normalizedURL = env.REDIS_URL.includes('upstash.io') 
  ? env.REDIS_URL.replace('redis://', 'rediss://') 
  : env.REDIS_URL;

const isTLS = normalizedURL.startsWith('rediss://') || env.NODE_ENV === 'production';

const getRedisOptions = () => ({
  maxRetriesPerRequest: null, // Required for BullMQ
  enableReadyCheck: false,
  // family: 0 often helps with Node > 17 DNS resolution issues on Render
  family: 0, 
  tls: isTLS ? { rejectUnauthorized: false } : undefined,
  retryStrategy(times) {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
});

// Main Redis client for caching / pub-sub
export const redis = new Redis(normalizedURL, getRedisOptions());

// Separate Redis connection for BullMQ
export const bullmqRedis = new Redis(normalizedURL, getRedisOptions());
