import { useState } from 'react';
import { linkifyText } from '../../utils/linkify';
import { copyToClipboard } from '../../utils/clipboard';
import { LinkCard } from './links/LinkCard';

/**
 * Блок ссылок и контактов с поддержкой сеток, списков и бейджиков
 */
export const LinksBlock = ({
  title,
  description,
  items = [],
  layout = 'grid',
  columns,
  showIcons = true,
  showIcon,
  icons,
  noIcons,
}) => {
  const [copiedId, setCopiedId] = useState(null);

  const shouldShowIcons = noIcons
    ? false
    : showIcon !== undefined
    ? Boolean(showIcon)
    : icons !== undefined
    ? Boolean(icons)
    : Boolean(showIcons);

  const containerStyle = columns ? { '--links-columns': columns } : {};

  if (!items || items.length === 0) return null;

  const handleCopyId = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (!id) return;
    const strId = String(id).trim();
    try {
      const success = await copyToClipboard(strId);
      if (success) {
        setCopiedId(strId);
        setTimeout(() => {
          setCopiedId((prev) => (prev === strId ? null : prev));
        }, 2000);
      }
    } catch (err) {
      console.error('Ошибка копирования ID:', err);
    }
  };

  const isSingle = Boolean(items && items.length === 1);

  return (
    <div className={`tz-links-block ${isSingle ? 'is-single has-single-item' : ''}`}>
      {title && <h3 className="tz-text-title">{title}</h3>}
      {description && <p className="tz-links-desc">{linkifyText(description)}</p>}

      <div
        className={`tz-links-container tz-links-${layout} ${isSingle ? 'is-single has-single-item' : ''} ${
          !shouldShowIcons ? 'no-icons has-no-icons' : ''
        }`}
        style={containerStyle}
      >
        {items.map((rawItem, idx) => (
          <LinkCard
            key={idx}
            rawItem={rawItem}
            shouldShowIcons={shouldShowIcons}
            copiedId={copiedId}
            onCopyId={handleCopyId}
          />
        ))}
      </div>
    </div>
  );
};
