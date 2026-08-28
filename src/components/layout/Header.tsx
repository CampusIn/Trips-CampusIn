import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import type { NavLink } from '../../data/home'
import { MobileMenu } from './MobileMenu'

type HeaderProps = {
  links: NavLink[]
  darkTextOnTop?: boolean
  alwaysDarkScrolledNav?: boolean
}

export function Header({ links, darkTextOnTop, alwaysDarkScrolledNav }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOverCreamSection, setIsOverCreamSection] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || !headerRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      const navTl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      navTl
        .fromTo(
          '[data-nav-shell]',
          { y: -34, opacity: 0, scale: 0.985 },
          { y: 0, opacity: 1, scale: 1, duration: 0.98, ease: 'power4.out' },
        )
        .fromTo(
          '[data-nav-link]',
          { y: -12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power2.out' },
          '-=0.55',
        )
    }, headerRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48)

      const probeX = Math.max(0, Math.min(window.innerWidth / 2, window.innerWidth - 1))
      const probeY = Math.max(0, Math.min(120, window.innerHeight - 1))

      const overCream = document
        .elementsFromPoint(probeX, probeY)
        .some((element) => element instanceof HTMLElement && Boolean(element.closest('.cream-dot-texture')))

      setIsOverCreamSection(overCream)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const useDarkScrolledNav = isScrolled && (alwaysDarkScrolledNav || isOverCreamSection)
  const useDarkNav = useDarkScrolledNav || menuOpen
  const brandTextColor = isScrolled ? (useDarkNav ? 'text-paper-100' : 'text-[#121317]') : (darkTextOnTop ? 'text-[#121317]' : 'text-paper-100')

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 flex justify-center px-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isScrolled ? 'pt-2' : 'pt-0'}`}
      >
        <div
          data-nav-shell
          className={`w-full px-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-6 ${isScrolled ? `h-[3.9rem] w-[84%] max-w-[1180px] rounded-full shadow-[0_12px_30px_-26px_rgba(0,0,0,0.42)] ${useDarkNav ? 'border border-white/15 bg-black' : 'border border-black/10 bg-[#f7f4e9]'}` : `${menuOpen ? 'h-[5.2rem] max-w-[1740px] rounded-full border border-white/15 bg-black shadow-[0_16px_38px_-30px_rgba(0,0,0,0.72)]' : 'h-[5.2rem] max-w-[1740px] border border-transparent bg-transparent shadow-none'}`}`}
        >
          <div className="mx-auto flex h-full w-full items-center justify-between gap-4">
            <div className="flex flex-1 justify-start">
              <Link to="/" className="flex items-center gap-3">
                <span className="relative hidden h-7 w-8 shrink-0 md:block">
                  <span
                    className={`absolute left-0 top-1/2 h-2 w-5 -translate-y-[8px] rounded-full transition-all duration-500 ${isScrolled ? (useDarkNav ? 'bg-paper-100' : 'bg-black') : menuOpen ? 'bg-paper-100' : (darkTextOnTop ? 'bg-black' : 'bg-paper-100')}`}
                    style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
                  />
                  <span
                    className={`absolute left-0 top-1/2 h-2 w-5 translate-y-[2px] rounded-full transition-all duration-500 ${isScrolled ? (useDarkNav ? 'bg-paper-100' : 'bg-black') : menuOpen ? 'bg-paper-100' : (darkTextOnTop ? 'bg-black' : 'bg-paper-100')}`}
                    style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
                  />
                </span>
                <span
                  className={`text-base font-bold tracking-[0.03em] transition-[max-width,opacity,transform,color] duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] md:text-[1.35rem] ${brandTextColor} ${isScrolled ? 'max-w-[340px] translate-y-0 opacity-100 xl:max-w-0 xl:-translate-y-1 xl:overflow-hidden xl:opacity-0' : 'max-w-[340px] translate-y-0 opacity-100 delay-120'}`}
                >
                  CampusIn Trips
                </span>
              </Link>
            </div>

            <nav
              className={`hidden items-center gap-6 text-[0.84rem] font-semibold tracking-[0.02em] transition-colors duration-500 xl:flex ${isScrolled ? (useDarkNav ? 'text-paper-100' : 'text-[#121317]') : menuOpen ? 'text-paper-100' : (darkTextOnTop ? 'text-[#121317]' : 'text-paper-100')}`}
            >
              {links.map((link) => (
                <a
                  key={link.label}
                  data-nav-link
                  href={link.href}
                  className={`transition ${isScrolled ? (useDarkNav ? 'hover:text-paper-300' : 'hover:text-black') : (darkTextOnTop ? 'hover:text-black/70' : 'hover:text-paper-300')} ${link.label === 'HOME' ? 'font-semibold' : ''}`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-1 items-center justify-end gap-3">
              <div className="hidden items-center gap-2 xl:flex">
                <a
                  href="/#trips"
                  className={`rounded-full border px-5 py-2 text-xs font-bold transition-all duration-500 ${isScrolled ? (useDarkNav ? 'border-transparent bg-white !text-black hover:bg-gray-100' : 'border-transparent bg-[#EA580C] !text-[#ffffff] hover:brightness-105') : (darkTextOnTop ? 'border-transparent bg-[#EA580C] !text-[#ffffff] hover:brightness-105' : 'border-transparent bg-white !text-black hover:bg-gray-100')}`}
                >
                  Plan Your Escape
                </a>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className={`inline-flex h-10 w-11 items-center justify-center rounded-full border xl:hidden ${isScrolled ? (useDarkNav ? 'border-paper-100/55 text-paper-100' : 'border-black/50 text-black') : menuOpen ? 'border-paper-100/55 text-paper-100' : (darkTextOnTop ? 'border-black/50 text-black' : 'border-paper-100/50 text-paper-100')}`}
                aria-label="Open menu"
              >
                <span className="sr-only">Open menu</span>
                <span className="flex flex-col items-end gap-1" aria-hidden="true">
                  <span className="h-[1.5px] w-3.5 rounded-full bg-current" />
                  <span className="h-[1.5px] w-5 rounded-full bg-current" />
                  <span className="h-[1.5px] w-4 rounded-full bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu links={links} open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
