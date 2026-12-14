import { useState } from 'react'
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  setPersistence,
  updateProfile,
} from 'firebase/auth'
import { Navigate, useNavigate } from 'react-router-dom'
import weddingImage from '../assets/weddings/hero.jpg'
import { hasSavedSession, saveUserSession } from '../authStorage.js'
import { auth, firebaseConfigured } from '../firebase.js'

function getSignupError(errorCode) {
  if (errorCode === 'auth/email-already-in-use') {
    return 'An account with this email already exists. Try logging in instead.'
  }
  if (errorCode === 'auth/weak-password') {
    return 'Please choose a password with at least 6 characters.'
  }
  if (errorCode === 'auth/invalid-email') {
    return 'Enter a valid email address.'
  }
  if (errorCode === 'auth/network-request-failed') {
    return 'Check your internet connection and try again.'
  }
  return 'We could not create your account. Please try again.'
}

function Signup() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (hasSavedSession()) {
    return <Navigate to="/planner" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('The passwords do not match.')
      return
    }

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

      const response = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(response.user, { displayName: name.trim() })
      const token = await response.user.getIdToken()
      saveUserSession(response.user, token, rememberMe)
      navigate('/planner', { replace: true })
    } catch (signupError) {
      setError(getSignupError(signupError.code))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf9] text-[#343034]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <a href="/" className="font-serif text-2xl text-[#8b5868] md:text-3xl">
          Perfect
        </a>
        <a href="/" className="text-sm text-[#655e60] transition hover:text-[#8b5868]">
          Back to home
        </a>
      </div>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 pb-8 md:px-8 lg:min-h-[calc(100vh-88px)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <section className="relative isolate min-h-[260px] overflow-hidden rounded-xl md:min-h-[330px] lg:min-h-[660px]">
          <img
            src={weddingImage}
            alt="Flowers at a wedding celebration"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-[#241c20]/45" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white md:p-10 lg:p-14">
            <p className="text-[10px] font-semibold tracking-[0.28em] text-[#f1dce0] md:text-xs">
              YOUR DAY, YOUR WAY
            </p>
            <h1 className="mt-3 max-w-xl font-serif text-3xl leading-[1.08] md:mt-5 md:text-5xl lg:text-6xl">
              Plan Your Dream Wedding <span className="block italic text-[#f1cbd3]">With Ease</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/90 md:mt-5 md:text-base md:leading-7">
              Keep your wedding plans together in one lovely place.
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center rounded-xl border border-[#eee5e2] bg-[#fffdf9] px-5 py-9 md:px-10 md:py-12 lg:px-12">
          <div className="w-full max-w-md">
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Create your account
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#777073] md:text-base">
              Start organizing the details of your special day.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#4a4144]">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-[#e8ddda] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#b5aaab] focus:border-[#b77d8d] focus:ring-4 focus:ring-[#b77d8d]/10"
                />
              </div>

              <div>
                <label htmlFor="signup-email" className="mb-2 block text-sm font-medium text-[#4a4144]">
                  Email address
                </label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#e8ddda] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#b5aaab] focus:border-[#b77d8d] focus:ring-4 focus:ring-[#b77d8d]/10"
                />
              </div>

              <div>
                <label htmlFor="signup-password" className="mb-2 block text-sm font-medium text-[#4a4144]">
                  Password
                </label>
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={6}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  placeholder="At least 6 characters"
                  className="w-full rounded-lg border border-[#e8ddda] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#b5aaab] focus:border-[#b77d8d] focus:ring-4 focus:ring-[#b77d8d]/10"
                />
              </div>

              <div>
                <label htmlFor="confirm-password" className="mb-2 block text-sm font-medium text-[#4a4144]">
                  Confirm password
                </label>
                <input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                  placeholder="Enter your password again"
                  className="w-full rounded-lg border border-[#e8ddda] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#b5aaab] focus:border-[#b77d8d] focus:ring-4 focus:ring-[#b77d8d]/10"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 py-1 text-sm text-[#655e60]">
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
                <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-[#343034] px-5 py-4 text-sm font-medium tracking-wide text-white transition hover:bg-[#8b5868] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b5868] disabled:cursor-wait disabled:opacity-60"
              >
                {isSubmitting ? 'Creating account…' : 'Sign up'}
              </button>
            </form>

            <p className="mt-6 border-t border-[#eee5e2] pt-5 text-center text-sm text-[#777073]">
              Already have an account?{' '}
              <a href="/login" className="font-medium text-[#8b5868] hover:underline">
                Log in
              </a>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Signup
