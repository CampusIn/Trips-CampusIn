import { type TouchEvent, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { upcomingTrips } from '../../data/home'
import { Link } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="17" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 9.5h18" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 2.8v3.4M16 2.8v3.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5v5l3.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function UpcomingTripsSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-upcoming-heading]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '[data-upcoming-heading]',
            start: 'top 84%',
          },
        },
      )

      gsap.fromTo(
        '[data-upcoming-card]',
        { y: 50, opacity: 0, scale: 0.98, clipPath: 'inset(0 0 14% 0 round 24px)' },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          clipPath: 'inset(0 0 0% 0 round 24px)',
          duration: 0.88,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-upcoming-grid]',
            start: 'top 78%',
          },
        },
      )

      gsap.fromTo(
        '[data-upcoming-card-image]',
        { scale: 1.12 },
        {
          scale: 1,
          duration: 1.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '[data-upcoming-grid]',
            start: 'top 80%',
          },
        },
      )

      gsap.fromTo(
        '[data-upcoming-see-all]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '[data-upcoming-see-all]',
            start: 'top 90%',
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % upcomingTrips.length)
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + upcomingTrips.length) % upcomingTrips.length)

  useEffect(() => {
    if (isPaused) {
      return
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % upcomingTrips.length)
    }, 3500)

    return () => window.clearInterval(timer)
  }, [isPaused])

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartX.current
    const end = event.changedTouches[0]?.clientX

    if (start === null || end === undefined) {
      return
    }

    const delta = end - start

    if (Math.abs(delta) < 40) {
      return
    }

    if (delta < 0) {
      nextSlide()
    } else {
      prevSlide()
    }
  }

  return (
    <section ref={sectionRef} id="group-trips" className="cream-dot-texture bg-[#f7f4e9] py-14 text-[#0f1015] md:py-18">
      <div className="mx-auto w-full max-w-[1520px] px-4 md:px-6">
        <header data-upcoming-heading className="mb-8 text-center md:mb-11">
          <h2 className="text-2xl font-extrabold tracking-[-0.02em] md:text-[2.7rem]">Upcoming Group Trips</h2>
          <p className="mt-2 font-serif text-2xl text-[#5b5f67] md:text-3xl">Five days away from ordinary.</p>
          <p className="mt-3 text-sm leading-relaxed text-[#7b8492] md:text-base">Curated experiences designed for connection and calm.</p>
        </header>

        <div className="mx-auto max-w-[460px]">
          <div
            data-upcoming-grid
            className="overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="flex transition-transform duration-400 ease-out" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
              {upcomingTrips.map((trip) => (
                <div key={trip.title} className="w-full shrink-0 px-1">
                  <article
                    data-upcoming-card
                    className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[1.05rem] bg-white shadow-[0_20px_55px_-40px_rgba(10,18,34,0.38)]"
                  >
                    <img
                      data-upcoming-card-image
                      src={trip.image}
                      alt={trip.title}
                      loading="lazy"
                      className="h-[180px] w-full object-cover md:h-[205px]"
                    />
                    <div className="space-y-3.5 p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[1.02rem] leading-tight font-bold tracking-[-0.01em] text-[#121317] md:text-[1.2rem]">{trip.title}</h3>
                        <span className="mt-1 rounded-xl bg-[#f0f2f5] px-2.5 py-1 text-[0.65rem] font-semibold text-[#383e49] md:text-xs">Featured</span>
                      </div>

                      <p className="font-serif text-lg text-[#636a78]">The mountains are calling.</p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[#7f8897]">
                        <p className="inline-flex items-center gap-1 text-xs md:text-sm">
                          <CalendarIcon />
                          <span>{trip.date}</span>
                        </p>
                        <p className="inline-flex items-center gap-1 text-xs md:text-sm">
                          <ClockIcon />
                          <span>{trip.duration}</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {trip.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-[#d8dde4] px-2.5 py-1 text-[0.65rem] text-[#7b8492] md:text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="h-px w-full bg-[#e7ebf0]" />

                      <div className="flex flex-wrap items-end justify-between gap-2">
                        <div>
                          <p className="text-[0.65rem] font-medium text-[#8f98a5] md:text-xs">Starting from</p>
                          <p className="text-[1.4rem] font-extrabold tracking-[-0.02em] text-[#121317] md:text-[2rem]">₹{trip.price}</p>
                        </div>
                        <Link
                          to="/trip/manali"
                          className="rounded-[0.8rem] bg-[#2d2f33] px-4 py-1.5 text-xs font-semibold !text-[#ffffff] transition hover:bg-[#1f2124]"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            {upcomingTrips.map((trip, index) => (
              <button
                key={trip.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${index === activeIndex ? 'w-8 bg-[#2f3136]' : 'w-2.5 bg-[#cfd5dd]'}`}
                aria-label={`Go to trip ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div data-upcoming-see-all className="mt-10 flex justify-center md:mt-14">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-[0.95rem] bg-[#2f3136] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#212327]"
          >
            See All
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
