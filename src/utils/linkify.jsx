export function linkifyText(text) {
  if (typeof text !== 'string') return text;

  // Регулярное выражение для поиска веб-ссылок
  const urlRegex = /(https?:\/\/[^\s<]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, index) => {
    if (part.match(/^https?:\/\//)) {
      let cleanUrl = part;
      let trailingPunct = '';

      // Отделяем знаки препинания на конце ссылки (запятые, скобки, точки)
      while (cleanUrl.length > 0) {
        const lastChar = cleanUrl.slice(-1);
        // Если это закрывающая круглая скобка, проверяем, сбалансирована ли она в URL
        if (lastChar === ')') {
          const openCount = (cleanUrl.match(/\(/g) || []).length;
          const closeCount = (cleanUrl.match(/\)/g) || []).length;
          if (closeCount > openCount) {
            trailingPunct = lastChar + trailingPunct;
            cleanUrl = cleanUrl.slice(0, -1);
            continue;
          }
        }
        if (/[.,;:!?\]]/.test(lastChar)) {
          trailingPunct = lastChar + trailingPunct;
          cleanUrl = cleanUrl.slice(0, -1);
          continue;
        }
        break;
      }

      return (
        <span key={index}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tz-inline-link"
          >
            {cleanUrl}
          </a>
          {trailingPunct}
        </span>
      );
    }
    return part;
  });
}
