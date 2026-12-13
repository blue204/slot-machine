import type { Stops } from '../contract/machine'

export type RandomSource = {
  nextStops(stripLengths: Stops): Stops
}

function uniformBelow(limit: number) {
  const range = 2 ** 32
  const unbiased = range - (range % limit)
  const value = new Uint32Array(1)
  do {
    crypto.getRandomValues(value)
  } while (value[0]! >= unbiased)
  return value[0]! % limit
}

export const cryptoRandom: RandomSource = {
  nextStops: ([left, middle, right]) => [
    uniformBelow(left),
    uniformBelow(middle),
    uniformBelow(right),
  ],
}
