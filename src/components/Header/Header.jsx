import { useState, useEffect, useRef } from 'react'
import './Header.scss'
import logoImage from './Group-4.svg'
import socials from './Social.svg'
import exit from './Property 1=Default.svg'
import exit1 from './Property 1=Hover.svg'



const mainNavLinks = ['Главная', 'Кейсы', 'Услуги']
const secondaryNavLinks = ['Контакты', 'Вакансии', 'Новости']


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const lastScrollY = useRef(0)
  const [isCloseHovered, setIsCloseHovered] = useState(false)

  useEffect(() => {
    lastScrollY.current = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY <= 0) {
        setIsHidden(false)
      } else if (currentScrollY > lastScrollY.current) {
        setIsHidden(true)
      } else {
        setIsHidden(false)
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Блокируем скролл страницы, пока открыто мобильное меню
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const renderLink = (link) => (
    <a
      key={link}
      href="/"
      className={`nav-link ${link === 'Главная' ? 'active' : ''}`}
      onClick={() => setIsMenuOpen(false)}
    >
      {link}
    </a>
  )

  return (
    <header className={`header ${isHidden ? 'header--hidden' : ''}`}>
      <div className="container">
        <img src={logoImage} alt="White Frame" className="logo" />

        <button
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Открыть меню"
        >
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <button
            className="nav-close"
            onClick={() => setIsMenuOpen(false)}
            onMouseEnter={() => setIsCloseHovered(true)}
            onMouseLeave={() => setIsCloseHovered(false)}
            aria-label="Закрыть меню"
          >
            <img 
              src={isCloseHovered ? exit1 : exit} 
              alt="Закрыть" 
            />
          </button>
          <div className="nav-group nav-group--main">
            {mainNavLinks.map(renderLink)}
          </div>
          <div className="nav-group nav-group--secondary">
            {secondaryNavLinks.map(renderLink)}
          </div>
          {isMenuOpen && (
          <div className="nav-social">
            <img className='header-social' src={socials} alt="socials" />
          </div> )}
        </nav>
      </div>
    </header>
  )
}

export default Header