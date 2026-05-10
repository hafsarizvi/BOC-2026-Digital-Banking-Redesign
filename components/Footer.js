'use client'
import { useLang } from './LanguageContext'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer style={{ background: 'var(--boc-navy)', padding: '60px 40px 40px', color: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24, marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: 'var(--boc-yellow)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne,sans-serif', fontWeight: 800, color: 'var(--boc-navy)', fontSize: 20 }}>B</div>
            <div>
              <p style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, color: 'white', fontSize: 15 }}>Bank of Ceylon</p>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{t.footer_tagline}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 28 }}>
            {['#home','#features','#people','#showcase','#ai'].map(h => (
              <a key={h} href={h} style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = 'var(--boc-yellow)'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
              >{h.replace('#','').charAt(0).toUpperCase() + h.slice(2)}</a>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>{t.footer_copy}</p>
          <div style={{ display: 'flex', gap: 16 }}>
            {['ආයුබෝවන්', 'Ayubowan', 'வணக்கம்'].map(w => (
              <span key={w} style={{ fontSize: 11, color: 'var(--boc-yellow)', fontWeight: 600 }}>{w}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}