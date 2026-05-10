'use client'
import { useRef, useEffect, useState } from 'react'
import { useLang } from './LanguageContext'

// Professional SVG icons — no emojis
const icons = {
  transfer: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
  dashboard: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  biometric: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a4 4 0 0 1 4 4c0 1.5-.8 2.8-2 3.5"/>
      <path d="M8 6a4 4 0 0 1 4-4"/>
      <path d="M12 10c-2.2 0-4 1.8-4 4v2"/>
      <path d="M16 14v2a4 4 0 0 1-8 0"/>
      <line x1="12" y1="18" x2="12" y2="21"/>
    </svg>
  ),
  unified: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2"/>
      <line x1="12" y1="18" x2="12" y2="18"/>
      <circle cx="12" cy="18" r="1" fill="currentColor"/>
    </svg>
  ),
  offline: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6l5 5a8 8 0 0 1 11.3 0l5-5"/>
      <path d="M5 10l4 4a4 4 0 0 1 6 0l4-4"/>
      <path d="M9 14l3 3 3-3"/>
    </svg>
  ),
  voice: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="12" rx="3"/>
      <path d="M5 10a7 7 0 0 0 14 0"/>
      <line x1="12" y1="19" x2="12" y2="22"/>
      <line x1="9" y1="22" x2="15" y2="22"/>
    </svg>
  ),
}

function FeatureCard({ iconKey, title, desc, color, delay }) {
  const [vis, setVis] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.2 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 20, padding: '28px 24px',
      opacity: vis ? 1 : 0,
      transform: vis ? 'none' : 'translateY(30px)',
      transition: `all 0.6s ease ${delay}ms`,
      cursor: 'default', position: 'relative', overflow: 'hidden',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = `${color}50`
      e.currentTarget.style.background = `rgba(255,255,255,0.05)`
      e.currentTarget.style.transform = 'translateY(-4px)'
      e.currentTarget.style.boxShadow = `0 20px 40px ${color}18`
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
      e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
      e.currentTarget.style.transform = 'none'
      e.currentTarget.style.boxShadow = 'none'
    }}
    >
      {/* Icon box */}
      <div style={{
        width: 52, height: 52, borderRadius: 14,
        background: `${color}18`,
        border: `1px solid ${color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: color, marginBottom: 18,
      }}>
        {icons[iconKey]}
      </div>

      <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 17, fontWeight: 700, color: '#FFFFFF', marginBottom: 10 }}>{title}</h3>
      <p style={{ color: '#A8B4C8', fontSize: 14, lineHeight: 1.7 }}>{desc}</p>

      {/* Bottom accent line */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, height: 2, width: '100%',
        background: `linear-gradient(90deg, ${color}, transparent)`,
        opacity: 0.4,
      }} />
    </div>
  )
}

export default function Features() {
  const { t } = useLang()
  const [tagVis, setTagVis] = useState(false)
  const tagRef = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setTagVis(true) }, { threshold: 0.3 })
    if (tagRef.current) obs.observe(tagRef.current)
    return () => obs.disconnect()
  }, [])

  const features = [
    { iconKey: 'transfer',  title: t.feature1_title, desc: t.feature1_desc, color: '#FFCD00' },
    { iconKey: 'dashboard', title: t.feature2_title, desc: t.feature2_desc, color: '#3B7BF6' },
    { iconKey: 'biometric', title: t.feature3_title, desc: t.feature3_desc, color: '#00C9A7' },
    { iconKey: 'unified',   title: t.feature4_title, desc: t.feature4_desc, color: '#FF6B9D' },
    { iconKey: 'offline',   title: t.feature5_title, desc: t.feature5_desc, color: '#A78BFA' },
    { iconKey: 'voice',     title: t.feature6_title, desc: t.feature6_desc, color: '#FB923C' },
  ]

  return (
    <section id="features" style={{ padding: '100px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div ref={tagRef} style={{
          textAlign: 'center', marginBottom: 60,
          opacity: tagVis ? 1 : 0, transform: tagVis ? 'none' : 'translateY(20px)',
          transition: 'all 0.6s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,205,0,0.1)', border: '1px solid rgba(255,205,0,0.3)',
            borderRadius: 50, padding: '6px 16px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 13, color: '#FFCD00', fontWeight: 500 }}>{t.features_tag}</span>
          </div>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.15 }}>
            <span style={{ display: 'block', color: '#FFCD00' }}>{t.features_h2_1}</span>
            <span style={{ display: 'block', color: '#FFFFFF' }}>{t.features_h2_2}</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}