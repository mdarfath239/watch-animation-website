'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function MacroBand() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section ref={ref} className="relative h-[70vh] sm:h-[85vh] overflow-hidden">
      {/* Parallax image */}
      <motion.div
        style={{ y, position: 'absolute', inset: '-10%', height: '120%' }}
      >
        <img
          src="/frames/ezgif-frame-001.jpg"
          alt="Astronomia Luxe — front view macro photography"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 30%',
          }}
        />
      </motion.div>

      {/* Gradient overlays */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(6,6,6,0.7) 0%, transparent 30%, transparent 60%, rgba(6,6,6,0.8) 100%)',
        }}
      />

      {/* Text overlay */}
      <div className="absolute inset-0 flex flex-col justify-end px-8 sm:px-16 lg:px-24 pb-12 sm:pb-16">
        <span className="label-upper mb-4" style={{ color: 'var(--rose-gold)' }}>
          Photography · Geneva Atelier
        </span>
        <p
          className="font-display text-2xl sm:text-3xl lg:text-4xl max-w-2xl leading-tight"
          style={{ color: 'var(--off-white)', fontStyle: 'italic', fontWeight: 300 }}
        >
          "Every surface that can be seen has been finished. Every surface that cannot, equally so."
        </p>
        <p
          className="font-body text-xs mt-3"
          style={{ color: 'var(--text-dim)', letterSpacing: '0.06em' }}
        >
          — François-Marie Delacour, Maître Horloger
        </p>
      </div>
    </section>
  )
}
