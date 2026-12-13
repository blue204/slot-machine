export const API_BASE = `${import.meta.env.BASE_URL}api`

export const apiPaths = {
  machine: `${API_BASE}/machine`,
  balance: `${API_BASE}/balance`,
} as const
