import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('Login is not connected to an authentication service yet.')
  }

  return (
    <div className="flex min-h-[calc(100vh-4.25rem)] items-center justify-center bg-[#f7f6f1] px-4 py-12 text-[#18352f]">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <div className="flex flex-col justify-between bg-[#18352f] p-8 text-white sm:p-12">
          <div>
            <div className="text-2xl font-bold tracking-tight">
              journey<span className="text-[#d7f06a]">map</span>
            </div>
            <p className="mt-16 text-sm font-bold uppercase tracking-[0.2em] text-[#d7f06a]">
              Welcome back
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              Your next journey starts here.
            </h1>
            <p className="mt-5 max-w-sm leading-7 text-white/70">
              Sign in to keep your travel plans and favorite places close at hand.
            </p>
          </div>
          <p className="mt-12 text-sm text-white/50">Find your somewhere. Make the journey yours.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col justify-center gap-5 p-7 sm:p-12">
          <div>
            <h2 className="text-3xl font-bold">Sign in</h2>
            <p className="mt-2 text-sm text-slate-500">Enter your details to continue.</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="login-email" className="text-sm font-semibold">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              required
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="login-password" className="text-sm font-semibold">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
            />
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" name="remember" className="h-4 w-4 accent-[#18352f]" />
              Remember me
            </label>
            <span className="font-medium text-slate-400">Forgot password?</span>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-[#18352f] px-5 py-3.5 font-bold text-white transition hover:bg-[#31584d] focus:outline-none focus:ring-4 focus:ring-[#18352f]/20"
          >
            Sign in
          </button>

          {notice && (
            <div role="status" className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              {notice}
            </div>
          )}

          <p className="text-center text-sm text-slate-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold text-[#526b2b] hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login