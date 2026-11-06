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
        viewBox="0 0 20 20"
        width="20"
        height="20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer theme badge disc */}
        <circle
          cx="10"
          cy="10"
          r="9"
          fill="rgb(from var(--heading-secondary, #807698) r g b / 16%)"
          stroke="rgb(from var(--heading-main, #D3925E) r g b / 35%)"
          strokeWidth="0.8"
        />

        {/* 5-petaled nightshade blossom */}
        <g transform="translate(10, 10)">
          {/* Petals */}
          <path d="M 0 -6.5 C 1.6 -3.8, 2.2 -1.6, 0 0 C -2.2 -1.6, -1.6 -3.8, 0 -6.5 Z" fill="var(--heading-secondary, #9B92B0)" opacity="0.95" />
          <path d="M 0 -6.5 C 1.6 -3.8, 2.2 -1.6, 0 0 C -2.2 -1.6, -1.6 -3.8, 0 -6.5 Z" fill="var(--heading-secondary, #9B92B0)" opacity="0.95" transform="rotate(72)" />
          <path d="M 0 -6.5 C 1.6 -3.8, 2.2 -1.6, 0 0 C -2.2 -1.6, -1.6 -3.8, 0 -6.5 Z" fill="var(--heading-secondary, #9B92B0)" opacity="0.95" transform="rotate(144)" />
          <path d="M 0 -6.5 C 1.6 -3.8, 2.2 -1.6, 0 0 C -2.2 -1.6, -1.6 -3.8, 0 -6.5 Z" fill="var(--heading-secondary, #9B92B0)" opacity="0.95" transform="rotate(216)" />
          <path d="M 0 -6.5 C 1.6 -3.8, 2.2 -1.6, 0 0 C -2.2 -1.6, -1.6 -3.8, 0 -6.5 Z" fill="var(--heading-secondary, #9B92B0)" opacity="0.95" transform="rotate(288)" />

          {/* Golden stamen cone */}
          <polygon points="0,-3.2 1,-1 0,0 -1,-1" fill="var(--heading-main, #D3925E)" />
          <polygon points="0,-3.2 1,-1 0,0 -1,-1" fill="var(--heading-main, #D3925E)" transform="rotate(72)" />
          <polygon points="0,-3.2 1,-1 0,0 -1,-1" fill="var(--heading-main, #D3925E)" transform="rotate(144)" />
          <polygon points="0,-3.2 1,-1 0,0 -1,-1" fill="var(--heading-main, #D3925E)" transform="rotate(216)" />
          <polygon points="0,-3.2 1,-1 0,0 -1,-1" fill="var(--heading-main, #D3925E)" transform="rotate(288)" />

          {/* Central berry core */}
          <circle cx="0" cy="0" r="1.3" fill="var(--accent, #B13E18)" />
          <circle cx="0" cy="0" r="0.6" fill="#FFF" />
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
      return (
        <div key={pIdx} className="tz-text-content">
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
