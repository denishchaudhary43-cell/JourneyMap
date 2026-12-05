import { useState } from 'react'

function Usestate() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-100">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
          React hook example
        </p>
        <h1 className="mt-3 text-3xl font-bold">useState Counter</h1>
        <p className="mt-8 text-7xl font-bold tabular-nums text-white" aria-live="polite">
          {count}
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setCount((currentCount) => currentCount - 1)}
            className="rounded-xl border border-slate-600 px-5 py-3 font-semibold transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            Decrease
          </button>
          <button
            type="button"
            onClick={() => setCount(0)}
            className="rounded-xl border border-slate-600 px-5 py-3 font-semibold transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setCount((currentCount) => currentCount + 1)}
            className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-200"
          >
            Increase
          </button>
        </div>
      </div>
    </div>
  )
}

export default Usestate