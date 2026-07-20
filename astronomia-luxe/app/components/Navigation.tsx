'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'The Watch', href: '#the-watch' },
  { label: 'Movement', href: '#movement' },
  { label: 'Reserve', href: '#reserve' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-700"
      style={{
        background: scrolled ? 'rgba(6,6,6,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(237,232,224,0.06)' : '1px solid transparent',
      }}
    >
      <nav className="max-w-screen-xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          className="font-display tracking-widest select-none"
          style={{
            fontSize: '0.8rem',
            letterSpacing: '0.22em',
            color: 'var(--off-white)',
            fontStyle: 'italic',
            fontWeight: 300,
            textDecoration: 'none',
          }}
        >
          ASTRONOMIA LUXE
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="label-upper transition-colors duration-300"
                style={{
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--off-white)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-5 h-px transition-all duration-300"
            style={{
              background: 'var(--off-white)',
              transform: menuOpen ? 'rotate(45deg) translate(2px, 4px)' : 'none',
            }}
          />
          <span
            className="block w-5 h-px transition-all duration-300"
            style={{
              background: 'var(--off-white)',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-5 h-px transition-all duration-300"
            style={{
              background: 'var(--off-white)',
              transform: menuOpen ? 'rotate(-45deg) translate(2px, -4px)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: menuOpen ? 'auto' : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.15, 1.0] }}
        className="md:hidden overflow-hidden"
        style={{ background: 'rgba(6,6,6,0.96)' }}
      >
        <ul className="flex flex-col px-6 py-6 gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="label-upper"
                style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </header>
  )
}
