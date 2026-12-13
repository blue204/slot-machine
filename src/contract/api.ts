export const API_BASE = `${import.meta.env.BASE_URL}api`

export const apiPaths = {
  machine: `${API_BASE}/machine`,
  wallet: `${API_BASE}/wallet`,
} as const
