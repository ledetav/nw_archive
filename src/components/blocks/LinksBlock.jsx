import { useState } from 'react';
import { linkifyText } from '../../utils/linkify';

// --- ИКОНКИ ПОДДЕРЖИВАЕМЫХ ПЛАТФОРМ И ТИПОВ ССЫЛОК ---

const VkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.785 16.244s.344-.038.52-.229c.162-.175.156-.505.156-.505s-.023-1.543.694-1.77c.706-.223 1.614 1.492 2.576 2.152.728.5 1.28.39 1.28.39l2.571-.036s1.345-.083.707-1.141c-.053-.087-.375-.788-1.929-2.23-1.626-1.509-1.408-1.265.55-3.876 1.193-1.59 1.67-2.56 1.521-2.975-.142-.396-1.02-.291-1.02-.291l-2.895.018s-.215-.029-.374.066c-.155.093-.255.31-.255.31s-.461 1.226-1.076 2.27c-1.298 2.203-1.817 2.32-2.029 2.183-.493-.318-.37-1.28-.37-1.962 0-2.133.324-3.023-.63-3.253-.316-.076-.549-.126-1.358-.134-1.038-.01-1.916.005-2.414.248-.332.162-.588.524-.432.545.193.026.63.118.862.433.3.407.289 1.32.289 1.32s.172 2.51-.402 2.823c-.394.215-.935-.224-2.096-2.223-.594-1.023-1.045-2.153-1.045-2.153s-.086-.212-.24-.326c-.187-.138-.448-.182-.448-.182l-2.75.018s-.413.012-.565.191c-.134.159-.011.488-.011.488s2.153 5.037 4.591 7.577c2.237 2.33 4.779 2.176 4.779 2.176h1.15z" />
  </svg>
);

const TelegramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
  </svg>
);

const DiscordIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const DocIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ArtstationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M0 17.723l2.027 3.505h.001a2.424 2.424 0 0 0 2.164 1.332h13.456l-2.69-4.837H0zm24-.529c-.04-.15-.1-.295-.183-.43L14.773 1.444a2.43 2.43 0 0 0-2.158-1.344 2.432 2.432 0 0 0-2.16 1.346L8.85 4.303l11.026 19.068 2.37-4.116c.552-.958.46-2.028-.246-2.061zM11.758 9.516L7.09 17.585h9.336l-4.668-8.069z" />
  </svg>
);

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const SpotifyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
  </svg>
);

const GlobeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const ExternalArrowIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="tz-link-arrow">
    <path d="M7 17L17 7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const CopyIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// Функция копирования в буфер обмена с безопасным fallback
const copyToClipboard = async (text) => {
  if (navigator?.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  const successful = document.execCommand('copy');
  document.body.removeChild(textarea);
  if (!successful) throw new Error('Fallback copy failed');
  return true;
};

// Функция определения ситуативной иконки
function getSituationalIcon(rawItem, url = '', showIcons = true) {
  if (!showIcons) return null;

  if (typeof rawItem === 'object' && rawItem !== null) {
    if (
      rawItem.icon === false ||
      rawItem.icon === 'none' ||
      rawItem.icon === 'false' ||
      rawItem.icon === null ||
      rawItem.showIcon === false
    ) {
      return null;
    }
    if (rawItem.avatar) {
      return <img src={rawItem.avatar} alt="" className="tz-link-avatar-img" />;
    }
    if (typeof rawItem.icon === 'string') {
      const key = rawItem.icon.trim().toLowerCase();
      if (key.startsWith('http') || key.startsWith('/') || key.includes('.')) {
        return <img src={rawItem.icon} alt="" className="tz-link-avatar-img" />;
      }
      if (['doc', 'lore', 'document', 'file', 'text', 'article'].includes(key)) return <DocIcon />;
      if (['book', 'wiki', 'notion', 'sheets'].includes(key)) return <BookIcon />;
      if (['user', 'person', 'author', 'artist', 'profile', 'contact', 'human'].includes(key)) return <UserIcon />;
      if (['vk', 'vkontakte'].includes(key)) return <VkIcon />;
      if (['tg', 'telegram', 't.me'].includes(key)) return <TelegramIcon />;
      if (['discord'].includes(key)) return <DiscordIcon />;
      if (['artstation'].includes(key)) return <ArtstationIcon />;
      if (['github'].includes(key)) return <GithubIcon />;
      if (['youtube', 'yt'].includes(key)) return <YoutubeIcon />;
      if (['spotify', 'music', 'playlist', 'audio', 'sound'].includes(key)) return <SpotifyIcon />;
      if (['globe', 'web', 'link'].includes(key)) return <GlobeIcon />;
    }
  }

  const lowerUrl = (url || '').toLowerCase();
  if (lowerUrl.includes('vk.com') || lowerUrl.includes('vkontakte')) return <VkIcon />;
  if (lowerUrl.includes('t.me') || lowerUrl.includes('telegram')) return <TelegramIcon />;
  if (lowerUrl.includes('discord.')) return <DiscordIcon />;
  if (lowerUrl.includes('artstation.com')) return <ArtstationIcon />;
  if (lowerUrl.includes('github.com')) return <GithubIcon />;
  if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be')) return <YoutubeIcon />;
  if (lowerUrl.includes('spotify.com')) return <SpotifyIcon />;
  if (
    lowerUrl.includes('docs.google.com') ||
    lowerUrl.includes('notion.so') ||
    lowerUrl.includes('notion.site') ||
    lowerUrl.includes('teletype.in') ||
    lowerUrl.includes('drive.google.com') ||
    lowerUrl.includes('yadi.sk') ||
    lowerUrl.includes('disk.yandex') ||
    lowerUrl.includes('.pdf') ||
    lowerUrl.includes('lore') ||
    lowerUrl.includes('wiki') ||
    lowerUrl.includes('fandom.com')
  ) {
    return <DocIcon />;
  }

  // Если ссылки нет, но указан id или badge/role -> карточка персоны
  if (!url && typeof rawItem === 'object' && rawItem !== null && (rawItem.id || rawItem.role || rawItem.badge)) {
    return <UserIcon />;
  }

  if (url) return <GlobeIcon />;
  return <UserIcon />;
}

// Укорачиваем URL для чистого и опрятного отображения
function formatUrl(url = '') {
  try {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  } catch {
    return url;
  }
}

export const LinksBlock = ({
  title,
  description,
  items = [],
  layout = 'grid',
  columns,
  showIcons = true,
  showIcon,
  icons,
  noIcons
}) => {
  const [copiedId, setCopiedId] = useState(null);

  const shouldShowIcons = noIcons
    ? false
    : showIcon !== undefined
    ? Boolean(showIcon)
    : icons !== undefined
    ? Boolean(icons)
    : Boolean(showIcons);

  const containerStyle = columns
    ? { '--links-columns': columns }
    : {};

  if (!items || items.length === 0) return null;

  const handleCopyId = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (!id) return;
    const strId = String(id).trim();
    try {
      await copyToClipboard(strId);
      setCopiedId(strId);
      setTimeout(() => {
        setCopiedId((prev) => (prev === strId ? null : prev));
      }, 2000);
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
        className={`tz-links-container tz-links-${layout} ${isSingle ? 'is-single has-single-item' : ''} ${!shouldShowIcons ? 'no-icons has-no-icons' : ''}`}
        style={containerStyle}
      >
        {items.map((rawItem, idx) => {
          const isString = typeof rawItem === 'string';
          const url = isString ? rawItem : (rawItem.url || rawItem.link || rawItem.href || '');
          const hasUrl = Boolean(url);
          const badge = !isString ? (rawItem.badge || rawItem.tag || rawItem.role) : null;
          const hasId = !isString && (rawItem.id !== undefined && rawItem.id !== null && String(rawItem.id).trim() !== '');
          const strId = hasId ? String(rawItem.id).trim() : null;
          // По умолчанию надпись "ID:" скрыта, отображается только если явно передана в rawItem.idLabel
          const idLabel = (!isString && rawItem.idLabel) ? rawItem.idLabel : null;

          let displayTitle = !isString ? (rawItem.title || rawItem.name || rawItem.label) : rawItem;
          // Опциональное примечание или описание (без показа сырой ссылки по умолчанию)
          const noteText = !isString ? (rawItem.description || rawItem.desc || rawItem.note || rawItem.subtitle || rawItem.linkText) : null;

          let effectiveBadge = badge;
          const explicitBadgeType = !isString ? (rawItem.badgeType || rawItem.badgeVariant || rawItem.badgeClass) : null;
          let badgeType = explicitBadgeType || null;

          // Бейджик "ВК" удален по запросу, выводим только бейджик "Без ВК" для карточек без ссылки
          if (!explicitBadgeType && effectiveBadge) {
            const lower = String(effectiveBadge).trim().toLowerCase();
            if (lower === 'вк' || lower === 'vk') {
              effectiveBadge = null;
            } else if (lower.includes('без') || lower.includes('нет') || lower.includes('no')) {
              badgeType = 'grape';
            } else if (lower === 'tg' || lower === 'telegram') {
              badgeType = 'tg';
            } else {
              badgeType = 'default';
            }
          } else if (!explicitBadgeType && hasId && (!hasUrl || (url && !url.includes('vk.ru') && !url.includes('vk.com')))) {
            effectiveBadge = 'Без ВК';
            badgeType = 'grape';
          }

          // Если title совпадает с id или отсутствует
          const isTitleSameAsId = hasId && (displayTitle === strId || displayTitle === `ID: ${strId}` || (idLabel && displayTitle === `${idLabel} ${strId}`));
          if (!displayTitle && !hasId && url) {
            displayTitle = formatUrl(url);
          }

          const hasDistinctTitle = Boolean(displayTitle && !isTitleSameAsId);
          const iconNode = getSituationalIcon(rawItem, url, shouldShowIcons);
          const copyPayload = hasId ? strId : displayTitle;
          const isCardCopyable = !hasUrl && Boolean(copyPayload);
          const isCopied = copiedId === (copyPayload ? String(copyPayload).trim() : null);

          return (
            <div
              key={idx}
              className={`tz-link-card ${!hasUrl ? 'no-url' : ''} ${isCardCopyable ? 'is-copyable' : ''} ${!iconNode ? 'has-no-icon' : ''}`}
              onClick={isCardCopyable ? (e) => handleCopyId(e, copyPayload) : undefined}
              title={isCardCopyable ? (isCopied ? 'Скопировано в буфер обмена!' : `Нажмите, чтобы скопировать ${copyPayload}`) : undefined}
              role={isCardCopyable ? 'button' : undefined}
              tabIndex={isCardCopyable ? 0 : undefined}
              onKeyDown={isCardCopyable ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCopyId(e, copyPayload);
                }
              } : undefined}
            >
              {/* Растянутая нативная ссылка на всю площадь карточки (Stretched link) */}
              {hasUrl && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tz-link-stretched-anchor"
                  aria-label={`Перейти: ${displayTitle || url}`}
                  title={`Перейти: ${displayTitle || url}`}
                />
              )}

              {/* Ситуативная иконка (скрывается при icon: false) */}
              {iconNode && (
                <div className="tz-link-icon-wrapper" aria-hidden="true">
                  {iconNode}
                </div>
              )}

              {/* Текстовый контент карточки */}
              <div className="tz-link-content">
                {/* 1. Если есть отдельный заголовок/имя персонажа (например, в горизонте событий: "Вешний Цвет") */}
                {hasDistinctTitle && (
                  <div className="tz-link-header">
                    {isCardCopyable && !hasId ? (
                      <button
                        type="button"
                        className={`tz-link-id-badge tz-link-title-badge ${isCopied ? 'copied' : ''}`}
                        onClick={(e) => handleCopyId(e, displayTitle)}
                        title={isCopied ? 'Скопировано в буфер обмена!' : `Нажмите, чтобы скопировать ${displayTitle}`}
                        aria-label={isCopied ? 'Скопировано' : `Скопировать: ${displayTitle}`}
                      >
                        <span className="tz-link-title">{displayTitle}</span>
                        <span className="tz-link-copy-icon">
                          {isCopied ? <CheckIcon /> : <CopyIcon />}
                        </span>
                        {isCopied && <span className="tz-link-copied-text">Скопировано!</span>}
                      </button>
                    ) : (
                      <span className="tz-link-title">{displayTitle}</span>
                    )}
                    {effectiveBadge && !hasId && (
                      <span className={`tz-link-badge ${badgeType ? `badge-${badgeType} ${badgeType}` : ''}`}>
                        {effectiveBadge}
                      </span>
                    )}
                  </div>
                )}

                {/* 2. Если ID является заголовком карточки (например, в круге общения CatWar) */}
                {hasId && !hasDistinctTitle && (
                  <div className="tz-link-header">
                    <button
                      type="button"
                      className={`tz-link-id-badge tz-link-title-badge ${isCopied ? 'copied' : ''}`}
                      onClick={(e) => handleCopyId(e, strId)}
                      title={isCopied ? 'ID скопирован в буфер обмена!' : `Нажмите, чтобы скопировать ID: ${strId}`}
                      aria-label={isCopied ? 'ID скопирован' : `Скопировать ID: ${strId}`}
                    >
                      {idLabel && <span className="tz-link-id-label">{idLabel}</span>}
                      <span className="tz-link-title tz-link-id-val">{strId}</span>
                      <span className="tz-link-copy-icon">
                        {isCopied ? <CheckIcon /> : <CopyIcon />}
                      </span>
                      {isCopied && <span className="tz-link-copied-text">Скопировано!</span>}
                    </button>
                    {effectiveBadge && (
                      <span className={`tz-link-badge ${badgeType ? `badge-${badgeType} ${badgeType}` : ''}`}>
                        {effectiveBadge}
                      </span>
                    )}
                  </div>
                )}

                {/* 3. Если заголовок отдельный, но есть ID (gorizont_sobytiy: "Вешний Цвет" в шапке + ID внизу) */}
                {hasId && hasDistinctTitle && (
                  <div className="tz-link-id-container">
                    <button
                      type="button"
                      className={`tz-link-id-badge ${isCopied ? 'copied' : ''}`}
                      onClick={(e) => handleCopyId(e, strId)}
                      title={isCopied ? 'ID скопирован в буфер обмена!' : `Нажмите, чтобы скопировать ID: ${strId}`}
                      aria-label={isCopied ? 'ID скопирован' : `Скопировать ID: ${strId}`}
                    >
                      {idLabel && <span className="tz-link-id-label">{idLabel}</span>}
                      <span className="tz-link-id-val">{strId}</span>
                      <span className="tz-link-copy-icon">
                        {isCopied ? <CheckIcon /> : <CopyIcon />}
                      </span>
                      {isCopied && <span className="tz-link-copied-text">Скопировано!</span>}
                    </button>
                    {effectiveBadge && (
                      <span className={`tz-link-badge ${badgeType ? `badge-${badgeType} ${badgeType}` : ''}`}>
                        {effectiveBadge}
                      </span>
                    )}
                  </div>
                )}

                {/* Опциональное описание или примечание */}
                {noteText && (
                  <span className="tz-link-subtitle">
                    {linkifyText(noteText)}
                  </span>
                )}

                {/* Явный адрес ссылки (только если showUrl: true) */}
                {hasUrl && rawItem.showUrl === true && (
                  <span className="tz-link-url">{formatUrl(url)}</span>
                )}
              </div>

              {/* Внешняя стрелка перехода (только при наличии URL) */}
              {hasUrl && (
                <div className="tz-link-action" aria-hidden="true">
                  <ExternalArrowIcon />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
