import { useState, useRef, useEffect } from 'react';
import { ImageCarousel } from './ImageCarousel';
import { linkifyText } from '../../utils/linkify';

// Иконка якорной ссылки
const LinkIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

// Иконка успешного копирования (галочка)
const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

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

    let success = false;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        success = true;
      }
    } catch (err) {
      console.warn('Clipboard writeText не сработал:', err);
    }

    if (!success) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        success = document.execCommand('copy');
        textArea.remove();
      } catch (fallbackErr) {
        console.error('Fallback copy не удался:', fallbackErr);
      }
    }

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
      {/* Шапка карточки персонажа с именем, бейджем и якорной кнопкой */}
      <div className="tz-character-header">
        <div className="tz-character-title-group">
          <h3 className="tz-character-name">{characterName}</h3>
          {characterRole && (
            <span className="tz-character-badge">{characterRole}</span>
          )}
        </div>

        {/* Интерактивная кнопка-якорь для шаринга и быстрого перехода (только если персонажей несколько или явно включен showAnchor) */}
        {shouldCreateAnchor && targetAnchorId && (
          <button
            type="button"
            className={`tz-character-anchor-btn ${isCopied ? 'copied' : ''}`}
            onClick={handleCopyAnchor}
            title={isCopied ? 'Ссылка на персонажа скопирована!' : `Скопировать якорную ссылку на ${characterName}`}
            aria-label={`Скопировать якорную ссылку на ${characterName}`}
            aria-live="polite"
          >
            {isCopied ? (
              <>
                <CheckIcon />
                <span className="tz-character-anchor-text">Ссылка скопирована!</span>
              </>
            ) : (
              <>
                <LinkIcon />
                <span className="tz-character-anchor-hint">#якорь</span>
              </>
            )}
          </button>
        )}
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
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
