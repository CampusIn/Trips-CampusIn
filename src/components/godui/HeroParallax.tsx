import {
  type MotionValue,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import * as React from 'react'

export type HeroParallaxItem = {
  title: string
  thumbnail: string
  href?: string
}

export type HeroParallaxProps = React.HTMLAttributes<HTMLDivElement> & {
  products: HeroParallaxItem[]
  header?: React.ReactNode
  scrollContainer?: React.RefObject<HTMLElement | null>
}

const SPRING = { stiffness: 320, damping: 32, mass: 0.9 } as const
const FALLBACK_THUMBNAIL =
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'

function handleImageError(event: React.SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget

  if (image.src !== FALLBACK_THUMBNAIL) {
    image.src = FALLBACK_THUMBNAIL
  }
}

function ProductCard({
  product,
  translate,
}: {
  product: HeroParallaxItem
  translate: MotionValue<number>
}) {
  const Wrapper = product.href ? motion.a : motion.div
  return (
    <Wrapper
      style={{ x: translate }}
      whileHover={{ y: -16 }}
      transition={SPRING}
      href={product.href}
      className="group/card relative h-44 w-[70vw] shrink-0 overflow-hidden rounded-[1rem] sm:h-56 sm:w-[20rem] sm:rounded-[1.2rem] lg:h-64 lg:w-[24rem] lg:rounded-[1.35rem]"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        draggable={false}
        className="absolute inset-0 size-full object-cover"
        onError={handleImageError}
      />
      <div className="pointer-events-none absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
      <h3 className="absolute bottom-4 left-4 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover/card:opacity-100">
        {product.title}
      </h3>
    </Wrapper>
  )
}

const HeroParallax = React.forwardRef<HTMLDivElement, HeroParallaxProps>(
  ({ products, header, className, scrollContainer, ...props }, ref) => {
    const reduce = useReducedMotion()
    const [viewportWidth, setViewportWidth] = React.useState(1440)
    const containerRef = React.useRef<HTMLDivElement>(null)

    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement)

    React.useEffect(() => {
      const update = () => setViewportWidth(window.innerWidth)
      update()
      window.addEventListener('resize', update)
      return () => window.removeEventListener('resize', update)
    }, [])

    const rows = React.useMemo(() => {
      const chunkSize = 4
      const chunks: HeroParallaxItem[][] = []

      for (let index = 0; index < products.length; index += chunkSize) {
        const chunk = products.slice(index, index + chunkSize)
        if (chunk.length > 0) {
          chunks.push(chunk)
        }
      }

      return chunks
    }, [products])

    const { scrollYProgress } = useScroll({
      target: containerRef,
      container: scrollContainer,
      offset: ['start start', 'end start'],
    })

    const distance = viewportWidth < 640 ? 280 : viewportWidth < 1024 ? 520 : 960

    const translateXBase = useTransform(scrollYProgress, [0, 1], [0, distance])
    const translateXReverseBase = useTransform(scrollYProgress, [0, 1], [0, -distance])
    const rotateXBase = useTransform(scrollYProgress, [0, 0.2], [14, 0])
    const opacityBase = useTransform(scrollYProgress, [0, 0.2], [0.3, 1])
    const rotateZBase = useTransform(scrollYProgress, [0, 0.2], [14, 0])
    const translateYBase = useTransform(scrollYProgress, [0, 0.2], [-420, 160])

    const translateX = useSpring(translateXBase, SPRING)
    const translateXReverse = useSpring(translateXReverseBase, SPRING)
    const rotateX = useSpring(rotateXBase, SPRING)
    const opacity = useSpring(opacityBase, SPRING)
    const rotateZ = useSpring(rotateZBase, SPRING)
    const translateY = useSpring(translateYBase, SPRING)

    const heightMetrics =
      viewportWidth >= 1024
        ? { card: 256, gap: 24, header: 520, trail: 220 }
        : viewportWidth >= 640
          ? { card: 224, gap: 16, header: 460, trail: 180 }
          : { card: 176, gap: 12, header: 400, trail: 150 }

    const sectionHeightPx =
      heightMetrics.header +
      rows.length * heightMetrics.card +
      Math.max(rows.length - 1, 0) * heightMetrics.gap +
      heightMetrics.trail

    if (reduce) {
      return (
        <div ref={containerRef} className={`py-10 ${className ?? ''}`} {...props}>
          {header}
          <div className="mx-auto grid max-w-[1660px] grid-cols-2 gap-3 px-4 sm:gap-4 lg:grid-cols-3">
            {products.slice(0, 12).map((product) => (
              <div key={product.title} className="relative h-40 w-full overflow-hidden rounded-[1rem] sm:h-52 lg:h-64 lg:rounded-[1.2rem]">
                <img src={product.thumbnail} alt={product.title} className="size-full object-cover" onError={handleImageError} />
              </div>
            ))}
          </div>
        </div>
      )
    }

    return (
      <div
        ref={containerRef}
        className={`relative flex flex-col overflow-hidden [perspective:1000px] [transform-style:preserve-3d] ${className ?? ''}`}
        style={{ height: `${sectionHeightPx}px` }}
        {...props}
      >
        {header}
        <motion.div style={{ rotateX, rotateZ, translateY, opacity }} className="[transform-style:preserve-3d] will-change-transform">
          {rows.map((row, rowIndex) => {
            const reverse = rowIndex % 2 === 0
            const translate = reverse ? translateX : translateXReverse

            return (
              <motion.div
                key={`row-${rowIndex}`}
                className={`flex w-max gap-3 lg:gap-4 ${reverse ? 'flex-row-reverse' : 'flex-row'} ${rowIndex === rows.length - 1 ? '' : 'mb-4 lg:mb-6'}`}
              >
                {row.map((product) => (
                  <ProductCard key={product.title} product={product} translate={translate} />
                ))}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    )
  },
)

HeroParallax.displayName = 'HeroParallax'

export { HeroParallax }
