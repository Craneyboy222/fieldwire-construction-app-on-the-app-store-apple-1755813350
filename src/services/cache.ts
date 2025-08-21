/* Caching service */
import Redis from 'ioredis';

const redisClient = new Redis();

export const cache = {
  get: async (key: string) => {
    try {
      const data = await redisClient.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  },
  set: async (key: string, value: any, ttl: number = 3600) => {
    try {
      await redisClient.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  },
  del: async (key: string) => {
    try {
      await redisClient.del(key);
    } catch (error) {
      console.error('Error deleting cache:', error);
    }
  }
};