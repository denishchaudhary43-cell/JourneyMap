import { useState } from 'react'

function Contact() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('This demo form is ready to connect to a message service.')
  }

  return (
    <div id="contact" className="min-h-screen bg-[#f7f6f1] px-4 py-16 text-[#18352f] sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-[#dce6dc] bg-white shadow-xl shadow-[#18352f]/10 md:grid-cols-2">
        <div className="flex flex-col justify-between bg-[#18352f] p-8 text-white sm:p-12">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-[#d7f06a]/40 px-4 py-1 text-sm font-medium text-[#d7f06a]">
              Get in touch
            </div>
            <h1 className="max-w-md text-4xl font-bold leading-tight sm:text-5xl">
              Let's plan your next journey.
            </h1>
            <p className="mt-5 max-w-md leading-7 text-white/75">
              Have a question, suggestion, or a trip idea? Send a message and we'll be in touch.
            </p>
          </div>

          <div className="mt-12 border-t border-white/20 pt-6">
            <p className="text-sm text-white/65">We'd love to hear from you.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6 sm:p-10">
          <div>
            <h2 className="text-2xl font-semibold">Send us a message</h2>
            <p className="mt-2 text-sm text-[#60716b]">Fill out the form and tell us how we can help.</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-name" className="text-sm font-semibold">Full name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[#18352f] outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-email" className="text-sm font-semibold">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[#18352f] outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-subject" className="text-sm font-semibold">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What would you like to discuss?"
              required
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[#18352f] outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-message" className="text-sm font-semibold">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Write your message..."
              required
              className="resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[#18352f] outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#18352f] px-5 py-3.5 font-bold text-white transition hover:bg-[#31584d] focus:outline-none focus:ring-4 focus:ring-[#18352f]/20"
            >
              Send message
            </button>
          </div>

          {notice && (
            <div role="status" className="rounded-lg border border-[#d7f06a] bg-[#edf1df] px-4 py-3 text-sm text-[#526b2b]">
              {notice}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default Contact
