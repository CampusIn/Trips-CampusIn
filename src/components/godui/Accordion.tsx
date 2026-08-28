import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import * as React from 'react'

export type AccordionItem = {
  value: string
  title: React.ReactNode
  content: React.ReactNode
  disabled?: boolean
}

export type AccordionAnimation = 'smooth' | 'spring' | 'bounce'

const MOTION_PRESETS: Record<
  AccordionAnimation,
  {
    height: { bounce: number; duration: number }
    content: { bounce: number; duration: number }
    lift: number
  }
> = {
  smooth: {
    height: { bounce: 0, duration: 0.4 },
    content: { bounce: 0, duration: 0.4 },
    lift: 6,
  },
  spring: {
    height: { bounce: 0.05, duration: 0.45 },
    content: { bounce: 0.3, duration: 0.5 },
    lift: 10,
  },
  bounce: {
    height: { bounce: 0.12, duration: 0.5 },
    content: { bounce: 0.55, duration: 0.6 },
    lift: 14,
  },
}

export type AccordionProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> & {
  items: AccordionItem[]
  type?: 'single' | 'multiple'
  defaultValue?: string | string[]
  collapsible?: boolean
  animation?: AccordionAnimation
}

const PlusIcon = (
  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#111218] text-2xl leading-none text-white [transition:transform_250ms_ease,background_250ms_ease] group-data-[open=true]:rotate-45 group-data-[open=true]:bg-[#e36a2a]">
    +
  </span>
)

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ items, type = 'single', defaultValue, collapsible = true, animation = 'smooth', className, ...props }, ref) => {
    const reduceMotion = useReducedMotion()
    const preset = MOTION_PRESETS[animation]
    const heightSpring = { type: 'spring' as const, ...preset.height }
    const contentSpring = { type: 'spring' as const, ...preset.content }
    const [open, setOpen] = React.useState<string[]>(() => {
      if (defaultValue === undefined) return []
      return Array.isArray(defaultValue) ? defaultValue : [defaultValue]
    })

    const toggle = (value: string) => {
      setOpen((current) => {
        const isOpen = current.includes(value)
        if (type === 'single') {
          if (isOpen) return collapsible ? [] : current
          return [value]
        }

        return isOpen ? current.filter((v) => v !== value) : [...current, value]
      })
    }

    return (
      <div
        ref={ref}
        className={`flex w-full flex-col gap-4 ${className ?? ''}`}
        {...props}
      >
        {items.map((item) => {
          const isOpen = open.includes(item.value)
          const panelId = `accordion-panel-${item.value}`
          const triggerId = `accordion-trigger-${item.value}`

          return (
            <div key={item.value} className="group overflow-hidden rounded-3xl border border-[#d8dbe1] bg-[#f3f5f8]" data-open={isOpen}>
              <h3 className="flex">
                <button
                  type="button"
                  id={triggerId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  disabled={item.disabled}
                  onClick={() => toggle(item.value)}
                  className="flex flex-1 items-center justify-between gap-4 px-6 py-6 text-left text-lg font-bold text-ink-950 [transition:background_150ms_ease] group-data-[open=false]:hover:bg-[#eef1f6] focus:outline-none disabled:pointer-events-none disabled:opacity-50 md:text-xl"
                >
                  {item.title}
                  {PlusIcon}
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    key="content"
                    initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{
                      height: heightSpring,
                      opacity: { duration: 0.2 },
                    }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      initial={reduceMotion ? false : { y: -preset.lift }}
                      animate={{ y: 0 }}
                      transition={reduceMotion ? undefined : { ...contentSpring, delay: 0.03 }}
                      className="px-6 pb-6 pt-0 text-sm leading-relaxed text-ink-700 md:text-base"
                    >
                      {item.content}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    )
  },
)

Accordion.displayName = 'Accordion'

export { Accordion }
