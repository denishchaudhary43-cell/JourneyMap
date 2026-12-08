import { Link } from 'react-router-dom'

const destinations = [
  {
    name: 'Fewa Lake',
    country: 'Nepal',
    detail: 'Serene lake views',
    image: 'https://media.istockphoto.com/id/532348030/photo/twilight-with-boats-on-phewa-lake-pokhara-nepal.jpg?s=612x612&w=0&k=20&c=ILHRUN-zVLTgi37biQMRrIbz7cB9ZH0I6cffwq6kBN4=',
    alt: 'Beautiful lake surrounded by mountains and boats',
  },
  {
    name: 'Simla',
    country: 'India',
    detail: 'Hill station retreats',
    image: 'https://t3.ftcdn.net/jpg/04/09/57/16/360_F_409571615_KEsl0FOjDX23T805YsCUVqJyhjy6iRJt.jpg',
    alt: 'Traditional Hill station surrounded by lush greenery',
  },
  {
    name: 'Shanghai Tower',
    country: 'China',
    detail: 'Modern architecture marvels',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXQUih4JnqmdTfUYGAYGxyIV5cXgQw8j75oFkEfhVW8r0JjaHFsuPh8KM&s=10',
    alt: 'Modern tower with a unique design in a coastal city',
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
                <Link to="/contact" className="rounded-full border border-white/60 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">
                  Plan a trip with us
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-[#edf1df] px-5 py-12 sm:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl border border-[#18352f]/10 bg-white px-6 py-8 text-center shadow-sm sm:px-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">
              Acknowledgment
            </p>
            <p className="mt-4 text-lg leading-8 text-[#18352f] sm:text-xl">
              I am able to do this project with the guidance of our respected Ajay Shrestha sir. I am grateful to him for his support and guidance throughout the project. 
            </p>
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
                  <Link
                    to="/contact"
                    aria-label={`Plan a trip to ${destination.name}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#edf1df] text-xl transition hover:bg-[#d7f06a]"
                  >
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        
      </main>
    </div>
  )
}

export default Home