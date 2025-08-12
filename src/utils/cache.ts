import type { CacheEntry } from '@/types/api'

class Cache {
  private cache = new Map<string, CacheEntry<any>>()
  private defaultExpiry = 5 * 60 * 1000 // 5 minutes

  set<T>(key: string, data: T, expiry?: number): void {
    const cacheEntry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      expiry: expiry || this.defaultExpiry
    }
    this.cache.set(key, cacheEntry)
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key)
    
    if (!entry) {
      return null
    }

    const now = Date.now()
    const isExpired = now - entry.timestamp > entry.expiry

    if (isExpired) {
      this.cache.delete(key)
      return null
    }

    return entry.data as T
  }

  has(key: string): boolean {
    const entry = this.cache.get(key)
    if (!entry) return false

    const now = Date.now()
    const isExpired = now - entry.timestamp > entry.expiry

    if (isExpired) {
      this.cache.delete(key)
      return false
    }

    return true
  }

  clear(): void {
    this.cache.clear()
  }

  size(): number {
    return this.cache.size
  }
}

export const apiCache = new Cache()