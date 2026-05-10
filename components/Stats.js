'use client'
import { useEffect, useRef, useState } from 'react'
import { useLang } from './LanguageContext'

function Counter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const started = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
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
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end, duration])
  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  const { t } = useLang()

  const stats = [
    { value: 10,   suffix: 'M+', label: t.stats_users,   color: '#FFCD00' },
    { value: 637,  suffix: '+',  label: t.stats_branches, color: '#FFCD00' },
    { value: 99,   suffix: '.9%',label: t.stats_uptime,   color: '#FFCD00' },
    { value: 4,    suffix: '.8★',label: t.stats_rating,   color: '#FFCD00' },
  ]

  return (
    <section style={{ background: 'var(--boc-navy)', padding: '60px 40px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(36px,5vw,54px)', fontFamily: 'Syne, sans-serif', fontWeight: 800, color: s.color, lineHeight: 1 }}>
              <Counter end={s.value} suffix={s.suffix} />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: 8, fontSize: 14 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}