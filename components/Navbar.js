'use client'
import { useState, useEffect } from 'react'
import { useLang } from './LanguageContext'

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: t.nav_home,     href: '#home' },
    { label: t.nav_features, href: '#features' },
    { label: t.nav_people,   href: '#people' },
    { label: t.nav_showcase, href: '#showcase' },
    { label: t.nav_ai,       href: '#ai' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      {/* BOC Logo */}
      <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <div style={{
          width: 42, height: 42, borderRadius: 10,
          background: 'var(--boc-yellow)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          color: 'var(--boc-navy)', fontSize: 20,
          boxShadow: '0 2px 8px rgba(255,205,0,0.4)',
        }}>B</div>
        <div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>
            Bank of Ceylon
          </span>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, marginTop: -2 }}>2026 Vision</div>
        </div>
      </a>

      {/* Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
        {links.map(l => (
          <a key={l.href} href={l.href} style={{
            color: 'var(--text-secondary)', fontSize: 14, fontWeight: 500,
            textDecoration: 'none', transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.target.style.color = 'var(--boc-navy)'}
          onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
          >{l.label}</a>
        ))}
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Language switcher */}
        <div style={{ display: 'flex', gap: 4 }}>
          {[{ code:'en', label:'EN' },{ code:'si', label:'සිං' },{ code:'ta', label:'தமி' }].map(l => (
            <button key={l.code} onClick={() => setLang(l.code)} className={`lang-btn ${lang === l.code ? 'active' : ''}`}>
              {l.label}
            </button>
          ))}
        </div>
        <a href="#showcase" className="btn-boc" style={{ padding: '10px 22px', textDecoration: 'none', display: 'inline-block', marginLeft: 8 }}>
          {t.nav_cta}
        </a>
      </div>
    </nav>
  )
}