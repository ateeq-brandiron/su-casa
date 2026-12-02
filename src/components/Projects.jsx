import { useState, useRef } from 'react'
import img1 from '../assets/images/Image1.png'
import img2 from '../assets/images/Image2.png'
import img3 from '../assets/images/Image3.png'
import img4 from '../assets/images/Image4.png'
import img5 from '../assets/images/Image5.png'
import img6 from '../assets/images/ImageBox2.png'

const PROJECTS = [
  { slug: 'p1', alt: 'Su Casa Builders project 1', img: img1 },
  { slug: 'p2', alt: 'Su Casa Builders project 2', img: img2 },
  { slug: 'p3', alt: 'Su Casa Builders project 3', img: img3 },
  { slug: 'p4', alt: 'Su Casa Builders project 4', img: img4 },
  { slug: 'p5', alt: 'Su Casa Builders project 5', img: img5 },
  { slug: 'p6', alt: 'Su Casa Builders project 6', img: img6 },
]

function ProjectImage({ project, height }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ overflow: 'hidden', position: 'relative', height, flexShrink: 0 }}
    >
      <img src={project.img} alt={project.alt} style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
        transform: hovered ? 'scale(1.04)' : 'scale(1)', transition: 'transform 0.5s ease',
      }} />
    </div>
  )
}

function MobileCarousel() {
  const [active, setActive] = useState(0)
  const trackRef = useRef(null)

  const handleScroll = () => {
    const el = trackRef.current
    if (!el) return
    const idx = Math.round(el.scrollLeft / el.offsetWidth)
    setActive(idx)
  }

  const goTo = (i) => {
    const el = trackRef.current
    if (!el) return
    el.scrollTo({ left: i * el.offsetWidth, behavior: 'smooth' })
    setActive(i)
  }

  return (
    <div style={{ position: 'relative' }}>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        style={{
          display: 'flex', overflowX: 'scroll', scrollSnapType: 'x mandatory',
          scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch',
          gap: 12, paddingBottom: 4,
          msOverflowStyle: 'none', scrollbarWidth: 'none',
        }}
      >
        {PROJECTS.map(p => (
          <div key={p.slug} style={{ scrollSnapAlign: 'center', width: '85vw', flexShrink: 0 }}>
            <ProjectImage project={p} height={240} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 16 }}>
        {PROJECTS.map((p, i) => (
          <button
            key={p.slug}
            onClick={() => goTo(i)}
            aria-label={`Go to project ${i + 1}`}
            style={{
              width: i === active ? 20 : 8, height: 8, borderRadius: 4,
              background: i === active ? '#245079' : '#CBD5E1',
              border: 'none', padding: 0, cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const [row1, row2] = [PROJECTS.slice(0, 2), PROJECTS.slice(2)]
  return (
    <section id="projects" style={{ background: '#fff' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '100px 75px', display: 'flex', flexDirection: 'column', gap: 80 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#6b7280" strokeWidth="2"><g clipPath="url(#cpr)"><path d="M2.5 7.5L10 1.667L17.5 7.5V16.667a1.667 1.667 0 01-1.667 1.666H4.167A1.667 1.667 0 012.5 16.667V7.5z" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.5 18.333V10H12.5V18.333" strokeLinecap="round" strokeLinejoin="round"/></g><defs><clipPath id="cpr"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
            <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#6b7280', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Projects</span>
          </div>
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 48, fontWeight: 400, color: '#245079', lineHeight: '130%', margin: '4px 0 16px' }}>
            Featured Projects
          </h2>
          <p style={{ fontFamily: 'Manrope, sans-serif', color: '#3C3C3C', fontSize: 20, fontWeight: 400, lineHeight: '140%', margin: 0, maxWidth: 860 }}>
            See the craftsmanship and care that define every Su Casa Builders project. Our portfolio includes custom homes, additions, and specialty work completed across Southeast Arizona. Each project reflects our attention to detail, quality materials, and commitment to lasting construction.
          </p>
        </div>

        <div className="projects-desktop" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {row1.map(p => <ProjectImage key={p.slug} project={p} height={320} />)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
            {row2.map(p => <ProjectImage key={p.slug} project={p} height={290} />)}
          </div>
        </div>

        <div className="projects-mobile" style={{ display: 'none' }}>
          <MobileCarousel />
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #projects > div { padding: 60px 24px !important; gap: 40px !important; }
          .projects-desktop { display: none !important; }
          .projects-mobile { display: block !important; }
        }
      `}</style>
    </section>
  )
}
