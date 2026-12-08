import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { BLOG_POSTS } from '../data/blog-posts'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CTA from '../components/CTA'
import blogHeaderImg from '../assets/images/blog/blog-header.png'

function CategoryBadge({ text }) {
  return (
    <span style={{
      display: 'inline-block',
      background: '#EFF4F8',
      color: '#245079',
      fontSize: '0.72rem',
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      padding: '4px 10px',
      borderRadius: 4,
    }}>{text}</span>
  )
}

function RelatedCard({ post }) {
  const [hovered, setHovered] = useState(false)
  return (
    <Link to={`/blog/${post.slug}/`} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ textDecoration: 'none' }}>
      <div style={{
        background: '#fff',
        border: `1.5px solid ${hovered ? '#245079' : '#e5e7eb'}`,
        borderRadius: 8,
        padding: '1.25rem',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: hovered ? '0 4px 16px rgba(36,80,121,0.08)' : 'none',
      }}>
        <CategoryBadge text={post.category} />
        <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: hovered ? '#245079' : '#111827', margin: '10px 0 0', lineHeight: 1.4, transition: 'color 0.2s' }}>
          {post.title}
        </p>
      </div>
    </Link>
  )
}

function parseInline(text, keyPrefix) {
  const tokenRegex = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g
  const parts = []
  let last = 0
  let match
  let idx = 0
  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    if (match[1] !== undefined) {
      parts.push(<strong key={`${keyPrefix}-b${idx++}`}>{match[1]}</strong>)
    } else {
      parts.push(
        <a key={`${keyPrefix}-a${idx++}`} href={match[3]} target="_blank" rel="noopener noreferrer"
          style={{ color: '#245079', textDecoration: 'underline', fontWeight: 600 }}>
          {match[2]}
        </a>
      )
    }
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts.length === 1 && typeof parts[0] === 'string' ? parts[0] : parts
}

function renderBody(body) {
  const lines = body.split('\n')
  const elements = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]

    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1.25rem', fontWeight: 700, color: '#245079', margin: '2.25rem 0 0.65rem', lineHeight: 1.35, borderBottom: '2px solid #EFF4F8', paddingBottom: '0.5rem' }}>
          {line.slice(3)}
        </h2>
      )
      i++

    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1rem', fontWeight: 700, color: '#111827', margin: '1.5rem 0 0.3rem', lineHeight: 1.4 }}>
          {line.slice(4)}
        </h3>
      )
      i++

    } else if (line.startsWith('|')) {
      const rows = []
      while (i < lines.length && lines[i].startsWith('|')) {
        const cells = lines[i].slice(1, -1).split('|').map(c => c.trim())
        if (cells.every(c => /^-+$/.test(c) || c === '')) { i++; continue }
        rows.push(cells)
        i++
      }
      const [header, ...body2] = rows
      elements.push(
        <div key={`tbl-${i}`} style={{ overflowX: 'auto', margin: '0.75rem 0 1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'Manrope, sans-serif', fontSize: '0.93rem' }}>
            <thead>
              <tr>
                {header.map((cell, ci) => (
                  <th key={ci} style={{ background: '#245079', color: '#fff', fontWeight: 700, padding: '10px 14px', textAlign: 'left', fontSize: '0.85rem', letterSpacing: '0.03em' }}>
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body2.map((row, ri) => (
                <tr key={ri} style={{ background: ri % 2 === 0 ? '#f9fafb' : '#fff' }}>
                  {row.map((cell, ci) => (
                    <td key={ci} style={{ padding: '10px 14px', color: ci === 0 ? '#111827' : '#3C3C3C', fontWeight: ci === 0 ? 600 : 400, borderBottom: '1px solid #e5e7eb', lineHeight: 1.6, verticalAlign: 'top' }}>
                      {parseInline(cell, `td-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    } else if (line.startsWith('- ')) {
      const items = []
      while (i < lines.length && lines[i].startsWith('- ')) {
        const text = lines[i].slice(2)
        items.push(
          <li key={i} style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1rem', color: '#3C3C3C', lineHeight: 1.8, marginBottom: '0.3rem', display: 'list-item' }}>
            {parseInline(text, `li-${i}`)}
          </li>
        )
        i++
      }
      elements.push(<ul key={`ul-${i}`} style={{ paddingLeft: '1.75rem', margin: '0.25rem 0 1.25rem', listStyleType: 'disc' }}>{items}</ul>)

    } else if (/^\d+\. /.test(line)) {
      const items = []
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        const text = lines[i].replace(/^\d+\. /, '')
        items.push(
          <li key={i} style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1rem', color: '#3C3C3C', lineHeight: 1.8, marginBottom: '0.5rem' }}>
            {parseInline(text, `oli-${i}`)}
          </li>
        )
        i++
      }
      elements.push(<ol key={`ol-${i}`} style={{ paddingLeft: '1.75rem', margin: '0.25rem 0 1.25rem' }}>{items}</ol>)

    } else if (line.trim() === '') {
      i++

    } else {
      elements.push(
        <p key={i} style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1rem', color: '#3C3C3C', lineHeight: 1.8, margin: '0 0 1.1rem' }}>
          {parseInline(line, `p-${i}`)}
        </p>
      )
      i++
    }
  }
  return elements
}

export default function BlogPostPage() {
  const { slug } = useParams()
  useEffect(() => { window.scrollTo(0, 0) }, [slug])
  const post = BLOG_POSTS.find(p => p.slug === slug)
  const related = BLOG_POSTS.filter(p => p.slug !== slug).slice(0, 2)

  if (!post) {
    return (
      <>
        <Navbar />
        <main style={{ paddingTop: 160, textAlign: 'center', minHeight: '60vh' }}>
          <h1 style={{ fontFamily: 'Manrope, sans-serif', color: '#245079' }}>Post Not Found</h1>
          <Link to="/#blog" style={{ color: '#245079', fontWeight: 600 }}>Back to Blog</Link>
        </main>
        <Footer />
      </>
    )
  }

  const formatted = new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <>
      <Helmet>
        <title>{post.title} | Su Casa Builders Blog</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://sucasabuildersinc.com/blog/${post.slug}/`} />
        <meta property="og:url" content={`https://sucasabuildersinc.com/blog/${post.slug}/`} />
        <meta property="og:title" content={`${post.title} | Su Casa Builders Blog`} />
        <meta property="og:description" content={post.excerpt} />
      </Helmet>

      <Navbar />

      <main style={{ paddingTop: 100 }}>
        {/* Hero band */}
        <section style={{ background: '#245079', padding: '0 0 0', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <img src={post.image || blogHeaderImg} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', opacity: post.image ? 0.35 : 0.22 }} />
          </div>
          <div className="post-hero" style={{ maxWidth: 860, margin: '0 auto', position: 'relative', zIndex: 1, padding: '56px 75px 48px' }}>
            <Link to="/#blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none', marginBottom: 20 }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="14" y1="8" x2="2" y2="8"/><polyline points="6,4 2,8 6,12"/>
              </svg>
              Back to Blog
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
              <CategoryBadge text={post.category} />
              <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>{formatted}</span>
              <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>·</span>
              <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>{post.readTime}</span>
            </div>
            <h1 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 700, color: '#fff', lineHeight: '130%', margin: 0 }}>
              {post.title}
            </h1>
          </div>
        </section>

        {/* Article + sidebar */}
        <section style={{ background: '#f9fafb', padding: '60px 75px 80px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 300px', gap: 48, alignItems: 'start' }} className="post-layout">
            <article className="post-article" style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: '2.5rem 3rem', minWidth: 0, overflowX: 'hidden' }}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1.05rem', color: '#374151', lineHeight: 1.85, margin: '0 0 2rem', fontWeight: 500, borderLeft: '3px solid #245079', paddingLeft: '1.25rem' }}>
                {post.excerpt}
              </p>
              <div style={{ fontFamily: 'Manrope, sans-serif' }}>
                {renderBody(post.body)}
              </div>
            </article>

            <aside style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ background: '#245079', borderRadius: 8, padding: '1.75rem' }}>
                <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1.1rem', margin: '0 0 10px', color: '#fff' }}>Ready to Start?</h3>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, margin: '0 0 18px' }}>
                  Su Casa Builders has served Sierra Vista and Cochise County since 2003.
                </p>
                <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', color: '#245079', padding: '10px 18px', borderRadius: 4, fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>
                  Get a Free Estimate
                </a>
              </div>

              {related.length > 0 && (
                <div>
                  <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.8rem', color: '#374151', letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 12px' }}>More Articles</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {related.map(p => <RelatedCard key={p.slug} post={p} />)}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .post-layout { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          section { padding: 40px 24px !important; }
          .post-article { padding: 1.5rem 1.25rem !important; }
          .post-hero { padding: 40px 24px 36px !important; }
        }
      `}</style>
    </>
  )
}
