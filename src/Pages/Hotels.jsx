import { useState } from 'react'
import { destinationsByCountry } from '../Constants/Flights'

const sampleHotels = [
  {
    name: 'JourneyMap Mountain Lodge',
    type: 'Scenic boutique stay',
    rating: '4.8',
    rate: '$88',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85',
    alt: 'Hotel pool beside a modern resort',
  },
  {
    name: 'JourneyMap City Retreat',
    type: 'Comfortable city stay',
    rating: '4.6',
    rate: '$64',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85',
    alt: 'Resort accommodation surrounded by tropical greenery',
  },
]

function formatLocalDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getNextDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number)
  return formatLocalDate(new Date(year, month - 1, day + 1))
}

function Hotels() {
  const [country, setCountry] = useState('Nepal')
  const [cityCode, setCityCode] = useState('KTM')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [rooms, setRooms] = useState('1')
  const [searched, setSearched] = useState(false)
  const [message, setMessage] = useState('')
  const [bookingNotice, setBookingNotice] = useState('')

  const [today] = useState(() => formatLocalDate(new Date()))
  const minCheckOut = checkIn ? getNextDate(checkIn) : today
  const selectedCity = destinationsByCountry[country].find((city) => city.code === cityCode)

  function handleCountryChange(event) {
    const nextCountry = event.target.value
    setCountry(nextCountry)
    setCityCode(destinationsByCountry[nextCountry][0].code)
    setSearched(false)
    setMessage('')
    setBookingNotice('')
  }

  function handleCheckInChange(event) {
    const nextCheckIn = event.target.value
    setCheckIn(nextCheckIn)
    if (checkOut && checkOut <= nextCheckIn) {
      setCheckOut('')
    }
    setSearched(false)
    setMessage('')
  }

  function handleSearch(event) {
    event.preventDefault()

    if (checkOut <= checkIn) {
      setMessage('Check-out must be at least one day after check-in.')
      setSearched(false)
      return
    }

    setMessage('')
    setBookingNotice('')
    setSearched(true)
  }

  return (
    <div className="min-h-screen bg-[#f7f6f1] text-[#18352f]">
      <main>
        <section className="bg-[#18352f] px-5 pb-28 pt-16 text-white sm:px-8 sm:pb-32 sm:pt-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d7f06a]">
              JourneyMap Hotels
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              Find a place to feel at home.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Explore sample stays in Nepal, India, and China for your next trip.
            </p>
          </div>
        </section>

        <section className="mx-auto -mt-16 max-w-7xl px-4 sm:-mt-20 sm:px-8">
          <div className="rounded-3xl border border-[#dce6dc] bg-white p-5 shadow-xl shadow-[#18352f]/10 sm:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Book a stay</h2>
              <p className="mt-1 text-sm text-[#60716b]">Choose where and when you would like to stay.</p>
            </div>

            <form onSubmit={handleSearch} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="hotel-country" className="text-sm font-semibold">Country</label>
                <select
                  id="hotel-country"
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
                <label htmlFor="hotel-city" className="text-sm font-semibold">Destination</label>
                <select
                  id="hotel-city"
                  value={cityCode}
                  onChange={(event) => {
                    setCityCode(event.target.value)
                    setSearched(false)
                    setMessage('')
                    setBookingNotice('')
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                >
                  {destinationsByCountry[country].map((city) => (
                    <option key={city.code} value={city.code}>{city.city}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="hotel-check-in" className="text-sm font-semibold">Check-in</label>
                <input
                  id="hotel-check-in"
                  type="date"
                  min={today}
                  value={checkIn}
                  onChange={handleCheckInChange}
                  required
                  className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="hotel-check-out" className="text-sm font-semibold">Check-out</label>
                <input
                  id="hotel-check-out"
                  type="date"
                  min={minCheckOut}
                  value={checkOut}
                  onChange={(event) => {
                    setCheckOut(event.target.value)
                    setSearched(false)
                    setMessage('')
                  }}
                  required
                  className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="hotel-guests" className="text-sm font-semibold">Guests</label>
                <select
                  id="hotel-guests"
                  value={guests}
                  onChange={(event) => {
                    setGuests(event.target.value)
                    setSearched(false)
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                >
                  {[1, 2, 3, 4, 5, 6].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="hotel-rooms" className="text-sm font-semibold">Rooms</label>
                <select
                  id="hotel-rooms"
                  value={rooms}
                  onChange={(event) => {
                    setRooms(event.target.value)
                    setSearched(false)
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-[#738536] focus:ring-4 focus:ring-[#738536]/10"
                >
                  {[1, 2, 3, 4].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'room' : 'rooms'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-6">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#18352f] px-6 py-3.5 font-bold text-white transition hover:bg-[#31584d] focus:outline-none focus:ring-4 focus:ring-[#18352f]/20 sm:w-auto"
                >
                  Search stays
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
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">Sample stays</p>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{selectedCity.city}, {country}</h2>
                </div>
                <p className="text-sm text-[#60716b]">
                  {checkIn} to {checkOut} · {guests} {guests === '1' ? 'guest' : 'guests'} · {rooms} {rooms === '1' ? 'room' : 'rooms'}
                </p>
              </div>

              <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
                Demo information only: properties and nightly rates are examples, not live availability. Booking is not connected.
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {sampleHotels.map((hotel) => (
                  <article key={hotel.name} className="overflow-hidden rounded-2xl border border-[#dce6dc] bg-white shadow-sm">
                    <div className="h-56 overflow-hidden bg-[#dce6dc]">
                      <img src={hotel.image} alt={hotel.alt} loading="lazy" className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                      <div>
                        <p className="text-sm text-[#60716b]">{hotel.type} · {hotel.rating} / 5</p>
                        <h3 className="mt-1 text-xl font-bold">{hotel.name}</h3>
                        <p className="mt-2 text-sm text-[#60716b]">{selectedCity.city}, {country}</p>
                      </div>
                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                        <div className="sm:text-right">
                          <p className="text-xl font-bold">{hotel.rate}</p>
                          <p className="text-xs text-[#60716b]">sample / night</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setBookingNotice('Booking is a demo and is not connected to a hotel reservation service.')}
                          className="rounded-full bg-[#d7f06a] px-5 py-2.5 text-sm font-bold text-[#18352f] transition hover:bg-[#c8e34f]"
                        >
                          Select stay
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {bookingNotice && (
                <div role="status" className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  {bookingNotice}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#cbd7c7] px-6 py-10 text-center">
              <h2 className="text-xl font-bold">Find your place to stay</h2>
              <p className="mt-2 text-[#60716b]">
                Choose a destination and travel dates to see sample hotel options.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default Hotels