import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../ui/Container'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const heroVideos = [
    `${import.meta.env.BASE_URL}assets/videos/hero-bg.mp4`,
    `${import.meta.env.BASE_URL}assets/videos/hero-bg-2.mp4`,
    `${import.meta.env.BASE_URL}assets/videos/hero-bg-3.mp4`,
  ]
  const [videoIndex, setVideoIndex] = useState(0)

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        '[data-hero-shell]',
        { clipPath: 'inset(0 0 12% 0 round 0 0 14% 14%)' },
        { clipPath: 'inset(0 0 0% 0 round 0 0 0% 0%)', duration: 1.65, ease: 'power4.out' },
      )
        .fromTo(
          '[data-hero-bg]',
          { scale: 1.16, yPercent: 2 },
          { scale: 1.06, yPercent: 0, duration: 1.7, ease: 'power2.out' },
          '<',
        )
        .fromTo(
          '[data-hero-overlay]',
          { opacity: 0.86 },
          { opacity: 1, duration: 1.25, ease: 'power2.out' },
          '<0.12',
        )
        .fromTo(
          '[data-hero-title]',
          { y: 64, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' },
          '-=1.0',
        )
        .fromTo(
          '[data-hero-subtitle]',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.95, ease: 'power3.out' },
          '-=0.86',
        )
        .fromTo(
          '[data-hero-cta]',
          { y: 22, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.82, ease: 'power3.out' },
          '-=0.74',
        )
        .fromTo(
          '[data-hero-points] li',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62, stagger: 0.1, ease: 'power2.out' },
          '-=0.48',
        )

      gsap.to('[data-hero-bg]', {
        yPercent: 10,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden text-paper-100" data-hero-shell>
      <video
        data-hero-bg
        className="absolute inset-0 h-full w-full object-cover"
        src={heroVideos[videoIndex]}
        autoPlay
        muted
        playsInline
        preload="metadata"
        onEnded={() => setVideoIndex((current) => (current + 1) % heroVideos.length)}
      >
        Your browser does not support the video tag.
      </video>
      <div
        data-hero-overlay
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,36,50,0.62)_0%,rgba(10,29,40,0.44)_40%,rgba(4,11,17,0.72)_100%)]"
      />
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[3px]" />

      <Container className="relative z-10 flex min-h-screen flex-col pb-6 pt-20 text-center xl:max-w-[1560px]">
        <div className="flex flex-1 items-center justify-center">
          <div className="mx-auto max-w-[1220px]">
            <h1
              data-hero-title
              className="mx-auto max-w-[980px] text-balance text-center text-3xl leading-[1.2] font-medium sm:text-4xl lg:text-5xl xl:text-6xl"
            >
              Travel with Strangers. Return with Stories.
            </h1>
          <p data-hero-subtitle className="mx-auto mt-6 max-w-4xl text-sm text-paper-100 sm:text-base lg:text-xl [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]">
            Weekend adventures, backpacking trips, and unforgettable travel experiences with a community of
            like-minded explorers.
          </p>
            <div data-hero-cta className="mt-7">
              <button className="inline-flex items-center gap-2.5 rounded-[0.95rem] bg-paper-100 px-6 py-3 text-sm font-medium text-ink-950 shadow-[0_20px_45px_-28px_rgba(0,0,0,0.55)] transition hover:-translate-y-0.5 hover:bg-paper-200 sm:text-base">
                Explore Upcoming Trips
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

        <ul data-hero-points className="grid w-full gap-2 pb-4 text-center text-xs text-paper-100 sm:text-sm md:grid-cols-2 xl:grid-cols-4 xl:text-base [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]">
          <li>Fixed Departures</li>
          <li>Pickup &amp; Drop from Chandigarh</li>
          <li>15-Member Curated Groups</li>
          <li>No Hidden Costs</li>
        </ul>
      </Container>
    </section>
  )
}
