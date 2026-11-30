const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://localhost:52141'
const TOKEN_KEY = 'schedulespark.session'
const USER_KEY = 'schedulespark.user'

export function getSessionToken() { return localStorage.getItem(TOKEN_KEY) }
export function saveSession(session) {
  localStorage.setItem(TOKEN_KEY, session.accessToken)
  if (session.user) localStorage.setItem(USER_KEY, JSON.stringify(session.user))
}
export function getSessionUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null') }
  catch { localStorage.removeItem(USER_KEY); return null }
}
export function clearSession() { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY) }

export async function loginWithGoogle(credential) {
  const response = await fetch(`${API_BASE}/api/auth/google`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ credential }),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Google sign-in could not be completed.')
  saveSession(data)
  return data
}

export async function logout() {
  const token = getSessionToken()
  try {
    if (token) await fetch(`${API_BASE}/api/auth/logout`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } })
  } finally { clearSession() }
}
