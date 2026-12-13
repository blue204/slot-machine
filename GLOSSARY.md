# Lucky Reels

A single-player, three-reel casino slot machine played for play-money credits.

## The machine

**Reel**:
One of the three vertical columns of the machine, showing three rows of symbols at rest.
_Avoid_: Column, wheel, drum

**Reel strip**:
The fixed, looping sequence of symbols printed around a reel; how often a symbol appears on it sets how likely it is to land.
_Avoid_: Reel set, symbol list

**Stop**:
One position on a reel strip where the reel can come to rest.
_Avoid_: Index, slot, cell

**Resting stops**:
The stop each reel shows between spins, which is where the last spin landed; a new player starts at the first stop of each reel strip.
_Avoid_: Initial position, idle state, current stops

**Payline**:
The middle row across the three reels, the only line that is evaluated for wins.
_Avoid_: Win line, middle line (in code), row

**Symbol**:
One of the pictures that can appear on a reel strip, always named in the singular (Cherry, Lucky 7, Triple BAR).
_Avoid_: Icon, tile, fruit

**Filler symbol**:
A symbol that sits on the reel strips but appears in no combination; currently only Lemon.
_Avoid_: Blank, dead symbol

## Money

**Credits**:
The play-money unit of the game; balances and bets are whole credits.
_Avoid_: Coins, chips, money, dollars

**Balance**:
The credits the player currently holds.
_Avoid_: Wallet, bankroll, funds

**Bet**:
The credits staked on one spin, always a step of the bet ladder.
_Avoid_: Wager, stake

**Bet ladder**:
The fixed list of allowed bets: 1, 2, 5, 10, 25, 50, 100.
_Avoid_: Bet levels, denominations

**Max bet**:
The top step of the bet ladder, the only bet at which the progressive jackpot can be won.

**Top up**:
A free grant of 1,000 credits offered when the balance is below the smallest bet.
_Avoid_: Refill, deposit, buy credits

## Winning

**Spin**:
One play of the machine: a bet is taken, each reel lands on a stop, and the payline is evaluated.
_Avoid_: Round, pull, game

**Paytable**:
The list of combinations and their multipliers.
_Avoid_: Payout table, prize list

**Combination**:
A paytable entry describing which symbols on the payline pay, such as "3 × Bell" or "any 2 Cherry".
_Avoid_: Combo, pattern, line hit

**Multiplier**:
How many times the bet a combination pays.
_Avoid_: Odds, factor

**Win**:
The credits paid for a spin, equal to the combination's multiplier times the bet, or the jackpot amount; zero when nothing matches.
_Avoid_: Payout, prize, return

**Net**:
Win minus bet, for one spin or summed over a session; negative when the player is down.
_Avoid_: Profit, result, P&L

**Progressive jackpot**:
A growing pot, fed by 1% of every bet, paid instead of the normal win for 3 × Lucky 7 at max bet and then reset to its seed of 10,000 credits.
_Avoid_: Jackpot pool, mega prize

**RTP**:
Return to player: the share of all bets the machine pays back over the long run, targeted at about 95%.
_Avoid_: Payout rate, house edge (its complement)

## Play modes

**Session**:
One visit to the page, from load to close, over which spins, totals and last spins are tracked.
_Avoid_: Game, visit, run

**Autoplay**:
A run of a chosen number of consecutive spins at the current bet, stopping early on low balance, a jackpot, or the player's request.
_Avoid_: Auto-spin, auto

**Turbo**:
A mode that shortens the spin animation without changing outcomes.
_Avoid_: Fast mode, quick spin
