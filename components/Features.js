'use client'
import { useRef, useEffect, useState } from 'react'
import { useLang } from './LanguageContext'

function FeatureCard({ icon, title, desc, color, delay }) {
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
      cursor: 'default',
      position: 'relative',
      overflow: 'hidden',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = `${color}40`
      e.currentTarget.style.background = `rgba(255,255,255,0.05)`
      e.currentTarget.style.transform = 'translateY(-4px)'
      e.currentTarget.style.boxShadow = `0 20px 40px ${color}15`
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
      e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
      e.currentTarget.style.transform = 'none'
      e.currentTarget.style.boxShadow = 'none'
    }}
    >
      <div style={{ fontSize: 36, marginBottom: 16 }}>{icon}</div>
      <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, color: '#F0EDE6', marginBottom: 10 }}>{title}</h3>
      <p style={{ color: '#8A93A8', fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
      <div style={{
        position: 'absolute', bottom: 0, left: 0, height: 2,
        width: '100%',
        background: `linear-gradient(90deg, ${color}, transparent)`,
        opacity: 0.5,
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
    { icon: '⚡', title: t.feature1_title, desc: t.feature1_desc, color: '#C9A84C' },
    { icon: '🧠', title: t.feature2_title, desc: t.feature2_desc, color: '#3B7BF6' },
    { icon: '🔐', title: t.feature3_title, desc: t.feature3_desc, color: '#00C9A7' },
    { icon: '📱', title: t.feature4_title, desc: t.feature4_desc, color: '#FF6B9D' },
    { icon: '🌐', title: t.feature5_title, desc: t.feature5_desc, color: '#A78BFA' },
    { icon: '🎙️', title: t.feature6_title, desc: t.feature6_desc, color: '#FB923C' },
  ]

  return (
    <section id="features" className="section" style={{ padding: '100px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div ref={tagRef} style={{
          textAlign: 'center', marginBottom: 60,
          opacity: tagVis ? 1 : 0, transform: tagVis ? 'none' : 'translateY(20px)',
          transition: 'all 0.6s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(59,123,246,0.1)', border: '1px solid rgba(59,123,246,0.3)',
            borderRadius: 50, padding: '6px 16px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 13, color: '#3B7BF6', fontWeight: 500 }}>{t.features_tag}</span>
          </div>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.15 }}>
            {t.features_h2.split('\n').map((line, i) => (
              <span key={i} style={{ display: 'block', color: i === 1 ? '#C9A84C' : '#F0EDE6' }}>{line}</span>
            ))}
          </h2>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}