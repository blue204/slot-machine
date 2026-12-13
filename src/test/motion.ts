let reducedMotion = true

export function givenMotion() {
  reducedMotion = false
}

export function resetMotion() {
  reducedMotion = true
}

export const prefersReducedMotion = () => reducedMotion

export function finishingAnimation() {
  const animation = { cancel: () => {}, onfinish: null as (() => void) | null }
  setTimeout(() => animation.onfinish?.())
  return animation
}
