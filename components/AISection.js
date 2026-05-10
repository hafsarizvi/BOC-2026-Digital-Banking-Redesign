'use client'
import { useRef, useState, useEffect } from 'react'
import { useLang } from './LanguageContext'

export default function AISection() {
  const { t } = useLang()
  const [vis, setVis] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.2 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const capabilities = [
    { icon: '💬', text: 'Natural language queries in 3 languages' },
    { icon: '📊', text: 'Spending insights & budget recommendations' },
    { icon: '🔔', text: 'Proactive bill reminders & alerts' },
    { icon: '🏦', text: 'Loan eligibility instant checks' },
    { icon: '🔒', text: 'Fraud detection & security alerts' },
    { icon: '📍', text: 'Nearest branch & ATM finder' },
  ]

  return (
    <section id="ai" style={{ padding: '100px 32px' }}>
      <div ref={ref} style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: 60, alignItems: 'center',
        opacity: vis ? 1 : 0,
        transform: vis ? 'none' : 'translateY(30px)',
        transition: 'all 0.8s ease',
      }}>

        {/* Left */}
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,205,0,0.1)',
            border: '1px solid rgba(255,205,0,0.3)',
            borderRadius: 50, padding: '6px 16px', marginBottom: 24,
          }}>
            <span style={{ fontSize: 13, color: 'var(--boc-yellow)', fontWeight: 500 }}>
              {t.ai_tag}
            </span>
          </div>

          <h2 style={{ fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
            <span style={{ display: 'block', color: '#FFFFFF' }}>{t.ai_h2_1}</span>
            <span style={{ display: 'block', color: 'var(--boc-yellow)' }}>{t.ai_h2_2}</span>
            <span style={{ display: 'block', color: '#FFFFFF' }}>{t.ai_h2_3}</span>
          </h2>

          <p style={{ color: 'var(--text-muted)', fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
            {t.ai_sub}
          </p>

          <div style={{ display: 'flex', gap: 10, marginBottom: 32, flexWrap: 'wrap' }}>
            {[t.ai_badge1, t.ai_badge2, t.ai_badge3].map((b, i) => (
              <span key={b} style={{
                padding: '8px 18px', borderRadius: 50, fontSize: 13, fontWeight: 600,
                color: ['var(--boc-yellow)', '#FF6B9D', '#3B7BF6'][i],
                background: ['rgba(255,205,0,0.1)', 'rgba(255,107,157,0.1)', 'rgba(59,123,246,0.1)'][i],
                border: `1px solid ${['rgba(255,205,0,0.3)', 'rgba(255,107,157,0.3)', 'rgba(59,123,246,0.3)'][i]}`,
              }}>{b}</span>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {capabilities.map((c, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18 }}>{c.icon}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.5 }}>{c.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Chat demo */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,205,0,0.12)',
          borderRadius: 24, padding: 28,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            marginBottom: 24, paddingBottom: 16,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--boc-yellow), #FFE066)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
            }}>🤖</div>
            <div>
              <p style={{ color: '#FFFFFF', fontWeight: 600 }}>BOC AI Assistant</p>
              <p style={{ fontSize: 12, color: 'var(--green)' }}>● Active · Responds instantly</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
            {[
              { role: 'user', msg: 'Check my balance and show last 3 transactions' },
              { role: 'bot', msg: '📊 Your savings balance is Rs 248,500\n\n• CEB Bill: -Rs 4,200 (Today)\n• Salary: +Rs 85,000 (Yesterday)\n• Amazon.lk: -Rs 7,850 (2 days ago)' },
              { role: 'user', msg: 'Transfer Rs 5,000 to Mum' },
              { role: 'bot', msg: '✅ Transferring Rs 5,000 to "Mum". Confirm with fingerprint?' },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth: '80%', padding: '12px 16px',
                  borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  background: m.role === 'user'
                    ? 'linear-gradient(135deg, var(--boc-yellow), #FFE066)'
                    : 'rgba(255,255,255,0.06)',
                  color: m.role === 'user' ? 'var(--boc-black)' : '#FFFFFF',
                  fontSize: 13, lineHeight: 1.6,
                  fontWeight: m.role === 'user' ? 500 : 400,
                  whiteSpace: 'pre-line',
                }}>{m.msg}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{
              flex: 1,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 50, padding: '12px 18px',
              color: 'var(--text-muted)', fontSize: 13,
            }}>
              Ask anything...
            </div>
            <button className="btn-boc" style={{ padding: '12px 20px', fontSize: 16 }}>➤</button>
          </div>
        </div>

      </div>
    </section>
  )
}