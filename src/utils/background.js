/**
 * Утилита нормализации и разбора стилей фона (сплошной цвет, картинка, градиент или градиент+картинка).
 * 
 * Поддерживаемые сценарии:
 * 1. Сплошной цвет (по умолчанию):
 *    - colors.background: "#060941"
 *    - или background: "#060941"
 * 2. Только изображение:
 *    - background: "/assets/bg.jpg"
 *    - или background: { image: "/assets/bg.jpg", attachment: "fixed" }
 * 3. Только градиент:
 *    - background: "linear-gradient(135deg, #060941 0%, #1F2E69 100%)"
 *    - или background: { gradient: "linear-gradient(...)" }
 * 4. Градиент + Изображение:
 *    - background: {
 *        gradient: "linear-gradient(to bottom, rgba(6, 9, 65, 0.75), rgba(6, 9, 65, 0.95))",
 *        image: "/assets/bg.jpg",
 *        size: "cover",
 *        attachment: "fixed"
 *      }
 */

// Регулярное выражение для распознавания путей к изображениям
const IMAGE_FILE_REGEX = /\.(png|jpe?g|webp|svg|gif|avif|bmp|tiff)(\?.*)?$/i;

/**
 * Приводит путь к изображению к валидной CSS функции url("...")
 * @param {string} raw
 * @returns {string}
 */
function toCssUrl(raw) {
  if (!raw) return '';
  const trimmed = String(raw).trim();
  if (trimmed.startsWith('url(')) return trimmed;
  return `url("${trimmed}")`;
}

/**
 * Проверяет, является ли строка градиентом
 * @param {string} str
 * @returns {boolean}
 */
function isGradient(str) {
  if (!str || typeof str !== 'string') return false;
  const lower = str.toLowerCase();
  return (
    lower.includes('linear-gradient(') ||
    lower.includes('radial-gradient(') ||
    lower.includes('conic-gradient(') ||
    lower.includes('repeating-linear-gradient(') ||
    lower.includes('repeating-radial-gradient(')
  );
}

/**
 * Проверяет, является ли строка путем к изображению
 * @param {string} str
 * @returns {boolean}
 */
function isImagePath(str) {
  if (!str || typeof str !== 'string') return false;
  const trimmed = str.trim();
  if (trimmed.startsWith('url(')) return true;
  if (IMAGE_FILE_REGEX.test(trimmed)) return true;
  if (trimmed.startsWith('data:image/')) return true;
  return false;
}

/**
 * Преобразует конфигурацию фона из designSystem в CSS-свойства
 * @param {object} designSystem
 * @returns {object} Объект стилей для React style={{ ... }}
 */
export function resolveBackgroundStyles(designSystem = {}) {
  const colorsBg = designSystem.colors?.background || '#0a0a0a';
  const bgConfig = designSystem.background !== undefined ? designSystem.background : designSystem.bg;

  let bgColor = colorsBg;
  let bgImage = null;
  let bgSize = 'cover';
  let bgPosition = 'center';
  let bgRepeat = 'no-repeat';
  let bgAttachment = 'fixed';

  // --- 1. ЕСЛИ ПЕРЕДАНА СТРОКА ---
  if (typeof bgConfig === 'string') {
    const trimmed = bgConfig.trim();
    if (isGradient(trimmed)) {
      bgImage = trimmed;
    } else if (isImagePath(trimmed)) {
      bgImage = toCssUrl(trimmed);
    } else {
      // Иначе считаем это сплошным цветом
      bgColor = trimmed;
    }
  }

  // --- 2. ЕСЛИ ПЕРЕДАН ОБЪЕКТ ---
  else if (typeof bgConfig === 'object' && bgConfig !== null) {
    if (bgConfig.color) {
      bgColor = bgConfig.color;
    }

    const rawImg = bgConfig.image || bgConfig.url || bgConfig.src || bgConfig.backgroundImage;
    const rawGrad = bgConfig.gradient;

    // Режим: Градиент + Изображение
    if (rawGrad && rawImg) {
      bgImage = `${rawGrad}, ${toCssUrl(rawImg)}`;
    }
    // Только градиент
    else if (rawGrad) {
      bgImage = rawGrad;
    }
    // Только изображение
    else if (rawImg) {
      bgImage = toCssUrl(rawImg);
    }

    if (bgConfig.size) bgSize = bgConfig.size;
    if (bgConfig.position) bgPosition = bgConfig.position;
    if (bgConfig.repeat) bgRepeat = bgConfig.repeat;
    if (bgConfig.attachment) bgAttachment = bgConfig.attachment;
  }

  // --- 3. ОТДЕЛЬНЫЕ ПОЛЯ ВЕРХНЕГО УРОВНЯ В designSystem ---
  else {
    const rawGrad = designSystem.gradient || designSystem.colors?.gradient;
    const rawImg = designSystem.backgroundImage || designSystem.image || designSystem.colors?.backgroundImage;

    if (rawGrad && rawImg) {
      bgImage = `${rawGrad}, ${toCssUrl(rawImg)}`;
    } else if (rawGrad) {
      bgImage = rawGrad;
    } else if (rawImg) {
      bgImage = toCssUrl(rawImg);
    }
  }

  const hasImage = Boolean(bgImage);

  return {
    backgroundColor: bgColor,
    backgroundImage: hasImage ? bgImage : undefined,
    backgroundSize: hasImage ? bgSize : undefined,
    backgroundPosition: hasImage ? bgPosition : undefined,
    backgroundRepeat: hasImage ? bgRepeat : undefined,
    backgroundAttachment: hasImage ? bgAttachment : undefined,
    bgColor, // Чистое значение цвета для CSS переменной --bg-color
    hasComplexBackground: hasImage,
  };
}

/**
 * Создает CSS градиент для нижней части шапки, чтобы заголовок не сливался с картинкой
 * @param {string} gradientColor Цвет для градиента в нижней части
 * @returns {string}
 */
export function getBannerGradient(gradientColor = '#060941') {
  return `linear-gradient(to bottom, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0) 35%, ${gradientColor} 100%)`;
}

/**
 * Преобразует конфигурацию опциональной шапки над заголовком (картинка + цвет для градиента в нижней части)
 * @param {object|string} bannerConfig
 * @param {string} fallbackColor
 * @returns {object|null}
 */
export function resolveBannerConfig(bannerConfig, fallbackColor = '#060941') {
  if (!bannerConfig) return null;

  if (typeof bannerConfig === 'string') {
    const trimmed = bannerConfig.trim();
    if (!trimmed) return null;
    return {
      image: trimmed,
      gradientColor: fallbackColor,
      position: 'center',
      height: undefined,
    };
  }

  if (typeof bannerConfig === 'object' && bannerConfig !== null) {
    const image = bannerConfig.image || bannerConfig.url || bannerConfig.src || bannerConfig.img || bannerConfig.backgroundImage;
    if (!image) return null;

    return {
      image: String(image).trim(),
      gradientColor: bannerConfig.gradientColor || bannerConfig.color || bannerConfig.fadeColor || fallbackColor,
      position: bannerConfig.position || bannerConfig.objectPosition || 'center',
      height: bannerConfig.height,
    };
  }

  return null;
}

