export type Network = {
  latencyMs(request: Request): number
  fails(request: Request): boolean
}

const MIN_LATENCY_MS = 150
const MAX_LATENCY_MS = 400

export const simulatedNetwork = ({ failureRate }: { failureRate: number }): Network => ({
  latencyMs: () => MIN_LATENCY_MS + Math.random() * (MAX_LATENCY_MS - MIN_LATENCY_MS),
  fails: () => Math.random() < failureRate,
})
