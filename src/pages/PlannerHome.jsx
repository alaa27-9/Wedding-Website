import { signOut } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { clearUserSession, getSavedUser } from '../authStorage.js'
import { auth } from '../firebase.js'

function PlannerHome() {
  const navigate = useNavigate()
  const user = getSavedUser()

  async function handleLogout() {
    if (auth) {
      await signOut(auth)
    }

    clearUserSession()
    navigate('/login', { replace: true })
  }

  return (
    <main className="min-h-screen bg-[#fffdf9] px-6 py-16 text-[#343034]">
      <section className="mx-auto max-w-2xl border border-[#eee5e2] bg-white p-8 text-center md:p-12">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#8b5868]">
          YOUR PLANNING SPACE
        </p>
        <h1 className="mt-4 font-serif text-4xl">You’re logged in</h1>
        <p className="mt-4 text-[#777073]">
          {user?.email || 'Welcome back.'} <a href="/dashboard" className="underline">Open your dashboard</a>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="/"
            className="border border-[#343034] px-5 py-3 text-sm transition hover:bg-[#f7e9ec]"
          >
            Back to home
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="bg-[#343034] px-5 py-3 text-sm text-white transition hover:bg-[#8b5868]"
          >
            Log out
          </button>
        </div>
      </section>
    </main>
  )
}

export default PlannerHome
