import { useRef, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Scrollbar } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import './ProjectSlider.scss'
import icon from './folder icon.svg'
import project1 from '../ProjectSlider/Rectangle 205.svg'
import project2 from '../ProjectSlider/Rectangle 206.svg'
import project3 from '../ProjectSlider/Rectangle 207.svg'
import project4 from '../ProjectSlider/Rectangle 209.svg'

const ProjectSlider = () => {
  const sliderRef = useRef(null)
  
  const projects = [
    {
      id: 1,
      title: 'Приложение учёта физической активности Meditate',
      image: project1
    },
    {
      id: 2,
      title: 'Приложение учёта физической активности Meditate',
      image: project2
    },
    {
      id: 3,
      title: 'Приложение учёта физической активности Meditate',
      image: project3
    },
    {
      id: 4,
      title: 'Приложение учёта физической активности Meditate',
      image: project4
    },
    {
        id: 5,
        title: 'Приложение учёта физической активности Meditate',
        image: project1
    },
    {
        id: 6,
        title: 'Приложение учёта физической активности Meditate',
        image: project2
    },
    {
        id: 7,
        title: 'Приложение учёта физической активности Meditate',
        image: project3
    },
    {
        id: 8,
        title: 'Приложение учёта физической активности Meditate',
        image: project4
    }
  ]

  // Привязка скролла
  useEffect(() => {
    const handleScroll = () => {
      if (sliderRef.current) {
        const rect = sliderRef.current.getBoundingClientRect()
        // Если блок виден в окне, можно активировать автопрокрутку или другие эффекты
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          // Здесь можно добавить логику, например, включить автоплей
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])


  return (
    <section className="project-slider" ref={sliderRef}>
      <div className="container">
        <img src={icon}/>


        <Swiper
          modules={[Navigation, Pagination, Scrollbar]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true, dragSize: 24 }}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 24
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30
            }
          }}
          className="projects-swiper"
        >
          {projects.map((project) => (
            <SwiperSlide key={project.id}>
              <div className="project-card clickable">
                  <img  className="project-card-image" src={project.image} alt={project.title} />
                <div className="project-card-content">
                  <h3 className="project-card-title">{project.title}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default ProjectSlider