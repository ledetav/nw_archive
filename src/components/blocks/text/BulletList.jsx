import { linkifyText } from '../../../utils/linkify';
import { useProjectDesign } from '../../../context/ProjectDesignContext';

/**
 * Иконка маркера списка (кастомная из дизайн-системы или дефолтный стилизованный кружок)
 */
export const BulletIcon = ({ iconUrl }) => {
  const { bulletIcon } = useProjectDesign();
  const effectiveIcon = iconUrl || bulletIcon;

  if (effectiveIcon) {
    return (
      <span className="tz-bullet-marker" aria-hidden="true">
        <img src={effectiveIcon} alt="" className="tz-bullet-img" />
      </span>
    );
  }

  return (
    <span className="tz-bullet-marker" aria-hidden="true">
      <svg
        className="tz-bullet-svg"
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="8" cy="8" r="3.5" fill="var(--heading-secondary)" />
        <circle cx="8" cy="8" r="1.5" fill="var(--heading-main)" />
      </svg>
    </span>
  );
};

/**
 * Стилизованный маркированный список для текстовых блоков
 *
 * @param {Object} props
 * @param {Array<string>} props.items - Элементы списка
 * @param {string} [props.iconUrl] - Опциональная переопределяющая иконка маркера
 */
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

