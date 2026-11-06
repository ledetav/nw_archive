import { useState, useRef } from 'react';
import { Lightbox } from '../common/Lightbox';

// Иконки
const DownloadIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const ExpandIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="15 3 21 3 21 9" />
    <polyline points="9 21 3 21 3 15" />
    <line x1="21" y1="3" x2="14" y2="10" />
    <line x1="3" y1="21" x2="10" y2="14" />
  </svg>
);

const ChevronLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const ImageCarousel = ({ images, description, maxWidth, maxHeight }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  // Состояние для хранения ширины загруженных картинок (индекс -> ширина)
  const [imageWidths, setImageWidths] = useState({});

  const containerStyle = {
    ...(maxWidth ? { '--carousel-max-width': typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth } : {}),
    ...(maxHeight ? { '--carousel-max-height': typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight } : {}),
  };

  // Рефы для отслеживания координат сенсорного свайпа
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndX = useRef(0);
  const touchEndY = useRef(0);
  const isSwiping = useRef(false);

  const minSwipeDistance = 45; // Порог расстояния в пикселях

  const handleImageLoad = (idx, e) => {
    const w = e.currentTarget.naturalWidth || e.currentTarget.clientWidth || 0;
    if (w > 0) {
      setImageWidths((prev) => (prev[idx] === w ? prev : { ...prev, [idx]: w }));
    }
  };

  if (!images || images.length === 0) return null;

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  // Обработчики сенсорных жестов (Touch Swipes)
  const handleTouchStart = (e) => {
    // Игнорируем мультитач жесты (например, зум двумя пальцами)
    if (images.length <= 1 || e.touches.length > 1) {
      isSwiping.current = false;
      return;
    }
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
    isSwiping.current = true;
  };

  const handleTouchMove = (e) => {
    if (!isSwiping.current || images.length <= 1 || e.touches.length > 1) return;
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (!isSwiping.current || images.length <= 1) return;
    isSwiping.current = false;

    const deltaX = touchStartX.current - touchEndX.current;
    const deltaY = touchStartY.current - touchEndY.current;

    // Свайп срабатывает только если горизонтальное движение явно преобладает над вертикальным
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
      if (deltaX > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const handleTouchCancel = () => {
    isSwiping.current = false;
  };

  // Навигация с клавиатуры стрелками влево / вправо при фокусе
  const handleKeyDown = (e) => {
    if (images.length <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    }
  };

  // Проверяем, меньше ли ширина текущей картинки 500px
  const isCurrentSmall = Boolean(imageWidths[currentIndex] && imageWidths[currentIndex] < 500);
  const hasMultiple = images.length > 1;

  return (
    <div className="tz-carousel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {description && <p className="tz-carousel-desc" style={{ width: '100%' }}>{description}</p>}
      
      <div 
        className={`tz-carousel-inner ${hasMultiple ? 'has-multiple' : ''} ${isCurrentSmall ? 'is-small-image' : ''}`}
        style={containerStyle}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        onKeyDown={handleKeyDown}
        tabIndex={hasMultiple ? 0 : undefined}
        role={hasMultiple ? 'region' : undefined}
        aria-roledescription="карусель"
        aria-label="Галерея изображений. Нажмите на изображение для полноэкранного просмотра"
      >
        {images.map((img, idx) => (
          <img 
            key={idx}
            src={img.url} 
            alt={img.caption || `Изображение ${idx + 1}`} 
            className={idx === currentIndex ? 'active' : ''}
            onLoad={(e) => handleImageLoad(idx, e)}
            onClick={() => setIsLightboxOpen(true)}
            title="Нажмите, чтобы открыть во весь экран"
            draggable="false"
          />
        ))}

        {/* Кнопка открытия во весь экран */}
        <button
          type="button"
          className={`tz-zoom-btn ${isCurrentSmall ? 'is-small icon-only' : ''}`}
          onClick={() => setIsLightboxOpen(true)}
          title="Открыть во весь экран"
          aria-label="Открыть во весь экран"
        >
          <ExpandIcon size={isCurrentSmall ? 15 : 18} />
          {!isCurrentSmall && <span className="tz-zoom-btn-text">Во весь экран</span>}
        </button>

        {images[currentIndex].downloadable && (
          <a 
            href={images[currentIndex].url} 
            download
            target="_blank"
            rel="noopener noreferrer"
            className={`tz-download-btn ${isCurrentSmall ? 'is-small icon-only' : ''}`}
            title="Скачать оригинал"
            aria-label="Скачать оригинальное изображение"
          >
            <DownloadIcon size={isCurrentSmall ? 16 : 20} />
            {!isCurrentSmall && <span className="tz-download-text">СКАЧАТЬ</span>}
          </a>
        )}

        {hasMultiple && (
          <>
            <button 
              onClick={prevSlide} 
              className="tz-carousel-btn tz-carousel-prev"
              title="Предыдущий слайд"
              aria-label="Предыдущий слайд"
            >
              <ChevronLeft />
            </button>
            <button 
              onClick={nextSlide} 
              className="tz-carousel-btn tz-carousel-next"
              title="Следующий слайд"
              aria-label="Следующий слайд"
            >
              <ChevronRight />
            </button>
            <div className="tz-carousel-dots" role="tablist" aria-label="Слайды карусели">
              {images.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`tz-carousel-dot ${idx === currentIndex ? 'active' : ''}`}
                  title={`Перейти к слайду ${idx + 1}`}
                  aria-label={`Перейти к слайду ${idx + 1}`}
                  aria-selected={idx === currentIndex}
                  role="tab"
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

      {/* Полноэкранный просмотр (Lightbox) */}
      <Lightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        images={images}
        initialIndex={currentIndex}
        onIndexChange={setCurrentIndex}
      />
    </div>
  );
};