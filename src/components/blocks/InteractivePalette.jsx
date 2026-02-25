import { useState } from 'react';

export const InteractivePalette = ({ palettes, description }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedHex, setCopiedHex] = useState(null);

  if (!palettes || palettes.length === 0) return null;
  const currentPalette = palettes[currentIndex];

  const handleCopy = (hex) => {
    try {
      const textArea = document.createElement("textarea");
      textArea.value = hex;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      textArea.remove();
      
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 2000); // Сбрасываем надпись через 2 сек
    } catch (err) {
      console.error('Не удалось скопировать', err);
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
              onClick={() => setCurrentIndex(idx)}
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

      <div className="tz-color-grid">
        {currentPalette.colors.map((color, idx) => (
          <div 
            key={idx}
            onClick={() => handleCopy(color.hex)}
            className="tz-color-card"
            title="Нажмите, чтобы скопировать"
          >
            <div 
              className="tz-color-circle" 
              style={{ backgroundColor: color.hex }}
            />
            <div className="tz-color-info">
              <p className="tz-color-name">{color.name}</p>
              <p className="tz-color-hex">
                {copiedHex === color.hex ? 'СКОПИРОВАНО!' : color.hex.toUpperCase()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};