import { useState } from 'react'
import Header from './components/Header/Header'
import Services from './components/Services/Services'
import Hero from './components/Hero/Hero'
import ProjectSlider from './components/ProjectSlider/ProjectSlider'
import About from './components/About/About'
import News from './components/News/News'
import Footer from './components/Footer/Footer'
import ContactModal from './components/ContactModal/ContactModal'
import './App.scss'

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Services onContactClick={() => setIsContactOpen(true)} />
        <ProjectSlider />
        <About />
        <News />
        <Footer />
        
        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </main>
    </div>
  )
}

export default App