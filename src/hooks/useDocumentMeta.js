import { useEffect } from 'react';

/**
 * Хук динамического обновления мета-данных документа (title и favicon)
 * для страницы технического задания. Восстанавливает исходные значения при размонтировании.
 *
 * @param {Object} params
 * @param {Object} params.projectData - Данные текущего проекта
 * @param {Object} params.activeSection - Активный раздел проекта
 */
export function useDocumentMeta({ projectData, activeSection }) {
  useEffect(() => {
    let originalFavicon = null;
    const faviconLink = document.querySelector("link[rel~='icon']");
    if (faviconLink) {
      originalFavicon = faviconLink.href;
    }

    if (projectData && projectData.title) {
      const sectionTitle = activeSection?.menuTitle || activeSection?.title;
      document.title = sectionTitle
        ? `${sectionTitle} — ${projectData.title}`
        : projectData.title;

      const projectFavicon =
        projectData.favicon ||
        projectData.designSystem?.favicon ||
        (projectData.thumbnail?.endsWith('.svg') ? projectData.thumbnail : null);

      if (projectFavicon && faviconLink) {
        faviconLink.href = projectFavicon;
      }
    } else {
      document.title = 'Проект не найден';
    }

    return () => {
      document.title = 'Архив Технических Заданий';
      if (faviconLink && originalFavicon) {
        faviconLink.href = originalFavicon;
      }
    };
  }, [projectData, activeSection]);
}

