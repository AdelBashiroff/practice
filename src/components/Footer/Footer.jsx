import './Footer.scss';
import { useState } from 'react'
import socials from './Social.svg'
import icon from './Mark.svg'
 
 
 
function Footer() {

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = ['Главная', 'Кейсы', 'Услуги', 'Контакты', 'Вакансии', 'Новости']
 
  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__top">
          <img src={icon}/>
 
          <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a 
              key={link} 
              href="/" 
              className={`nav-link ${link === 'Главная' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </nav>
 
          <a className="footer__socials" aria-label="Мы в соцсетях">
            <img src={socials}/>
          </a>
        </div>
 
        <div className="footer__bottom">
          <div className="footer__contacts">
            <a href="tel:+78431234567" className="footer__contact-link">
              +7 843 123 45 67
            </a>
            <a href="mailto:info@whiteframe.ru" className="footer__contact-link">
              info@whiteframe.ru
            </a>
          </div>
 
          <p className="footer__copyright">
            © 2021 – White Frame, Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
 
export default Footer;
 