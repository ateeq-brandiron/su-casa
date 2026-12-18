import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import logoSrc from '../assets/icons/Logo.svg'

const LINKS = [
  { label: 'Home',     hash: 'home' },
  { label: 'About Us', hash: 'about' },
  { label: 'Services', hash: 'services' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Blog',     hash: 'blog' },
  { label: 'Contact',  hash: 'contact' },
]

function NavLink({ label, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href="#"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: 'Manrope, sans-serif',
        fontSize: '0.9rem',
        fontWeight: 500,
        color: hovered ? '#245079' : '#374151',
        textDecoration: 'none',
        transition: 'color 0.2s',
        paddingBottom: 4,
        borderBottom: hovered ? '2px solid #245079' : '2px solid transparent',
        cursor: 'pointer',
      }}
    >
      {label}
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  function handleNav(e, hash) {
    e.preventDefault()
    setOpen(false)
    if (onHome) {
      const el = document.getElementById(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      sessionStorage.setItem('scrollTo', hash)
      navigate('/')
    }
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, insetInline: 0, zIndex: 100,
      background: '#fff',
      borderBottom: scrolled ? 'none' : '1px solid #e5e7eb',
      boxShadow: scrolled ? '0 2px 16px rgba(0,0,0,0.10)' : 'none',
      transition: 'box-shadow 0.3s',
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 75px', height: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo + Tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <a href="#" onClick={(e) => handleNav(e, 'home')} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <img src={logoSrc} alt="Su Casa Builders" style={{ height: 38, width: 'auto' }} />
          </a>
          <p className="hidden-mobile" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem', fontWeight: 400, fontStyle: 'italic', color: '#245079', margin: 0, whiteSpace: 'nowrap' }}>We've got Quality Nailed.</p>
        </div>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '2.25rem', alignItems: 'center' }} className="hidden-mobile">
          {LINKS.map(l => <NavLink key={l.hash} label={l.label} onClick={(e) => handleNav(e, l.hash)} />)}
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8 }} className="show-mobile">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#374151" strokeWidth="2">
            {open ? <><line x1="3" y1="3" x2="19" y2="19"/><line x1="19" y1="3" x2="3" y2="19"/></> : <><line x1="2" y1="5" x2="20" y2="5"/><line x1="2" y1="11" x2="20" y2="11"/><line x1="2" y1="17" x2="20" y2="17"/></>}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: '#fff', borderTop: '1px solid #e5e7eb', padding: '1rem 2rem 1.5rem' }}>
          {LINKS.map(l => (
            <a key={l.hash} href="#" onClick={(e) => handleNav(e, l.hash)}
              style={{ display: 'block', padding: '0.65rem 0', fontSize: '0.95rem', fontWeight: 500, color: '#374151', textDecoration: 'none', borderBottom: '1px solid #f3f4f6', cursor: 'pointer' }}>
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
          nav > div:first-child { padding: 0 24px !important; height: 72px !important; }
        }
      `}</style>
    </nav>
  )
}
