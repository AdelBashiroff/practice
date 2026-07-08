import './Hero.scss'
import arrowIcon from './arrow right icon.svg'

const Hero = () => {
  const cards = [
    { id: 'custom-dev', lines: ['Заказная разработка', 'программного обеспечения'] },
    { id: 'automation', lines: ['Автоматизация', 'бизнес-процессов'] },
    { id: 'transformation', lines: ['Цифровая трансформация', 'бизнеса и государства'] },
    { id: 'support', lines: ['Техническая поддержка', 'информационных систем'] },
  ];

const backgroundWords = ['web', 'mobile apps', 'blockchain dev', 'gamedev', 'design'];

const steps = ['проектируем', 'разрабатываем', 'внедряем', 'сопровождаем'];



  return (
    <section className="hero">
      <div className="container">
      <ul className="hero__bg-words" aria-hidden="true">
        {backgroundWords.map((word) => (
        <li key={word}>{word}</li> ))}</ul>
        {/* Заголовок */}
        <h1 className="hero-title">
          Цифровые решения<br /> для бизнеса и государства
        </h1>
        
        {/* Слова-действия */}
        <div className="hero-actions">
           {steps.map((step) => (
           <div className="hero-actions__item" key={step}>
           <img src={arrowIcon} className="hero-actions__arrow" alt="" />
           <span>{step}</span>
        </div>
        ))}
        </div>
        
        {/* Карточки услуг */}
        <ul className="hero__cards">
  {cards.map((card) => (
    <li className="hero__card" key={card.id}>
      <p>
        {card.lines.map((line, index) => (
          <span key={line}>
            {line}
            {index < card.lines.length - 1 && <br />}
          </span>
        ))}
      </p>
    </li>
  ))}
</ul>
      </div>
    </section>
  )
}

export default Hero