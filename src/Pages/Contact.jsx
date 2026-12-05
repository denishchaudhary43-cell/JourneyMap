import { useState } from 'react'

function Contact() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('This demo form is ready to connect to a message service.')
  }

  return (
    <div id="contact" className="min-h-screen bg-slate-950 px-4 py-16 text-slate-100 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl shadow-cyan-950/30 md:grid-cols-2">
        <div className="flex flex-col justify-between bg-gradient-to-br from-cyan-500 to-blue-700 p-8 sm:p-12">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-white/30 px-4 py-1 text-sm font-medium text-white/90">
              Get in touch
            </div>
            <h1 className="max-w-md text-4xl font-bold leading-tight sm:text-5xl">
              Let&apos;s plan your next journey.
            </h1>
            <p className="mt-5 max-w-md leading-7 text-cyan-50">
              Have a question, suggestion, or a trip idea? Send a message and we&apos;ll be in touch.
            </p>
          </div>

          <div className="mt-12 border-t border-white/25 pt-6">
            <p className="text-sm text-cyan-50/90">We&apos;d love to hear from you.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6 sm:p-10">
          <div>
            <h2 className="text-2xl font-semibold">Send us a message</h2>
            <p className="mt-2 text-sm text-slate-400">Fill out the form and tell us how we can help.</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-name" className="text-sm font-medium text-slate-300">Full name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
              className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-email" className="text-sm font-medium text-slate-300">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-subject" className="text-sm font-medium text-slate-300">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What would you like to discuss?"
              required
              className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-message" className="text-sm font-medium text-slate-300">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Write your message..."
              required
              className="resize-y rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full rounded-xl bg-cyan-400 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-4 focus:ring-cyan-400/30"
            >
              Send message
            </button>
          </div>

          {notice && (
            <div role="status" className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-200">
              {notice}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default Contact
