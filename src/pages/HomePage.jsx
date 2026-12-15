import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase.js'
import { clearUserSession, getSavedUser, hasSavedSession } from '../authStorage.js'

const tools = [
  {
    number: '01',
    title: 'Wedding Checklist',
    text: 'Keep every wedding task organized, from the first idea to the big day.',
    label: 'YOUR TIMELINE',
    link: '/checklist',
  },
  {
    number: '02',
    title: 'Guest List & RSVPs',
    text: 'Bring your guests, invitations, and responses together in one place.',
    label: 'GUESTS & RSVP',
    link: '/guests-list',
  },
  {
    number: '03',
    title: 'Budget Tracker',
    text: 'See your spending clearly and keep your plans within your budget.',
    label: 'BUDGET PLANNING',
    link: '/budget-tracker',
  },
  {
    number: '04',
    title: 'Vendor Concierge',
    text: 'Explore photographers, venues, florists, and other wedding vendors.',
    label: 'CURATED VENDORS',
    link: '/vendors',
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Your Vision',
    text: 'Add your wedding date, guest estimate, style, and budget to begin.',
  },
  {
    number: '02',
    title: 'Plan Together',
    text: 'Organize your tasks and bring your wedding details together.',
  },
  {
    number: '03',
    title: 'Celebrate Confidently',
    text: 'Keep your plans nearby and enjoy the moments leading up to your day.',
  },
]

const weddings = [
  {
    place: 'Amalfi Coast',
    style: 'DESTINATION ROMANCE',
    title: 'A romantic celebration by the sea',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
  },
  {
    place: 'Provence',
    style: 'GARDEN ELEGANCE',
    title: 'An intimate garden wedding',
    image:
      'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=85',
  },
  {
    place: 'Hudson Valley',
    style: 'MODERN CELEBRATION',
    title: 'A beautiful day surrounded by flowers',
    image:
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85',
  },
]

const testimonials = [
  {
    quote:
      'Planning felt calmer when we could see our tasks and wedding details together.',
    names: 'A happy couple',
    place: 'A garden celebration',
  },
  {
    quote:
      'It helped us stay organized and enjoy the little moments along the way.',
    names: 'Another happy couple',
    place: 'A destination wedding',
  },
]

export function Header() {
  const navigate = useNavigate()
  const [signedInUser, setSignedInUser] = useState(() =>
    hasSavedSession() ? getSavedUser() : null,
  )

  async function handleLogout() {
    try {
      if (auth) await signOut(auth)
    } catch (logoutError) {
      console.error('Could not sign out from Firebase', logoutError)
    } finally {
      clearUserSession()
      setSignedInUser(null)
      navigate('/')
    }
  }

  const accountInitial = (signedInUser?.displayName || signedInUser?.email || 'U')
    .trim()
    .charAt(0)
    .toUpperCase()

  return (
    <header className="sticky top-0 z-20 border-b border-[#eee5e2] bg-[#fffdf9]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-4 sm:gap-5 sm:px-6">
        <a href="/#home" className="font-serif text-2xl text-[#8b5868]">
          Perfect
          <span className="ml-2 block font-sans text-[9px] tracking-[0.3em] text-[#777073]">
            WEDDING PLANNER
          </span>
        </a>

        <nav className="hidden min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] md:flex xl:gap-x-4 xl:text-xs">
          <a href="/#home" className="hover:text-[#8b5868]">Home</a>
          <a href="/planning-tools" className="hover:text-[#8b5868]">Planning Tools</a>
          <a href="/checklist" className="hover:text-[#8b5868]">Checklist</a>
          <a href="/inspiration" className="hover:text-[#8b5868]">Inspiration</a>
          <a href="/real-weddings" className="hover:text-[#8b5868]">Real Weddings</a>
          <a href="/wedding-shop" className="hover:text-[#8b5868]">Wedding Shop</a>
          <a href="/about-us" className="hover:text-[#8b5868]">About Us</a>
        </nav>

        <div className="flex shrink-0 items-center gap-1 whitespace-nowrap text-sm sm:gap-2">
          <a
            href="/budget-tracker?cart=1#expenses"
            aria-label="Shopping cart"
            title="Shopping cart"
            className="grid size-9 place-items-center rounded-full text-[#343034] transition hover:bg-[#f7e9ec] hover:text-[#8b5868]"
          >
            <ShoppingCart size={20} strokeWidth={1.75} />
          </a>
          {signedInUser ? (
            <>
              <a href="/dashboard"
                aria-label={`Dashboard - logged in${signedInUser.displayName ? ` as ${signedInUser.displayName}` : ''}`}
                title={signedInUser.displayName || signedInUser.email || 'Logged in'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1dce0] font-semibold text-[#8b5868]"
              >
                {accountInitial}
              </a>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-[#343034] px-3 py-2.5 text-white transition hover:bg-[#8b5868] sm:px-5"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <a href="/login" className="rounded-full px-2 py-2 sm:px-4 hover:text-[#8b5868]">
                Login
              </a>
              <a
                href="/signup"
                className="rounded-full bg-[#343034] px-3 py-2.5 text-white transition hover:bg-[#8b5868] sm:px-5"
              >
                Sign Up
              </a>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

function PlannerPreview() {
  return (
    <aside className="hidden rounded-3xl border border-white/60 bg-[#fffdf9]/95 p-6 text-[#343034] shadow-2xl backdrop-blur-sm lg:block">
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-xs tracking-[0.16em] text-[#8b5868]">
            YOUR WEDDING OVERVIEW
          </p>
          <h2 className="mt-2 font-serif text-2xl">Your day, beautifully planned</h2>
        </div>
        <span className="rounded-full bg-[#f7e9ec] px-3 py-1 text-xs text-[#8b5868]">
          142 days to go
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs text-[#777073]">BUDGET</p>
          <p className="mt-2 font-serif text-xl">$54,200</p>
          <p className="text-xs text-[#777073]">of $70,000 planned</p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs text-[#777073]">GUESTS</p>
          <p className="mt-2 font-serif text-xl">128 / 145</p>
          <p className="text-xs text-[#777073]">RSVPs received</p>
        </div>
      </div>

      <div className="mt-3 rounded-2xl bg-white p-4">
        <div className="flex justify-between text-sm">
          <span>Checklist progress</span>
          <span className="text-[#8b5868]">34 / 48 tasks</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-[#f1e8e8]">
          <div className="h-2 w-2/3 rounded-full bg-[#c58f9e]" />
        </div>
        <p className="mt-3 text-xs text-[#777073]">
          Next: review your wedding checklist
        </p>
      </div>

      <a
        href="/dashboard"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#343034] px-5 py-3 text-sm text-white hover:bg-[#8b5868]"
      >
        Open your planner <span>→</span>
      </a>
    </aside>
  )
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=85"
        alt="Wedding table with flowers"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[#241c20]/55" />

      <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div className="text-white">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#f1dce0]">
            JOIN COUPLES PLANNING WITH JOY
          </p>

          <h1 className="mt-6 max-w-2xl font-serif text-5xl leading-tight md:text-7xl">
            Plan Your Dream Wedding
            <span className="mt-2 block italic text-[#f1cbd3]">With Ease</span>
          </h1>

          <p className="mt-6 max-w-xl leading-7 text-white/90">
            Organize your guests, budget, vendors, and wedding ideas in one
            lovely place.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/signup"
              className="rounded-full bg-[#c58f9e] px-7 py-4 text-sm text-white shadow-lg transition hover:bg-[#a96f80]"
            >
              Start Planning Free <span className="ml-2">→</span>
            </a>
            <a
              href="#real-weddings"
              className="rounded-full border border-white/80 px-7 py-4 text-sm text-white transition hover:bg-white hover:text-[#343034]"
            >
              Explore Real Weddings
            </a>
          </div>
        </div>

        <PlannerPreview />
      </div>
    </section>
  )
}

function PlanningTools() {
  return (
    <section id="tools" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#8b5868]">
          THOUGHTFUL PLANNING
        </p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl">
          Everything for your{' '}
          <span className="italic text-[#b77d8d]">perfect day.</span>
        </h2>
        <p className="mt-5 leading-7 text-[#777073]">
          Helpful pages to keep your wedding plans clear, organized, and all
          together.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <article
            key={tool.number}
            className="rounded-3xl border border-[#eee5e2] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7e9ec] font-serif text-lg text-[#8b5868]">
                {tool.number}
              </span>
              <span className="text-xs tracking-[0.12em] text-[#8b5868]">
                {tool.label}
              </span>
            </div>

            <h3 className="mt-6 font-serif text-2xl">{tool.title}</h3>
            <p className="mt-3 min-h-16 text-sm leading-6 text-[#777073]">
              {tool.text}
            </p>

            <a
              href={tool.link}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#c58f9e] px-5 py-2.5 text-sm text-[#8b5868] transition hover:bg-[#c58f9e] hover:text-white"
            >
              Explore <span>→</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="bg-[#f7e9ec] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#8b5868]">
            YOUR JOURNEY
          </p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            A calmer way to plan
          </h2>
          <p className="mt-5 leading-7 text-[#655e60]">
            Start with your ideas, plan the details together, and enjoy the
            celebration you have been dreaming of.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="rounded-3xl bg-[#fffdf9] p-7">
              <span className="font-serif text-3xl italic text-[#c58f9e]">
                {step.number}
              </span>
              <h3 className="mt-5 font-serif text-2xl">{step.title}</h3>
              <p className="mt-3 leading-7 text-[#777073]">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function RealWeddings() {
  return (
    <section id="real-weddings" className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-[#8b5868]">
            EDITORIAL INSPIRATION
          </p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Real weddings, lovely ideas
          </h2>
        </div>
        <a
          href="/real-weddings"
          className="rounded-full border border-[#c58f9e] px-5 py-3 text-sm text-[#8b5868] hover:bg-[#f7e9ec]"
        >
          View all stories →
        </a>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {weddings.map((wedding) => (
          <article
            key={wedding.title}
            className="overflow-hidden rounded-3xl bg-white shadow-sm"
          >
            <img
              src={wedding.image}
              alt={wedding.title}
              className="h-64 w-full object-cover"
            />
            <div className="p-6">
              <p className="text-xs tracking-[0.18em] text-[#8b5868]">
                {wedding.style} · {wedding.place}
              </p>
              <h3 className="mt-3 font-serif text-2xl">{wedding.title}</h3>
              <a
                href="/real-weddings"
                className="mt-5 inline-flex items-center gap-2 text-sm text-[#8b5868] hover:underline"
              >
                Read story <span>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="bg-[#343034] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#f1cbd3]">
            KIND WORDS
          </p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Made for the moments that matter
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.names}
              className="rounded-3xl border border-white/15 bg-white/5 p-8"
            >
              <p className="text-xl tracking-[0.2em] text-[#e7b8c3]">★★★★★</p>
              <blockquote className="mt-5 font-serif text-2xl leading-relaxed">
                “{testimonial.quote}”
              </blockquote>
              <p className="mt-6 text-sm text-[#f1cbd3]">
                {testimonial.names}
              </p>
              <p className="mt-1 text-sm text-white/60">{testimonial.place}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalInvitation() {
  return (
    <section className="px-6 py-24 text-center">
      <p className="text-xs font-semibold tracking-[0.22em] text-[#8b5868]">
        YOUR BEAUTIFUL BEGINNING
      </p>
      <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl md:text-5xl">
        Let the planning become part of the joy.
      </h2>
      <p className="mx-auto mt-5 max-w-xl leading-7 text-[#777073]">
        Start bringing your ideas together and make space for the moments that
        matter most.
      </p>
      <a
        href="/signup"
        className="mt-8 inline-block rounded-full bg-[#c58f9e] px-8 py-4 text-sm text-white shadow-md transition hover:bg-[#a96f80]"
      >
        Get Started
      </a>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#343034] px-6 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">Perfect</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            A thoughtful place to bring your wedding ideas, plans, and people
            together.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-lg">Planning Suite</h3>
          <div className="mt-4 grid gap-2 text-sm text-white/70">
            <a href="/checklist" className="hover:text-white">Wedding Checklist</a>
            <a href="/guests-list" className="hover:text-white">Guest List</a>
            <a href="/budget-tracker" className="hover:text-white">Budget Tracker</a>
            <a href="/vendors" className="hover:text-white">Vendors</a>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-lg">Explore</h3>
          <div className="mt-4 grid gap-2 text-sm text-white/70">
            <a href="/about-us" className="hover:text-white">About Us</a>
            <a href="/inspiration" className="hover:text-white">Inspiration</a>
            <a href="/real-weddings" className="hover:text-white">Real Weddings</a>
            <a href="/wedding-shop" className="hover:text-white">Wedding Shop</a>
            <a href="/login" className="hover:text-white">Login</a>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-xs text-white/60">
        © 2026 Perfect Wedding Planner
      </p>
    </footer>
  )
}

function HomePage() {
  return (
    <main className="min-h-screen bg-[#fffdf9] font-sans text-[#343034]">
      <Header />
      <Hero />
      <PlanningTools />
      <HowItWorks />
      <RealWeddings />
      <Testimonials />
      <FinalInvitation />
      <Footer />
    </main>
  )
}

export default HomePage
