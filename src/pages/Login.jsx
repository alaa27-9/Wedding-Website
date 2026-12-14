import { useState } from 'react'
import {
  browserLocalPersistence,
  browserSessionPersistence,
  setPersistence,
  signInWithEmailAndPassword,
} from 'firebase/auth'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import weddingImage from '../assets/weddings/hero.jpg'
import { hasSavedSession, saveUserSession } from '../authStorage.js'
import { auth, firebaseConfigured } from '../firebase.js'

function getLoginError(errorCode) {
  if (errorCode === 'auth/invalid-credential') {
    return 'The email or password is incorrect.'
  }
  if (errorCode === 'auth/too-many-requests') {
    return 'Too many attempts. Please try again in a little while.'
  }
  if (errorCode === 'auth/network-request-failed') {
    return 'Check your internet connection and try again.'
  }
  return 'We could not log you in. Please try again.'
}

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (hasSavedSession()) {
    return <Navigate to="/planner" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!firebaseConfigured || !auth) {
      setError('Firebase is not set up yet. Add your project settings first.')
      return
    }

    setIsSubmitting(true)

    try {
      const persistence = rememberMe
        ? browserLocalPersistence
        : browserSessionPersistence
      await setPersistence(auth, persistence)

      const response = await signInWithEmailAndPassword(auth, email, password)
      const token = await response.user.getIdToken()
      saveUserSession(response.user, token, rememberMe)
      navigate(location.state?.from || '/planner', { replace: true })
    } catch (loginError) {
      setError(getLoginError(loginError.code))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#fffdf9] text-[#343034]">
      <header className="border-b border-[#eee5e2] bg-[#fffdf9]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="font-serif text-2xl text-[#8b5868]">
            Perfect
          </a>
          <a href="/" className="text-sm hover:text-[#8b5868]">
            Back to home
          </a>
        </div>
      </header>

      <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-2 lg:gap-16">
        <section className="relative hidden min-h-[620px] overflow-hidden rounded-3xl lg:block">
          <img
            src={weddingImage}
            alt="Flowers at a wedding celebration"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#241c20]/50" />
          <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#f1dce0]">
              YOUR DAY, YOUR WAY
            </p>
            <h1 className="mt-5 max-w-lg font-serif text-5xl leading-tight">
              Welcome back to your wedding plans.
            </h1>
            <p className="mt-5 max-w-md leading-7 text-white/85">
              Sign in to keep your checklist, guests, and budget all in one place.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-md py-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#8b5868]">
            WELCOME BACK
          </p>
          <h2 className="mt-3 font-serif text-4xl">Log in to Perfect</h2>
          <p className="mt-3 leading-6 text-[#777073]">
            Pick up where you left off and keep planning your special day.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder="you@example.com"
                className="w-full border border-[#e8ddda] bg-white px-4 py-3 outline-none transition focus:border-[#8b5868] focus:ring-2 focus:ring-[#8b5868]/20"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="password" className="text-sm">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  className="text-xs text-[#8b5868] hover:underline"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="Enter your password"
                className="w-full border border-[#e8ddda] bg-white px-4 py-3 outline-none transition focus:border-[#8b5868] focus:ring-2 focus:ring-[#8b5868]/20"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-[#655e60]">
              <input
                type="checkbox"
                name="remember"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-4 w-4 accent-[#8b5868]"
              />
              Remember me
            </label>

            {error && (
              <p role="alert" className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#343034] px-5 py-3.5 text-sm text-white transition hover:bg-[#8b5868] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b5868] disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? 'Logging in…' : 'Log in'}
            </button>
          </form>

          {!firebaseConfigured && (
            <p className="mt-4 text-xs leading-5 text-[#777073]">
              The login screen is ready. Connect the Firebase project settings to enable sign in.
            </p>
          )}

          <p className="mt-7 text-center text-sm text-[#777073]">
            Need an account? We’ll add the sign-up page next.
          </p>
        </section>
      </div>
    </main>
  )
}

export default Login
