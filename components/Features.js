'use client'
import { useRef, useEffect, useState } from 'react'
import { useLang } from './LanguageContext'

const icons = {
  transfer: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
  dashboard: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  biometric: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a4 4 0 0 1 4 4c0 1.5-.8 2.8-2 3.5"/>
      <path d="M8 6a4 4 0 0 1 4-4"/>
      <path d="M12 10c-2.2 0-4 1.8-4 4v2"/>
      <path d="M16 14v2a4 4 0 0 1-8 0"/>
      <line x1="12" y1="18" x2="12" y2="21"/>
    </svg>
  ),
  unified: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2"/>
      <circle cx="12" cy="18" r="1" fill="currentColor"/>
    </svg>
  ),
  offline: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6l5 5a8 8 0 0 1 11.3 0l5-5"/>
      <path d="M5 10l4 4a4 4 0 0 1 6 0l4-4"/>
      <path d="M9 14l3 3 3-3"/>
    </svg>
  ),
  voice: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="12" rx="3"/>
      <path d="M5 10a7 7 0 0 0 14 0"/>
      <line x1="12" y1="19" x2="12" y2="22"/>
      <line x1="9" y1="22" x2="15" y2="22"/>
    </svg>
  ),
}

const colors = {
  transfer:  { bg: '#FFF8E1', border: '#FFE082', icon: '#E6A800' },
  dashboard: { bg: '#E3F2FD', border: '#90CAF9', icon: '#1565C0' },
  biometric: { bg: '#E8F5E9', border: '#A5D6A7', icon: '#1A7F4B' },
  unified:   { bg: '#F3E5F5', border: '#CE93D8', icon: '#7B1FA2' },
  offline:   { bg: '#FFEBEE', border: '#EF9A9A', icon: '#D93025' },
  voice:     { bg: '#FFF3E0', border: '#FFCC80', icon: '#F57C00' },
}

function FeatureCard({ iconKey, title, desc, delay }) {
  const [vis, setVis] = useState(false)
  const ref = useRef()
  const c = colors[iconKey]

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} style={{
      background: '#FFFFFF',
      border: `1.5px solid ${vis ? c.border : '#F0F0F0'}`,
      borderRadius: 20,
      padding: '32px 28px',
      opacity: vis ? 1 : 0,
      transform: vis ? 'none' : 'translateY(28px)',
      transition: `all 0.6s ease ${delay}ms`,
      cursor: 'default',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = c.icon
      e.currentTarget.style.boxShadow = `0 12px 40px ${c.icon}22`
      e.currentTarget.style.transform = 'translateY(-4px)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = c.border
      e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)'
      e.currentTarget.style.transform = 'none'
    }}
    >
      {/* Icon box */}
      <div style={{
        width: 64, height: 64, borderRadius: 18,
        background: c.bg,
        border: `1.5px solid ${c.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: c.icon, marginBottom: 22,
      }}>
        {icons[iconKey]}
      </div>

      <h3 style={{
        fontFamily: 'Syne, sans-serif',
        fontSize: 20, fontWeight: 700,
        color: '#0D1B2A', marginBottom: 12,
      }}>{title}</h3>

      <p style={{
        color: '#4A5568',
        fontSize: 15, lineHeight: 1.75,
      }}>{desc}</p>

      {/* Bottom accent */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0,
        height: 4, width: '100%',
        background: `linear-gradient(90deg, ${c.icon}, transparent)`,
        opacity: 0.6,
      }} />
    </div>
  )
}

export default function Features() {
  const { t } = useLang()
  const [vis, setVis] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const features = [
    { iconKey: 'transfer',  title: t.feature1_title, desc: t.feature1_desc },
    { iconKey: 'dashboard', title: t.feature2_title, desc: t.feature2_desc },
    { iconKey: 'biometric', title: t.feature3_title, desc: t.feature3_desc },
    { iconKey: 'unified',   title: t.feature4_title, desc: t.feature4_desc },
    { iconKey: 'offline',   title: t.feature5_title, desc: t.feature5_desc },
    { iconKey: 'voice',     title: t.feature6_title, desc: t.feature6_desc },
  ]

  return (
    <section id="features" style={{ padding: '100px 40px', background: '#F8F9FA' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div ref={ref} style={{
          textAlign: 'center', marginBottom: 64,
          opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(20px)',
          transition: 'all 0.6s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#FFF8E1', border: '1px solid #FFE082',
            borderRadius: 50, padding: '8px 20px',
            fontSize: 14, fontWeight: 600, color: '#8A6A00',
            marginBottom: 24,
          }}>{t.features_tag}</div>

          <h2 style={{ fontSize: 'clamp(36px, 5vw, 54px)', fontWeight: 800, lineHeight: 1.1 }}>
            <span style={{ display: 'block', color: '#E6A800' }}>{t.features_h2_1}</span>
            <span style={{ display: 'block', color: '#0D1B2A' }}>{t.features_h2_2}</span>
          </h2>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}