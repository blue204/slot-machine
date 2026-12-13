import { HttpResponse, http } from 'msw'
import { apiPaths } from '../contract/api'
import type { Balance } from '../contract/balance'
import type { Machine } from '../contract/machine'
import type { GameService } from './gameService'

export function createHandlers(game: GameService) {
  return [
    http.get(apiPaths.machine, () => HttpResponse.json<Machine>(game.getMachine())),
    http.get(apiPaths.balance, () => HttpResponse.json<Balance>(game.getBalance())),
  ]
}
