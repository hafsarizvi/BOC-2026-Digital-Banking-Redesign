'use client'
import { useRef, useState, useEffect } from 'react'
import { useLang } from './LanguageContext'

const people = [
  { initials:'KP', bg:'#1565C0', color:'white',
    nameEN:'Mr. Piyadasa',       nameSI:'පියදාස මහතා',      nameTA:'பியதாச அவர்கள்',
    roleEN:'Retired Teacher, Kandy', roleSI:'විශ්‍රාමික ගුරු, මහනුවර', roleTA:'ஓய்வுபெற்ற ஆசிரியர், கண்டி',
    quoteEN:'"Finally a bank app I can actually read!"',
    quoteSI:'"දැන් මමත් app කියවන්නට පුළුවන්!"',
    quoteTA:'"இப்போது நானும் ஆப்பை படிக்க முடிகிறது!"',
    accent:'#1565C0' },
  { initials:'NK', bg:'#E6A800', color:'white',
    nameEN:'Nithya Krishnan',    nameSI:'නිත්‍යා කෘෂ්ණන්',  nameTA:'நித்யா கிருஷ்ணன்',
    roleEN:'Student, University of Jaffna', roleSI:'සිසු, යාපනය', roleTA:'மாணவி, யாழ்ப்பாண பல்கலை',
    quoteEN:'"Transferred fees in 10 seconds. No queues!"',
    quoteSI:'"තත්පර 10 කින් ගාස්තු ගෙව්වා!"',
    quoteTA:'"10 வினாடியில் கட்டணம் செலுத்தினேன்!"',
    accent:'#E6A800' },
  { initials:'RF', bg:'#1A7F4B', color:'white',
    nameEN:'Ruwan Fernando',     nameSI:'රුවන් ප්‍රනාන්දු', nameTA:'ருவன் பெர்னாண்டோ',
    roleEN:'SME Owner, Colombo', roleSI:'SME හිමිකරු, කොළඹ', roleTA:'SME உரிமையாளர், கொழும்பு',
    quoteEN:'"Payroll done before morning tea. Incredible!"',
    quoteSI:'"උදේ තේ කලින් ගෙව්වා!"',
    quoteTA:'"காலை தேநீருக்கு முன் ஊதியம்!"',
    accent:'#1A7F4B' },
  { initials:'KP', bg:'#7B1FA2', color:'white',
    nameEN:'Kumari Perera',      nameSI:'කුමාරි පෙරේරා',    nameTA:'குமாரி பெரேரா',
    roleEN:'Homemaker, Galle',   roleSI:'ගෘහිනිය, ගාල්ල',   roleTA:'இல்லத்தரசி, காலி',
    quoteEN:'"I pay bills and check balance from home now."',
    quoteSI:'"ගෙදරිනුත් බිල් ගෙවනවා."',
    quoteTA:'"வீட்டிலிருந்தே பில் கட்டுகிறேன்."',
    accent:'#7B1FA2' },
  { initials:'SN', bg:'#D93025', color:'white',
    nameEN:'Suresh Navaratne',   nameSI:'සුරේෂ් නවරත්න',   nameTA:'சுரேஷ் நவரத்னே',
    roleEN:'Farmer, Anuradhapura', roleSI:'ගොවි, අනුරාධපුර', roleTA:'விவசாயி, அனுராதபுரம்',
    quoteEN:'"Got my loan approved without leaving the farm!"',
    quoteSI:'"ගෙවතුවෙන් ණය ලැබුණා!"',
    quoteTA:'"பண்ணையிலிருந்தே கடன் கிடைத்தது!"',
    accent:'#D93025' },
  { initials:'DS', bg:'#0D1B2A', color:'#FFCD00',
    nameEN:'Dilini Samarasinghe', nameSI:'දිලිනි සමරසිංහ', nameTA:'திலினி சமரசிங்கே',
    roleEN:'BOC Staff, Negombo', roleSI:'BOC කාර්යාල, නීගම්බෝ', roleTA:'BOC ஊழியர், நேகொம்போ',
    quoteEN:'"Ayubowan! We are always here for every Sri Lankan."',
    quoteSI:'"ආයුබෝවන්! සෑම විටම ඔබ සමඟ."',
    quoteTA:'"ஆயுபோவன்! எப்போதும் உங்களுக்காக."',
    accent:'#FFCD00' },
]

function PersonCard({ p, lang, delay }) {
  const [vis, setVis] = useState(false)
  const ref = useRef()
  const name  = lang==='si' ? p.nameSI  : lang==='ta' ? p.nameTA  : p.nameEN
  const role  = lang==='si' ? p.roleSI  : lang==='ta' ? p.roleTA  : p.roleEN
  const quote = lang==='si' ? p.quoteSI : lang==='ta' ? p.quoteTA : p.quoteEN

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} style={{
      background: '#FFFFFF',
      border: '1.5px solid #F0F0F0',
      borderRadius: 20, overflow: 'hidden',
      opacity: vis ? 1 : 0,
      transform: vis ? 'none' : 'translateY(24px)',
      transition: `all 0.6s ease ${delay}ms`,
      boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = p.accent === '#FFCD00' ? '#FFCD00' : p.accent
      e.currentTarget.style.boxShadow = `0 12px 32px ${p.accent}22`
      e.currentTarget.style.transform = 'translateY(-4px)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = '#F0F0F0'
      e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)'
      e.currentTarget.style.transform = 'none'
    }}
    >
      {/* Top color bar */}
      <div style={{ height: 5, background: p.accent === '#FFCD00' ? '#FFCD00' : p.accent }} />

      <div style={{ padding: '24px 24px 28px' }}>
        {/* Avatar + name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: p.bg, color: p.color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18,
            flexShrink: 0,
            boxShadow: '0 3px 12px rgba(0,0,0,0.12)',
          }}>{p.initials}</div>
          <div>
            <p style={{ color: '#0D1B2A', fontWeight: 700, fontSize: 16, lineHeight: 1.3 }}>{name}</p>
            <p style={{ color: '#6B7A8D', fontSize: 13, marginTop: 3 }}>{role}</p>
          </div>
        </div>

        {/* Quote */}
        <p style={{
          color: '#3D4F63',
          fontSize: 15, lineHeight: 1.7,
          fontStyle: 'italic',
          borderLeft: `4px solid ${p.accent === '#FFCD00' ? '#FFCD00' : p.accent}`,
          paddingLeft: 16, margin: 0,
        }}>{quote}</p>
      </div>
    </div>
  )
}

export default function PeopleSection() {
  const { lang, t } = useLang()
  const [vis, setVis] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="people" style={{ padding: '100px 40px', background: '#FFFFFF' }}>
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
            fontSize: 14, fontWeight: 600, color: '#8A6A00', marginBottom: 24,
          }}>{t.people_tag}</div>

          <h2 style={{ fontSize: 'clamp(36px,5vw,54px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>
            <span style={{ display: 'block', color: '#E6A800' }}>{t.people_h2_1}</span>
            <span style={{ display: 'block', color: '#0D1B2A' }}>{t.people_h2_2}</span>
          </h2>
          <p style={{ color: '#6B7A8D', fontSize: 17, maxWidth: 540, margin: '0 auto', lineHeight: 1.7 }}>
            {t.people_sub}
          </p>
        </div>

        {/* Strict 3-column grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
        }}>
          {people.map((p, i) => (
            <PersonCard key={i} p={p} lang={lang} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}