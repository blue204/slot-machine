const credits = new Intl.NumberFormat('en-US')

const jackpotCredits = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const formatCredits = (amount: number) => credits.format(amount)

export const formatJackpot = (amount: number) => jackpotCredits.format(amount)

export const formatNet = (net: number) =>
  net < 0 ? `−${credits.format(-net)}` : net > 0 ? `+${credits.format(net)}` : '0'

const twoDigits = (n: number) => String(n).padStart(2, '0')

export const formatDuration = (ms: number) => {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor(totalSeconds / 60) % 60
  const seconds = totalSeconds % 60
  return hours > 0
    ? `${hours}:${twoDigits(minutes)}:${twoDigits(seconds)}`
    : `${minutes}:${twoDigits(seconds)}`
}
