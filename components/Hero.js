'use client'
import { useEffect, useState } from 'react'
import { useLang } from './LanguageContext'

export default function Hero() {
  const { t } = useLang()
  const [vis, setVis] = useState(false)
  useEffect(() => { setTimeout(() => setVis(true), 100) }, [])

  return (
    <section id="home" className="hero-bg" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      padding: '120px 40px 80px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative ring */}
      <div className="animate-spin-slow" style={{
        position: 'absolute', top: '50%', right: '6%',
        width: 360, height: 360,
        border: '1px solid rgba(255,205,0,0.2)',
        borderRadius: '50%', transform: 'translateY(-50%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '50%', right: '4%',
        width: 430, height: 430,
        border: '1px dashed rgba(255,205,0,0.1)',
        borderRadius: '50%', transform: 'translateY(-50%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', gap: 60, flexWrap: 'wrap' }}>
        {/* Left */}
        <div style={{ flex: 1, minWidth: 300, opacity: vis?1:0, transform: vis?'none':'translateY(32px)', transition: 'all 0.8s ease' }}>
          {/* Tag */}
          <div className="section-tag">
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--boc-yellow)', display: 'inline-block' }}/>
            {t.hero_tag}
          </div>

          <h1 style={{ fontSize: 'clamp(44px,6.5vw,80px)', fontWeight: 800, marginBottom: 24, lineHeight: 1.0 }}>
            <span style={{ display: 'block', color: 'var(--text-primary)' }}>{t.hero_h1_1}</span>
            <span style={{ display: 'block', color: 'var(--boc-yellow-dark)', WebkitTextStroke: '1px var(--boc-yellow-dark)' }}>{t.hero_h1_2}</span>
            <span style={{ display: 'block', color: 'var(--text-primary)' }}>{t.hero_h1_3}</span>
          </h1>

          <p style={{ fontSize: 17, color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: 500, marginBottom: 36 }}>
            {t.hero_sub}
          </p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 44 }}>
            <a href="#features" className="btn-boc" style={{ padding: '15px 34px', textDecoration: 'none', display: 'inline-block', fontSize: 15 }}>
              {t.hero_btn1}
            </a>
            <a href="#showcase" className="btn-outline" style={{ padding: '15px 34px', textDecoration: 'none', display: 'inline-block', fontSize: 15 }}>
              ▶ {t.hero_btn2}
            </a>
          </div>

          {/* Badges */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[
              { label: t.hero_badge1, color: '#8A6A00', bg: 'var(--boc-yellow-pale)', border: 'rgba(255,205,0,0.5)' },
              { label: t.hero_badge2, color: '#1A5C35', bg: '#EDFBF3', border: 'rgba(26,127,75,0.3)' },
              { label: t.hero_badge3, color: '#0D4A9E', bg: '#EBF3FF', border: 'rgba(21,101,192,0.3)' },
            ].map(b => (
              <span key={b.label} style={{
                padding: '8px 18px', borderRadius: 50, fontSize: 13, fontWeight: 600,
                color: b.color, background: b.bg, border: `1px solid ${b.border}`,
              }}>{b.label}</span>
            ))}
          </div>
        </div>

        {/* Right — Phone mockup */}
        <div style={{ flex: '0 0 auto', opacity: vis?1:0, transform: vis?'none':'translateY(32px)', transition: 'all 0.8s ease 0.2s' }} className="animate-float">
          <div className="phone-frame" style={{ width: 270, height: 555, padding: 18 }}>
            {/* Status bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 16, marginBottom: 18 }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>9:41</span>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>●●● 100%</span>
            </div>

            {/* BOC badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--boc-yellow)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#0D1B2A', fontFamily: 'Syne,sans-serif', fontSize: 14 }}>B</div>
              <span style={{ fontSize: 13, color: 'white', fontWeight: 600 }}>BOC Digital</span>
            </div>

            {/* Greeting */}
            <div style={{ marginBottom: 16 }}>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>Ayubowan / ආයුබෝවන්</p>
              <p style={{ color: 'white', fontSize: 17, fontWeight: 700, fontFamily: 'Syne,sans-serif' }}>Kumara Silva 🙏</p>
            </div>

            {/* Balance card */}
            <div style={{ background: 'var(--boc-yellow)', borderRadius: 18, padding: '18px 16px', marginBottom: 14 }}>
              <p style={{ fontSize: 10, color: 'rgba(13,27,42,0.6)', marginBottom: 3 }}>Total Balance</p>
              <p style={{ fontSize: 26, fontWeight: 800, color: 'var(--boc-navy)', fontFamily: 'Syne,sans-serif' }}>Rs 485,200</p>
              <p style={{ fontSize: 10, color: 'var(--green)', marginTop: 4, fontWeight: 600 }}>↑ +2.4% this month</p>
            </div>

            {/* Quick actions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
              {[
                { label:'Transfer', icon:'💸' },
                { label:'Pay Bills', icon:'🧾' },
                { label:'QR Pay', icon:'📱' },
                { label:'Savings', icon:'💰' },
              ].map(a => (
                <div key={a.label} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 8px', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ fontSize: 16, marginBottom: 3 }}>{a.icon}</div>
                  <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>{a.label}</p>
                </div>
              ))}
            </div>

            {/* Recent */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 10 }}>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 8 }}>Recent</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'rgba(255,205,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>⚡</div>
                  <div>
                    <p style={{ fontSize: 11, color: 'white' }}>CEB Payment</p>
                    <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Today</p>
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