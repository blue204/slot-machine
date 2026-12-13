import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE } from '../contract/api'
import { BalanceSchema } from '../contract/balance'
import { MachineSchema } from '../contract/machine'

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
  }),
})

export const { useGetMachineQuery, useGetBalanceQuery } = api
