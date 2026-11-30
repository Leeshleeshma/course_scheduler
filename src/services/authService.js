const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:52141'
const SESSION_TOKEN_KEY = 'schedulespark.session'
const SESSION_USER_KEY = 'schedulespark.user'

export function getSessionToken() {
  return localStorage.getItem(SESSION_TOKEN_KEY)
}

export function getSessionUser() {
  try {
    const serializedUser = localStorage.getItem(SESSION_USER_KEY)
    return serializedUser ? JSON.parse(serializedUser) : null
  } catch {
    localStorage.removeItem(SESSION_USER_KEY)
    return null
  }
}

export function saveSession(session) {
  localStorage.setItem(SESSION_TOKEN_KEY, session.accessToken)

  if (session.user) {
    localStorage.setItem(SESSION_USER_KEY, JSON.stringify(session.user))
  } else {
    localStorage.removeItem(SESSION_USER_KEY)
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_TOKEN_KEY)
  localStorage.removeItem(SESSION_USER_KEY)
}

export async function loginWithGoogle(credential) {
  const response = await fetch(`${API_BASE_URL}/api/auth/google`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ credential }),
  })

  const session = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(session.message || 'Google sign-in could not be completed.')
  }

  saveSession(session)
  return session
}

export async function logout() {
  const token = getSessionToken()

  try {
    if (token) {
      await fetch(`${API_BASE_URL}/api/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
    }
  } finally {
    clearSession()
  }
}
