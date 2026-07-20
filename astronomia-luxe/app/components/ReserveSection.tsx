'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

export default function ReserveSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setTimeout(() => setSubmitted(true), 400)
  }

  const inputStyle: React.CSSProperties = {
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(237,232,224,0.14)',
    borderRadius: 0,
    color: 'var(--off-white)',
    fontFamily: 'DM Sans, system-ui, sans-serif',
    fontSize: '0.875rem',
    padding: '0.75rem 0',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.4s ease',
    letterSpacing: '0.02em',
  }

  return (
    <section
      id="reserve"
      ref={ref}
      className="py-28 sm:py-40 px-6 sm:px-10"
      style={{ borderTop: '1px solid rgba(237,232,224,0.06)' }}
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left column — copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.0, ease: [0.25, 0.1, 0.15, 1.0] }}
          >
            <span className="label-upper block mb-6">Private Appointment</span>
            <span className="rg-rule block mb-8" />
            <h2
              className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-8"
              style={{ color: 'var(--off-white)', fontStyle: 'italic', fontWeight: 300 }}
            >
              Reserve<br />yours.
            </h2>
            <p
              className="font-body text-sm sm:text-base leading-loose mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              Twelve Astronomia Luxe are assembled each year. Each is reserved by private appointment with a member of our atelier. A dedicated horloger will guide you through the bespoke configuration — case finishing, dial indices, and strap selection.
            </p>

            <div className="space-y-6">
              {[
                ['Geneva Atelier', '15 Rue du Rhône, 1204 Genève'],
                ['Tokyo Salon', 'Marunouchi Building, 2F'],
                ['New York', 'By appointment, Upper East Side'],
              ].map(([city, address]) => (
                <div key={city}>
                  <span className="label-upper block mb-1" style={{ color: 'var(--rose-gold)' }}>{city}</span>
                  <span className="font-body text-xs" style={{ color: 'var(--text-dim)' }}>{address}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.25, 0.1, 0.15, 1.0] }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.25, 0.1, 0.15, 1.0] }}
                  className="py-16"
                >
                  <span className="rg-rule block mb-8" />
                  <h3
                    className="font-display text-3xl sm:text-4xl leading-tight mb-6"
                    style={{ color: 'var(--off-white)', fontStyle: 'italic', fontWeight: 300 }}
                  >
                    Thank you.
                  </h3>
                  <p
                    className="font-body text-sm leading-loose"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Your enquiry has been received. A member of our atelier will be in contact within two working days to arrange your private appointment.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  {[
                    { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
                    { id: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
                    { id: 'phone', label: 'Telephone', type: 'tel', placeholder: '+1 212 000 0000' },
                    { id: 'country', label: 'Country of Residence', type: 'text', placeholder: 'Switzerland' },
                  ].map((field) => (
                    <div key={field.id} className="space-y-2">
                      <label
                        htmlFor={field.id}
                        className="label-upper"
                        style={{ color: 'var(--text-dim)', fontSize: '0.6rem' }}
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={formState[field.id as keyof typeof formState]}
                        onChange={e => setFormState({ ...formState, [field.id]: e.target.value })}
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderBottomColor = 'var(--rose-gold)')}
                        onBlur={e => (e.target.style.borderBottomColor = 'rgba(237,232,224,0.14)')}
                      />
                    </div>
                  ))}

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="label-upper"
                      style={{ color: 'var(--text-dim)', fontSize: '0.6rem' }}
                    >
                      Notes (optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Preferred appointment location, bespoke requests, questions…"
                      value={formState.message}
                      onChange={e => setFormState({ ...formState, message: e.target.value })}
                      style={{
                        ...inputStyle,
                        resize: 'none',
                        borderBottom: '1px solid rgba(237,232,224,0.14)',
                      }}
                      onFocus={e => (e.target.style.borderBottomColor = 'var(--rose-gold)')}
                      onBlur={e => (e.target.style.borderBottomColor = 'rgba(237,232,224,0.14)')}
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex items-center gap-4 pt-4"
                  >
                    <span
                      className="label-upper"
                      style={{
                        color: 'var(--rose-gold)',
                        borderBottom: '1px solid var(--rose-gold)',
                        paddingBottom: '2px',
                        letterSpacing: '0.2em',
                      }}
                    >
                      Submit Enquiry
                    </span>
                    <svg
                      width="18" height="18" viewBox="0 0 18 18" fill="none"
                      style={{ color: 'var(--rose-gold)' }}
                      className="transition-transform duration-700 ease-out group-hover:translate-x-1.5"
                    >
                      <path d="M2 9h14M10 3l6 6-6 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
