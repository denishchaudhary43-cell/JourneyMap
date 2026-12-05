import { useState } from 'react'
import { Link } from 'react-router-dom'

function Register() {
  const [notice, setNotice] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    if (formData.get('password') !== formData.get('confirmPassword')) {
      setNotice('The passwords do not match. Please check them and try again.')
      return
    }

    setNotice('Registration is not connected to an account service yet.')
  }

  return (
    <div className="flex min-h-[calc(100vh-4.25rem)] items-center justify-center bg-[#f7f6f1] px-4 py-12 text-[#18352f]">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <div className="flex flex-col justify-between bg-[#18352f] p-8 text-white sm:p-12">
          <div>
            <Link to="/" className="text-2xl font-bold tracking-tight">
              journey<span className="text-[#d7f06a]">map</span>
            </Link>
            <p className="mt-12 text-sm font-bold uppercase tracking-[0.2em] text-[#d7f06a] sm:mt-16">
              Join Us
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              Start your journey with us today.
            </h1>
            <p className="mt-5 max-w-sm leading-7 text-white/70">
              Create an account to save places, organize ideas, and keep your travel plans together.
            </p>
          </div>
          <p className="mt-10 text-sm text-white/50">Find your somewhere. Make the journey yours.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col justify-center gap-4 p-7 sm:p-12">
          <div className="mb-1">
            <h2 className="text-3xl font-bold">Create your account</h2>
            <p className="mt-2 text-sm text-slate-500">Enter your details to get started.</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="register-name" className="text-sm font-semibold">Full name</label>
            <input
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              required
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="register-email" className="text-sm font-semibold">Email address</label>
            <input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your Email address"
              required
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="register-password" className="text-sm font-semibold">Password</label>
              <input
                id="register-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                minLength={10}
                placeholder="Enter your password"
                required
                className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="register-confirm-password" className="text-sm font-semibold">Confirm password</label>
              <input
                id="register-confirm-password"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                minLength={10}
                placeholder="Confirm your password"
                required
                className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
              />
            </div>
          </div>

          <label className="flex w-fit items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
              className="h-4 w-4 accent-[#18352f]"
            />
            Show passwords
          </label>

          <button
            type="submit"
            className="rounded-xl bg-[#18352f] px-5 py-3.5 font-bold text-white transition hover:bg-[#31584d] focus:outline-none focus:ring-4 focus:ring-[#18352f]/20"
          >
            Create account
          </button>

          {notice && (
            <div role="status" className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              {notice}
            </div>
          )}

          <p className="text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#526b2b] hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Register
