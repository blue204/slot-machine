export type SoundEffect = 'reel-stop' | 'win' | 'jackpot'

export type Sound = {
  unlock(): void
  startTicking(): void
  stopTicking(): void
  play(effect: SoundEffect): void
}
