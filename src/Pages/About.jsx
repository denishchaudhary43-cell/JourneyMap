import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const h1Sentences = [
  'One must travel to learn - Mark Twain.',
  'Every great journey begins with curiosity - Daniel J. Boorstin',
  'Find a place that feels like yours - Emily Rauch',
  'Turn someday into your next destination - Samuel Johnson',
]

const values = [
  {
    number: '01',
    title: 'Explore with curiosity',
    description:
      'Find inspiration beyond the usual itineraries and make room for the places that feel like you.',
  },
  {
    number: '02',
    title: 'Plan with clarity',
    description:
      'Bring the pieces of a trip together, from getting there to deciding where to stay.',
  },
  {
    number: '03',
    title: 'Travel at your pace',
    description:
      'Your trip should fit your interests, your time, and the way you want to experience a place.',
  },
]

function About() {
  const [sentenceIndex, setSentenceIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setSentenceIndex((currentIndex) => (currentIndex + 1) % h1Sentences.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="bg-[#f7f6f1] text-[#18352f]">
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">About JourneyMap</p>
            <h1 className="mt-4 min-h-[4.4em] text-4xl font-bold leading-tight tracking-tight sm:min-h-[3.2em] sm:text-6xl">
              <span key={sentenceIndex} className="about-headline">
                {h1Sentences[sentenceIndex]}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#60716b]">
              JourneyMap is a place to find inspiration and bring your travel ideas into focus. We want planning your next trip to feel clear, personal, and full of possibility.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-full bg-[#18352f] px-6 py-3.5 font-bold text-white transition hover:bg-[#31584d]"
            >
              Get in touch
            </Link>
          </div>

          <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-[#dce6dc] sm:min-h-[28rem]">
            <img
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85"
              alt="A calm alpine lake surrounded by mountains"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102b25]/70 via-transparent to-transparent" />
            <p className="absolute bottom-7 left-7 max-w-xs text-2xl font-semibold leading-snug text-white">
              The best journeys start with a little inspiration.
            </p>
          </div>
        </section>

        <section className="border-t border-[#dce6dc] px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">Why we&apos;re here</p>
            <div>
              <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Make it easier to go from “someday” to “let&apos;s go.”
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-[#60716b]">
                A trip is more than a destination. It&apos;s the route, the stay, the little discoveries along the way, and the memories you bring home. JourneyMap is being shaped to help make those pieces easier to explore and plan.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-[#dce6dc] px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">What guides us</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">A more thoughtful way to travel</h2>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
              {values.map((value) => (
                <article key={value.number} className="border-t-2 border-[#a6b96b] pt-5">
                  <p className="text-sm font-bold tracking-widest text-[#738536]">{value.number}</p>
                  <h3 className="mt-4 text-xl font-bold">{value.title}</h3>
                  <p className="mt-3 leading-7 text-[#60716b]">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#dce6dc] px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#738536]">Your next chapter</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Where will your journey take you?</h2>
            </div>
            <Link
              to="/"
              className="rounded-full bg-[#18352f] px-6 py-3.5 font-bold text-white transition hover:bg-[#31584d]"
            >
              Explore JourneyMap
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

export default About