/**
 * Безопасное копирование текста в буфер обмена
 * с поддержкой нативного API и фоллбека через textarea
 *
 * @param {string} text - Текст для копирования
 * @returns {Promise<boolean>} - Успешно ли выполнено копирование
 */
export async function copyToClipboard(text) {
  if (!text) return false;
  const str = String(text).trim();
  if (!str) return false;

  // 1. Пробуем современный асинхронный Clipboard API
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(str);
      return true;
    }
  } catch (err) {
    console.warn('navigator.clipboard.writeText не сработал, переключаемся на fallback:', err);
  }

  // 2. Фоллбек через временный элемент textarea
  try {
    const textArea = document.createElement('textarea');
    textArea.value = str;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    textArea.style.top = '-9999px';
    textArea.setAttribute('readonly', '');
    document.body.appendChild(textArea);
    textArea.select();
    const successful = document.execCommand('copy');
    textArea.remove();
    return Boolean(successful);
  } catch (fallbackErr) {
    console.error('Ошибка копирования в буфер обмена через fallback:', fallbackErr);
    return false;
  }
}

