import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE } from '../contract/api'
import { WalletSchema } from '../contract/wallet'

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: new URL(API_BASE, window.location.origin).href }),
  endpoints: (build) => ({
    getWallet: build.query({
      query: () => 'wallet',
      responseSchema: WalletSchema,
    }),
  }),
})

export const { useGetWalletQuery } = api
