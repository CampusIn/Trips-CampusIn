import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import * as React from 'react'

export type TimelineEntry = {
  title: string
  date?: string
  content: React.ReactNode
}

export type ScrollTimelineProps = React.HTMLAttributes<HTMLDivElement> & {
  data: TimelineEntry[]
  container?: React.RefObject<HTMLElement | null>
}

const ScrollTimeline = React.forwardRef<HTMLDivElement, ScrollTimelineProps>(({ data, container, className, ...props }, ref) => {
  const reduce = useReducedMotion()
  const rootRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const [height, setHeight] = React.useState(0)

  React.useLayoutEffect(() => {
    const element = trackRef.current
    if (!element) return
    const measure = () => setHeight(element.getBoundingClientRect().height)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const { scrollYProgress } = useScroll(container ? { container } : { target: trackRef, offset: ['start 10%', 'end 60%'] })

  const progress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 32,
    mass: 0.9,
  })
  const lineOpacity = useTransform(progress, [0, 0.05], [0, 1])

  return (
    <div ref={rootRef} data-slot="scroll-timeline" className={`w-full ${className ?? ''}`} {...props}>
      <div ref={trackRef} className="relative mx-auto max-w-4xl pb-12">
        {data.map((item, index) => (
          <div key={`${item.title}-${index}`} className="flex justify-start pt-6 md:gap-8 md:pt-10">
            <div className="sticky top-22 z-10 flex max-w-xs flex-col items-center self-start md:w-40 md:flex-row md:items-start">
              <div className="absolute left-3 flex size-8 items-center justify-center rounded-full bg-[#f7f4e9] md:left-3">
                <div className="size-3 rounded-full border border-[#cfd5de] bg-[#8c97a8]/30" />
              </div>
              <div className="hidden pl-14 md:block">
                <h3 className="text-lg font-bold text-[#677282] md:text-xl">{item.date ?? item.title}</h3>
                {item.date ? <p className="text-xs text-[#9aa2af]">{item.title}</p> : null}
              </div>
            </div>

            <motion.div
              className="relative w-full pr-2 pl-14 md:pl-4"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={reduce ? { duration: 0 } : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="mb-3 block text-left text-xl font-bold text-[#505b6b] md:hidden">{item.date ?? item.title}</h3>
              {item.content}
            </motion.div>
          </div>
        ))}

        <div
          style={{ height }}
          className="absolute top-0 left-7 w-px overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] bg-[#dde2ea] md:left-7"
        >
          <motion.div
            style={{
              scaleY: reduce ? 1 : progress,
              opacity: reduce ? 1 : lineOpacity,
            }}
            className="absolute inset-0 w-px origin-top rounded-full bg-[linear-gradient(to_top,#2f3136,rgba(47,49,54,0))]"
          />
        </div>
      </div>
    </div>
  )
})

ScrollTimeline.displayName = 'ScrollTimeline'

export { ScrollTimeline }
