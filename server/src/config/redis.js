import Redis from 'ioredis';
import { env } from './env.js';

// Normalize Upstash URLs (force rediss://)
const normalizedURL = env.REDIS_URL.includes('upstash.io')
  ? env.REDIS_URL.replace('redis://', 'rediss://')
  : env.REDIS_URL;

const isTLS =
  normalizedURL.startsWith('rediss://') ||
  env.NODE_ENV === 'production';

const getRedisOptions = () => ({
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
  family: 0,

  // TLS for Upstash
  tls: isTLS ? {} : undefined,

  // Prevent aggressive connection attempts
  lazyConnect: true,

  // Keep connection alive (safe, no billing impact)
  keepAlive: 30000,

  retryStrategy(times) {
    return Math.min(times * 50, 2000);
  },
});

// Main Redis client
export const redis = new Redis(normalizedURL, getRedisOptions());

// BullMQ Redis client
export const bullmqRedis = new Redis(normalizedURL, getRedisOptions());

// 🔥 Explicitly connect (IMPORTANT because of lazyConnect)
export const connectRedis = async () => {
  try {
    await redis.connect();
    await bullmqRedis.connect();

    console.log('✅ Redis connected');
  } catch (err) {
    console.error('❌ Redis connection failed:', err);
  }
};

// 🔍 Event logging (helps debugging)
redis.on('ready', () => console.log('🚀 Redis ready'));
redis.on('error', (err) => console.error('❌ Redis error:', err));
redis.on('close', () => console.log('⚠️ Redis closed'));
redis.on('reconnecting', () => console.log('🔄 Redis reconnecting'));

bullmqRedis.on('error', (err) =>
  console.error('❌ BullMQ Redis error:', err)
);