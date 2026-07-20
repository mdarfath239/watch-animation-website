'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SPECS = [
  {
    category: 'MOVEMENT',
    rows: [
      ['Reference', 'Calibre AX-407'],
      ['Type', 'Manual winding, skeletal'],
      ['Frequency', '21,600 vph (3 Hz)'],
      ['Power Reserve', '72 hours'],
      ['Jewels', '58 hand-set rubies'],
      ['Components', '407'],
      ['Finishing', 'Geneva stripes, bevelling, perlage'],
    ],
  },
  {
    category: 'COMPLICATIONS',
    rows: [
      ['Calendar', 'Perpetual, four-digit year wheel'],
      ['Moonphase', 'Astronomical (1 day / 122 years)'],
      ['Tourbillons', 'Twin, 60-second rotation'],
      ['Hours / Minutes', 'Peripheral display'],
      ['Seconds', 'Deadbeat, central'],
    ],
  },
  {
    category: 'CASE',
    rows: [
      ['Material', '18k 5N rose gold'],
      ['Diameter', '44.5 mm'],
      ['Thickness', '11.2 mm'],
      ['Crystal', 'Double-domed sapphire, AR coating'],
      ['Caseback', 'Sapphire, exhibition'],
      ['Water Resistance', '30 m / 3 bar'],
    ],
  },
  {
    category: 'STRAP & BUCKLE',
    rows: [
      ['Strap', 'Alligator mississippiensis, hand-stitched'],
      ['Colour', 'Havana brown'],
      ['Buckle', '18k rose gold, deployant'],
      ['Lug Width', '22 mm'],
    ],
  },
  {
    category: 'EDITION',
    rows: [
      ['Production', '12 pieces per year'],
      ['Numbering', 'Engraved on caseback'],
      ['Price', 'Available on private appointment'],
    ],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: i * 0.06,
      ease: [0.25, 0.1, 0.15, 1.0],
    },
  }),
}

export default function SpecsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <section
      id="the-watch"
      ref={ref}
      className="py-28 sm:py-40 px-6 sm:px-10 max-w-screen-xl mx-auto"
    >
      {/* Header */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="mb-16 sm:mb-24"
      >
        <span className="label-upper block mb-6">Technical Specification</span>
        <span className="rg-rule mb-8 block" />
        <h2
          className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight"
          style={{ color: 'var(--off-white)', fontStyle: 'italic', fontWeight: 300 }}
        >
          Engineered to<br />outlast centuries.
        </h2>
      </motion.div>

      {/* Spec table */}
      <div className="space-y-0">
        {SPECS.map((section, si) => (
          <div key={section.category}>
            {/* Category header */}
            <motion.div
              custom={si}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="flex items-center gap-6 pt-10 pb-4"
              style={{ borderTop: '1px solid rgba(237,232,224,0.06)' }}
            >
              <span className="label-upper" style={{ color: 'var(--rose-gold)' }}>
                {section.category}
              </span>
            </motion.div>

            {/* Rows */}
            {section.rows.map(([key, val], ri) => (
              <motion.div
                key={key}
                custom={si * 5 + ri}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="flex items-baseline justify-between gap-4 py-4"
                style={{ borderBottom: '1px solid rgba(237,232,224,0.04)' }}
              >
                <span
                  className="font-body text-sm"
                  style={{ color: 'var(--text-dim)', letterSpacing: '0.04em', minWidth: '8rem', flexShrink: 0 }}
                >
                  {key}
                </span>
                <span
                  className="font-body text-sm text-right"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {val}
                </span>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
