import type { NavLink } from '../../data/home'

type MobileMenuProps = {
  links: NavLink[]
  open: boolean
  onClose: () => void
}

export function MobileMenu({ links, open, onClose }: MobileMenuProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/72 transition-opacity duration-300 xl:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed right-0 top-0 z-50 h-full w-[86vw] max-w-[340px] border-l border-white/20 bg-black p-6 text-[#f7f4e9] backdrop-blur-xl transition-transform duration-500 xl:hidden ${open ? 'translate-x-0' : 'translate-x-full'}`}
        aria-hidden={!open}
      >
        <div className="mb-8 flex items-center justify-between">
          <p className="text-xl font-bold tracking-[0.03em]">CampusIn Trips</p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/30 px-3 py-1 text-sm transition hover:bg-white hover:text-black"
          >
            Close
          </button>
        </div>
        <nav className="flex flex-col gap-4 text-base font-semibold tracking-[0.01em]">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={onClose} className="border-b border-white/12 pb-2.5 text-[#f7f4e9] transition hover:text-[#cfc5ad]">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="/#trips"
          onClick={onClose}
          className="mt-8 block text-center w-full rounded-full border border-white/35 bg-[#f7f4e9] px-6 py-2.5 text-sm font-bold text-black transition hover:bg-[#eae4d2]"
        >
          Plan Your Escape
        </a>
      </aside>
    </>
  )
}
