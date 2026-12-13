export const JACKPOT_SEED = 10_000

export const JACKPOT_CONTRIBUTION = 0.01

export const toCents = (credits: number) => Math.round(credits * 100) / 100

export const feedJackpot = (jackpot: number, bet: number) =>
  toCents(jackpot + bet * JACKPOT_CONTRIBUTION)
