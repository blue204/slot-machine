import { HttpResponse, http } from 'msw'
import { apiPaths } from '../contract/api'
import type { Balance } from '../contract/balance'
import type { Machine } from '../contract/machine'
import { SpinRequestSchema, type SpinResult } from '../contract/spin'
import { type GameService, SpinRejected, TopUpRejected } from './gameService'

export function createHandlers(game: GameService) {
  return [
    http.get(apiPaths.machine, () => HttpResponse.json<Machine>(game.getMachine())),
    http.get(apiPaths.balance, () => HttpResponse.json<Balance>(game.getBalance())),
    http.post(apiPaths.topUp, () => {
      try {
        return HttpResponse.json<Balance>(game.topUp())
      } catch (error) {
        if (error instanceof TopUpRejected) {
          return HttpResponse.json({ error: error.message }, { status: 422 })
        }
        throw error
      }
    }),
    http.post(apiPaths.spins, async ({ request }) => {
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
  ]
}
