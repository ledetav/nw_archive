import { useState } from 'react';

// Иконки (можно вынести в отдельный файл, если захочешь)
const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const ChevronLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const ImageCarousel = ({ images, description }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Состояние для хранения ширины загруженных картинок (индекс -> ширина)
  const [imageWidths, setImageWidths] = useState({});

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  // Функция срабатывает, когда картинка загрузилась в браузер
  const handleImageLoad = (idx, e) => {
    setImageWidths((prev) => ({
      ...prev,
      [idx]: e.target.naturalWidth, // Сохраняем реальную ширину в пикселях
    }));
  };

  if (!images || images.length === 0) return null;

  // Проверяем, меньше ли ширина текущей картинки 500px
  // (если она еще не загрузилась, считаем ее большой по умолчанию)
  const isCurrentSmall = imageWidths[currentIndex] !== undefined && imageWidths[currentIndex] < 500;

  return (
    <div className="tz-carousel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {description && <p className="tz-carousel-desc" style={{ width: '100%' }}>{description}</p>}
      
      <div className="tz-carousel-inner">
        
        {images.map((img, idx) => (
          <img 
            key={idx}
            src={img.url} 
            alt={img.caption || 'Референс'} 
            className={idx === currentIndex ? 'active' : ''}
            onLoad={(e) => handleImageLoad(idx, e)} // Слушаем событие загрузки
          />
        ))}

        {images[currentIndex].downloadable && (
          <a 
            href={images[currentIndex].url} 
            download
            target="_blank"
            rel="noopener noreferrer"
            // Добавляем специальный класс, если картинка маленькая
            className={`tz-download-btn ${isCurrentSmall ? 'icon-only' : ''}`}
            title="Скачать оригинал"
          >
            <DownloadIcon />
            {/* Рендерим текст только если картинка большая */}
            {!isCurrentSmall && <span className="tz-download-text">СКАЧАТЬ</span>}
          </a>
        )}

        {images.length > 1 && (
          <>
            <button onClick={prevSlide} className="tz-carousel-btn tz-carousel-prev">
              <ChevronLeft />
            </button>
            <button onClick={nextSlide} className="tz-carousel-btn tz-carousel-next">
              <ChevronRight />
            </button>
            <div className="tz-carousel-dots">
              {images.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`tz-carousel-dot ${idx === currentIndex ? 'active' : ''}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {images[currentIndex].caption && (
        <p className="tz-carousel-caption" style={{ width: '100%' }}>
          {images[currentIndex].caption}
        </p>
      )}
    </div>
  );
};