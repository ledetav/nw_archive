import { CheckIcon, LinkIcon } from '../common/Icons';

/**
 * Заголовок активного раздела технического задания с кнопкой шаринга
 *
 * @param {Object} props
 * @param {string} props.title - Заголовок раздела
 * @param {string} props.menuTitle - Название раздела для доступности
 * @param {boolean} props.isCopied - Состояние успешного копирования ссылки
 * @param {Function} props.onShare - Обработчик нажатия на кнопку копирования ссылки
 */
export function SectionHeader({ title, menuTitle, isCopied, onShare }) {
  return (
    <div className="tz-section-header">
      <h2 className="tz-section-title">{title}</h2>
      <button
        type="button"
        className={`tz-share-btn ${isCopied ? 'copied' : ''}`}
        onClick={onShare}
        title={isCopied ? 'Ссылка скопирована!' : 'Скопировать прямую ссылку на раздел'}
        aria-label={`Скопировать прямую ссылку на раздел ${menuTitle || title}`}
      >
        {isCopied ? <CheckIcon size={15} /> : <LinkIcon size={15} />}
      </button>
    </div>
  );
}

