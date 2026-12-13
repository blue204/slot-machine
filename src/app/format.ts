const credits = new Intl.NumberFormat('en-US')

export const formatCredits = (amount: number) => credits.format(amount)
