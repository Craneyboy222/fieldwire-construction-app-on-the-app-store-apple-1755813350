import Redis from 'ioredis';

export class CacheService {
  private client: Redis.Redis;

  constructor() {
    this.client = new Redis();
  }

  async set(key: string, value: string, ttl: number) {
    try {
      await this.client.set(key, value, 'EX', ttl);
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  }

  async get(key: string) {
    try {
      return await this.client.get(key);
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  }
}
