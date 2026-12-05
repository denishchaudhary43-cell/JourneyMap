import { useState } from 'react'
import { destinationsByCountry, originOptions, sampleFlights } from '../Constants/Flights'

function Flights() {
  const today = new Date()
  const minDepartureDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')
  const [origin, setOrigin] = useState('KTM')
  const [country, setCountry] = useState('India')
  const [destination, setDestination] = useState('DEL')
  const [date, setDate] = useState('')
  const [passengers, setPassengers] = useState('1')
  const [searched, setSearched] = useState(false)
  const [message, setMessage] = useState('')

  const selectedOrigin = originOptions.find((option) => option.code === origin)
  const selectedDestination = destinationsByCountry[country].find(
    (option) => option.code === destination,
  )

  function handleCountryChange(event) {
    const nextCountry = event.target.value
    setCountry(nextCountry)
    setDestination(destinationsByCountry[nextCountry][0].code)
    setSearched(false)
    setMessage('')
  }

  function handleSearch(event) {
    event.preventDefault()

    if (origin === destination) {
      setMessage('Choose a destination different from your departure city.')
      setSearched(false)
      return
    }

    setMessage('')
    setSearched(true)
  }

  return (
    <div className="min-h-screen bg-[#f7f6f1] text-[#18352f]">
      <main>
        <section className="bg-[#18352f] px-5 pb-28 pt-16 text-white sm:px-8 sm:pb-32 sm:pt-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d7f06a]">
              JourneyMap Flights
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              Find a flight for your next great story.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Choose a destination in Nepal, India, or China and preview your trip options.
            </p>
          </div>
        </section>

        <section className="mx-auto -mt-16 max-w-7xl px-4 sm:-mt-20 sm:px-8">
          <div className="rounded-3xl border border-[#dce6dc] bg-white p-5 shadow-xl shadow-[#18352f]/10 sm:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Book a flight</h2>
              <p className="mt-1 text-sm text-[#60716b]">Select your route and travel details.</p>
            </div>

            <form onSubmit={handleSearch} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="flight-origin" className="text-sm font-semibold">From</label>
                <select
                  id="flight-origin"
                  value={origin}
                  onChange={(event) => {
                    setOrigin(event.target.value)
                    setMessage('')
                    setSearched(false)
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                >
                  {originOptions.map((option) => (
                    <option key={option.code} value={option.code}>
                      {option.city} ({option.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="flight-country" className="text-sm font-semibold">Country</label>
                <select
                  id="flight-country"
                  value={country}
                  onChange={handleCountryChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                >
                  {Object.keys(destinationsByCountry).map((countryName) => (
                    <option key={countryName} value={countryName}>{countryName}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="flight-destination" className="text-sm font-semibold">Destination</label>
                <select
                  id="flight-destination"
                  value={destination}
                  onChange={(event) => {
                    setDestination(event.target.value)
                    setMessage('')
                    setSearched(false)
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                >
                  {destinationsByCountry[country].map((option) => (
                    <option key={option.code} value={option.code}>
                      {option.city} ({option.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="flight-date" className="text-sm font-semibold">Departure date</label>
                <input
                  id="flight-date"
                  type="date"
                  min={minDepartureDate}
                  value={date}
                  onChange={(event) => {
                    setDate(event.target.value)
                    setSearched(false)
                  }}
                  required
                  className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="flight-passengers" className="text-sm font-semibold">Travelers</label>
                <select
                  id="flight-passengers"
                  value={passengers}
                  onChange={(event) => {
                    setPassengers(event.target.value)
                    setSearched(false)
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                >
                  {[1, 2, 3, 4, 5, 6].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'traveler' : 'travelers'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-5">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#18352f] px-6 py-3.5 font-bold text-white transition hover:bg-[#31584d] focus:outline-none focus:ring-4 focus:ring-[#18352f]/20 sm:w-auto"
                >
                  Search flights
                </button>
              </div>
            </form>

            {message && (
              <div role="alert" className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                {message}
              </div>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          {searched ? (
            <div aria-live="polite">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">Sample results</p>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                    {selectedOrigin.city} to {selectedDestination.city}
                  </h2>
                </div>
                <p className="text-sm text-[#60716b]">
                  {date} · {passengers} {passengers === '1' ? 'traveler' : 'travelers'}
                </p>
              </div>

              <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
                Demo information only: schedules and fares are examples, not live availability. Booking is not connected.
              </div>

              <div className="grid gap-4">
                {sampleFlights.map((flight) => (
                  <article
                    key={flight.flight}
                    className="grid items-center gap-5 rounded-2xl border border-[#dce6dc] bg-white p-5 shadow-sm sm:grid-cols-[1fr_1.5fr_auto] sm:p-6"
                  >
                    <div>
                      <p className="font-bold">{flight.name}</p>
                      <p className="mt-1 text-sm text-[#60716b]">{flight.flight} · {flight.stops}</p>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xl font-bold">{flight.departure}</p>
                        <p className="text-sm text-[#60716b]">{selectedOrigin.code}</p>
                      </div>
                      <div className="flex-1 text-center">
                        <p className="text-xs text-[#60716b]">{flight.duration}</p>
                        <div className="mt-2 border-t border-dashed border-[#aab8a4]" />
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">{flight.arrival}</p>
                        <p className="text-sm text-[#60716b]">{selectedDestination.code}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="sm:text-right">
                        <p className="text-xl font-bold">{flight.fare}</p>
                        <p className="text-xs text-[#60716b]">sample fare</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMessage('Booking is a demo and is not connected to a ticketing service.')}
                        className="rounded-full bg-[#d7f06a] px-5 py-2.5 text-sm font-bold text-[#18352f] transition hover:bg-[#c8e34f]"
                      >
                        Select
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#cbd7c7] px-6 py-10 text-center">
              <h2 className="text-xl font-bold">Ready when you are</h2>
              <p className="mt-2 text-[#60716b]">
                Choose your destination and travel date to see sample flight options.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default Flights