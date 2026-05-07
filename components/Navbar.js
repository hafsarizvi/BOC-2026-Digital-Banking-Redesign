'use client'
import { useState, useEffect } from 'react'
import { useLang } from './LanguageContext'

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
      padding: '16px 32px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      transition: 'all 0.3s',
      background: scrolled ? 'rgba(10,15,30,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(201,168,76,0.15)' : 'none',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'linear-gradient(135deg, #C9A84C, #E8C97A)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#0A0F1E', fontSize: 16
        }}>B</div>
        <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18, color: '#F0EDE6' }}>
          BOC <span style={{ color: '#C9A84C' }}>2026</span>
        </span>
      </div>

      {/* Desktop Nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-nav">
        {[
          { label: t.nav_home, href: '#home' },
          { label: t.nav_features, href: '#features' },
          { label: t.nav_showcase, href: '#showcase' },
          { label: t.nav_ai, href: '#ai' },
        ].map(item => (
          <a key={item.href} href={item.href} style={{
            color: '#8A93A8', fontSize: 14, fontWeight: 500,
            textDecoration: 'none', transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.target.style.color = '#C9A84C'}
          onMouseLeave={e => e.target.style.color = '#8A93A8'}
          >{item.label}</a>
        ))}
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Language switcher */}
        <div style={{ display: 'flex', gap: 4 }}>
          {['en', 'si', 'ta'].map(l => (
            <button key={l} onClick={() => setLang(l)} className={`lang-btn ${lang === l ? 'active' : ''}`}>
              {l === 'en' ? 'EN' : l === 'si' ? 'සිං' : 'தமி'}
            </button>
          ))}
        </div>
        <a href="#showcase" className="btn-shimmer" style={{ padding: '10px 22px', fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          {t.nav_cta}
        </a>
      </div>
    </nav>
  )
}