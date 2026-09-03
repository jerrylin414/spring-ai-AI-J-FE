import { useState } from 'react'
import { useI18n } from './i18n'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ChatBot from './components/ChatBot'
import StarryBackground from './components/StarryBackground'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const { t } = useI18n()

  return (
    <div className="app">
      <StarryBackground />
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      {currentPage === 'home' && (
        <main className="main-content">
          <Hero onChatClick={() => setCurrentPage('chat')} />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
      )}
      {currentPage === 'chat' && (
        <main className="main-content">
          <ChatBot />
        </main>
      )}
      <footer className="footer">
        <p>{t('footer')}</p>
      </footer>
    </div>
  )
}

export default App
