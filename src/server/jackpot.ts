export const JACKPOT_SEED = 10_000

export const JACKPOT_CONTRIBUTION = 0.01

export const feedJackpot = (jackpot: number, bet: number) =>
  Math.round((jackpot + bet * JACKPOT_CONTRIBUTION) * 100) / 100
