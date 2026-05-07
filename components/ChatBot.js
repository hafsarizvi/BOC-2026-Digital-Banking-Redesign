'use client'
import { useState, useRef, useEffect } from 'react'
import { useLang } from './LanguageContext'

export default function ChatBot() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef()

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: 'assistant', content: t.chatbot_welcome }])
    }
  }, [open])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function sendMessage() {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are the BOC (Bank of Ceylon) AI banking assistant for the 2026 digital banking redesign concept. 
You help users with:
- Account balance inquiries (respond with realistic mock data)
- Fund transfers (guide them through the process)
- Bill payments
- Loan inquiries
- Branch/ATM locations
- General banking questions

You can respond in English, Sinhala, or Tamil depending on what language the user writes in.
Keep responses concise, friendly, and helpful. Use emojis appropriately.
For any transaction requests, always confirm details before proceeding.
Note: This is a demo/concept site — always clarify you're showing how the AI would work.`,
          messages: [...messages.filter(m => m.role !== 'assistant' || messages.indexOf(m) > 0), { role: 'user', content: userMsg }],
        }),
      })
      const data = await response.json()
      const reply = data.content?.[0]?.text || 'I apologize, I encountered an issue. Please try again.'
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Network error. Please check your connection and try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chatbot-container">
      {/* Chat window */}
      {open && (
        <div style={{
          position: 'absolute', bottom: 70, right: 0,
          width: 340, height: 480,
          background: '#161D2F',
          border: '1px solid rgba(201,168,76,0.25)',
          borderRadius: 20, overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          animation: 'slideUp 0.3s ease',
        }}>
          {/* Header */}
          <div style={{ padding: '16px 18px', background: 'rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #C9A84C, #E8C97A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
              <div>
                <p style={{ color: '#F0EDE6', fontWeight: 600, fontSize: 13 }}>{t.chatbot_title}</p>
                <p style={{ color: '#00C9A7', fontSize: 11 }}>● Online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: '#8A93A8', cursor: 'pointer', fontSize: 18 }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth: '82%', padding: '10px 14px',
                  borderRadius: m.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  background: m.role === 'user' ? 'linear-gradient(135deg, #C9A84C, #E8C97A)' : 'rgba(255,255,255,0.07)',
                  color: m.role === 'user' ? '#0A0F1E' : '#F0EDE6',
                  fontSize: 13, lineHeight: 1.6,
                  fontWeight: m.role === 'user' ? 500 : 400,
                  whiteSpace: 'pre-wrap',
                }}>{m.content}</div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex' }}>
                <div style={{ padding: '10px 14px', borderRadius: '14px 14px 14px 4px', background: 'rgba(255,255,255,0.07)', color: '#8A93A8', fontSize: 13 }}>
                  <span style={{ animation: 'pulse 1s infinite' }}>● ● ●</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ padding: '12px 14px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 8 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder={t.chatbot_placeholder}
              style={{
                flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 50, padding: '10px 16px', color: '#F0EDE6', fontSize: 13, outline: 'none',
              }}
            />
            <button onClick={sendMessage} className="btn-shimmer" style={{ padding: '10px 16px', fontSize: 14, border: 'none', borderRadius: 50 }}>➤</button>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button onClick={() => setOpen(!open)} className="animate-pulse-glow" style={{
        width: 56, height: 56, borderRadius: '50%',
        background: 'linear-gradient(135deg, #C9A84C, #E8C97A)',
        border: 'none', cursor: 'pointer', fontSize: 24,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {open ? '✕' : '🤖'}
      </button>
    </div>
  )
}