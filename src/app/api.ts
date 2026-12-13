import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE } from '../contract/api'
import { MachineSchema } from '../contract/machine'
import { WalletSchema } from '../contract/wallet'

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: new URL(API_BASE, window.location.origin).href }),
  endpoints: (build) => ({
    getMachine: build.query({
      query: () => 'machine',
      responseSchema: MachineSchema,
    }),
    getWallet: build.query({
      query: () => 'wallet',
      responseSchema: WalletSchema,
    }),
  }),
})

export const { useGetMachineQuery, useGetWalletQuery } = api
