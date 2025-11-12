import { describe, it, expect } from 'vitest'
import { fvCompound, fvSimple } from './finance.js'

describe('finance math', () => {
  it('compound matches known example (arrange/act/assert)', () => {
    const inputs = { principal: 1000, monthly: 100, annualRate: 12, years: 1 }
    const fv = fvCompound(inputs)
    expect(Math.round(fv)).toBeGreaterThan(2300)
    expect(Math.round(fv)).toBeLessThan(2380)
  })

  it('simple vs compound: compound should be >= simple for positive rate', () => {
    const a = { principal: 1000, monthly: 100, annualRate: 10, years: 5 }
    expect(fvCompound(a)).toBeGreaterThanOrEqual(fvSimple(a))
  })

  it('0% APR reduces to pure contributions + principal', () => {
    const a = { principal: 500, monthly: 200, annualRate: 0, years: 2 }
    expect(Math.round(fvCompound(a))).toEqual(500 + 200 * 24)
  })
})
