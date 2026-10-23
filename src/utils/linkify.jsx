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
      const trailingMatch = cleanUrl.match(/[.,;:!?)\]]+$/);
      if (trailingMatch) {
        trailingPunct = trailingMatch[0];
        cleanUrl = cleanUrl.slice(0, -trailingPunct.length);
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
