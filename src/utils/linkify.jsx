export function linkifyText(text) {
  if (typeof text !== 'string') return text;

  // Регулярное выражение для поиска markdown-ссылок [label](url), markdown-курсива *text* и сырых веб-ссылок https://...
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)|(\*[^*]+\*)|(https?:\/\/[^\s<]+)/g;

  const nodes = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.substring(lastIndex, match.index));
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      // Это markdown-ссылка: [label](url)
      const label = match[1];
      const url = match[2];
      const isInternal = url.startsWith('#');

      const handleClick = isInternal
        ? (e) => {
            const hashTarget = url.slice(1);
            if (window.location.hash === url) {
              const el = document.getElementById(hashTarget);
              if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return;
              }
            }
            window.location.hash = url;
          }
        : undefined;

      nodes.push(
        <a
          key={`md-${match.index}`}
          href={url}
          target={isInternal ? undefined : '_blank'}
          rel={isInternal ? undefined : 'noopener noreferrer'}
          className={`tz-inline-link ${isInternal ? 'tz-internal-link' : ''}`}
          onClick={handleClick}
        >
          {label}
        </a>
      );
    } else if (match[3] !== undefined) {
      // Это markdown-курсив *text*
      const italicContent = match[3].slice(1, -1);
      nodes.push(
        <em key={`em-${match.index}`} className="tz-text-incipit">
          {italicContent}
        </em>
      );
    } else if (match[4] !== undefined) {
      // Это сырая веб-ссылка https://...
      let cleanUrl = match[4];
      let trailingPunct = '';

      // Отделяем знаки препинания на конце ссылки (запятые, скобки, точки)
      while (cleanUrl.length > 0) {
        const lastChar = cleanUrl.slice(-1);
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

      nodes.push(
        <span key={`raw-${match.index}`}>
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

    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.substring(lastIndex));
  }

  return nodes.length > 0 ? nodes : text;
}
