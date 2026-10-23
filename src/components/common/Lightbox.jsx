import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const ChevronLeft = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRight = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const Lightbox = ({ isOpen, onClose, images = [], initialIndex = 0, onIndexChange }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [prevProps, setPrevProps] = useState({ isOpen, initialIndex });

  // Официальный паттерн React для синхронизации состояния из пропсов при открытии
  if (prevProps.isOpen !== isOpen || (isOpen && prevProps.initialIndex !== initialIndex)) {
    setPrevProps({ isOpen, initialIndex });
    if (isOpen) {
      setCurrentIndex(initialIndex);
    }
  }

  // Координаты для сенсорных свайпов внутри лайтбокса
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndX = useRef(0);
  const touchEndY = useRef(0);
  const isSwiping = useRef(false);

  const minSwipeDistance = 40;

  const nextSlide = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => {
      const nextIdx = (prev + 1) % images.length;
      onIndexChange?.(nextIdx);
      return nextIdx;
    });
  }, [images.length, onIndexChange]);

  const prevSlide = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => {
      const prevIdx = prev === 0 ? images.length - 1 : prev - 1;
      onIndexChange?.(prevIdx);
      return prevIdx;
    });
  }, [images.length, onIndexChange]);

  // Блокировка скролла страницы и клавиатурные слушатели
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, prevSlide, nextSlide]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];
  const hasMultiple = images.length > 1;

  // Обработчики сенсорных жестов
  const handleTouchStart = (e) => {
    if (!hasMultiple || e.touches.length > 1) {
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
    if (!isSwiping.current || !hasMultiple || e.touches.length > 1) return;
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (!isSwiping.current || !hasMultiple) return;
    isSwiping.current = false;

    const deltaX = touchStartX.current - touchEndX.current;
    const deltaY = touchStartY.current - touchEndY.current;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
      if (deltaX > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div 
      className="tz-lightbox-overlay" 
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Полноэкранный просмотр изображения"
    >
      {/* Верхняя панель управления */}
      <div className="tz-lightbox-topbar">
        <div className="tz-lightbox-counter">
          {hasMultiple && (
            <span>{currentIndex + 1} / {images.length}</span>
          )}
        </div>

        <div className="tz-lightbox-actions">
          {currentImage.downloadable && (
            <a
              href={currentImage.url}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="tz-lightbox-btn"
              title="Скачать оригинал"
              aria-label="Скачать оригинальное изображение"
            >
              <DownloadIcon />
              <span className="tz-lightbox-btn-text">Скачать</span>
            </a>
          )}

          <button 
            type="button" 
            className="tz-lightbox-btn tz-lightbox-close"
            onClick={onClose}
            title="Закрыть (Esc)"
            aria-label="Закрыть просмотр"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      {/* Центральная область с изображением и жестами */}
      <div 
        className="tz-lightbox-content"
        onClick={handleBackdropClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => { isSwiping.current = false; }}
      >
        <img 
          key={currentIndex}
          src={currentImage.url} 
          alt={currentImage.caption || `Арт ${currentIndex + 1}`} 
          className="tz-lightbox-image"
          draggable="false"
          onClick={(e) => e.stopPropagation()}
        />

        {hasMultiple && (
          <>
            <button 
              type="button"
              className="tz-lightbox-nav tz-lightbox-prev"
              onClick={(e) => { e.stopPropagation(); prevSlide(); }}
              title="Предыдущее изображение (←)"
              aria-label="Предыдущее изображение"
            >
              <ChevronLeft />
            </button>
            <button 
              type="button"
              className="tz-lightbox-nav tz-lightbox-next"
              onClick={(e) => { e.stopPropagation(); nextSlide(); }}
              title="Следующее изображение (→)"
              aria-label="Следующее изображение"
            >
              <ChevronRight />
            </button>
          </>
        )}
      </div>

      {/* Нижняя панель с подписью */}
      {currentImage.caption && (
        <div className="tz-lightbox-caption">
          <p>{currentImage.caption}</p>
        </div>
      )}
    </div>,
    document.body
  );
};
