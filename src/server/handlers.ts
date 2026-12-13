import { HttpResponse, type HttpResponseResolver, delay, http } from 'msw'
import { apiPaths } from '../contract/api'
import type { Balance } from '../contract/balance'
import type { Machine } from '../contract/machine'
import type { ResetResult } from '../contract/reset'
import { SpinRequestSchema, type SpinResult } from '../contract/spin'
import { type GameService, SpinRejected, TopUpRejected } from './gameService'
import type { Network } from './network'

export function createHandlers(game: GameService, network: Network) {
  const overNetwork =
    (resolver: HttpResponseResolver): HttpResponseResolver =>
    async (info) => {
      await delay(network.latencyMs(info.request))
      if (network.fails(info.request)) return HttpResponse.error()
      return resolver(info)
    }

  return [
    http.get(
      apiPaths.machine,
      overNetwork(() => HttpResponse.json<Machine>(game.getMachine())),
    ),
    http.get(
      apiPaths.balance,
      overNetwork(() => HttpResponse.json<Balance>(game.getBalance())),
    ),
    http.post(
      apiPaths.topUp,
      overNetwork(() => {
        try {
          return HttpResponse.json<Balance>(game.topUp())
        } catch (error) {
          if (error instanceof TopUpRejected) {
            return HttpResponse.json({ error: error.message }, { status: 422 })
          }
          throw error
        }
      }),
    ),
    http.post(
      apiPaths.reset,
      overNetwork(() => HttpResponse.json<ResetResult>(game.reset())),
    ),
    http.post(
      apiPaths.spins,
      overNetwork(async ({ request }) => {
        const body = SpinRequestSchema.safeParse(await request.json())
        if (!body.success)
          return HttpResponse.json({ error: 'Invalid spin request' }, { status: 400 })
        try {
          return HttpResponse.json<SpinResult>(game.spin(body.data.bet))
        } catch (error) {
          if (error instanceof SpinRejected) {
            return HttpResponse.json({ error: error.message }, { status: 422 })
          }
          throw error
        }
      }),
    ),
  ]
}
