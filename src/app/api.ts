import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE } from '../contract/api'
import { BalanceSchema } from '../contract/balance'
import { MachineSchema } from '../contract/machine'
import { ResetResultSchema } from '../contract/reset'
import { type SpinRequest, SpinResultSchema } from '../contract/spin'

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: new URL(API_BASE, window.location.origin).href }),
  endpoints: (build) => ({
    getMachine: build.query({
      query: () => 'machine',
      responseSchema: MachineSchema,
    }),
    getBalance: build.query({
      query: () => 'balance',
      responseSchema: BalanceSchema,
    }),
    topUp: build.mutation({
      query: () => ({ url: 'balance/top-up', method: 'POST' }),
      responseSchema: BalanceSchema,
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: undefined }))
        if (data) dispatch(api.util.updateQueryData('getBalance', undefined, () => data))
      },
    }),
    reset: build.mutation({
      query: () => ({ url: 'reset', method: 'POST' }),
      responseSchema: ResetResultSchema,
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: undefined }))
        if (!data) return
        dispatch(
          api.util.updateQueryData('getBalance', undefined, () => ({ balance: data.balance })),
        )
        dispatch(
          api.util.updateQueryData('getMachine', undefined, (draft) => {
            draft.jackpot = data.jackpot
          }),
        )
      },
    }),
    spin: build.mutation({
      query: (request: SpinRequest) => ({ url: 'spins', method: 'POST', body: request }),
      responseSchema: SpinResultSchema,
      async onQueryStarted({ bet }, { dispatch, queryFulfilled }) {
        const takeBet = dispatch(
          api.util.updateQueryData('getBalance', undefined, (draft) => {
            draft.balance -= bet
          }),
        )
        try {
          await queryFulfilled
        } catch {
          takeBet.undo()
        }
      },
    }),
  }),
})

export const {
  useGetMachineQuery,
  useGetBalanceQuery,
  useTopUpMutation,
  useResetMutation,
  useSpinMutation,
} = api

export const useLastSpin = () => useSpinMutation({ fixedCacheKey: 'spin' })
