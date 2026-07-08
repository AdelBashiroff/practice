import { useState } from 'react';
import ArrowIcon from '../ContactModal/arrow right icon.svg'
import letterIcon from '../ContactModal/letter icon.svg'
import './ContactModal.scss';


// Мок-запрос: имитирует обращение к серверу и успешный ответ через задержку
function mockSubmitContactForm(data) {
  console.log('Отправляем данные:', data);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: 'Заявка успешно отправлена' });
    }, 800);
  });
}

function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', phone: '', comment: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('submitting');

    const response = await mockSubmitContactForm(formData);

    if (response.success) {
      setStatus('success');
    }
  };

  const handleClose = () => {
    onClose();
    // Сбрасываем форму после закрытия с небольшой задержкой (чтобы не было "прыжка" контента при анимации закрытия)
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', phone: '', comment: '' });
    }, 300);
  };

  return (
    <>
      <div
        className={`contact-modal__backdrop ${isOpen ? 'contact-modal__backdrop--visible' : ''}`}
        onClick={handleClose}
        aria-hidden="true"
      />

    <div
        className={[
          'contact-modal',
          isOpen && 'contact-modal--open',
          status === 'success' && 'contact-modal--success',
        ]
          .filter(Boolean)
          .join(' ')}
        role="dialog"
        aria-modal="true"
        aria-label="Форма обратной связи">
        <div className="contact-modal__container container">
        {status !== 'success' && <img src={ArrowIcon} className="contact-modal__arrow" />}

          {status === 'success' ? (
            <div className="contact-modal__success">
              <img src={letterIcon} className="contact-modal__success-icon"/>
        
            <h2 className="contact-modal__success-title">Сообщение отправлено</h2>
            <p className="contact-modal__success-text">
              Наши менеджеры свяжутся с вами в ближайшее время.
            </p>
        
            <button type="button" className="contact-modal__success-close" onClick={handleClose}>
              Закрыть
            </button>
          </div>
          
          ) : (
            <form className="contact-modal__form" onSubmit={handleSubmit}>
              <h2 className="contact-modal__title">Свяжитесь с нами</h2>

              <input
                type="text"
                className="contact-modal__input"
                placeholder="Имя"
                value={formData.name}
                onChange={handleChange('name')}
                required
              />

              <input
                type="tel"
                className="contact-modal__input contact-modal__input--phone"
                placeholder="Номер телефона"
                value={formData.phone}
                onChange={handleChange('phone')}
                required
              />

              <textarea
                className="contact-modal__textarea"
                placeholder="Комментарий"
                value={formData.comment}
                onChange={handleChange('comment')}
              />

              <button
                type="submit"
                className="contact-modal__submit"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Отправляем...' : 'Отправить'}
              </button>
            </form>
          )}
        </div>

        {status!=='success' && <div
          className="contact-modal__close clickable"
          onClick={handleClose}
          aria-label="Закрыть"
        >
      </div>}
    </div>
  </>  
  );
}

export default ContactModal;