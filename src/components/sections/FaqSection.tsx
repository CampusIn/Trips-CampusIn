import { Accordion, type AccordionItem } from '../godui/Accordion'
import { Container } from '../ui/Container'

const placeholderFaqs: AccordionItem[] = [
  {
    value: 'q-1',
    title: 'How early should I book a CampusIn trip?',
    content:
      'Placeholder answer: Most groups lock dates early so planning, approvals, and student coordination happen smoothly.',
  },
  {
    value: 'q-2',
    title: 'Are transport and stay included in the package?',
    content: 'Placeholder answer: Trip inclusions can cover travel, accommodation, and key activities depending on the itinerary.',
  },
  {
    value: 'q-3',
    title: 'Can we customize destinations and activities?',
    content: 'Placeholder answer: Yes, itinerary blocks are flexible and can be curated for your campus group preferences.',
  },
  {
    value: 'q-4',
    title: 'What safety support is available during trips?',
    content: 'Placeholder answer: On-ground coordination, emergency protocols, and verified partners are included in standard operations.',
  },
  {
    value: 'q-5',
    title: 'Can faculty coordinators join the full trip?',
    content: 'Placeholder answer: Faculty leads can join throughout the program and get support from pre-departure planning to return.',
  },
  {
    value: 'q-6',
    title: 'How does payment and confirmation work?',
    content: 'Placeholder answer: Seats are blocked after initial confirmation, followed by milestone-based payments and final trip lock-in.',
  },
]

export function FaqSection() {
  return (
    <section className="cream-dot-texture bg-[#f7f4e9] py-16 md:py-20" id="faq">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="max-w-xl pt-2">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-ink-600 uppercase">FAQ</p>
            <h2 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] text-ink-950 md:text-5xl">
              Frequently
              <br />
              Asked <span className="font-serif italic">Questions</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-700 md:text-lg md:leading-[1.5]">
              Everything you need to know before planning your next campus adventure.
            </p>
          </div>

          <Accordion items={placeholderFaqs} defaultValue="q-1" animation="spring" className="w-full lg:ml-auto lg:max-w-[36rem]" />
        </div>
      </Container>
    </section>
  )
}
