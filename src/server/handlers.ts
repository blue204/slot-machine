import { HttpResponse, type HttpResponseResolver, type JsonBodyType, delay, http } from 'msw'
import { apiPaths } from '../contract/api'
import type { Balance } from '../contract/balance'
import type { Machine } from '../contract/machine'
import type { ResetResult } from '../contract/reset'
import { SpinRequestSchema } from '../contract/spin'
import { type GameService, RequestRejected } from './gameService'
import type { Network } from './network'

function respondWith(play: () => JsonBodyType) {
  try {
    return HttpResponse.json(play())
  } catch (error) {
    if (error instanceof RequestRejected) {
      return HttpResponse.json({ error: error.message }, { status: 422 })
    }
    throw error
  }
}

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
      overNetwork(() => respondWith(() => game.topUp())),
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
        return respondWith(() => game.spin(body.data.bet))
      }),
    ),
  ]
}
