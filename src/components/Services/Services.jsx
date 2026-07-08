import './Services.scss';
import arrowIcon from './Union.svg'

const servicesDescription =
  'Разработка и поддержка порталов, сайтов, web-приложений, и много много много всего умеем.';

const services = [
  { id: 'web', title: 'вэб' },
  { id: 'apps', title: 'приложения' },
  { id: 'blockchain', title: 'blockchain' },
  { id: 'games', title: 'игры' },
  { id: 'design', title: 'дизайн' },
  { id: 'marketing', title: 'интернет-маркетинг' },
];

function Services( {onContactClick} ) {
  return (
    <section className="services" id="services">
      <div className="services__container container">
        <ul className="services__grid">
          {services.map((service) => (
            <li className="services__item" key={service.id}>
              <h3 className="services__title">{service.title}</h3>
              <p className="services__desc">{servicesDescription}</p>
            </li>
          ))}

          <li className="services__item">
            <h3 className="services__title services__title--blue">консультируем :)</h3>
            <img className='services__icon' src={arrowIcon}></img>
          </li>

          <li className="services__item services__item--cta">
          <button type="button" className="services__cta-button" onClick={onContactClick}>
              Свяжитесь с нами
          </button>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Services;