import { useState, useMemo } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { TicketPrinter } from '../components/ui/TicketPrinter'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/sections/Footer'
import { navLinks } from '../data/home'
import {
  Location01Icon,
  Calendar03Icon,
  Clock01Icon,
  CheckmarkCircle02Icon,
  CancelCircleIcon,
  ArrowDown01Icon
} from '@hugeicons/core-free-icons'

const itinerary = [
  {
    day: 'Day 1',
    title: 'Overnight Journey | Chandigarh ➔ Manali',
    detail: '11:00 PM departure from Chandigarh. Group assembles and begins the journey with two comfort halts on the way.',
  },
  {
    day: 'Day 2',
    title: 'Manali Local Sightseeing',
    detail: 'Explore the beautiful hill town of Manali including the famous Hadimba Temple, Vashisht Temple, and the lively Mall Road.',
  },
  {
    day: 'Day 3',
    title: 'Sissu & Atal Tunnel Excursion',
    detail: 'Drive through the world-famous Atal Tunnel to reach the scenic village of Sissu, surrounded by snow-covered mountains.',
  },
  {
    day: 'Day 4',
    title: 'Kasol & Manikaran Sahib | Return Journey',
    detail: 'Visit Kasol and the sacred Manikaran Sahib Gurudwara. Enjoy café hopping and riverside walks before overnight journey back.',
  },
  {
    day: 'Day 5',
    title: 'Arrival in Chandigarh',
    detail: 'Reach Chandigarh by early morning. Trip closes with assisted group drop.',
  },
]

const inclusions = [
  '4 Star Hotel Accommodation',
  'Comfortable round-trip transportation via Urbania Traveller',
  '2 Breakfasts and 2 Dinners at hotel',
  'Complete sightseeing as per itinerary',
  'Trip captain assistance',
  'Group travel experience',
  'All tolls, parking and driver charges',
]

const exclusions = [
  'Personal expenses',
  'Lunch and snacks',
  'Adventure activities (if opted)',
  'Entry tickets',
  'Expenses due to natural calamities',
  'Anything not mentioned in inclusions',
]

export function TripDetailsPage() {
  const [travelers, setTravelers] = useState(2)
  const [packageOption, setPackageOption] = useState('Quad Sharing')
  const [startDate, setStartDate] = useState('2026-03-20')
  const [endDate, setEndDate] = useState('2026-03-24')
  
  const [openAccordion, setOpenAccordion] = useState<number | null>(null)
  
  const pricePerPerson = 6499
  const total = useMemo(() => pricePerPerson * travelers, [travelers])

  return (
    <div className="bg-[#faf9f6] min-h-screen text-[#121317] flex flex-col">
      <Header links={navLinks} darkTextOnTop={true} alwaysDarkScrolledNav={true} />
      <main className="mx-auto max-w-[1280px] w-full px-4 pt-28 pb-8 md:pt-32 md:pb-12 md:px-8 flex-1">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-x-10 gap-y-10 xl:gap-y-0">
          
          {/* Top Section: Title & Image */}
          <div className="flex flex-col xl:col-start-1 xl:row-start-1 order-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h1 className="text-3xl md:text-[2.5rem] font-bold tracking-tight">Manali — Sissu & Kasol</h1>
              <div className="inline-flex rounded-full bg-[#f4f5f6] px-4 py-1.5 text-[0.75rem] font-medium text-[#6b7280]">
                Group Trips · Weekend Getaways
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-6 text-sm text-[#5f6775] font-medium">
              <div className="flex items-center gap-1.5">
                <HugeiconsIcon icon={Location01Icon} size={16} />
                <span>Manali, Himachal Pradesh</span>
              </div>
              <div className="flex items-center gap-1.5">
                <HugeiconsIcon icon={Calendar03Icon} size={16} />
                <span>Mar 20 - Mar 24</span>
              </div>
              <div className="flex items-center gap-1.5">
                <HugeiconsIcon icon={Clock01Icon} size={16} />
                <span>5 Days / 4 Nights</span>
              </div>
            </div>

            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=80"
              alt="Mountain Landscape"
              className="mt-6 h-[400px] w-full rounded-2xl object-cover"
            />
          </div>

          {/* Bottom Section: Details & Itinerary */}
          <div className="flex flex-col xl:col-start-1 xl:row-start-2 order-3 xl:mt-8">
            <div className="rounded-xl bg-[#f8f9fa] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-4 border border-black/5">
              <div>
                <p className="text-[0.65rem] font-bold tracking-widest text-[#8b92a1] uppercase">Group Size</p>
                <p className="mt-1 font-semibold text-[#111827]">Fixed Group Size</p>
              </div>
              <div>
                <p className="text-[0.65rem] font-bold tracking-widest text-[#8b92a1] uppercase">Stay</p>
                <p className="mt-1 font-semibold text-[#111827]">Premium Boutique</p>
              </div>
              <div>
                <p className="text-[0.65rem] font-bold tracking-widest text-[#8b92a1] uppercase">Transport</p>
                <p className="mt-1 font-semibold text-[#111827]">Private Tempo</p>
              </div>
              <div>
                <p className="text-[0.65rem] font-bold tracking-widest text-[#8b92a1] uppercase">Meals</p>
                <p className="mt-1 font-semibold text-[#111827]">Breakfast & Dinner</p>
              </div>
            </div>

            <section className="mt-12">
              <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Trip Highlights</h2>
              <div className="mt-6 space-y-4 text-[0.95rem] leading-[1.7] text-[#606877]">
                <p>
                  Experience the perfect Himalayan escape with our Manali — Sissu — Kasol group trip from Chandigarh. This 4 Nights 5 Days curated journey blends scenic landscapes, mountain adventures, and vibrant local culture.
                </p>
                <p>
                  The journey begins with an overnight drive from Chandigarh to Manali in a comfortable luxury traveller. Explore the beautiful hill town of Manali including the famous Hadimba Temple, Vashisht Temple, and the lively Mall Road.
                </p>
                <p>
                  The adventure continues with a breathtaking drive through the world-famous Atal Tunnel to reach the scenic village of Sissu, surrounded by snow-covered mountains and stunning landscapes.
                </p>
                <p>
                  The final highlight of the trip is the beautiful Parvati Valley where you will visit Kasol and the sacred Manikaran Sahib Gurudwara. Enjoy café hopping, riverside walks, and the relaxed Himalayan vibe before returning to Chandigarh.
                </p>
                <p>
                  Travel with like-minded explorers, stay in comfortable hotels, enjoy bonfire nights, and create unforgettable memories with the Third Space Travel community.
                </p>
              </div>
            </section>

            <section className="mt-14 mb-10">
              <h2 className="text-xl font-bold uppercase tracking-wider text-[#111827] mb-6">Day-Wise Itinerary</h2>
              <div className="space-y-3">
                {itinerary.map((item, index) => {
                  const isOpen = openAccordion === index
                  return (
                    <div key={item.day} className="rounded-xl border border-[#e5e7eb] bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? null : index)}
                        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-gray-50"
                      >
                        <span className="font-medium text-[#111827]">{item.day}: {item.title}</span>
                        <HugeiconsIcon
                          icon={ArrowDown01Icon}
                          size={20}
                          className={`text-[#6b7280] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-sm text-[#4b5563] leading-relaxed">
                          {item.detail}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          </div>

          {/* Right Column Top (Pricing & Booking) */}
          <div className="w-full shrink-0 xl:col-start-2 xl:row-start-1 order-2">
            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
              <div className="flex items-end justify-between border-b border-gray-100 pb-4">
                <div>
                  <p className="text-3xl font-bold text-[#111827]">
                    ₹{pricePerPerson.toLocaleString('en-IN')}
                  </p>
                  <p className="mt-1 text-xs text-[#6b7280]">per person, all-inclusive</p>
                </div>
                <p className="text-[0.65rem] text-[#8b92a1] mb-1">Verified experiences</p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[0.7rem] font-bold text-[#374151] mb-1.5">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-[0.7rem] font-bold text-[#374151] mb-1.5">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-[0.7rem] font-bold text-[#374151] mb-1.5">Travelers</label>
                <div className="relative">
                  <input
                    type="number"
                    min={1}
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value) || 1)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#6b7280]">people</span>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-[0.7rem] font-bold text-[#374151] mb-1.5">Package Option</label>
                <select
                  value={packageOption}
                  onChange={(e) => setPackageOption(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black appearance-none"
                >
                  <option>Quad Sharing</option>
                  <option>Triple Sharing</option>
                  <option>Double Sharing</option>
                </select>
              </div>

              <TicketPrinter
                customerName={`${travelers} Traveler${travelers > 1 ? 's' : ''}`}
                product={`Manali - ${packageOption}`}
                totalAmount={`₹${total.toLocaleString('en-IN')}`}
              />

              <div className="mt-4 flex items-center justify-between text-xs">
                <p className="text-[#6b7280]">Total for {travelers} people</p>
                <p className="font-bold text-[#111827]">₹{total.toLocaleString('en-IN')} Incl. transport & stay</p>
              </div>
            </div>
          </div>

          {/* Right Column Bottom (Inclusions & Safety) */}
          <div className="w-full shrink-0 space-y-6 xl:col-start-2 xl:row-start-2 order-4">
            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
              <ul className="space-y-4 text-[0.85rem] text-[#4b5563]">
                {inclusions.map((item) => (
                  <li key={item} className="flex gap-3">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={18} className="text-[#22c55e] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
                {exclusions.map((item) => (
                  <li key={item} className="flex gap-3">
                    <HugeiconsIcon icon={CancelCircleIcon} size={18} className="text-[#ef4444] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#f4f5f6] p-6 text-[0.85rem] text-[#4b5563]">
              <h3 className="font-bold text-[#111827] text-base mb-3">Safety & Trust</h3>
              <div className="space-y-3">
                <p>Dedicated Trip Captain accompanies the group 24/7.</p>
                <p>Emergency support protocols & first aid kit available.</p>
                <p>Verified hotels and transport partners only.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
