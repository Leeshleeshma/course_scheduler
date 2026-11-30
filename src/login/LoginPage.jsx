import { useEffect, useRef, useState } from 'react'
import { loginWithGoogle } from '../services/authService.js'
import './LoginPage.css'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''
const GOOGLE_BUTTON_OPTIONS = {
  theme: 'filled_blue',
  size: 'large',
  shape: 'pill',
  text: 'continue_with',
  width: 320,
  logo_alignment: 'left',
}
const GOOGLE_LOAD_TIMEOUT_MS = 10_000
const GOOGLE_POLL_INTERVAL_MS = 150

function getSignInErrorMessage(error) {
  return error instanceof Error && error.message
    ? error.message
    : 'Sign-in failed. Please try again.'
}

export default function LoginPage({ onAuthenticated }) {
  const buttonHostRef = useRef(null)
  const [status, setStatus] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    let isMounted = true
    let pollIntervalId
    let loadTimeoutId

    async function handleGoogleCredential({ credential }) {
      setIsLoading(true)
      setStatus('Verifying your Google account…')

      try {
        const session = await loginWithGoogle(credential)
        if (isMounted) onAuthenticated(session)
      } catch (error) {
        if (isMounted) setStatus(getSignInErrorMessage(error))
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    function mountGoogleButton() {
      const buttonHost = buttonHostRef.current
      const googleIdentity = window.google?.accounts?.id

      if (!isMounted || !buttonHost || !googleIdentity) return false

      if (!GOOGLE_CLIENT_ID) {
        setStatus('Google sign-in is not configured. Set VITE_GOOGLE_CLIENT_ID.')
        return true
      }

      buttonHost.replaceChildren()
      googleIdentity.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleCredential,
      })
      googleIdentity.renderButton(buttonHost, GOOGLE_BUTTON_OPTIONS)
      return true
    }

    if (!mountGoogleButton()) {
      pollIntervalId = window.setInterval(() => {
        if (mountGoogleButton()) window.clearInterval(pollIntervalId)
      }, GOOGLE_POLL_INTERVAL_MS)

      loadTimeoutId = window.setTimeout(() => {
        window.clearInterval(pollIntervalId)
        if (isMounted && !window.google) {
          setStatus('Google sign-in could not load. Check your connection and retry.')
        }
      }, GOOGLE_LOAD_TIMEOUT_MS)
    }

    return () => {
      isMounted = false
      window.clearInterval(pollIntervalId)
      window.clearTimeout(loadTimeoutId)
      buttonHostRef.current?.replaceChildren()
    }
  }, [onAuthenticated])

  return (
    <main className="login-page" aria-labelledby="login-title">
      <div className="login-shell">
        <section className="login-story" aria-label="ScheduleSpark overview">
          <div className="login-brand-lockup">
            <img
              className="login-ualbany-logo"
              src="https://www.albany.edu/sites/default/files/UAlbany_Minerva_Informal_Left_PurpleBlack.png"
              alt="University at Albany"
            />
            <span className="login-brand-divider" aria-hidden="true" />
            <img
              className="login-schedulespark-logo"
              src="/schedulespark-logo.svg"
              alt="ScheduleSpark"
            />
          </div>

          <p className="login-eyebrow">UNIVERSITY AT ALBANY</p>
          <h2>
            Plan with
            <br />
            <em>purpose.</em>
          </h2>
          <p className="login-story-copy">
            Bring courses, people, and spaces together in a schedule that works for everyone.
          </p>
          <div className="login-story-note">
            <span aria-hidden="true">✦</span>
            <span>One calm place to plan the semester ahead.</span>
          </div>
        </section>

        <section className="login-card" aria-labelledby="login-title">
          <div className="login-card-mark" aria-hidden="true">S</div>
          <p className="login-eyebrow">YOUR WORKSPACE AWAITS</p>
          <h1 id="login-title">Sign in to continue</h1>
          <p className="login-copy">
            Use your Google account to access your ScheduleSpark workspace.
          </p>
          <div
            className={`google-login-button${isLoading ? ' is-loading' : ''}`}
            ref={buttonHostRef}
            aria-label="Continue with Google"
          />
          {isLoading && (
            <span className="login-spinner" role="status">
              Verifying your account…
            </span>
          )}
          <p className="login-status" role="status" aria-live="polite">
            {status}
          </p>
          <p className="login-secure">
            <span aria-hidden="true">●</span> Secure sign-in with Google
          </p>
        </section>
      </div>

      <p className="login-footer">
        ScheduleSpark <span>·</span> Academic planning, in sync.
      </p>
    </main>
  )
}
