import { Link } from 'react-router-dom';
import { getBannerGradient } from '../../utils/background';

/**
 * Верхняя шапка страницы технического задания с опциональным баннером
 *
 * @param {Object} props
 * @param {string} props.title - Название проекта
 * @param {Object|null} props.banner - Параметры баннера ({ image, height, position, gradientColor })
 */
export function TzHeader({ title, banner }) {
  return (
    <header className={`tz-global-header ${banner ? 'has-banner' : ''}`}>
      {banner && (
        <div
          className="tz-header-banner"
          style={banner.height ? { '--banner-height': `${banner.height}px` } : undefined}
        >
          <img
            src={banner.image}
            alt=""
            className="tz-header-banner-img"
            style={{ objectPosition: banner.position || 'center' }}
          />
          <div
            className="tz-header-banner-gradient"
            style={{ background: getBannerGradient(banner.gradientColor) }}
          />
        </div>
      )}
      <div className="tz-header-content">
        <Link to="/" className="tz-back-link" title="На главную">
          ← На главную
        </Link>
        <h1 className="tz-project-title">{title}</h1>
      </div>
    </header>
  );
}

