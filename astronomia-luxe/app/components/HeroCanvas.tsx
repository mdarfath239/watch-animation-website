'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const TOTAL_FRAMES = 250
const FRAME_PATH = (n: number) =>
  `/frames/ezgif-frame-${String(n).padStart(3, '0')}.jpg`

// Narrative overlays: [startPct, endPct, label, title, body, side]
const OVERLAYS = [
  {
    start: 0,
    end: 20,
    label: 'Ref. AL-01 · 18k Rose Gold',
    title: 'Astronomia\nLuxe',
    body: 'Time, laid bare.',
    side: 'center' as const,
  },
  {
    start: 20,
    end: 45,
    label: 'Perpetual Calendar · Moonphase',
    title: 'A perpetual calendar\nwith nothing to hide.',
    body: 'The skeletonized dial reveals a moonphase precise to one day in 122 years — its sapphire chapter ring suspended between twin tourbillons.',
    side: 'left' as const,
  },
  {
    start: 45,
    end: 75,
    label: 'Calibre AX-407 · Manual Wind',
    title: '407 components.\nZero shortcuts.',
    body: 'Twin titanium balance wheels beat at 21,600 vph. Fifty-eight hand-set ruby jewels. Bevelled and mirror-polished bridges finished by hand — none of it hidden.',
    side: 'right' as const,
  },
  {
    start: 75,
    end: 100,
    label: 'Bespoke Assembly',
    title: 'One watchmaker.\nStart to finish.',
    body: 'Every Astronomia Luxe is assembled, regulated, and signed by a single maître horloger. Production: twelve pieces per year.',
    side: 'left' as const,
    cta: true,
  },
]

function getOpacity(scrollPct: number, start: number, end: number): number {
  const fadeDur = 4
  if (scrollPct < start - fadeDur || scrollPct > end + fadeDur) return 0
  if (scrollPct < start) return (scrollPct - (start - fadeDur)) / fadeDur
  if (scrollPct > end) return 1 - (scrollPct - end) / fadeDur
  return 1
}

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const loadedRef = useRef<boolean[]>(new Array(TOTAL_FRAMES).fill(false))
  const currentFrameRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const [scrollPct, setScrollPct] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [canvasSize, setCanvasSize] = useState({ w: 1920, h: 1080 })
  const [isLoaded, setIsLoaded] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Check prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Canvas sizing
  useEffect(() => {
    const update = () => {
      setCanvasSize({ w: window.innerWidth, h: window.innerHeight })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  // Preload frames progressively — decode off main thread
  useEffect(() => {
    if (reducedMotion) return
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES)
    imagesRef.current = images

    // Priority: first 10 frames immediately, then batch the rest
    const loadFrame = (i: number) => {
      const img = new Image()
      img.src = FRAME_PATH(i + 1)
      if (img.decode) {
        img.decode()
          .then(() => {
            images[i] = img
            loadedRef.current[i] = true
            if (i === 0) setIsLoaded(true)
          })
          .catch(() => {
            images[i] = img
            loadedRef.current[i] = true
            if (i === 0) setIsLoaded(true)
          })
      } else {
        img.onload = () => {
          loadedRef.current[i] = true
          if (i === 0) setIsLoaded(true)
        }
        images[i] = img
      }
    }

    // Load first 5 frames immediately
    for (let i = 0; i < Math.min(5, TOTAL_FRAMES); i++) loadFrame(i)

    // Load rest with slight delay to not block first paint
    const timeout = setTimeout(() => {
      for (let i = 5; i < TOTAL_FRAMES; i++) {
        setTimeout(() => loadFrame(i), Math.floor(i / 20) * 50)
      }
    }, 200)

    return () => clearTimeout(timeout)
  }, [reducedMotion])

  // Scroll → frame index → canvas draw
  useEffect(() => {
    if (reducedMotion) return

    const unsubscribe = scrollYProgress.on('change', (v) => {
      const pct = v * 100
      setScrollPct(pct)
      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(v * (TOTAL_FRAMES - 1)))
      )

      // Find the nearest loaded frame
      let targetIdx = frameIdx
      if (!loadedRef.current[frameIdx]) {
        let delta = 1
        while (delta < TOTAL_FRAMES) {
          if (frameIdx - delta >= 0 && loadedRef.current[frameIdx - delta]) {
            targetIdx = frameIdx - delta
            break
          }
          if (frameIdx + delta < TOTAL_FRAMES && loadedRef.current[frameIdx + delta]) {
            targetIdx = frameIdx + delta
            break
          }
          delta++
        }
      }

      if (targetIdx === currentFrameRef.current) return
      currentFrameRef.current = targetIdx

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        drawFrame(targetIdx)
      })
    })

    return () => {
      unsubscribe()
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [scrollYProgress, reducedMotion, canvasSize])

  function drawFrame(idx: number) {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const img = imagesRef.current[idx]
    if (!img) return

    const { w, h } = canvasSize
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#060606'
    ctx.fillRect(0, 0, w, h)

    // Cover fit — maintain aspect ratio
    const imgAR = img.naturalWidth / img.naturalHeight
    const canvasAR = w / h

    let drawW: number, drawH: number, drawX: number, drawY: number
    if (imgAR > canvasAR) {
      drawH = h
      drawW = h * imgAR
      drawX = (w - drawW) / 2
      drawY = 0
    } else {
      drawW = w
      drawH = w / imgAR
      drawX = 0
      drawY = (h - drawH) / 2
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH)
  }

  // Draw first frame once loaded
  useEffect(() => {
    if (isLoaded && !reducedMotion) {
      drawFrame(0)
    }
  }, [isLoaded, canvasSize])

  // Compute overlay opacities
  const overlayOpacities = OVERLAYS.map(ov => getOpacity(scrollPct, ov.start, ov.end))

  const transitionConfig = {
    duration: 1.0,
    ease: [0.25, 0.1, 0.15, 1.0] as [number, number, number, number],
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: '350vh' }}
    >
      {/* Sticky canvas container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ background: '#060606' }}>

        {/* Reduced motion fallback */}
        {reducedMotion ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="/frames/ezgif-frame-250.jpg"
              alt="Astronomia Luxe — fully exploded view"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center' }}
            />
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            width={canvasSize.w}
            height={canvasSize.h}
            className="absolute inset-0 block"
            style={{ background: '#060606' }}
            aria-label="Astronomia Luxe scroll animation"
          />
        )}

        {/* Dark vignette edges */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(6,6,6,0.6) 100%)',
          }}
        />

        {/* Narrative overlays */}
        {OVERLAYS.map((ov, i) => {
          const opacity = reducedMotion ? (i === 3 ? 1 : 0) : overlayOpacities[i]
          if (opacity === 0 && !reducedMotion) return null

          return (
            <div
              key={i}
              className="absolute inset-0 pointer-events-none flex flex-col"
              style={{ opacity, transition: 'opacity 0.35s ease' }}
            >
              {ov.side === 'center' ? (
                // Centered hero overlay
                <div className="flex-1 flex flex-col items-center justify-end pb-20 px-6 text-center">
                  <span className="label-upper mb-6" style={{ opacity: 0.7 }}>{ov.label}</span>
                  <span className="rg-rule mx-auto mb-8" />
                  <h1
                    className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl leading-none tracking-tight mb-6"
                    style={{ color: 'var(--off-white)', fontStyle: 'italic', fontWeight: 300 }}
                  >
                    {ov.title.split('\n').map((line, j) => (
                      <span key={j} className="block">{line}</span>
                    ))}
                  </h1>
                  <p
                    className="font-body text-lg sm:text-xl tracking-wide"
                    style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}
                  >
                    {ov.body}
                  </p>
                </div>
              ) : (
                // Side overlays
                <div
                  className={`flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24 max-w-[50vw] ${ov.side === 'right' ? 'ml-auto items-end text-right' : 'items-start text-left'}`}
                >
                  <span className="label-upper mb-5">{ov.label}</span>
                  <span className="rg-rule mb-6" style={ov.side === 'right' ? { marginLeft: 'auto' } : {}} />
                  <h2
                    className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight mb-5"
                    style={{ color: 'var(--off-white)', fontStyle: 'italic', fontWeight: 300 }}
                  >
                    {ov.title.split('\n').map((line, j) => (
                      <span key={j} className="block">{line}</span>
                    ))}
                  </h2>
                  <p
                    className="font-body text-sm sm:text-base leading-relaxed max-w-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {ov.body}
                  </p>
                  {ov.cta && (
                    <a
                      href="#reserve"
                      className="pointer-events-auto mt-10 inline-flex items-center gap-3 group"
                      style={{ opacity: 1 }}
                    >
                      <span
                        className="label-upper pb-px"
                        style={{ borderBottom: '1px solid var(--rose-gold)', letterSpacing: '0.2em', fontSize: '0.7rem' }}
                      >
                        Reserve yours
                      </span>
                      <svg
                        width="16" height="16" viewBox="0 0 16 16" fill="none"
                        style={{ color: 'var(--rose-gold)' }}
                        className="transition-transform duration-700 ease-out group-hover:translate-x-1"
                      >
                        <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  )}
                </div>
              )}
            </div>
          )
        })}

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={{
            opacity: scrollPct > 5 ? 0 : 1,
            transition: 'opacity 0.6s ease',
          }}
        >
          <span className="label-upper" style={{ color: 'var(--text-dim)' }}>Scroll</span>
          <div className="w-px h-12 relative overflow-hidden" style={{ background: 'rgba(237,232,224,0.08)' }}>
            <div
              className="absolute top-0 left-0 w-full"
              style={{
                background: 'var(--rose-gold)',
                height: '40%',
                animation: 'scrollDrop 2s ease-in-out infinite',
              }}
            />
          </div>
        </div>


      </div>
    </div>
  )
}
