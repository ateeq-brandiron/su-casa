import { writeFileSync } from 'fs'

const BASE = 'https://sucasabuildersinc.com'
const today = new Date().toISOString().split('T')[0]

const routes = [
  { path: '/',              priority: '1.0', changefreq: 'monthly' },
  { path: '/about/',        priority: '0.8', changefreq: 'monthly' },
  { path: '/services/',     priority: '0.9', changefreq: 'monthly' },
  { path: '/projects/',     priority: '0.8', changefreq: 'monthly' },
  { path: '/service-areas/', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact/',      priority: '0.7', changefreq: 'yearly'  },
  { path: '/blog/',         priority: '0.8', changefreq: 'weekly'  },
  { path: '/blog/framing-stage-of-construction-guide/', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog/room-addition-sierra-vista-planning-guide/', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog/custom-carpentry-sierra-vista-home/', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog/dual-revenue-reliability-su-casa-builders-advantage/', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog/hidden-costs-sierra-vista-new-construction/', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog/wood-framing-high-desert-structural-philosophy/', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog/aging-in-place-remodeling-sierra-vista/', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog/how-to-choose-a-general-contractor-sierra-vista-az/', priority: '0.7', changefreq: 'monthly' },
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => `  <url>
    <loc>${BASE}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`).join('\n')}
</urlset>
`

writeFileSync('public/sitemap.xml', xml)
console.log('sitemap.xml written to public/')
