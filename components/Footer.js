'use client'
import { useLang } from './LanguageContext'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer style={{ padding: '60px 32px 40px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #C9A84C, #E8C97A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#0A0F1E', fontSize: 16 }}>B</div>
          <div>
            <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#F0EDE6' }}>BOC <span style={{ color: '#C9A84C' }}>2026</span></p>
            <p style={{ fontSize: 12, color: '#8A93A8' }}>{t.footer_tagline}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {['#home', '#features', '#showcase', '#ai'].map(h => (
            <a key={h} href={h} style={{ color: '#8A93A8', fontSize: 13, textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = '#C9A84C'}
            onMouseLeave={e => e.target.style.color = '#8A93A8'}
            >{h.replace('#','').charAt(0).toUpperCase() + h.slice(2)}</a>
          ))}
        </div>
        <p style={{ color: '#8A93A8', fontSize: 12 }}>{t.footer_copy}</p>
      </div>
    </footer>
  )
}