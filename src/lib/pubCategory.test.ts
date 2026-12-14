import { describe, expect, it } from 'vitest'
import type { Publication } from '../data/types'
import { matchesCategory, parsePubCategory } from './pubCategory'

const base = { type: 'journal', indexing: [] } as unknown as Publication
const make = (o: Partial<Publication>): Publication => ({ ...base, ...o })

describe('논문 분류 탭', () => {
  it('SSCI·SCIE는 SCOPUS 탭과 겹치지 않는다', () => {
    const p = make({ indexing: ['SSCI', 'SCOPUS'] })
    expect(matchesCategory(p, 'ssci')).toBe(true)
    expect(matchesCategory(p, 'scopus')).toBe(false)
  })
  it('SCOPUS만 있으면 SCOPUS 탭, KCI만 있으면 KCI 탭', () => {
    expect(matchesCategory(make({ indexing: ['SCOPUS'] }), 'scopus')).toBe(true)
    expect(matchesCategory(make({ indexing: ['KCI'] }), 'kci')).toBe(true)
  })
  it('저서와 학위논문은 한 탭에 모인다', () => {
    expect(matchesCategory(make({ type: 'book' }), 'thesis')).toBe(true)
    expect(matchesCategory(make({ type: 'thesis' }), 'thesis')).toBe(true)
    expect(matchesCategory(make({ type: 'book', indexing: ['KCI'] }), 'kci')).toBe(false)
  })
  it('알 수 없는 값은 기본 탭(ssci)으로', () => {
    expect(parsePubCategory('x')).toBe('ssci')
    expect(parsePubCategory('kci')).toBe('kci')
  })
})
