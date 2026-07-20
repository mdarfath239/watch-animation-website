'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="px-6 sm:px-10 py-10"
      style={{ borderTop: '1px solid rgba(237,232,224,0.06)' }}
    >
      <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <span
          className="font-display"
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            color: 'var(--text-dim)',
            fontStyle: 'italic',
            fontWeight: 300,
          }}
        >
          ASTRONOMIA LUXE
        </span>

        <div className="flex flex-wrap gap-8">
          {['Privacy Policy', 'Terms', 'Press Enquiries', 'Contact'].map((link) => (
            <a
              key={link}
              href="#"
              className="font-body transition-colors duration-300"
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--text-dim)',
                textDecoration: 'none',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-dim)')}
            >
              {link}
            </a>
          ))}
        </div>

        <span
          className="font-body"
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--text-dim)',
          }}
        >
          © {currentYear} Astronomia Luxe. Geneva.
        </span>
      </div>
    </footer>
  )
}
