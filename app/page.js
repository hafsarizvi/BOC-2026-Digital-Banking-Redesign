'use client'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Features from '../components/Features'
import PeopleSection from '../components/PeopleSection'
import AppShowcase from '../components/AppShowcase'
import AISection from '../components/AISection'
import ChatBot from '../components/ChatBot'
import Footer from '../components/Footer'
import AccessibilityBar from '../components/AccessibilityBar'
import { LanguageProvider } from '../components/LanguageContext'

export default function Home() {
  return (
    <LanguageProvider>
      <main className="mesh-bg">
        <Navbar />
        <AccessibilityBar />
        <Hero />
        <Stats />
        <Features />
        <PeopleSection />
        <AppShowcase />
        <AISection />
        <Footer />
        <ChatBot />
      </main>
    </LanguageProvider>
  )
}