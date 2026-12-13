export const API_BASE = `${import.meta.env.BASE_URL}api`

export const apiPaths = {
  machine: `${API_BASE}/machine`,
  balance: `${API_BASE}/balance`,
  topUp: `${API_BASE}/balance/top-up`,
  spins: `${API_BASE}/spins`,
  reset: `${API_BASE}/reset`,
} as const
