import { PixelGrid } from '../godui/PixelGrid'

const footerColumns = [
  {
    heading: 'Trips',
    links: ['Upcoming Trips', 'Custom Campus Plan', 'How It Works', 'Pricing'],
  },
  {
    heading: 'Company',
    links: ['About CampusIn', 'Stories', 'Campus Ambassadors', 'Contact'],
  },
  {
    heading: 'Resources',
    links: ['FAQ', 'Safety', 'Travel Checklist', 'Support'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Refund Policy'],
  },
]

export function Footer() {
  return (
    <footer className="cream-dot-texture bg-[#f7f4e9] px-4 pb-5 md:px-8 md:pb-8">
      <div className="relative mx-auto w-full max-w-[1680px] overflow-hidden rounded-[2rem] border border-white/15 bg-[#060606] px-6 py-10 text-[#f6f1e3] md:px-10 md:py-14 lg:px-14">
        <PixelGrid className="z-0" color="#f6f1e3" maxOpacity={0.28} interactive={false} gridGap={9} squareSize={3} />

        <div className="relative z-10">
          <div className="grid gap-8 border-b border-white/15 pb-10 lg:grid-cols-[1.55fr_1fr] lg:items-center">
            <div>
              <h2 className="text-5xl leading-[0.96] font-semibold tracking-[-0.02em] md:text-6xl lg:text-7xl">
                Plan less.
                <br />
                <span className="text-[#cfc5ad]">Travel better.</span>
              </h2>
              <p className="mt-6 font-serif text-2xl text-[#dacfba] md:text-3xl">Your campus memories start with one call.</p>
            </div>

            <div className="lg:border-l lg:border-white/15 lg:pl-10">
              <p className="max-w-md text-lg leading-relaxed text-[#d8cebc] md:text-xl">
                Book a focused call to plan destinations, dates, budgets, and experiences tailored for your student community.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex h-12 items-center rounded-full border border-[#d8cebc]/65 bg-[#f6f1e3]/8 px-7 text-base font-semibold text-[#f6f1e3] transition hover:bg-[#f6f1e3]/16"
              >
                Book Campus Call
              </a>
            </div>
          </div>

          <div className="grid gap-10 border-b border-white/15 py-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
            <div>
              <p className="text-4xl font-semibold tracking-[-0.02em]">CampusIn Trips</p>
              <p className="mt-4 max-w-sm text-xl leading-relaxed text-[#d8cebc]">
                Curated student journeys designed for friendships, stories, and growth beyond campus walls.
              </p>
              <div className="mt-6 flex gap-3">
                {['X', 'IG', 'IN'].map((label) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="inline-flex h-11 min-w-11 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-3 text-sm font-semibold text-[#f6f1e3] transition hover:bg-white/12"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {footerColumns.map((column) => (
              <div key={column.heading}>
                <p className="mb-3 text-xs tracking-[0.16em] text-[#cbbfa4] uppercase">{column.heading}</p>
                <ul className="space-y-2.5 text-lg text-[#f6f1e3]">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="transition hover:text-[#cbbfa4]">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-6 text-base text-[#cbbfa4] md:flex md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} CampusIn Trips. All rights reserved.</p>
            <div className="mt-3 flex gap-5 md:mt-0">
              <a href="#" className="transition hover:text-[#f6f1e3]">
                Documentation
              </a>
              <a href="#" className="transition hover:text-[#f6f1e3]">
                Changelog
              </a>
              <a href="#" className="transition hover:text-[#f6f1e3]">
                hello@campusin.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
