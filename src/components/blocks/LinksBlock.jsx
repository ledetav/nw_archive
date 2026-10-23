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
          const item = typeof rawItem === 'string'
            ? { url: rawItem, title: rawItem }
            : {
                title: rawItem.title || rawItem.name || rawItem.label || rawItem.url,
                subtitle: rawItem.subtitle || (rawItem.id ? `ID: ${rawItem.id}` : null) || rawItem.desc || rawItem.note,
                url: rawItem.url || rawItem.link || rawItem.href,
                badge: rawItem.badge || rawItem.tag || rawItem.role,
              };

          return (
            <a
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tz-link-card"
              title={`Перейти: ${item.title}`}
            >
              <div className="tz-link-icon-wrapper">
                {getPlatformIcon(item.url)}
              </div>

              <div className="tz-link-content">
                <div className="tz-link-header">
                  <span className="tz-link-title">{item.title}</span>
                  {item.badge && <span className="tz-link-badge">{item.badge}</span>}
                </div>
                {item.subtitle && <span className="tz-link-subtitle">{item.subtitle}</span>}
                <span className="tz-link-url">{item.url}</span>
              </div>

              <div className="tz-link-action">
                <ExternalArrowIcon />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};
