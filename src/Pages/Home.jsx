const destinations = [
  {
    name: 'Swiss Alps',
    country: 'Switzerland',
    detail: 'Mountain escapes',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=85',
    alt: 'Snowy mountain peaks beneath a colorful evening sky',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    detail: 'Island adventures',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85',
    alt: 'Traditional Balinese temple surrounded by tropical greenery',
  },
  {
    name: 'Amalfi Coast',
    country: 'Italy',
    detail: 'Coastal getaways',
    image: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=1000&q=85',
    alt: 'Colorful buildings along the Italian coast',
  },
]

function Home() {
  return (
    <div className="min-h-screen bg-[#f7f6f1] text-[#18352f]">
      <main>
        <section
          className="relative flex min-h-[680px] items-center bg-cover bg-center px-5 pb-20 pt-32 text-white sm:px-8"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(10, 28, 25, .75), rgba(10, 28, 25, .15)), url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=90')",
          }}
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-3xl">
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#d7f06a]">
                Find your somewhere
              </p>
              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
                The world is
                <br />
                waiting for you.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">
                Discover places that stay with you. Find inspiration, plan your next escape, and make every journey your own.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#destinations" className="rounded-full bg-[#d7f06a] px-7 py-3.5 font-bold text-[#18352f] transition hover:bg-white">
                  Discover destinations
                </a>
                <a href="/contact" className="rounded-full border border-white/60 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">
                  Plan a trip with us
                </a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-7 right-8 hidden text-sm text-white/75 md:block">
            Make room for wonder
          </div>
        </section>

        <section id="destinations" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">A little inspiration</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Places worth the journey</h2>
            </div>
            <p className="max-w-md leading-7 text-[#60716b]">
              From quiet coastlines to unforgettable mountain views, your next favorite place is out there.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {destinations.map((destination) => (
              <article key={destination.name} className="group overflow-hidden rounded-3xl bg-white shadow-sm">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#18352f]">
                    {destination.detail}
                  </span>
                </div>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <h3 className="text-xl font-bold">{destination.name}</h3>
                    <p className="mt-1 text-sm text-[#738078]">{destination.country}</p>
                  </div>
                  <a
                    href="/contact"
                    aria-label={`Plan a trip to ${destination.name}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#edf1df] text-xl transition hover:bg-[#d7f06a]"
                  >
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="why-us" className="bg-[#18352f] px-5 py-20 text-white sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d7f06a]">Travel your way</p>
              <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-tight sm:text-5xl">
                Less scrolling. More meaningful journeys.
              </h2>
            </div>
            <div>
              <p className="leading-8 text-white/75">
                JourneyMap brings inspiration and planning together, so you can spend less time figuring out where to go and more time enjoying the way there.
              </p>
              <a href="/contact" className="mt-7 inline-flex rounded-full bg-[#d7f06a] px-6 py-3 font-bold text-[#18352f] transition hover:bg-white">
                Start planning
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-3 px-5 py-8 text-sm text-[#60716b] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <a href="/" className="text-lg font-bold text-[#18352f]">
          journey<span className="text-[#738536]">map</span>
        </a>
        <p>Find your somewhere. Make the journey yours.</p>
        <a href="/contact" className="font-semibold text-[#18352f] hover:underline">Get in touch</a>
      </footer>
    </div>
  )
}

export default Home