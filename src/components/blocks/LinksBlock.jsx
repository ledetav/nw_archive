import { linkifyText } from '../../utils/linkify';

// Иконки поддерживаемых платформ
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

function getPlatformIcon(url = '') {
  const lowerUrl = url.toLowerCase();
  if (lowerUrl.includes('vk.com') || lowerUrl.includes('vkontakte')) return <VkIcon />;
  if (lowerUrl.includes('t.me') || lowerUrl.includes('telegram')) return <TelegramIcon />;
  if (lowerUrl.includes('discord.')) return <DiscordIcon />;
  return <GlobeIcon />;
}

export const LinksBlock = ({ title, description, items = [], layout = 'grid' }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="tz-links-block">
      {title && <h3 className="tz-text-title">{title}</h3>}
      {description && <p className="tz-links-desc">{linkifyText(description)}</p>}

      <div className={`tz-links-container tz-links-${layout}`}>
        {items.map((rawItem, idx) => {
          // Нормализуем данные: поддерживаем как простые строки URL, так и подробные объекты
          const isString = typeof rawItem === 'string';
          const url = isString ? rawItem : (rawItem.url || rawItem.link || rawItem.href || '');
          const badge = !isString ? (rawItem.badge || rawItem.tag || rawItem.role) : null;
          
          let displayTitle = !isString ? (rawItem.title || rawItem.name || rawItem.label) : rawItem;
          let subtitle = !isString ? (rawItem.subtitle || (rawItem.id ? `ID: ${rawItem.id}` : null) || rawItem.desc || rawItem.note) : null;

          // Устраняем дублирование, если title и id совпадают
          if (!displayTitle && !isString && rawItem.id) {
            displayTitle = `ID: ${rawItem.id}`;
            subtitle = null;
          } else if (!isString && rawItem.id && displayTitle === String(rawItem.id)) {
            displayTitle = `ID: ${rawItem.id}`;
            subtitle = null;
          } else if (!displayTitle) {
            displayTitle = url;
          }

          const CardTag = url ? 'a' : 'div';
          const cardProps = url
            ? {
                href: url,
                target: '_blank',
                rel: 'noopener noreferrer',
                title: `Перейти: ${displayTitle}`,
              }
            : {};

          return (
            <CardTag
              key={idx}
              {...cardProps}
              className={`tz-link-card ${!url ? 'no-url' : ''}`}
            >
              <div className="tz-link-icon-wrapper">
                {getPlatformIcon(url)}
              </div>

              <div className="tz-link-content">
                <div className="tz-link-header">
                  <span className="tz-link-title">{displayTitle}</span>
                  {badge && <span className="tz-link-badge">{badge}</span>}
                </div>
                {subtitle && <span className="tz-link-subtitle">{subtitle}</span>}
                {url && <span className="tz-link-url">{url}</span>}
              </div>

              {url && (
                <div className="tz-link-action">
                  <ExternalArrowIcon />
                </div>
              )}
            </CardTag>
          );
        })}
      </div>
    </div>
  );
};

