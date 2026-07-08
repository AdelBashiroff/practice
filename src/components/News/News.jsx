import './News.scss';
import icon from './news icon.svg'


const newsItems = [
  {
    id: 'news-1',
    date: '10 октября 2021',
    title: 'Заголовок новости в одну строку',
    text: 'С 2005 года White Frame тесно сотрудничает с клиентами, чтобы воплотить их идеи в жизнь в виде мощного программного обеспечения.',
    highlighted: false,
  },
  {
    id: 'news-2',
    date: '10 октября 2021',
    title: 'Заголовок новости в две строки, потому что так тоже бывает',
    text: 'С 2005 года White Frame тесно сотрудничает с клиентами, чтобы воплотить их идеи в жизнь в виде мощного программного обеспечения...',
    highlighted: true,
  },
  {
    id: 'news-3',
    date: '10 октября 2021',
    title: 'Заголовок новости в одну строку',
    text: 'С 2005 года White Frame тесно сотрудничает с клиентами, чтобы воплотить их идеи в жизнь в виде мощного программного обеспечения.',
    highlighted: false,
  },
];

function News() {
  return (
    <section className="news" id="news">
      <div className="news__container container">
        <img className='news__icon' src={icon}/>
        <ul className="news__list">
          {newsItems.map((item) => (
            <li className="news__item" key={item.id}>
              <span className="news__date">{item.date}</span>
              <h3 className={`news__title ${item.highlighted ? 'news__title--accent' : ''}`}>
                {item.title}
              </h3>
              <p className="news__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default News;