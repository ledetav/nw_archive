import { useState, useRef, useEffect } from 'react';
import { ImageCarousel } from './ImageCarousel';
import { linkifyText } from '../../utils/linkify';
import { copyToClipboard } from '../../utils/clipboard';
import { LinkIcon, CheckIcon, ExternalArrowIcon } from '../common/Icons';

export function CharacterCard({
  id,
  anchorId,
  name,
  title,
  badge,
  role,
  images = [],
  carouselDescription,
  content,
  description,
  links,
  showAnchor,
  isSingleCharacter = false,
}) {
  const characterName = name || title || 'Персонаж';
  const characterRole = badge || role;
  const characterBio = content || description;

  // Стабильный DOM-идентификатор карточки персонажа для целевых ссылок и якорей
  const elementId = (anchorId || id || characterName.toLowerCase().replace(/[^a-zа-я0-9_-]/gi, '-')).trim();

  // Кнопка копирования якоря (#якорь) отображается если персонажей несколько, либо явно задан showAnchor
  const shouldCreateAnchor = typeof showAnchor === 'boolean'
    ? showAnchor
    : !isSingleCharacter && Boolean(anchorId || id);

  const targetAnchorId = shouldCreateAnchor ? elementId : null;

  const [isCopied, setIsCopied] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const copyTimeoutRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  // Подсветка карточки при переходе по якорной ссылке или смене хэша в адресной строке
  useEffect(() => {
    const checkHash = () => {
      const currentHash = (window.location.hash || '').replace(/^#/, '');
      if (elementId && decodeURIComponent(currentHash).toLowerCase() === elementId.toLowerCase()) {
        setIsHighlighted(true);
        if (copyTimeoutRef.current) {
          clearTimeout(copyTimeoutRef.current);
        }
        copyTimeoutRef.current = setTimeout(() => {
          setIsHighlighted(false);
        }, 2400);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [elementId]);

  const handleCopyAnchor = async (e) => {
    e.preventDefault();
    if (!targetAnchorId) return;

    // Формируем полную внешнюю ссылку с хэшем персонажа
    const shareUrl = `${window.location.origin}${window.location.pathname}#${targetAnchorId}`;

    const success = await copyToClipboard(shareUrl);
    if (success) {
      setIsCopied(true);
      setIsHighlighted(true);

      // Обновляем hash в адресной строке без прыжка страницы
      try {
        window.history.replaceState(null, '', `#${targetAnchorId}`);
      } catch {
        // Игнорируем в случае ограничений истории
      }

      // Плавная прокрутка карточки в область видимости
      if (cardRef.current) {
        cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => {
        setIsCopied(false);
        setIsHighlighted(false);
      }, 2400);
    }
  };

  return (
    <article
      ref={cardRef}
      id={elementId || undefined}
      className={`tz-character-card ${isHighlighted ? 'highlighted' : ''}`}
      aria-label={`Карточка персонажа: ${characterName}`}
    >
      {/* Шапка карточки персонажа с именем, иконкой ссылки и бейджем */}
      <div className="tz-character-header">
        <div className="tz-character-title-group">
          <h3 className="tz-character-name">{characterName}</h3>

          {/* Компактный значок ссылки прямо у тайтла карточки */}
          {shouldCreateAnchor && targetAnchorId && (
            <button
              type="button"
              className={`tz-character-anchor-btn ${isCopied ? 'copied' : ''}`}
              onClick={handleCopyAnchor}
              title={isCopied ? 'Ссылка скопирована!' : `Скопировать ссылку на ${characterName}`}
              aria-label={`Скопировать ссылку на ${characterName}`}
              aria-live="polite"
            >
              {isCopied ? <CheckIcon size={14} /> : <LinkIcon size={14} />}
            </button>
          )}

          {characterRole && (
            <span className="tz-character-badge">{characterRole}</span>
          )}
        </div>
      </div>

      {/* Карусель изображений персонажа (референсы, арты, модельки) */}
      {images && images.length > 0 && (
        <div className="tz-character-gallery">
          <ImageCarousel
            images={images}
            description={carouselDescription}
          />
        </div>
      )}

      {/* Текстовое описание и лор персонажа */}
      {characterBio && (
        <div className="tz-character-bio">
          <div className="tz-text-content">
            {linkifyText(characterBio)}
          </div>
        </div>
      )}

      {/* Опциональные дополнительные ссылки (лордок, профиль) */}
      {links && links.length > 0 && (
        <div className="tz-character-links">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tz-character-link-pill"
            >
              <span>{link.title || link.text || 'Документация'}</span>
              <ExternalArrowIcon size={14} />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
