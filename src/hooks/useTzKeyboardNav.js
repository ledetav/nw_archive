import { useEffect } from 'react';

/**
 * Хук клавиатурной навигации по разделам технического задания
 * Поддерживает стрелки вверх/вниз/влево/вправо и клавиши W/S (включая русскую раскладку Ц/Ы).
 * Предотвращает срабатывание при вводе текста или открытом модальном окне лайтбокса.
 *
 * @param {Object} params
 * @param {Array} params.sections - Массив разделов проекта
 * @param {string} params.activeSectionId - Идентификатор текущего активного раздела
 * @param {Function} params.onNavigate - Callback-функция перехода к выбранной секции
 */
export function useTzKeyboardNav({ sections = [], activeSectionId, onNavigate }) {
  useEffect(() => {
    if (!sections || sections.length === 0 || !onNavigate) return;

    const handleKeyDown = (e) => {
      // Игнорируем нажатия при зажатых модификаторах (Ctrl+S, Ctrl+W, Alt, Meta)
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // Не переключаем, если пользователь печатает в поле ввода или редактируемой области
      const targetTag = document.activeElement?.tagName;
      if (
        targetTag === 'INPUT' ||
        targetTag === 'TEXTAREA' ||
        targetTag === 'SELECT' ||
        document.activeElement?.isContentEditable
      ) {
        return;
      }

      // Не переключаем, если открыт полноэкранный просмотр изображений (лайтбокс)
      if (document.querySelector('.tz-lightbox-overlay')) {
        return;
      }

      const keyLower = e.key ? e.key.toLowerCase() : '';
      const isPrev =
        e.code === 'ArrowUp' ||
        e.code === 'KeyW' ||
        e.key === 'ArrowUp' ||
        e.key === 'ArrowLeft' ||
        keyLower === 'w' ||
        keyLower === 'ц';

      const isNext =
        e.code === 'ArrowDown' ||
        e.code === 'KeyS' ||
        e.key === 'ArrowDown' ||
        e.key === 'ArrowRight' ||
        keyLower === 's' ||
        keyLower === 'ы';

      if (!isPrev && !isNext) return;

      const currentIndex = sections.findIndex((sec) => sec.id === activeSectionId);
      if (currentIndex === -1) return;

      if (isPrev && currentIndex > 0) {
        e.preventDefault();
        onNavigate(sections[currentIndex - 1].id);
      } else if (isNext && currentIndex < sections.length - 1) {
        e.preventDefault();
        onNavigate(sections[currentIndex + 1].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sections, activeSectionId, onNavigate]);
}

