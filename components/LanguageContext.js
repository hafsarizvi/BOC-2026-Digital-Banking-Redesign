'use client'
import { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export const translations = {
  en: {
    nav_home: 'Home', nav_features: 'Features', nav_people: 'Our People',
    nav_showcase: 'App', nav_ai: 'AI Banking', nav_cta: 'Download App',
    hero_tag: '2026 Vision · Reimagined for Sri Lanka',
    hero_h1_1: 'Banking', hero_h1_2: 'Reinvented', hero_h1_3: 'For Every Sri Lankan',
    hero_sub: 'Sri Lanka\'s No.1 bank — now reimagined with a smarter, faster, and more inclusive digital experience. Built for everyone from Colombo to Jaffna.',
    hero_btn1: 'Explore the Vision', hero_btn2: 'Watch Demo',
    hero_badge1: 'AI-Powered', hero_badge2: 'Trilingual', hero_badge3: 'Instant Transfers',
    stats_users: 'Million+ Customers', stats_branches: 'Branches Island-wide',
    stats_uptime: 'Target Uptime', stats_rating: 'Target App Rating',
    stats_profit: 'Billion Profit 2024',
    features_tag: 'What\'s New in 2026',
    features_h2_1: 'Built for the Future,', features_h2_2: 'Designed for You',
    feature1_title: 'One-Tap Transfers', feature1_desc: 'Send money to any bank in Sri Lanka in seconds. No mandatory payee saving. No frustration.',
    feature2_title: 'Smart Dashboard', feature2_desc: 'AI-curated insights on your spending, savings goals, and upcoming bills — all in one clear view.',
    feature3_title: 'Biometric Login', feature3_desc: 'Face ID and fingerprint from day one. No passwords. Register from your phone without visiting a branch.',
    feature4_title: 'One Unified App', feature4_desc: 'B App, BOC Flex, SmartPay & Smart Passbook — all merged into one powerful, easy app.',
    feature5_title: 'Offline Access', feature5_desc: 'View your balance and recent transactions even without internet. Always stay informed.',
    feature6_title: 'Voice Banking', feature6_desc: 'Speak to your app in Sinhala, Tamil or English. "Transfer 5000 to Amma" — done instantly.',
    people_tag: 'Real People. Real Stories.',
    people_h2_1: 'Ayubowan!', people_h2_2: 'BOC Serves Every Sri Lankan',
    people_sub: 'From students to senior citizens, farmers to entrepreneurs — BOC is the bank for every Sri Lankan.',
    showcase_tag: 'App Preview', showcase_h2: 'See It in Action',
    showcase_sub: 'Every screen crafted for clarity, speed, and trust.',
    ai_tag: 'AI Assistant', ai_h2_1: 'Meet Your', ai_h2_2: 'Smart Banking', ai_h2_3: 'Assistant',
    ai_sub: 'Ask anything in your language. Get instant answers. Complete transactions through natural conversation.',
    ai_badge1: 'Sinhala', ai_badge2: 'Tamil', ai_badge3: 'English',
    chatbot_title: 'BOC Assistant', chatbot_placeholder: 'Ask me anything...',
    chatbot_welcome: 'Ayubowan! 🙏 I\'m your BOC banking assistant. How can I help you today?',
    footer_tagline: 'Bankers to the Nation. Reimagined for 2026.',
    footer_copy: '© 2026 BOC Redesign Concept. Not an official BOC product. Created as a UX vision.',
    mongodb_note: 'User data securely stored in MongoDB Atlas',
  },
  si: {
    nav_home: 'මුල් පිටුව', nav_features: 'විශේෂාංග', nav_people: 'අපේ ජනතාව',
    nav_showcase: 'යෙදුම', nav_ai: 'AI බැංකු', nav_cta: 'යෙදුම බාගන්න',
    hero_tag: '2026 දර්ශනය · ශ්‍රී ලංකාව සඳහා නැවත සංකල්පගත',
    hero_h1_1: 'බැංකුකරණය', hero_h1_2: 'නව නිර්මාණය', hero_h1_3: 'සෑම ශ්‍රී ලාංකිකයෙකු සඳහා',
    hero_sub: 'ශ්‍රී ලංකාවේ අංක 1 බැංකුව — දැන් වඩා බුද්ධිමත්, වේගවත් සහ ඇතුළත් ඩිජිටල් අත්දැකීමක් සමඟ.',
    hero_btn1: 'දර්ශනය ගවේෂණය කරන්න', hero_btn2: 'ඩෙමෝ බලන්න',
    hero_badge1: 'AI බලගැන්වූ', hero_badge2: 'ත්‍රිභාෂා', hero_badge3: 'ක්ෂණික මුදල් හුවමාරු',
    stats_users: 'මිලියන+ ගනුදෙනුකරුවන්', stats_branches: 'දිවයිනේ ශාඛා',
    stats_uptime: 'ඉලක්ක ක්‍රියාකාරී කාලය', stats_rating: 'ඉලක්ක ශ්‍රේණිය',
    stats_profit: 'බිලියන ලාභය 2024',
    features_tag: '2026 හි නව දේ',
    features_h2_1: 'අනාගතය සඳහා,', features_h2_2: 'ඔබ සඳහා',
    feature1_title: 'ක්ෂණික මුදල් හුවමාරු', feature1_desc: 'තත්පර ගණනින් ඕනෑම බැංකුවකට මුදල් යවන්න.',
    feature2_title: 'AI සැරිසාරු', feature2_desc: 'ඔබේ වියදම් සහ ඉලක්ක පිළිබඳ AI ඉදිරිදර්ශනය.',
    feature3_title: 'Biometric ලොගිනය', feature3_desc: 'Face ID සහ ඇඟිලි සලකුණු. ශාඛාවකට යාමකින් තොරව ලියාපදිංචි වන්න.',
    feature4_title: 'එකම යෙදුමක්', feature4_desc: 'BOC සියලු යෙදුම් එකතු කර ඇත.',
    feature5_title: 'නොබැඳි ප්‍රවේශය', feature5_desc: 'අන්තර්ජාලය නොමැතිව ගිණුම් ශේෂය බලන්න.',
    feature6_title: 'හඬ බැංකු', feature6_desc: '"අම්මාට 5000 ක් ගෙවන්න" — ක්ෂණිකව.',
    people_tag: 'සත්‍ය ජනතාව. සත්‍ය කතා.',
    people_h2_1: 'ආයුබෝවන්!', people_h2_2: 'BOC සෑම ශ්‍රී ලාංකිකයෙකු සේවය කරයි',
    people_sub: 'සිසුන්ගේ සිට වැඩිහිටියන් දක්වා — BOC සෑම කෙනෙකු සඳහා.',
    showcase_tag: 'යෙදුම් පෙරදසුන', showcase_h2: 'ක්‍රියාකාරීව බලන්න',
    showcase_sub: 'සෑම තිරයක්ම පැහැදිලිව නිර්මාණය.',
    ai_tag: 'AI සහායක', ai_h2_1: 'ඔබේ', ai_h2_2: 'AI බැංකු', ai_h2_3: 'සහායකය',
    ai_sub: 'ඔබේ භාෂාවෙන් ඕනෑම දෙයක් අසන්න. ක්ෂණික පිළිතුරු ලබාගන්න.',
    ai_badge1: 'සිංහල', ai_badge2: 'දෙමළ', ai_badge3: 'ඉංග්‍රීසි',
    chatbot_title: 'BOC සහායක', chatbot_placeholder: 'ඔබේ ප්‍රශ්නය ටයිප් කරන්න...',
    chatbot_welcome: 'ආයුබෝවන්! 🙏 මම ඔබේ BOC සහායකයා. අද ඔබට කෙසේ උදව් කළ හැකිද?',
    footer_tagline: 'ජාතියේ බැංකුව. 2026 සඳහා නැවත සංකල්පගත.',
    footer_copy: '© 2026 BOC නැවත නිර්මාණ සංකල්පය. නිල BOC නිෂ්පාදනයක් නොවේ.',
    mongodb_note: 'පරිශීලක දත්ත MongoDB Atlas හි ආරක්ෂිතව ගබඩා කෙරේ',
  },
  ta: {
    nav_home: 'முகப்பு', nav_features: 'அம்சங்கள்', nav_people: 'எங்கள் மக்கள்',
    nav_showcase: 'பயன்பாடு', nav_ai: 'AI வங்கி', nav_cta: 'பயன்பாட்டை பதிவிறக்கவும்',
    hero_tag: '2026 தொலைநோக்கு · இலங்கைக்காக மறுகல்பனை',
    hero_h1_1: 'வங்கி', hero_h1_2: 'மறுகண்டுபிடிப்பு', hero_h1_3: 'ஒவ்வொரு இலங்கையருக்கும்',
    hero_sub: 'இலங்கையின் 1ஆம் இடத்திலுள்ள வங்கி — இப்போது மிகவும் புத்திசாலி, வேகமான டிஜிட்டல் அனுபவத்துடன்.',
    hero_btn1: 'தொலைநோக்கை ஆராயுங்கள்', hero_btn2: 'டெமோ பாருங்கள்',
    hero_badge1: 'AI இயக்கப்படுகிறது', hero_badge2: 'மூன்று மொழிகள்', hero_badge3: 'உடனடி பரிமாற்றங்கள்',
    stats_users: 'மில்லியன்+ வாடிக்கையாளர்கள்', stats_branches: 'தீவு முழுவதும் கிளைகள்',
    stats_uptime: 'இலக்கு செயல்நேரம்', stats_rating: 'இலக்கு மதிப்பீடு',
    stats_profit: 'பில்லியன் லாபம் 2024',
    features_tag: '2026 இல் புதியது என்ன',
    features_h2_1: 'எதிர்காலத்திற்காக,', features_h2_2: 'உங்களுக்காக வடிவமைக்கப்பட்டது',
    feature1_title: 'ஒரு-தட்டு பரிமாற்றங்கள்', feature1_desc: 'வினாடிகளில் எந்த வங்கிக்கும் பணம் அனுப்புங்கள்.',
    feature2_title: 'AI டாஷ்போர்டு', feature2_desc: 'செலவுகள் மற்றும் சேமிப்பு குறிக்கோள்களில் AI நுண்ணறிவு.',
    feature3_title: 'உயிரளவியல் உள்நுழைவு', feature3_desc: 'முகம் அடையாளம் மற்றும் விரல் ரேகை. கிளைக்கு வராமல் பதிவு செய்யுங்கள்.',
    feature4_title: 'ஒரே பயன்பாடு', feature4_desc: 'அனைத்து BOC பயன்பாடுகளும் ஒன்றாக இணைக்கப்பட்டுள்ளன.',
    feature5_title: 'ஆஃப்லைன் அணுகல்', feature5_desc: 'இணையம் இல்லாமல் இருப்பை பார்க்கவும்.',
    feature6_title: 'குரல் வங்கி', feature6_desc: '"அம்மாவிற்கு 5000 அனுப்பு" — உடனடியாக.',
    people_tag: 'உண்மையான மக்கள். உண்மையான கதைகள்.',
    people_h2_1: 'ஆயுபோவன்!', people_h2_2: 'BOC ஒவ்வொரு இலங்கையரையும் சேவிக்கிறது',
    people_sub: 'மாணவர்கள் முதல் முதியோர் வரை — BOC எல்லோருக்கும் வங்கி.',
    showcase_tag: 'பயன்பாட்டு முன்னோட்டம்', showcase_h2: 'நடவடிக்கையில் பாருங்கள்',
    showcase_sub: 'தெளிவு, வேகம் மற்றும் நம்பிக்கைக்காக வடிவமைக்கப்பட்டது.',
    ai_tag: 'AI உதவியாளர்', ai_h2_1: 'உங்கள்', ai_h2_2: 'AI வங்கி', ai_h2_3: 'உதவியாளர்',
    ai_sub: 'உங்கள் மொழியில் எதையும் கேளுங்கள். உடனடி பதில்கள் பெறுங்கள்.',
    ai_badge1: 'சிங்களம்', ai_badge2: 'தமிழ்', ai_badge3: 'ஆங்கிலம்',
    chatbot_title: 'BOC உதவியாளர்', chatbot_placeholder: 'ஏதாவது கேளுங்கள்...',
    chatbot_welcome: 'வணக்கம்! ஆயுபோவன்! 🙏 நான் உங்கள் BOC உதவியாளர். எப்படி உதவலாம்?',
    footer_tagline: 'தேசத்தின் வங்கியாளர்கள். 2026-க்காக மறுகல்பனை.',
    footer_copy: '© 2026 BOC மறுவடிவமைப்பு கருத்தாக்கம். அதிகாரப்பூர்வ BOC தயாரிப்பு அல்ல.',
    mongodb_note: 'பயனர் தரவு MongoDB Atlas இல் பாதுகாப்பாக சேமிக்கப்படுகிறது',
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}