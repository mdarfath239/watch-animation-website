'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const perspectives = [
  { id: 'calibre', title: 'CALIBRE', image: '/images/perspective1.jpg' },
  { id: 'tourbillon', title: 'TOURBILLON', image: '/images/perspective2.jpg' },
  { id: 'components', title: 'COMPONENTS', image: '/images/perspective3.jpg' },
  { id: 'finishing', title: 'FINISHING', image: '/images/perspective4.jpg' },
]

export default function PerspectivesSection() {
  const [active, setActive] = useState(perspectives[0].id)

  return (
    <section className="py-24 bg-[#060606] overflow-hidden">
      <div className="text-center mb-16 px-6">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl" style={{ color: 'var(--rose-gold)' }}>
          Perspectives of precision
        </h2>
      </div>

      <div className="flex flex-col border-t border-[rgba(255,255,255,0.05)]">
        {perspectives.map((item) => {
          const isActive = active === item.id

          return (
            <div
              key={item.id}
              className="border-b border-[rgba(255,255,255,0.05)] cursor-pointer transition-colors duration-500"
              style={{ backgroundColor: isActive ? '#C19A6B' : 'transparent' }}
              onMouseEnter={() => setActive(item.id)}
            >
              <div className="relative h-24 flex items-center justify-center overflow-hidden">
                <AnimatePresence>
                  {isActive ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center whitespace-nowrap"
                    >
                      <motion.div
                        className="flex items-center gap-12 px-6"
                        animate={{ x: ['0%', '-50%'] }}
                        transition={{
                          repeat: Infinity,
                          ease: 'linear',
                          duration: 20,
                        }}
                      >
                        {[...Array(8)].map((_, i) => (
                          <div key={i} className="flex items-center gap-12 shrink-0">
                            <div className="w-48 h-12 rounded-full overflow-hidden shrink-0 bg-black">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover opacity-80"
                              />
                            </div>
                            <span
                              className="font-display text-2xl tracking-widest uppercase"
                              style={{ color: '#060606' }}
                            >
                              {item.title}
                            </span>
                          </div>
                        ))}
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="font-display text-xl tracking-widest uppercase absolute"
                      style={{ color: 'var(--off-white)' }}
                    >
                      {item.title}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
