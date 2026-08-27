import * as React from 'react'

export type PixelGridProps = React.HTMLAttributes<HTMLDivElement> & {
  squareSize?: number
  gridGap?: number
  flickerChance?: number
  color?: string
  maxOpacity?: number
  interactive?: boolean
  interactionRadius?: number
  interactionStrength?: number
  cursorReveal?: 'hidden' | 'dim'
  width?: number
  height?: number
}

type Pointer = { x: number; y: number; intensity: number; target: number }

function toRGB(input: string): string {
  if (typeof document === 'undefined') return '0, 0, 0'
  try {
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 1
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return '0, 0, 0'
    ctx.fillStyle = input
    ctx.fillRect(0, 0, 1, 1)
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
    return `${r}, ${g}, ${b}`
  } catch {
    return '0, 0, 0'
  }
}

const PixelGrid = React.forwardRef<HTMLDivElement, PixelGridProps>(
  (
    {
      className,
      style,
      squareSize = 4,
      gridGap = 6,
      flickerChance = 0.3,
      color,
      maxOpacity = 0.3,
      interactive = true,
      interactionRadius = 120,
      interactionStrength = 1,
      cursorReveal = 'hidden',
      width,
      height,
      ...props
    },
    ref,
  ) => {
    const containerRef = React.useRef<HTMLDivElement>(null)
    const canvasRef = React.useRef<HTMLCanvasElement>(null)
    const colorRef = React.useRef<string>('0, 0, 0')
    const pointerRef = React.useRef<Pointer>({ x: 0, y: 0, intensity: 0, target: 0 })

    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement)

    React.useEffect(() => {
      const container = containerRef.current
      if (!container) return

      const resolve = () => {
        if (color) {
          colorRef.current = toRGB(color)
          return
        }
        const probe = document.createElement('span')
        probe.className = 'text-foreground'
        probe.style.cssText = 'position:absolute;width:0;height:0;opacity:0'
        container.appendChild(probe)
        colorRef.current = toRGB(getComputedStyle(probe).color)
        probe.remove()
      }

      resolve()
      if (color) return

      const observer = new MutationObserver(resolve)
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'data-theme', 'style'],
      })
      return () => observer.disconnect()
    }, [color])

    React.useEffect(() => {
      const container = containerRef.current
      const canvas = canvasRef.current
      if (!container || !canvas) return

      const ctx = (() => {
        try {
          return canvas.getContext('2d')
        } catch {
          return null
        }
      })()
      if (!ctx) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
      const step = squareSize + gridGap

      let cols = 0
      let rows = 0
      let squares = new Float32Array(0)
      let dpr = 1
      let rafId = 0
      let lastTime = performance.now()
      let visible = true

      const setup = () => {
        const w = width ?? container.clientWidth
        const h = height ?? container.clientHeight
        dpr = window.devicePixelRatio || 1
        canvas.width = Math.floor(w * dpr)
        canvas.height = Math.floor(h * dpr)
        canvas.style.width = `${w}px`
        canvas.style.height = `${h}px`
        cols = Math.max(0, Math.floor(w / step))
        rows = Math.max(0, Math.floor(h / step))
        squares = new Float32Array(cols * rows)
        for (let i = 0; i < squares.length; i += 1) {
          squares[i] = Math.random() * maxOpacity
        }
      }

      const baseline = cursorReveal === 'dim' ? maxOpacity * 0.18 : 0

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        const pointer = pointerRef.current
        const cursorActive = interactive && pointer.intensity > 0.001
        const sizePx = squareSize * dpr

        for (let i = 0; i < cols; i += 1) {
          for (let j = 0; j < rows; j += 1) {
            const base = squares[i * rows + j]
            let opacity: number

            if (!interactive) {
              opacity = base
            } else if (cursorActive) {
              const cx = i * step + squareSize / 2
              const cy = j * step + squareSize / 2
              const dist = Math.hypot(cx - pointer.x, cy - pointer.y)
              const t = Math.max(0, 1 - dist / interactionRadius)
              const reveal = Math.min(1, t * t * (3 - 2 * t) * interactionStrength * pointer.intensity)
              opacity = baseline + (base - baseline) * reveal
            } else {
              opacity = baseline
            }

            if (opacity <= 0.001) continue
            ctx.fillStyle = `rgba(${colorRef.current}, ${opacity})`
            ctx.fillRect(i * step * dpr, j * step * dpr, sizePx, sizePx)
          }
        }
      }

      const animate = (time: number) => {
        const dt = Math.min((time - lastTime) / 1000, 0.1)
        lastTime = time
        for (let i = 0; i < squares.length; i += 1) {
          if (Math.random() < flickerChance * dt) {
            squares[i] = Math.random() * maxOpacity
          }
        }
        const pointer = pointerRef.current
        pointer.intensity += (pointer.target - pointer.intensity) * Math.min(dt * 8, 1)
        draw()
        rafId = requestAnimationFrame(animate)
      }

      const start = () => {
        if (rafId || reduced.matches) return
        lastTime = performance.now()
        rafId = requestAnimationFrame(animate)
      }

      const stop = () => {
        if (rafId) cancelAnimationFrame(rafId)
        rafId = 0
      }

      setup()
      if (reduced.matches) {
        draw()
      } else {
        start()
      }

      const onMove = (event: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        const pointer = pointerRef.current
        pointer.x = event.clientX - rect.left
        pointer.y = event.clientY - rect.top
        pointer.target = 1
      }

      const onLeave = () => {
        pointerRef.current.target = 0
      }

      if (interactive) {
        container.addEventListener('pointermove', onMove)
        container.addEventListener('pointerleave', onLeave)
      }

      const resizeObserver = new ResizeObserver(() => {
        setup()
        if (reduced.matches) draw()
      })

      if (width == null || height == null) resizeObserver.observe(container)

      const intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting
          if (visible) start()
          else stop()
        },
        { threshold: 0 },
      )
      intersectionObserver.observe(container)

      const onReducedChange = () => {
        if (reduced.matches) {
          stop()
          draw()
        } else if (visible) {
          start()
        }
      }
      reduced.addEventListener('change', onReducedChange)

      return () => {
        stop()
        if (interactive) {
          container.removeEventListener('pointermove', onMove)
          container.removeEventListener('pointerleave', onLeave)
        }
        resizeObserver.disconnect()
        intersectionObserver.disconnect()
        reduced.removeEventListener('change', onReducedChange)
      }
    }, [squareSize, gridGap, flickerChance, maxOpacity, interactive, interactionRadius, interactionStrength, cursorReveal, width, height])

    return (
      <div
        ref={containerRef}
        data-slot="pixel-grid"
        aria-hidden="true"
        className={`absolute inset-0 z-0 overflow-hidden ${className ?? ''}`}
        style={style}
        {...props}
      >
        <canvas ref={canvasRef} className="pointer-events-none size-full" style={width != null && height != null ? { width, height } : undefined} />
      </div>
    )
  },
)

PixelGrid.displayName = 'PixelGrid'

export { PixelGrid }
