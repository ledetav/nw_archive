import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon, DownloadIcon, ChevronLeft, ChevronRight } from './Icons';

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
