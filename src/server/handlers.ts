import { HttpResponse, http } from 'msw'
import { apiPaths } from '../contract/api'
import type { Machine } from '../contract/machine'
import type { Wallet } from '../contract/wallet'
import type { GameService } from './gameService'

export function createHandlers(game: GameService) {
  return [
    http.get(apiPaths.machine, () => HttpResponse.json<Machine>(game.getMachine())),
    http.get(apiPaths.wallet, () => HttpResponse.json<Wallet>(game.getWallet())),
  ]
}
