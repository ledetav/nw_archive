import { useState, useRef, useEffect } from 'react';

const CheckIcon = () => (
  <svg 
    width="14" 
    height="14" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    aria-hidden="true"
    style={{ flexShrink: 0 }}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const InteractivePalette = ({ palettes, description }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedHex, setCopiedHex] = useState(null);
  const timeoutRef = useRef(null);

  // Сброс таймера при размонтировании
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleTabChange = (idx) => {
    setCurrentIndex(idx);
    setCopiedHex(null);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  if (!palettes || palettes.length === 0) return null;
  const currentPalette = palettes[currentIndex];

  const handleCopy = async (hex) => {
    const formattedHex = hex.toUpperCase();
    let success = false;

    // 1. Попытка скопировать через современный асинхронный navigator.clipboard API
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(formattedHex);
        success = true;
      }
    } catch (clipboardErr) {
      console.warn('navigator.clipboard.writeText не сработал, переключаемся на fallback:', clipboardErr);
    }

    // 2. Фоллбек для сред с ограниченным доступом к Clipboard API
    if (!success) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = formattedHex;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '0';
        textArea.setAttribute('readonly', '');
        document.body.appendChild(textArea);
        textArea.select();
        success = document.execCommand('copy');
        textArea.remove();
      } catch (fallbackErr) {
        console.error('Не удалось скопировать даже через fallback', fallbackErr);
      }
    }

    if (success) {
      setCopiedHex(formattedHex);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopiedHex(null);
      }, 2000);
    }
  };

  return (
    <div className="tz-palette">
      {description && <p className="tz-carousel-desc">{description}</p>}

      {palettes.length > 1 && (
        <div className="tz-palette-tabs">
          {palettes.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleTabChange(idx)}
              className={`tz-palette-tab ${idx === currentIndex ? 'active' : ''}`}
            >
              Схема {idx + 1}
            </button>
          ))}
        </div>
      )}

      {currentPalette.imageUrl && (
        <div className="tz-palette-img">
          <img src={currentPalette.imageUrl} alt="Пример палитры" />
        </div>
      )}

      <div className="tz-color-grid" role="region" aria-label="Палитра цветов">
        {currentPalette.colors.map((color, idx) => {
          const formattedHex = color.hex.toUpperCase();
          const isCopied = copiedHex === formattedHex;
          return (
            <div 
              key={idx}
              onClick={() => handleCopy(color.hex)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCopy(color.hex);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isCopied}
              className={`tz-color-card ${isCopied ? 'copied' : ''}`}
              title="Нажмите, чтобы скопировать HEX-код"
              aria-label={`Цвет ${color.name ? `${color.name}, ` : ''}код ${formattedHex}. ${isCopied ? 'Скопировано в буфер обмена' : 'Нажмите, чтобы скопировать'}`}
            >
              <div 
                className="tz-color-circle" 
                style={{ backgroundColor: color.hex }}
              />
              <div className="tz-color-info">
                {color.name && <p className="tz-color-name">{color.name}</p>}
                <p className="tz-color-hex" aria-live="polite">
                  {isCopied ? (
                    <span className="tz-copied-badge">
                      <CheckIcon />
                      СКОПИРОВАНО!
                    </span>
                  ) : (
                    formattedHex
                  )}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};