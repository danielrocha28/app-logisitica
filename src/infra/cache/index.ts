import { info } from 'encore.dev/log';
import { createClient, RedisClientType } from 'redis';

const redisURI = process.env.REDIS_URI;
if (!redisURI) {
  throw new Error('variable REDIS_URI not found');
}

export class RedisCache {
    public REDIS_URI: string;
    public client: RedisClientType;

    public isConnected: boolean;

    constructor(redis_uri: string) {
        this.REDIS_URI = redis_uri;
        this.isConnected = false;

        this.client = createClient();
        this.client.on('error', err => console.log('Redis Client Error', err));
    }

    async connect() {
        await this.client.connect();
        this.isConnected = true;
        info('Redis is connected')
    }

    async disconnect() {
        await this.client.disconnect();
        this.isConnected = false;
        info('Redis is disconnected')
    }

    async get<T>(key: string, fields?: (keyof T)[]): Promise<T | Partial<T> | null> {
        if (!this.isConnected) throw new Error("Redis client not initialized");
        
        if (fields && fields.length > 0) {
            const values = await this.client.hmGet(key, fields as string[]);
            const result = {} as Partial<T>;

            fields.forEach((field, index) => {
                const value = values[index];
                if (value !== null) { result[field] = value as any; }
            });

            return result || null;
        }
        const values = (await this.client.hGetAll(key) as T);
        return values || null;
    }

    async set<T extends Record<string, any>>(hash: string, data: T, ttlInSeconds?: number): Promise<void> {
        if (!this.isConnected) throw new Error("Redis client not initialized");
      
        const stringifiedData: Record<string, string> = {};
      
        for (const [key, value] of Object.entries(data)) {
          stringifiedData[key] = typeof value === "string" ? value : JSON.stringify(value);
        }
      
        await this.client.hSet(hash, stringifiedData);
      
        if (ttlInSeconds) {
          await this.client.expire(hash, ttlInSeconds);
        }
    }
}

export const redis = new RedisCache(redisURI);