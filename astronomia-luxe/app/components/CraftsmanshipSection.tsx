'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const CRAFTSMANSHIP_ITEMS = [
  {
    label: '01',
    title: 'The Dial',
    body: `The skeletal dial of the Astronomia Luxe is not an absence of material — it is a presence of intention. Each bridge has been drawn by hand, milled to a tolerance of 0.01 mm, then returned to the watchmaker for five days of hand-finishing: côtes de Genève on the horizontal surfaces, perlage on the interior walls, anglage on every edge.`,
  },
  {
    label: '02',
    title: 'The Twin Tourbillons',
    body: `Two cages, rotating in counterpoint at 21,600 vph, cancel the effect of gravity across a complete 360° plane. The titanium cages weigh less than 0.3 grams each. Their blued screws are hand-made in our Geneva atelier using a technique unchanged since 1884.`,
  },
  {
    label: '03',
    title: 'The Rose Gold',
    body: `We specify 5N rose gold — an alloy with a higher copper content than standard 18k, giving the case its distinctively warm, deeply saturated hue. Each case is hand-polished and brushed by an artisan who has worked exclusively with precious metals for over two decades.`,
  },
  {
    label: '04',
    title: 'The Alligator',
    body: `The strap is crafted from Louisiana alligator mississippiensis, selected for the regularity of its écailles and the depth of its natural colour. Hand-stitched with linen thread at our Tuscan leather atelier, it is matched to each case individually for grain and tone.`,
  },
]

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 1.0, delay: i * 0.12, ease: [0.25, 0.1, 0.15, 1.0] },
  }),
}

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 1.0, delay: i * 0.12, ease: [0.25, 0.1, 0.15, 1.0] },
  }),
}

export default function CraftsmanshipSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <section
      id="movement"
      ref={ref}
      className="py-28 sm:py-40 px-6 sm:px-10 max-w-screen-xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.0, ease: [0.25, 0.1, 0.15, 1.0] }}
        className="mb-20 sm:mb-28"
      >
        <span className="label-upper block mb-6">Craftsmanship</span>
        <span className="rg-rule mb-8 block" />
        <h2
          className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight max-w-2xl"
          style={{ color: 'var(--off-white)', fontStyle: 'italic', fontWeight: 300 }}
        >
          Four disciplines.<br />One obsession.
        </h2>
      </motion.div>

      {/* Two-column editorial grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {CRAFTSMANSHIP_ITEMS.map((item, i) => {
          const isEven = i % 2 === 0
          return (
            <motion.div
              key={item.label}
              custom={i}
              variants={isEven ? fadeLeft : fadeRight}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="py-10 sm:py-14 pr-0 lg:pr-16"
              style={{
                borderTop: '1px solid rgba(237,232,224,0.06)',
                borderLeft: !isEven ? '1px solid rgba(237,232,224,0.04)' : 'none',
                paddingLeft: !isEven ? '3rem' : '0',
              }}
            >
              <div className="flex items-start gap-6 mb-6">
                <span
                  className="font-display text-7xl leading-none select-none"
                  style={{
                    color: 'var(--rose-gold)',
                    opacity: 0.25,
                    fontStyle: 'italic',
                    fontWeight: 300,
                    lineHeight: 0.9,
                  }}
                >
                  {item.label}
                </span>
                <div>
                  <span className="label-upper block mb-2">{item.title}</span>
                  <span className="rg-rule block" style={{ width: '2rem' }} />
                </div>
              </div>
              <p
                className="font-body text-sm sm:text-base leading-loose"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.body}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
