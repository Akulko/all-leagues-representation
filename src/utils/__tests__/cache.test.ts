import { describe, it, expect, beforeEach, vi } from 'vitest'
import { apiCache } from '../cache'

describe('Cache Utils', () => {
  beforeEach(() => {
    apiCache.clear()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should store and retrieve data', () => {
    const testData = { name: 'test league', id: '123' }
    apiCache.set('test-key', testData)
    
    const retrieved = apiCache.get('test-key')
    expect(retrieved).toEqual(testData)
  })

  it('should return null for non-existent keys', () => {
    const result = apiCache.get('non-existent')
    expect(result).toBeNull()
  })

  it('should respect expiry time', () => {
    const testData = { name: 'test league' }
    apiCache.set('test-key', testData, 1000) // 1 second expiry
    
    expect(apiCache.get('test-key')).toEqual(testData)
    
    // Fast forward time past expiry
    vi.advanceTimersByTime(1100)
    
    expect(apiCache.get('test-key')).toBeNull()
  })

  it('should check if key exists', () => {
    apiCache.set('test-key', { data: 'test' })
    
    expect(apiCache.has('test-key')).toBe(true)
    expect(apiCache.has('non-existent')).toBe(false)
  })

  it('should clear all data', () => {
    apiCache.set('key1', { data: 'test1' })
    apiCache.set('key2', { data: 'test2' })
    
    expect(apiCache.size()).toBe(2)
    
    apiCache.clear()
    
    expect(apiCache.size()).toBe(0)
    expect(apiCache.get('key1')).toBeNull()
    expect(apiCache.get('key2')).toBeNull()
  })

  it('should handle expired entries when checking existence', () => {
    apiCache.set('test-key', { data: 'test' }, 1000)
    
    expect(apiCache.has('test-key')).toBe(true)
    
    vi.advanceTimersByTime(1100)
    
    expect(apiCache.has('test-key')).toBe(false)
  })
})