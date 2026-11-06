import { linkifyText } from '../../../utils/linkify';
import {
  VkIcon,
  TelegramIcon,
  DiscordIcon,
  DocIcon,
  BookIcon,
  UserIcon,
  ArtstationIcon,
  GithubIcon,
  YoutubeIcon,
  SpotifyIcon,
  GlobeIcon,
  ExternalArrowIcon,
  CopyIcon,
  CheckIcon,
} from '../../common/Icons';

/**
 * Определение ситуативной иконки для элемента ссылки
 */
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

/**
 * Опрятное форматирование адреса ссылки
 */
function formatUrl(url = '') {
  try {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  } catch {
    return url;
  }
}

/**
 * Отдельная карточка ссылки / контакта с поддержкой копирования и бейджиков
 */
export function LinkCard({ rawItem, shouldShowIcons = true, copiedId, onCopyId }) {
  const isString = typeof rawItem === 'string';
  const url = isString ? rawItem : (rawItem.url || rawItem.link || rawItem.href || '');
  const hasUrl = Boolean(url);
  const badge = !isString ? (rawItem.badge || rawItem.tag || rawItem.role) : null;
  const hasId = !isString && (rawItem.id !== undefined && rawItem.id !== null && String(rawItem.id).trim() !== '');
  const strId = hasId ? String(rawItem.id).trim() : null;
  const idLabel = (!isString && rawItem.idLabel) ? rawItem.idLabel : null;

  let displayTitle = !isString ? (rawItem.title || rawItem.name || rawItem.label) : rawItem;
  const noteText = !isString ? (rawItem.description || rawItem.desc || rawItem.note || rawItem.subtitle || rawItem.linkText) : null;

  let effectiveBadge = badge;
  const explicitBadgeType = !isString ? (rawItem.badgeType || rawItem.badgeVariant || rawItem.badgeClass) : null;
  let badgeType = explicitBadgeType || null;

  // Обработка бейджиков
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

  // Проверка совпадения title и id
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
      className={`tz-link-card ${!hasUrl ? 'no-url' : ''} ${isCardCopyable ? 'is-copyable' : ''} ${!iconNode ? 'has-no-icon' : ''}`}
      onClick={isCardCopyable ? (e) => onCopyId(e, copyPayload) : undefined}
      title={isCardCopyable ? (isCopied ? 'Скопировано в буфер обмена!' : `Нажмите, чтобы скопировать ${copyPayload}`) : undefined}
      role={isCardCopyable ? 'button' : undefined}
      tabIndex={isCardCopyable ? 0 : undefined}
      onKeyDown={isCardCopyable ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onCopyId(e, copyPayload);
        }
      } : undefined}
    >
      {/* Растянутая нативная ссылка на всю площадь карточки */}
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

      {/* Ситуативная иконка */}
      {iconNode && (
        <div className="tz-link-icon-wrapper" aria-hidden="true">
          {iconNode}
        </div>
      )}

      {/* Текстовый контент карточки */}
      <div className="tz-link-content">
        {/* 1. Если есть отдельный заголовок/имя персонажа */}
        {hasDistinctTitle && (
          <div className="tz-link-header">
            {isCardCopyable && !hasId ? (
              <button
                type="button"
                className={`tz-link-id-badge tz-link-title-badge ${isCopied ? 'copied' : ''}`}
                onClick={(e) => onCopyId(e, displayTitle)}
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
              onClick={(e) => onCopyId(e, strId)}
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

        {/* 3. Если заголовок отдельный, но есть ID */}
        {hasId && hasDistinctTitle && (
          <div className="tz-link-id-container">
            <button
              type="button"
              className={`tz-link-id-badge ${isCopied ? 'copied' : ''}`}
              onClick={(e) => onCopyId(e, strId)}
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

      {/* Внешняя стрелка перехода */}
      {hasUrl && (
        <div className="tz-link-action" aria-hidden="true">
          <ExternalArrowIcon />
        </div>
      )}
    </div>
  );
}

