import { useState } from 'react'
import { Link } from 'react-router-dom'
import { popularPlaces, topPicks } from '../Constants/Toppicks'

const countries = ['All places', 'Nepal', 'India', 'China']

function PlaceCard({ place, featured = false }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#dce6dc] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#18352f]/10">
      <div className={`overflow-hidden bg-[#dce6dc] ${featured ? 'h-64' : 'h-52'}`}>
        <img
          src={place.image}
          alt={place.alt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-[#edf1df] px-3 py-1 text-xs font-semibold text-[#526b2b]">
            {place.type}
          </span>
          <span className="text-sm font-medium text-[#60716b]">{place.country}</span>
        </div>
        <h3 className="mt-4 text-2xl font-bold">{place.name}</h3>
        <p className="mt-2 min-h-14 leading-7 text-[#60716b]">{place.description}</p>
        <Link
          to="/contact"
          className="mt-5 inline-flex font-bold text-[#526b2b] transition hover:text-[#18352f]"
        >
          Plan a visit <span className="ml-2" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}

function TopPicks() {
  const [selectedCountry, setSelectedCountry] = useState('All places')
  const visiblePlaces = selectedCountry === 'All places'
    ? popularPlaces
    : popularPlaces.filter((place) => place.country === selectedCountry)

  return (
    <div className="min-h-screen bg-[#f7f6f1] text-[#18352f]">
      <main>
        <section className="bg-[#18352f] px-5 py-16 text-white sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d7f06a]">
              JourneyMap inspiration
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              Find a place that stays with you.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Handpicked ideas and popular places to explore across Nepal, India, and China.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">Start here</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Top picks</h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#60716b]">
              A few standout places to spark your next travel plan.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {topPicks.map((place) => (
              <PlaceCard key={place.name} place={place} featured />
            ))}
          </div>
        </section>

        <section className="border-t border-[#dce6dc] px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">Explore more</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Popular places</h2>
                <p className="mt-3 max-w-2xl leading-7 text-[#60716b]">
                  Browse well-loved destinations and find one that fits your kind of trip.
                </p>
              </div>
              <div className="flex flex-wrap gap-2" aria-label="Filter destinations by country">
                {countries.map((country) => (
                  <button
                    key={country}
                    type="button"
                    onClick={() => setSelectedCountry(country)}
                    aria-pressed={selectedCountry === country}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      selectedCountry === country
                        ? 'bg-[#18352f] text-white'
                        : 'border border-[#cbd7c7] bg-white text-[#526b2b] hover:bg-[#edf1df]'
                    }`}
                  >
                    {country}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePlaces.map((place) => (
                <PlaceCard key={place.name} place={place} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default TopPicks