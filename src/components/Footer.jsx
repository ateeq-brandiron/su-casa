import { useState } from 'react'
import logo from '../assets/icons/Logo.svg'
import footerBg from '../assets/images/footer/footer-bg.png'

const year = new Date().getFullYear()

function FooterLink({ href, children }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ fontFamily: 'Manrope, sans-serif', color: hovered ? '#245079' : '#3C3C3C', textDecoration: 'none', fontSize: 18, fontWeight: 400, lineHeight: '140%', transition: 'color 0.2s' }}
    >
      {children}
    </a>
  )
}

const SERVICE_LINKS = [
  { label: 'Custom Home Design', href: '#services' },
  { label: 'Home Construction', href: '#services' },
  { label: 'Room Additions', href: '#services' },
  { label: 'Windows', href: '#services' },
  { label: 'Pergolas', href: '#services' },
  { label: 'Subcontracting', href: '#services' },
  { label: 'Screen Rooms', href: '#services' },
  { label: 'Painting', href: '#services' },
]

const PROJECT_LINKS = [
  { label: 'Custom Homes', href: '#projects' },
  { label: 'Additions', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

const AREAS = ['Sierra Vista', 'Hereford', 'Tombstone', 'Huachuca City', 'Benson', 'Cochise County', 'Select areas of Bisbee']

const SOCIALS = [
  { label: 'Facebook', size: 18, href: 'https://www.facebook.com/people/Su-Casa-Builders/100070645861829/', path: 'M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.08 24 18.09 24 12.07z' },
  { label: 'LinkedIn', size: 18, href: 'https://www.linkedin.com/company/su-casa-builders/', path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z' },
  { label: 'YouTube', size: 18, href: 'https://www.youtube.com/@SuCasaBuilders', path: 'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z' },
]

function SocialIcon({ s }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Su Casa Builders on ${s.label}`}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: hovered ? '#245079' : 'transparent', border: '1px solid #245079', transition: 'background 0.2s ease' }}>
      <svg width={s.size} height={s.size} viewBox="0 0 24 24" aria-hidden="true"><path d={s.path} fill={hovered ? '#fff' : '#245079'} /></svg>
    </a>
  )
}

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(to bottom, #fff 0px, #EDE5D0 60px)', fontFamily: 'Manrope, sans-serif', position: 'relative', overflow: 'hidden' }}>
      <img src={footerBg} alt="" aria-hidden="true" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'bottom', pointerEvents: 'none', userSelect: 'none' }} />
      <div style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '75px 75px 25px 75px', gap: 10, position: 'relative', zIndex: 1 }}>
        {/* Top grid */}
        <div className="footer-top" style={{ display: 'flex', gap: 0, alignItems: 'flex-start', width: '100%', marginBottom: '3rem' }}>
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: 340, flexShrink: 0 }}>
            <img src={logo} alt="Su Casa Builders" style={{ height: 60, width: 'auto', objectFit: 'contain', objectPosition: 'left' }} />
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: 18, fontWeight: 400, lineHeight: '140%', color: '#3C3C3C', alignSelf: 'stretch' }}>
              Quality construction services rooted in integrity and craftsmanship. Serving our community one project at a time.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {SOCIALS.map(soc => <SocialIcon key={soc.label} s={soc} />)}
            </div>
          </div>

          {/* Gap between brand and first services block */}
          <div className="footer-spacer" style={{ width: 131, flexShrink: 0 }} />

          {/* Services */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h4 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 25, color: '#000', lineHeight: '130%', margin: 0 }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, margin: 0, padding: 0 }}>
              {SERVICE_LINKS.map(s => (
                <li key={s.label}><FooterLink href={s.href}>{s.label}</FooterLink></li>
              ))}
            </ul>
          </div>

          <div className="footer-spacer" style={{ width: 41, flexShrink: 0 }} />

          {/* Projects */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h4 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 25, color: '#000', lineHeight: '130%', margin: 0 }}>Projects</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, margin: 0, padding: 0 }}>
              {PROJECT_LINKS.map(p => (
                <li key={p.label}><FooterLink href={p.href}>{p.label}</FooterLink></li>
              ))}
            </ul>
          </div>

          <div className="footer-spacer" style={{ width: 41, flexShrink: 0 }} />

          {/* Service Areas */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h4 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 25, color: '#000', lineHeight: '130%', margin: 0 }}>Service Areas</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, margin: 0, padding: 0 }}>
              {AREAS.map(a => (
                <li key={a}><span style={{ fontFamily: 'Manrope, sans-serif', color: '#3C3C3C', fontSize: 18, fontWeight: 400, lineHeight: '140%' }}>{a}</span></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-bottom" style={{ borderTop: '1px solid rgba(0,0,0,0.15)', paddingTop: 24, width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, color: '#6b7280' }}>© {year} Su Casa Builders. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service'].map(l => (
              <a key={l} href="#" style={{ color: '#6b7280', textDecoration: 'none', fontSize: 13 }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          footer > div { padding: 48px 24px 24px !important; }
          .footer-top { flex-direction: column !important; gap: 32px !important; margin-bottom: 2rem !important; }
          .footer-top > div:first-child { width: 100% !important; }
          .footer-spacer { display: none !important; }
          footer .footer-bottom { flex-direction: column !important; align-items: flex-start !important; gap: 8px !important; }
        }
      `}</style>
    </footer>
  )
}
