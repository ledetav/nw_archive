/**
 * Модуль блока masonry-сетки изображений (мудборд / конструктор).
 * Отвечает за плотное размещение изображений с сохранением естественных пропорций
 * без пустых промежутков, поддержку полноэкранного просмотра (Lightbox) и скачивания.
 */
import { useState } from 'react';
import { Lightbox } from '../common/Lightbox';
import { DownloadIcon, ExpandIcon } from '../common/Icons';

/**
 * Компонент адаптивной masonry-сетки изображений для разделов вдохновения и референсов.
 *
 * @param {Object} props - Свойства компонента.
 * @param {Array<{url: string, caption?: string, downloadable?: boolean}>} props.images - Список изображений.
 * @param {string} [props.description] - Пояснительный текст над сеткой.
 * @param {number} [props.columns=3] - Количество колонок на десктопе.
 * @returns {JSX.Element|null} Разметка masonry-сетки с Lightbox или null, если список пуст.
 */
export const ImageGrid = ({ images, description, columns = 3 }) => {
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (!images || images.length === 0) return null;

  /**
   * Открывает полноэкранный просмотр с выбранного изображения.
   *
   * @param {number} idx - Индекс изображения в массиве.
   */
  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    setIsLightboxOpen(true);
  };

  /**
   * Обрабатывает активацию карточки с клавиатуры (Enter / Space).
   *
   * @param {React.KeyboardEvent} e - Событие клавиатуры.
   * @param {number} idx - Индекс изображения.
   */
  const handleCardKeyDown = (e, idx) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(idx);
    }
  };

  return (
    <div className="tz-image-grid-wrapper">
      {description && <p className="tz-carousel-desc">{description}</p>}

      <div
        className="tz-image-grid"
        style={{ '--grid-columns': columns }}
        role="region"
        aria-label="Сетка изображений для вдохновения"
      >
        {images.map((img, idx) => (
          <figure
            key={idx}
            className="tz-image-grid-item"
            onClick={() => openLightbox(idx)}
            onKeyDown={(e) => handleCardKeyDown(e, idx)}
            role="button"
            tabIndex={0}
            title="Нажмите, чтобы открыть во весь экран"
            aria-label={`${img.caption || `Изображение ${idx + 1}`}. Нажмите для полноэкранного просмотра`}
          >
            <img
              src={img.url}
              alt={img.caption || `Изображение ${idx + 1}`}
              loading="lazy"
              draggable="false"
            />

            {/* Оверлей с иконкой увеличения и кнопкой скачивания при наведении */}
            <div className="tz-image-grid-overlay" aria-hidden="true">
              <span className="tz-image-grid-expand">
                <ExpandIcon />
              </span>
            </div>

            {img.downloadable && (
              <a
                href={img.url}
                download
                onClick={(e) => e.stopPropagation()}
                className="tz-image-grid-download"
                title="Скачать оригинал"
                aria-label={`Скачать ${img.caption || `изображение ${idx + 1}`}`}
              >
                <DownloadIcon />
              </a>
            )}
          </figure>
        ))}
      </div>

      {/* Полноэкранный просмотр всех изображений сетки */}
      <Lightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        images={images}
        initialIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
};
