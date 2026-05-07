'use client'
import { useState } from 'react'
import { useLang } from './LanguageContext'

const screens = [
  {
    name: 'Dashboard',
    icon: '🏠',
    content: (
      <div style={{ padding: '20px 16px', height: '100%' }}>
        <div style={{ marginBottom: 16, paddingTop: 16 }}>
          <p style={{ color: '#8A93A8', fontSize: 11 }}>Welcome back</p>
          <p style={{ color: '#F0EDE6', fontWeight: 700, fontSize: 16, fontFamily: 'Syne, sans-serif' }}>Priya Mendis 👋</p>
        </div>
        <div style={{ background: 'linear-gradient(135deg, #C9A84C22, #C9A84C08)', border: '1px solid #C9A84C33', borderRadius: 16, padding: '18px 14px', marginBottom: 14 }}>
          <p style={{ fontSize: 10, color: '#8A93A8' }}>Total Balance</p>
          <p style={{ fontSize: 26, fontWeight: 800, color: '#F0EDE6', fontFamily: 'Syne, sans-serif' }}>Rs 248,500</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
            <span style={{ fontSize: 10, color: '#00C9A7' }}>↑ Savings +12%</span>
            <span style={{ fontSize: 10, color: '#8A93A8' }}>Updated now</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 14 }}>
          {[['💸','Send'],['📥','Request'],['📊','Analytics']].map(([e,l]) => (
            <div key={l} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '12px 8px', textAlign: 'center' }}>
              <div style={{ fontSize: 18 }}>{e}</div>
              <p style={{ fontSize: 10, color: '#8A93A8', marginTop: 4 }}>{l}</p>
            </div>
          ))}
        </div>
        {[['CEB Bill','Paid','#FF6B6B','-Rs 4,200'],['Salary','Received','#00C9A7','+Rs 85,000']].map(([n,s,c,a]) => (
          <div key={n} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <p style={{ fontSize: 12, color: '#F0EDE6' }}>{n}</p>
              <p style={{ fontSize: 10, color: '#8A93A8' }}>{s}</p>
            </div>
            <p style={{ fontSize: 12, color: c, fontWeight: 600 }}>{a}</p>
          </div>
        ))}
      </div>
    )
  },
  {
    name: 'Transfer',
    icon: '💸',
    content: (
      <div style={{ padding: '20px 16px', height: '100%' }}>
        <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#F0EDE6', fontSize: 16, marginBottom: 20, paddingTop: 16 }}>Quick Transfer</p>
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          {['AM','KS','RP','NP'].map((i, idx) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: ['#C9A84C22','#3B7BF622','#00C9A722','#FF6B9D22'][idx], border: `1px solid ${['#C9A84C','#3B7BF6','#00C9A7','#FF6B9D'][idx]}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#F0EDE6', fontWeight: 600 }}>{i}</div>
              <p style={{ fontSize: 9, color: '#8A93A8', marginTop: 4 }}>Recents</p>
            </div>
          ))}
        </div>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 14px', marginBottom: 12 }}>
          <p style={{ fontSize: 10, color: '#8A93A8', marginBottom: 4 }}>Account Number</p>
          <p style={{ fontSize: 14, color: '#F0EDE6' }}>8 0 0 - _ _ _ _ _</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 14px', marginBottom: 20 }}>
          <p style={{ fontSize: 10, color: '#8A93A8', marginBottom: 4 }}>Amount (Rs)</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: '#C9A84C', fontFamily: 'Syne, sans-serif' }}>5,000</p>
        </div>
        <button className="btn-shimmer" style={{ width: '100%', padding: '14px', fontSize: 14, border: 'none' }}>
          Send Now ⚡
        </button>
      </div>
    )
  },
  {
    name: 'AI Chat',
    icon: '🤖',
    content: (
      <div style={{ padding: '16px 14px', height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, paddingTop: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #C9A84C, #E8C97A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
          <div>
            <p style={{ fontSize: 13, color: '#F0EDE6', fontWeight: 600 }}>BOC Assistant</p>
            <p style={{ fontSize: 10, color: '#00C9A7' }}>● Online</p>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
          {[
            { from: 'bot', msg: 'Hello! How can I help you today?' },
            { from: 'user', msg: 'What is my balance?' },
            { from: 'bot', msg: 'Your savings balance is Rs 248,500. Shall I show transactions?' },
          ].map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{
                maxWidth: '78%', padding: '8px 12px', borderRadius: m.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                background: m.from === 'user' ? 'linear-gradient(135deg, #C9A84C, #E8C97A)' : 'rgba(255,255,255,0.06)',
                color: m.from === 'user' ? '#0A0F1E' : '#F0EDE6',
                fontSize: 11, fontWeight: m.from === 'user' ? 600 : 400,
              }}>{m.msg}</div>
            </div>
          ))}
        </div>
        <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 50, padding: '8px 14px', marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: '#8A93A8' }}>Type a message...</span>
          <span style={{ color: '#C9A84C', fontSize: 14 }}>➤</span>
        </div>
      </div>
    )
  },
]

export default function AppShowcase() {
  const { t } = useLang()
  const [active, setActive] = useState(0)

  return (
    <section id="showcase" style={{ padding: '100px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,201,167,0.1)', border: '1px solid rgba(0,201,167,0.3)', borderRadius: 50, padding: '6px 16px', marginBottom: 20 }}>
            <span style={{ fontSize: 13, color: '#00C9A7', fontWeight: 500 }}>{t.showcase_tag}</span>
          </div>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, color: '#F0EDE6', marginBottom: 16 }}>{t.showcase_h2}</h2>
          <p style={{ color: '#8A93A8', fontSize: 16 }}>{t.showcase_sub}</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60, flexWrap: 'wrap' }}>
          {/* Screen tabs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {screens.map((s, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '14px 20px', borderRadius: 14, cursor: 'pointer',
                background: active === i ? 'rgba(201,168,76,0.12)' : 'rgba(255,255,255,0.03)',
                border: active === i ? '1px solid rgba(201,168,76,0.35)' : '1px solid rgba(255,255,255,0.07)',
                color: active === i ? '#C9A84C' : '#8A93A8',
                fontSize: 14, fontWeight: active === i ? 600 : 400,
                transition: 'all 0.2s', minWidth: 160,
              }}>
                <span style={{ fontSize: 20 }}>{s.icon}</span>
                {s.name}
              </button>
            ))}
          </div>

          {/* Phone */}
          <div className="phone-frame glow-gold animate-float" style={{ width: 260, height: 520, overflow: 'hidden' }}>
            <div style={{ height: '100%', transition: 'opacity 0.3s' }}>
              {screens[active].content}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}