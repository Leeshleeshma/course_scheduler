import { useEffect, useRef, useState } from 'react'
import { loginWithGoogle } from '../services/authService.js'
import './LoginPage.css'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

export default function LoginPage({ onAuthenticated }) {
  const buttonHost = useRef(null)
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let active = true
    const mountGoogleButton = () => {
      if (!active || !window.google?.accounts?.id || !buttonHost.current) return false
      if (!GOOGLE_CLIENT_ID) { setStatus('Google sign-in is not configured. Set VITE_GOOGLE_CLIENT_ID.'); return true }
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async ({ credential }) => {
          setLoading(true); setStatus('Verifying your Google account…')
          try { const session = await loginWithGoogle(credential); onAuthenticated(session) }
          catch (error) { setStatus(error.message || 'Sign-in failed. Please try again.') }
          finally { setLoading(false) }
        },
      })
      window.google.accounts.id.renderButton(buttonHost.current, { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'continue_with', width: 320, logo_alignment: 'left' })
      return true
    }
    if (mountGoogleButton()) return () => { active = false }
    const interval = window.setInterval(() => { if (mountGoogleButton()) window.clearInterval(interval) }, 150)
    const timeout = window.setTimeout(() => { window.clearInterval(interval); if (active && !window.google) setStatus('Google sign-in could not load. Check your connection and retry.') }, 10000)
    return () => { active = false; window.clearInterval(interval); window.clearTimeout(timeout) }
  }, [onAuthenticated])

  return <main className="login-page" aria-labelledby="login-title">
    <section className="login-card">
      <img className="login-logo" src="/schedulespark-logo.svg" alt="ScheduleSpark" />
      <p className="login-eyebrow">ACADEMIC SCHEDULING WORKSPACE</p>
      <h1 id="login-title">Welcome to ScheduleSpark</h1>
      <p className="login-copy">Sign in to plan courses, build schedules, and review conflicts.</p>
      <div className={`google-login-button${loading ? ' is-loading' : ''}`} ref={buttonHost} aria-label="Continue with Google" />
      {loading && <span className="login-spinner" role="status">Verifying your account…</span>}
      <p className="login-status" role="status" aria-live="polite">{status}</p>
    </section>
  </main>
}
