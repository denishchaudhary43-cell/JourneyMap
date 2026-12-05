import { useState } from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  const [newsletterMessage, setNewsletterMessage] = useState('')

  function handleNewsletterSubmit(event) {
    event.preventDefault()
    setNewsletterMessage('Newsletter sign-up is not connected yet.')
  }

  return (
    <footer className="bg-[#050b1a] px-5 pb-7 pt-14 text-white sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.15fr_0.9fr_1.15fr] lg:gap-16">
          <div>
            <Link to="/" className="inline-flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-lg font-black tracking-tight shadow-lg shadow-blue-950/30">
                JM
              </span>
              <span className="text-2xl font-bold tracking-tight sm:text-3xl">
                Journey<span className="text-blue-500">Map</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm leading-7 text-slate-300">
              Find inspiration, plan your next escape, and make every journey your own.
            </p>
            <nav aria-label="Quick links" className="mt-6 flex gap-3">
              <Link to="/" aria-label="Home" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#111c33] text-slate-200 transition hover:bg-blue-600 hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m3 10 9-7 9 7M5 9v12h14V9m-9 12v-7h4v7" />
                </svg>
              </Link>
              <Link to="/top-picks" aria-label="Top picks" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#111c33] text-slate-200 transition hover:bg-blue-600 hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
                </svg>
              </Link>
              <Link to="/about" aria-label="About JourneyMap" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#111c33] text-slate-200 transition hover:bg-blue-600 hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" />
                </svg>
              </Link>
              <Link to="/contact" aria-label="Contact" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#111c33] text-slate-200 transition hover:bg-blue-600 hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16v12H4zM4 7l8 6 8-6" />
                </svg>
              </Link>
            </nav>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Get In Touch</h2>
            <p className="mt-4 max-w-sm leading-7 text-slate-300">
              Have a question or a trip idea? We&apos;d love to hear from you.
            </p>
            <p className="mt-4 text-sm text-slate-400">Exploring Nepal, India, or China?</p>
            <Link
              to="/contact"
              className="mt-6 inline-flex rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              Let&apos;s talk
            </Link>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Travel updates</h2>
            <p className="mt-4 max-w-sm leading-7 text-slate-300">
              Get inspiration and hear about new JourneyMap features.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-6 flex max-w-lg rounded-full bg-[#111c33] p-1.5">
              <label htmlFor="footer-email" className="sr-only">Your email address</label>
              <input
                id="footer-email"
                name="email"
                type="email"
                placeholder="Your email address"
                required
                className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Subscribe
              </button>
            </form>
            {newsletterMessage && (
              <p role="status" className="mt-3 text-sm text-slate-300">
                {newsletterMessage}
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-slate-700/70 pt-6 text-center text-sm text-slate-400">
          © 2026 <span className="font-semibold text-blue-400">Denish Chaudhary</span>. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer