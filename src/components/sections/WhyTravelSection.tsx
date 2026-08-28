import { ScrollStack } from '../godui/ScrollStack'

type Reason = {
  icon: string
  title: string
  detail: string
}

const reasons: Reason[] = [
  {
    icon: 'shield',
    title: 'Safer Group Travel by Design',
    detail:
      'Every trip runs with verified stays, curated routes, and on-ground coordination so students can enjoy the journey without uncertainty.',
  },
  {
    icon: 'spark',
    title: 'Campus Vibe, Better Itinerary',
    detail:
      'We shape each plan around what student groups actually want: social moments, scenic stops, local experiences, and enough breathing room.',
  },
  {
    icon: 'wallet',
    title: 'Transparent Pricing, No Surprises',
    detail:
      'Clear inclusions, clear exclusions, and no last-minute hidden charges. You know what you are paying for before seats are confirmed.',
  },
  {
    icon: 'users',
    title: 'Hosts Who Actually Support You',
    detail:
      'From departure to return, our trip hosts handle logistics and on-spot issues so your group can focus on memories, not coordination stress.',
  },
]

function ReasonIcon({ icon }: { icon: string }) {
  if (icon === 'shield') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path d="M12 3.5 5 6.4v5.4c0 4.7 2.8 7.8 7 8.7 4.2-.9 7-4 7-8.7V6.4L12 3.5Z" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    )
  }

  if (icon === 'spark') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path d="m12 3.5 2.1 4.7 4.9.7-3.6 3.6.9 5-4.3-2.4-4.3 2.4.9-5L5 8.9l4.9-.7L12 3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    )
  }

  if (icon === 'wallet') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="3.5" y="6" width="17" height="12" rx="2.8" stroke="currentColor" strokeWidth="1.8" />
        <path d="M15 12h5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="14.2" cy="12" r="0.8" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path d="M16 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM8 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M2.5 20a5.5 5.5 0 0 1 11 0M13 20a4.5 4.5 0 0 1 9 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function WhyTravelSection() {
  const renderReasonCard = (reason: Reason, index: number) => (
    <article
      key={reason.title}
      className="mx-auto w-full rounded-[2rem] border border-[#d5cdb8] bg-[#f7f4e9] p-6 text-[#131416] shadow-[0_24px_70px_-42px_rgba(0,0,0,0.8)] md:p-8"
    >
      <div className="mb-8 flex items-center justify-between">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d5cdb8] bg-[#efe8d8] text-[#131416]">
          <ReasonIcon icon={reason.icon} />
        </span>
        <span className="font-serif text-4xl leading-none text-[#a89a7b] md:text-5xl">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <h3 className="text-xl leading-tight font-bold tracking-[-0.02em] md:text-2xl">{reason.title}</h3>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#3c403f] md:text-lg">{reason.detail}</p>
    </article>
  )

  return (
    <section
      id="how-it-works"
      className="relative bg-[#0a0a0a] py-14 text-white [background-image:radial-gradient(circle_at_center,rgba(255,255,255,0.24)_1px,transparent_1px)] [background-size:28px_28px] md:py-18"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 lg:px-8">
        <div className="relative lg:hidden">
          <div className="sticky top-0 z-20 flex h-[41vh] min-h-[250px] flex-col items-start justify-center bg-[#0a0a0a] pb-2 [background-image:radial-gradient(circle_at_center,rgba(255,255,255,0.24)_1px,transparent_1px)] [background-size:28px_28px]">
            <p className="mb-3 text-[0.65rem] tracking-[0.16em] text-white/70 uppercase">Why Travel With Us?</p>
            <h2 className="text-3xl leading-[1.07] font-semibold tracking-[-0.02em] md:text-5xl">
              Explore.
              {' '}
              Connect.
              {' '}
              Discover.
              <br />
              <span className="font-serif italic">Together.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/78 md:text-xl">
              Join curated student group trips designed for real connections. Explore breathtaking destinations, make lifelong friends, and experience the world without the stress of planning.
            </p>
            <p className="mt-2 font-caveat text-3xl text-white/70">Worth the trip.</p>
          </div>

          <ScrollStack className="-mt-6 min-h-[185vh] sm:min-h-[210vh]" baseScale={0.92} peek={16} blur pinTop="20vh">
            {reasons.map(renderReasonCard)}
          </ScrollStack>
        </div>

        <div className="hidden gap-12 lg:grid lg:grid-cols-[0.95fr_1.3fr]">
          <div className="sticky top-0 flex h-screen flex-col items-start justify-center self-start">
            <p className="mb-3 text-[0.65rem] tracking-[0.16em] text-white/70 uppercase">Why Travel With Us?</p>
            <h2 className="text-3xl leading-[1.07] font-semibold tracking-[-0.02em] md:text-5xl">
              Explore.
              {' '}
              Connect.
              {' '}
              Discover.
              <br />
              <span className="font-serif italic">Together.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/78 md:text-xl">
              Join curated student group trips designed for real connections. Explore breathtaking destinations, make lifelong friends, and experience the world without the stress of planning.
            </p>
            <p className="mt-2 font-caveat text-3xl text-white/70">Worth the trip.</p>
          </div>

          <ScrollStack className="min-h-[285vh]" baseScale={0.9} peek={20} blur pinTop="10vh">
            {reasons.map(renderReasonCard)}
          </ScrollStack>
        </div>
      </div>
    </section>
  )
}
