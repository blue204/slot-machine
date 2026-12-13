const credits = new Intl.NumberFormat('en-US')

const jackpotCredits = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const formatCredits = (amount: number) => credits.format(amount)

export const formatJackpot = (amount: number) => jackpotCredits.format(amount)
