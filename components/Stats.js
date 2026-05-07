'use client'
import { useEffect, useRef, useState } from 'react'
import { useLang } from './LanguageContext'

function Counter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const step = end / (duration / 16)
        const timer = setInterval(() => {
          start += step
          if (start >= end) { setCount(end); clearInterval(timer) }
          else setCount(Math.floor(start))
        }, 16)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  const { t } = useLang()

  const stats = [
    { value: 10, suffix: 'M+', label: t.stats_users, color: '#C9A84C' },
    { value: 637, suffix: '+', label: t.stats_branches, color: '#3B7BF6' },
    { value: 99.9, suffix: '%', label: t.stats_uptime, color: '#00C9A7', decimal: true },
    { value: 4.8, suffix: '★', label: t.stats_rating, color: '#FF6B9D', decimal: true },
  ]

  return (
    <section style={{ padding: '60px 32px', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontFamily: 'Syne, sans-serif', fontWeight: 800, color: s.color, lineHeight: 1 }}>
              {s.decimal
                ? <><span>{s.value}</span>{s.suffix}</>
                : <><Counter end={s.value} suffix={s.suffix} /></>
              }
            </div>
            <p style={{ color: '#8A93A8', marginTop: 8, fontSize: 14 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}