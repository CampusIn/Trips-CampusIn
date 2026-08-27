export type NavLink = {
  label: string
  href: string
}

export type TripCard = {
  title: string
  duration: string
  blurb: string
  image: string
}

export type UpcomingTrip = {
  title: string
  date: string
  duration: string
  tags: string[]
  price: string
  image: string
}

export type Testimonial = {
  quote: string
  name: string
  role: string
}

export type Faq = {
  question: string
  answer: string
}

export const navLinks: NavLink[] = [
  { label: 'HOME', href: '#' },
  { label: 'TRIPS', href: '#group-trips' },
  { label: 'STORIES', href: '#stories' },
  { label: 'HOW IT WORKS', href: '#how-it-works' },
  { label: 'CONTACT', href: '#contact' },
]

export const trustPoints = [
  { value: '120+', label: 'Curated Group Journeys' },
  { value: '34', label: 'Countries Activated' },
  { value: '4.9/5', label: 'Average Traveler Rating' },
  { value: '24/7', label: 'On-Trip Host Support' },
]

export const featuredTrips: TripCard[] = [
  {
    title: 'Tuscan Slow Living Escape',
    duration: '8 days · Italy',
    blurb:
      'Vineyard stays, private culinary workshops, and village walks paced for deep connection.',
    image:
      'https://images.unsplash.com/photo-1533652478500-ded56eeb0e6e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Moroccan Atlas Collective',
    duration: '10 days · Morocco',
    blurb:
      'Riads, mountain air, and immersive local hosts that move your group beyond the usual itinerary.',
    image:
      'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Iceland Midnight Light Week',
    duration: '7 days · Iceland',
    blurb:
      'Wellness-led adventure with geothermal rituals, glacier landscapes, and cinematic pacing.',
    image:
      'https://images.unsplash.com/photo-1499696010181-8c1f1f9ea8ac?auto=format&fit=crop&w=1200&q=80',
  },
]

export const upcomingTrips: UpcomingTrip[] = [
  {
    title: 'Manali - Sissu & Kasol',
    date: 'Mar 20',
    duration: '5D/4N',
    tags: ['Group trips', 'Weekend Getaways'],
    price: '6,499.00',
    image:
      'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'McLeodganj - Dharamkot & Triund Trek',
    date: 'Mar 20',
    duration: '5D/4N',
    tags: ['Group Trips'],
    price: '6,999.00',
    image:
      'https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Mussoorie - Landour & Dalai Hills',
    date: 'Mar 20',
    duration: '5D/4N',
    tags: ['Group Trip', 'Weekend Getaways'],
    price: '7,499.00',
    image:
      'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1200&q=80',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'Every detail felt intentional. We had real space to reset, connect, and travel without pressure.',
    name: 'Ariana Fields',
    role: 'Founder Retreat Host',
  },
  {
    quote:
      'Their team made a 26-person experience feel effortless. It was elevated, smooth, and deeply human.',
    name: 'Cole Martin',
    role: 'Community Director',
  },
  {
    quote:
      'The balance of logistics and magic was unreal. We left with stronger relationships and clear minds.',
    name: 'Noor Patel',
    role: 'Brand Partnerships Lead',
  },
]

export const faqs: Faq[] = [
  {
    question: 'Who are these trips designed for?',
    answer:
      'Our group journeys are made for teams, communities, and friend groups that value design-led travel with seamless logistics and meaningful cultural moments.',
  },
  {
    question: 'Can we customize destinations and pacing?',
    answer:
      'Yes. We start from your goals, preferred destination profile, and trip intensity, then shape an itinerary around your ideal rhythm.',
  },
  {
    question: 'What is included in your planning service?',
    answer:
      'We handle sourcing, itinerary design, accommodations, local coordination, and host support, with transparent budgeting and pre-trip guidance.',
  },
  {
    question: 'How far in advance should we start?',
    answer:
      'For best availability and pricing, we recommend starting 4-8 months before travel. Fast-track timelines are possible for select destinations.',
  },
]
