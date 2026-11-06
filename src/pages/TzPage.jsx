import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link, useParams, useLocation, useNavigate } from 'react-router-dom';

import { projectsData } from '../utils/loadProjects'; 
import { ComponentMap } from '../utils/ComponentMap';
import { MenuIcon } from '../components/layout/MenuIcon';
import { resolveBackgroundStyles, resolveBannerConfig, getBannerGradient } from '../utils/background';
import { ProjectDesignProvider } from '../context/ProjectDesignContext';
import '../styles/tzpage.css'; 

export function TzPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const projectData = projectsData[id];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCopiedLink, setIsCopiedLink] = useState(false);
  const copyLinkTimeoutRef = useRef(null);

  const sections = useMemo(() => projectData?.sections || [], [projectData]);

  // Извлекаем id секции или якорного блока из URL hash (с безопасным декодированием спецсимволов)
  const rawHash = (() => {
    try {
      return decodeURIComponent((location.hash || '').replace(/^#/, ''));
    } catch {
      return (location.hash || '').replace(/^#/, '');
    }
  })();

  // 1. Прямое совпадение по ID секции
  // 2. Если не найдено — поиск секции, содержащей вложенный блок с таким id / anchorId / slug-именем
  const matchedSection = sections.find(
    (sec) => sec.id.toLowerCase() === rawHash.toLowerCase()
  ) || (rawHash ? sections.find((sec) =>
    sec.blocks?.some((b) => {
      const bId = b.props?.id || b.props?.anchorId;
      if (bId && bId.toLowerCase() === rawHash.toLowerCase()) return true;
      const bName = b.props?.name || b.props?.title;
      if (bName) {
        const slug = bName.toLowerCase().replace(/[^a-zа-я0-9_-]/gi, '-');
        if (slug === rawHash.toLowerCase()) return true;
      }
      return false;
    })
  ) : null);

  const activeSection = matchedSection || sections[0];
  const activeSectionId = activeSection ? activeSection.id : '';

  // Плавная прокрутка к конкретному элементу, если в URL указан якорный хэш блока
  useEffect(() => {
    if (!rawHash) return;
    // Если хэш — это сама секция, скролл обрабатывается в handleMenuClick
    if (activeSectionId && activeSectionId.toLowerCase() === rawHash.toLowerCase()) {
      return;
    }
    const timer = setTimeout(() => {
      let targetElement = document.getElementById(rawHash);
      // Если по прямому хэшу не найдено, ищем по зарегистрированным блокам в активной секции
      if (!targetElement && activeSection?.blocks) {
        const matchedBlock = activeSection.blocks.find((b) => {
          const bId = b.props?.id || b.props?.anchorId;
          const bName = b.props?.name || b.props?.title;
          const slug = bName ? bName.toLowerCase().replace(/[^a-zа-я0-9_-]/gi, '-') : '';
          return (
            (bId && bId.toLowerCase() === rawHash.toLowerCase()) ||
            (slug && slug === rawHash.toLowerCase())
          );
        });
        if (matchedBlock) {
          const targetId = matchedBlock.props?.id || matchedBlock.props?.anchorId;
          if (targetId) {
            targetElement = document.getElementById(targetId);
          }
        }
      }

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);

    return () => clearTimeout(timer);
  }, [rawHash, activeSectionId, activeSection]);

  // Очистка таймера копирования при размонтировании
  useEffect(() => {
    return () => {
      if (copyLinkTimeoutRef.current) {
        clearTimeout(copyLinkTimeoutRef.current);
      }
    };
  }, []);

  // Динамический заголовок вкладки и favicon с названием секции и проекта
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

      const projectFavicon = projectData.favicon || projectData.designSystem?.favicon || (projectData.thumbnail?.endsWith('.svg') ? projectData.thumbnail : null);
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

  // Предзагрузка кастомной иконки степпера для мгновенного отображения без мерцания
  useEffect(() => {
    const icon = projectData?.designSystem?.stepperIcon || projectData?.designSystem?.indicatorIcon;
    if (icon) {
      const img = new Image();
      img.src = icon;
    }
  }, [projectData]);

  const handleMenuClick = useCallback((sectionId) => {
    setIsMobileMenuOpen(false);
    navigate(`${location.pathname}#${sectionId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, navigate]);

  // Переключение секций в меню справа по стрелочкам или W/S (включая русскую раскладку Ц/Ы)
  useEffect(() => {
    if (!sections || sections.length === 0) return;

    const handleKeyDown = (e) => {
      // Игнорируем нажатия при зажатых модификаторах (Ctrl+S, Ctrl+W, Alt, Meta)
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // Не переключаем, если пользователь печатает в поле ввода или открыт полноэкранный лайтбокс
      const targetTag = document.activeElement?.tagName;
      if (
        targetTag === 'INPUT' ||
        targetTag === 'TEXTAREA' ||
        targetTag === 'SELECT' ||
        document.activeElement?.isContentEditable
      ) {
        return;
      }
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
        handleMenuClick(sections[currentIndex - 1].id);
      } else if (isNext && currentIndex < sections.length - 1) {
        e.preventDefault();
        handleMenuClick(sections[currentIndex + 1].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sections, activeSectionId, handleMenuClick]);

  // Если в JSON реально нет такого проекта (кто-то ввел левый URL)
  if (!projectData) {
    return (
      <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#0a0a0a', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
        <p>Проект не найден</p>
        <Link to="/" style={{ color: '#3b82f6', fontSize: '1rem', marginTop: '1rem' }}>Вернуться на главную</Link>
      </div>
    );
  }

  const { designSystem, title } = projectData;
  const stepperIcon = designSystem.stepperIcon || designSystem.indicatorIcon;
  const bgStyles = resolveBackgroundStyles(designSystem);

  // Опциональная шапка над заголовком проекта
  const projectBanner = resolveBannerConfig(
    projectData.header || projectData.banner || designSystem.header || designSystem.banner,
    bgStyles.bgColor
  );

  // Опциональная шапка над заголовком активной секции
  const sectionBanner = resolveBannerConfig(
    activeSection?.header || activeSection?.banner,
    bgStyles.bgColor
  );

  // Динамически транслируем все цвета из JSON designSystem.colors в CSS-переменные
  const dynamicColorVars = {};
  if (designSystem?.colors) {
    Object.entries(designSystem.colors).forEach(([colorName, colorValue]) => {
      if (typeof colorValue === 'string') {
        const kebabKey = `--${colorName.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
        dynamicColorVars[kebabKey] = colorValue;
      }
    });
  }

  const pageStyles = {
    '--bg-color': bgStyles.bgColor,
    '--text-main': designSystem.colors.textMain,
    '--text-secondary': designSystem.colors.textSecondary || designSystem.colors.textMain,
    '--heading-main': designSystem.colors.headingMain,
    '--heading-secondary': designSystem.colors.headingSecondary,
    '--sidebar-bg': designSystem.colors.sidebarBg,
    '--accent': designSystem.colors.accent,
    '--accent-success': designSystem.colors.accentSuccess || designSystem.colors.indicatorSuccess || designSystem.colors.accent,
    '--accent-danger': designSystem.colors.accentDanger || '#ef4444',
    '--indicator-color': designSystem.colors.indicator || designSystem.colors.indicatorColor || designSystem.colors.accent,
    '--menu-active-bg': designSystem.colors.menuActiveBg || designSystem.colors.stepperActiveBg || designSystem.colors.accent,
    '--cyan': designSystem.colors.cyan || designSystem.colors.headingSecondary,
    '--grape': designSystem.colors.grape || designSystem.colors.accent,
    '--stepper-icon': stepperIcon ? `url("${stepperIcon}")` : undefined,

    ...dynamicColorVars,

    '--font-h1': designSystem.typography?.h1?.fontFamily || 'sans-serif',
    '--size-h1': designSystem.typography?.h1?.fontSize || '3rem',
    '--font-h2': designSystem.typography?.h2?.fontFamily || 'sans-serif',
    '--size-h2': designSystem.typography?.h2?.fontSize || '2rem',
    '--font-body': designSystem.typography?.body?.fontFamily || 'sans-serif',
    '--size-body': designSystem.typography?.body?.fontSize || '1rem',

    backgroundColor: bgStyles.backgroundColor,
    backgroundImage: bgStyles.backgroundImage,
    backgroundSize: bgStyles.backgroundSize,
    backgroundPosition: bgStyles.backgroundPosition,
    backgroundRepeat: bgStyles.backgroundRepeat,
    backgroundAttachment: bgStyles.backgroundAttachment,
  };

  const handleShareSection = async () => {
    if (!activeSection) return;
    const shareUrl = `${window.location.href.split('#')[0]}#${activeSection.id}`;

    // Если хэша не было в адресной строке, подставляем без перезагрузки
    if (location.hash !== `#${activeSection.id}`) {
      navigate(`${location.pathname}#${activeSection.id}`, { replace: true });
    }

    let success = false;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        success = true;
      }
    } catch (err) {
      console.warn('Clipboard writeText не сработал, пробуем fallback:', err);
    }

    if (!success) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        success = document.execCommand('copy');
        textArea.remove();
      } catch (fallbackErr) {
        console.error('Fallback copy не удался:', fallbackErr);
      }
    }

    if (success) {
      setIsCopiedLink(true);
      if (copyLinkTimeoutRef.current) {
        clearTimeout(copyLinkTimeoutRef.current);
      }
      copyLinkTimeoutRef.current = setTimeout(() => {
        setIsCopiedLink(false);
      }, 2200);
    }
  };

  return (
    <ProjectDesignProvider projectData={projectData}>
      <div className="tz-page-wrapper" style={pageStyles}>

      {/* ДИНАМИЧЕСКИЙ СКРОЛЛБАР БРАУЗЕРА */}
      <style>{`
        /* Chrome, Edge, Safari */
        ::-webkit-scrollbar {
          width: 12px;
        }
        ::-webkit-scrollbar-track {
          background: ${bgStyles.bgColor};
        }
        ::-webkit-scrollbar-thumb {
          background: ${designSystem.colors.accent};
          border-radius: 6px;
          border: 3px solid ${bgStyles.bgColor}; 
        }
        ::-webkit-scrollbar-thumb:hover {
          background: ${designSystem.colors.headingSecondary};
        }
        
        /* Firefox */
        html {
          scrollbar-width: thin;
          scrollbar-color: ${designSystem.colors.accent} ${bgStyles.bgColor};
        }
      `}</style>
      
      {/* ШАПКА ПРОЕКТА (С ОПЦИОНАЛЬНЫМ БАННЕРОМ И ГРАДИЕНТОМ В НИЖНЕЙ ЧАСТИ) */}
      <header className={`tz-global-header ${projectBanner ? 'has-banner' : ''}`}>
        {projectBanner && (
          <div 
            className="tz-header-banner"
            style={projectBanner.height ? { '--banner-height': `${projectBanner.height}px` } : undefined}
          >
            <img 
              src={projectBanner.image} 
              alt="" 
              className="tz-header-banner-img" 
              style={{ objectPosition: projectBanner.position || 'center' }} 
            />
            <div 
              className="tz-header-banner-gradient" 
              style={{ background: getBannerGradient(projectBanner.gradientColor) }} 
            />
          </div>
        )}
        <div className="tz-header-content">
          <Link to="/" className="tz-back-link" title="На главную">← На главную</Link>
          <h1 className="tz-project-title">{title}</h1>
        </div>
      </header>

      <div className="tz-layout-columns">
        
        <main className="tz-main-content">
          {activeSection && (
            <div 
              key={activeSectionId} 
              id={activeSectionId} 
              className="animate-fade-in-up"
              style={activeSection.background ? resolveBackgroundStyles({ background: activeSection.background, colors: designSystem.colors }) : undefined}
            >
              {/* Опциональная шапка над заголовком секции */}
              {sectionBanner && (
                <div 
                  className="tz-section-banner"
                  style={sectionBanner.height ? { '--section-banner-height': `${sectionBanner.height}px` } : undefined}
                >
                  <img 
                    src={sectionBanner.image} 
                    alt="" 
                    className="tz-section-banner-img" 
                    style={{ objectPosition: sectionBanner.position || 'center' }} 
                  />
                  <div 
                    className="tz-section-banner-gradient" 
                    style={{ background: getBannerGradient(sectionBanner.gradientColor) }} 
                  />
                </div>
              )}

              <div className="tz-section-header">
                <h2 className="tz-section-title">{activeSection.title || activeSection.menuTitle}</h2>
                <button
                  type="button"
                  className={`tz-share-btn ${isCopiedLink ? 'copied' : ''}`}
                  onClick={handleShareSection}
                  title={isCopiedLink ? 'Ссылка скопирована!' : 'Скопировать прямую ссылку на раздел'}
                  aria-label={`Скопировать прямую ссылку на раздел ${activeSection.menuTitle}`}
                >
                  {isCopiedLink ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  )}
                </button>
              </div>

              <div className="tz-blocks">
                {(() => {
                  const blocks = activeSection?.blocks || [];
                  const characterCardsCount = blocks.filter(
                    (b) => b.type === 'CharacterCard'
                  ).length;
                  const isSingleCharacter = characterCardsCount <= 1;

                  return blocks.map((block, index) => {
                    const BlockComponent = ComponentMap[block.type];
                    if (!BlockComponent) return null;

                    const extraProps =
                      block.type === 'CharacterCard'
                        ? { isSingleCharacter }
                        : {};

                    return (
                      <BlockComponent
                        key={index}
                        {...block.props}
                        {...extraProps}
                      />
                    );
                  });
                })()}
              </div>
            </div>
          )}
        </main>

        {isMobileMenuOpen && (
          <div className="tz-mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />
        )}

        <aside className={`tz-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className="tz-stepper-list">
            {sections.map((sec) => {
              const isActive = sec.id === activeSectionId;
              return (
                <li key={sec.id} className="tz-stepper-item">
                  <a
                    href={`#${sec.id}`}
                    onClick={(e) => {
                      // Обычный клик левой кнопкой мыши без клавиш-модификаторов
                      if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
                        e.preventDefault();
                        handleMenuClick(sec.id);
                      }
                    }}
                    className={`tz-stepper-btn ${isActive ? 'active' : ''}`}
                    title={`Раздел: ${sec.menuTitle} (#${sec.id})`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <div className="tz-stepper-indicator desktop-indicator">
                      <div className="tz-stepper-line"></div>
                      {isActive && <div className={`tz-stepper-dot ${stepperIcon ? 'has-custom-icon' : ''}`}></div>}
                    </div>

                    <span className="tz-stepper-text">{sec.menuTitle}</span>

                    <div className="tz-stepper-indicator mobile-indicator">
                      <div className="tz-stepper-line"></div>
                      {isActive && <div className={`tz-stepper-dot ${stepperIcon ? 'has-custom-icon' : ''}`}></div>}
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>

      </div>

      <button 
        className="tz-mobile-menu-btn" 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Переключить меню разделов"
      >
        <MenuIcon isOpen={isMobileMenuOpen} />
      </button>

    </div>
    </ProjectDesignProvider>
  );
}