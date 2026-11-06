import { Fragment } from 'react';
import { linkifyText } from '../../utils/linkify';
import { DividerBlock } from './DividerBlock';
import { useProjectDesign } from '../../context/ProjectDesignContext';
import { BulletIcon, BulletList } from './text/BulletList';

// Реэкспорт для обратной совместимости
export { BulletIcon, BulletList };

const DIVIDER_REGEX = /(?:^|\r?\n)[ \t]*(?:-{3,}|\*{3,}|_{3,}|<divider\s*\/?>|\[divider\])[ \t]*(?:\r?\n|$)/;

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
  const { bulletIcon: contextBulletIcon, inlineDividerIcon } = useProjectDesign();
  const iconUrl = listIcon || bulletIcon || contextBulletIcon;
  const effectiveDividerIcon = dividerIconUrl || inlineDividerIcon;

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
              iconUrl={effectiveDividerIcon}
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
