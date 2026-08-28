import { HeroParallax, type HeroParallaxItem } from '../godui/HeroParallax'

const photos: HeroParallaxItem[] = [
  { title: 'Cliff Morning', thumbnail: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Group Moments', thumbnail: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Circle Hike', thumbnail: 'https://images.unsplash.com/photo-1501556424050-d4816356b73e?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Jaisalmer Fort', thumbnail: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Camp Stories', thumbnail: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Forest Pass', thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Valley Trail', thumbnail: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Ridge Walk', thumbnail: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Peak Time', thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Bus Window', thumbnail: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Sunset Halt', thumbnail: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Trail Bond', thumbnail: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Highland Air', thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Camp Circle', thumbnail: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Route 27', thumbnail: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Lakeside Pause', thumbnail: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Camp Laughs', thumbnail: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Trail Team', thumbnail: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Sunrise Ridge', thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Forest Friends', thumbnail: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Valley Evening', thumbnail: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Night Bonfire', thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Summit Friends', thumbnail: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=80' },
  { title: 'River Bend', thumbnail: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=80' },
]

export function PhotoBoothSection() {
  return (
    <section id="stories" className="overflow-x-hidden bg-[#0b1412] text-[#f4f4f1]">
      <HeroParallax
        products={photos}
        className="pb-14"
        header={
          <div className="mx-auto w-full max-w-[1660px] px-5 pt-16 md:px-8 md:pt-20">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <div>
                <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-[#EA580C] uppercase">The Tribe in Action</p>
                <h2 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] md:text-6xl lg:text-7xl">
                  These are stock photos.
                  <br />
                  <span className="font-serif italic text-[#fb923c]">Your memories go here next.</span>
                </h2>
                <p className="mt-4 font-caveat text-3xl text-[#fdba74]">Memories loading...</p>
              </div>
              <p className="max-w-[640px] text-base leading-relaxed text-[#dce4dd] md:text-xl">
                We are using placeholders right now. Once you share your trip photos, this section becomes your real
                memory wall with your students, moments, and stories.
              </p>
            </div>
          </div>
        }
      />
    </section>
  )
}
