import { useState } from 'react'
import { Link } from 'react-router-dom'

const topPicks = [
  {
    name: 'Pokhara',
    country: 'Nepal',
    type: 'Lakeside escape',
    description: 'Slow down by the lake with the Annapurna range on the horizon.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85',
    alt: 'Himalayan mountain scenery in Nepal',
  },
  {
    name: 'Jaipur',
    country: 'India',
    type: 'Culture and color',
    description: 'Explore pink-hued streets, historic forts, and lively local markets.',
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85',
    alt: 'Historic palace architecture in Jaipur',
  },
  {
    name: 'Great Wall',
    country: 'China',
    type: 'A landmark journey',
    description: 'Walk a remarkable stretch of history across the mountain ridges.',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=85',
    alt: 'The Great Wall of China winding over green hills',
  },
]

const popularPlaces = [
  {
    name: 'Kathmandu',
    country: 'Nepal',
    type: 'City and heritage',
    description: 'Discover temple squares, neighborhood cafes, and Himalayan culture.',
    image: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=1000&q=85',
    alt: 'Traditional temple architecture in Kathmandu',
  },
  {
    name: 'Chitwan',
    country: 'Nepal',
    type: 'Wildlife and nature',
    description: 'Trade the city for forests, open grasslands, and quiet riverbanks.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85',
    alt: 'Wildlife in a green natural landscape',
  },
  {
    name: 'Agra',
    country: 'India',
    type: 'History and architecture',
    description: 'See the Taj Mahal and explore the stories of the Mughal era.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=85',
    alt: 'The Taj Mahal reflected in its surrounding water',
  },
  {
    name: 'Goa',
    country: 'India',
    type: 'Coastal break',
    description: 'Make time for sandy shores, laid-back villages, and coastal food.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85',
    alt: 'Palm-lined beach on the coast of Goa',
  },
  {
    name: 'Shanghai',
    country: 'China',
    type: 'City lights',
    description: 'Experience riverside views, modern city life, and historic lanes.',
    image: 'https://images.unsplash.com/photo-1537531383496-f4749b33f182?auto=format&fit=crop&w=1000&q=85',
    alt: 'Shanghai skyline across the river',
  },
  {
    name: 'Zhangjiajie',
    country: 'China',
    type: 'Mountain landscapes',
    description: 'Find dramatic sandstone peaks and winding paths through the park.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85',
    alt: 'Dramatic mountain landscape with forested ridges',
  },
]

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