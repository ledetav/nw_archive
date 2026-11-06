import { Fragment } from 'react';
import { linkifyText } from '../../utils/linkify';
import { DividerBlock } from './DividerBlock';

const DIVIDER_REGEX = /(?:^|\r?\n)[ \t]*(?:-{3,}|\*{3,}|_{3,}|<divider\s*\/?>|\[divider\])[ \t]*(?:\r?\n|$)/;

export const BulletIcon = ({ iconUrl }) => {
  if (iconUrl) {
    return (
      <span className="tz-bullet-marker" aria-hidden="true">
        <img src={iconUrl} alt="" className="tz-bullet-img" />
      </span>
    );
  }

  return (
    <span className="tz-bullet-marker" aria-hidden="true">
      <svg
        className="tz-bullet-svg"
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="translate(12, 12) rotate(6)">
          {/* 5 Calyx Sepals (wild plant green sepals peeking between petals) */}
          <g className="tz-bullet-calyx" opacity="0.85">
            {[36, 108, 180, 252, 324].map((angle) => (
              <path
                key={angle}
                d="M 0 -1.5 C 1.1 -2.6, 1.4 -4.5, 0.7 -6.5 C 0.3 -7.2, 0.1 -7.5, 0 -7.5 C -0.1 -7.5, -0.3 -7.2, -0.7 -6.5 C -1.4 -4.5, -1.1 -2.6, 0 -1.5 Z"
                fill="var(--plant-green, #4D6B53)"
                transform={`rotate(${angle})`}
              />
            ))}
          </g>

          {/* 5 Nightshade Petals (reflexed starry petals, free-standing, NO enclosing disc) */}
          <g className="tz-bullet-petals">
            {[0, 72, 144, 216, 288].map((angle, i) => (
              <g key={angle} transform={`rotate(${angle})`}>
                {/* Main petal blade */}
                <path
                  d="M 0 -2.2 C 2.5 -3.4, 3.6 -6.6, 2.3 -9.8 C 1.2 -10.9, 0.3 -11.4, 0 -11.4 C -0.3 -11.4, -1.2 -10.9, -2.3 -9.8 C -3.6 -6.6, -2.5 -3.4, 0 -2.2 Z"
                  fill="var(--heading-secondary, #807698)"
                  opacity={i % 2 === 0 ? "0.96" : "0.9"}
                />
                {/* Subtle central petal vein highlight */}
                <path
                  d="M 0 -3.2 L 0 -10.2"
                  stroke="rgba(255, 255, 255, 0.28)"
                  strokeWidth="0.6"
                  strokeLinecap="round"
                />
                {/* Characteristic bittersweet nightshade twin basal nectar gland dots */}
                <circle cx="-1.1" cy="-3.6" r="0.55" fill="var(--plant-lime, #B4D977)" opacity="0.95" />
                <circle cx="1.1" cy="-3.6" r="0.55" fill="var(--plant-lime, #B4D977)" opacity="0.95" />
              </g>
            ))}
          </g>

          {/* Prominent Golden Stamen Cone (fused anthers of Solanum dulcamara) */}
          <g className="tz-bullet-stamens">
            {[0, 72, 144, 216, 288].map((angle) => (
              <polygon
                key={angle}
                points="0,-4.5 1.1,-1.2 0,0 -1.1,-1.2"
                fill="var(--heading-main, #D3925E)"
                transform={`rotate(${angle})`}
              />
            ))}
            {/* Center cone core highlight */}
            <circle cx="0" cy="0" r="1.4" fill="var(--heading-main, #EAA25B)" />
            <circle cx="0" cy="0" r="0.8" fill="#FFF2C6" />
          </g>

          {/* Emergent Pistil (delicate central green style tip) */}
          <circle cx="0" cy="0" r="0.45" fill="#3D5F43" />
        </g>
      </svg>
    </span>
  );
};

export const BulletList = ({ items, iconUrl }) => {
  if (!items || !items.length) return null;

  return (
    <ul className="tz-bullet-list">
      {items.map((item, idx) => (
        <li key={idx} className="tz-bullet-item">
          <BulletIcon iconUrl={iconUrl} />
          <div className="tz-bullet-text">{linkifyText(item)}</div>
        </li>
      ))}
    </ul>
  );
};

function renderTextSegment(text, iconUrl) {
  if (!text) return null;

  // Разделяем на абзацы по двойным переводам строк
  const paragraphs = text.split(/\r?\n\r?\n+/);

  return paragraphs.map((para, pIdx) => {
    const trimmed = para.trim();
    if (!trimmed) return null;

    const lines = trimmed.split(/\r?\n/);
    const hasBullets = lines.some((l) => /^\s*[-*•]\s+/.test(l));

    if (!hasBullets) {
      const isIncipit = /^\s*\*?«Жила-была/.test(trimmed);
      return (
        <div key={pIdx} className={`tz-text-content ${isIncipit ? 'tz-text-incipit-para' : ''}`}>
          {linkifyText(trimmed)}
        </div>
      );
    }

    // Группируем строки на обычный текст и маркированные списки
    const chunks = [];
    let currentChunk = null;

    lines.forEach((line) => {
      const isBullet = /^\s*[-*•]\s+/.test(line);
      const type = isBullet ? 'bullet' : 'text';

      if (!currentChunk || currentChunk.type !== type) {
        currentChunk = { type, lines: [line] };
        chunks.push(currentChunk);
      } else {
        currentChunk.lines.push(line);
      }
    });

    return (
      <Fragment key={pIdx}>
        {chunks.map((chunk, cIdx) => {
          if (chunk.type === 'bullet') {
            const listItems = chunk.lines.map((l) => l.replace(/^\s*[-*•]\s+/, '').trim());
            return <BulletList key={cIdx} items={listItems} iconUrl={iconUrl} />;
          }
          return (
            <div key={cIdx} className="tz-text-content">
              {linkifyText(chunk.lines.join('\n'))}
            </div>
          );
        })}
      </Fragment>
    );
  });
}

export const TextBlock = ({
  title,
  content,
  items,
  listIcon,
  bulletIcon,
  dividerVariant = 'inline',
  dividerIconUrl,
}) => {
  const iconUrl = listIcon || bulletIcon;

  if (!content && (!items || items.length === 0)) return null;

  // Вариант 1: Только список items без вводного content
  if (!content && items && items.length > 0) {
    return (
      <div className="tz-text-block">
        {title && <h3 className="tz-text-title">{title}</h3>}
        <BulletList items={items} iconUrl={iconUrl} />
      </div>
    );
  }

  // Вариант 2: Есть content (с возможными разделителями и/или прикрепленным списком items)
  const rawSegments = content ? content.split(DIVIDER_REGEX) : [];
  const segments = rawSegments.map((s) => s.trim()).filter(Boolean);

  return (
    <div className="tz-text-block">
      {title && <h3 className="tz-text-title">{title}</h3>}
      {segments.map((segment, index) => (
        <Fragment key={index}>
          {index > 0 && (
            <DividerBlock
              variant={dividerVariant}
              iconUrl={dividerIconUrl}
              isInline
            />
          )}
          {renderTextSegment(segment, iconUrl)}
        </Fragment>
      ))}
      {items && items.length > 0 && (
        <div className="tz-text-appended-list">
          <BulletList items={items} iconUrl={iconUrl} />
        </div>
      )}
    </div>
  );
};
