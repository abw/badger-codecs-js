import { test, expect } from 'vitest'

// Adapter for running test written for Ava using Vitest.
// NOTE: this only supports the subset of Ava functions that I'm using.
const t = {
  is: (input: unknown, expected: unknown) =>
    expect(input).toBe(expected),
  deepEqual: (input: unknown, expected: unknown) =>
    expect(input).toStrictEqual(expected),
  true: (input: unknown) =>
    expect(input).toBe(true),
  false: (input: unknown) =>
    expect(input).toBe(false),
  truthy: (input: unknown) =>
    expect(Boolean(input)).toBe(true),
  falsy: (input: unknown) =>
    expect(Boolean(input)).toBe(false),
  throws: (fn: () => unknown, expected: { message?: string } = {}) => {
    try {
      fn()
    }
    catch (e) {
      if (expected.message) {
        expect((e as Error).message).toBe(expected.message)
      }
      return e
    }
  }
}

export type AvaAssertions = typeof t

const AvaVitest = (name: string, fn: (t: AvaAssertions) => unknown) =>
  test(name, () => { fn(t) })

export default AvaVitest
