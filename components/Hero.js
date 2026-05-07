'use client'
import { useEffect, useState } from 'react'
import { useLang } from './LanguageContext'

export default function Hero() {
  const { t } = useLang()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
  }, [])

  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '120px 32px 80px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative orbs */}
      <div style={{
        position: 'absolute', top: '15%', left: '5%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '8%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,123,246,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Rotating ring */}
      <div style={{
        position: 'absolute', top: '50%', right: '12%',
        width: 300, height: 300,
        border: '1px solid rgba(201,168,76,0.15)',
        borderRadius: '50%',
        transform: 'translateY(-50%)',
      }} className="animate-spin-slow" />
      <div style={{
        position: 'absolute', top: '50%', right: '10%',
        width: 360, height: 360,
        border: '1px dashed rgba(201,168,76,0.08)',
        borderRadius: '50%',
        transform: 'translateY(-50%)',
      }} className="animate-spin-slow" style2={{ animationDirection: 'reverse' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', gap: 60 }}>
        {/* Left content */}
        <div style={{ flex: 1, opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(40px)', transition: 'all 0.8s ease' }}>
          {/* Tag */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(201,168,76,0.1)',
            border: '1px solid rgba(201,168,76,0.3)',
            borderRadius: 50, padding: '6px 16px',
            marginBottom: 32,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#C9A84C', display: 'inline-block' }} className="animate-pulse-glow" />
            <span style={{ fontSize: 13, color: '#C9A84C', fontWeight: 500 }}>{t.hero_tag}</span>
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: 'clamp(52px, 7vw, 88px)', lineHeight: 1.0, fontWeight: 800, marginBottom: 24 }}>
            <span style={{ display: 'block', color: '#F0EDE6' }}>{t.hero_h1_1}</span>
            <span className="gradient-text" style={{ display: 'block' }}>{t.hero_h1_2}</span>
            <span style={{ display: 'block', color: '#F0EDE6' }}>{t.hero_h1_3}</span>
          </h1>

          <p style={{ fontSize: 18, color: '#8A93A8', lineHeight: 1.7, maxWidth: 480, marginBottom: 40 }}>
            {t.hero_sub}
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 48 }}>
            <a href="#features" className="btn-shimmer" style={{ padding: '14px 32px', fontSize: 15, textDecoration: 'none', display: 'inline-block' }}>
              {t.hero_btn1}
            </a>
            <a href="#showcase" style={{
              padding: '14px 32px', fontSize: 15, borderRadius: 50, border: '1px solid rgba(255,255,255,0.15)',
              color: '#F0EDE6', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.04)', transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
            >
              ▶ {t.hero_btn2}
            </a>
          </div>

          {/* Badges */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[
              { label: t.hero_badge1, color: '#C9A84C', bg: 'rgba(201,168,76,0.1)' },
              { label: t.hero_badge2, color: '#00C9A7', bg: 'rgba(0,201,167,0.1)' },
              { label: t.hero_badge3, color: '#3B7BF6', bg: 'rgba(59,123,246,0.1)' },
            ].map(b => (
              <span key={b.label} style={{
                padding: '8px 16px', borderRadius: 50, fontSize: 13, fontWeight: 600,
                color: b.color, background: b.bg,
                border: `1px solid ${b.color}30`,
              }}>{b.label}</span>
            ))}
          </div>
        </div>

        {/* Right — Phone mockup */}
        <div style={{
          flex: '0 0 auto',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(40px)',
          transition: 'all 0.8s ease 0.2s',
        }} className="animate-float">
          <div className="phone-frame glow-gold" style={{ width: 280, height: 560, padding: 20 }}>
            {/* Status bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, paddingTop: 16 }}>
              <span style={{ fontSize: 12, color: '#8A93A8' }}>9:41</span>
              <span style={{ fontSize: 12, color: '#8A93A8' }}>●●●</span>
            </div>

            {/* Greeting */}
            <div style={{ marginBottom: 20 }}>
              <p style={{ color: '#8A93A8', fontSize: 12 }}>Good morning,</p>
              <p style={{ color: '#F0EDE6', fontSize: 18, fontWeight: 700, fontFamily: 'Syne, sans-serif' }}>Kumara Silva 👋</p>
            </div>

            {/* Balance card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))',
              border: '1px solid rgba(201,168,76,0.25)',
              borderRadius: 20, padding: '20px 18px', marginBottom: 16,
            }}>
              <p style={{ fontSize: 11, color: '#8A93A8', marginBottom: 4 }}>Total Balance</p>
              <p style={{ fontSize: 28, fontWeight: 800, color: '#F0EDE6', fontFamily: 'Syne, sans-serif' }}>Rs 485,200</p>
              <p style={{ fontSize: 11, color: '#00C9A7', marginTop: 4 }}>↑ +2.4% this month</p>
            </div>

            {/* Quick actions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
              {['Transfer', 'Pay Bills', 'QR Pay', 'Savings'].map((action, i) => (
                <div key={action} style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12, padding: '12px 10px',
                  textAlign: 'center', cursor: 'pointer',
                  transition: 'all 0.2s',
                }}>
                  <div style={{ fontSize: 18, marginBottom: 4 }}>
                    {['💸', '🧾', '📱', '💰'][i]}
                  </div>
                  <p style={{ fontSize: 10, color: '#8A93A8' }}>{action}</p>
                </div>
              ))}
            </div>

            {/* Recent transaction */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 12 }}>
              <p style={{ fontSize: 11, color: '#8A93A8', marginBottom: 8 }}>Recent</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(0,201,167,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>⚡</div>
                  <div>
                    <p style={{ fontSize: 11, color: '#F0EDE6' }}>CEB Payment</p>
                    <p style={{ fontSize: 10, color: '#8A93A8' }}>Today</p>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: '#FF6B6B', fontWeight: 600 }}>-Rs 3,200</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}