import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link, useParams, useLocation, useNavigate } from 'react-router-dom';

import { projectsData } from '../utils/loadProjects';
import { ComponentMap } from '../utils/ComponentMap';
import { MenuIcon } from '../components/layout/MenuIcon';
import { TzHeader } from '../components/layout/TzHeader';
import { SectionHeader } from '../components/layout/SectionHeader';
import { StepperNav } from '../components/layout/StepperNav';
import { useTzKeyboardNav } from '../hooks/useTzKeyboardNav';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { copyToClipboard } from '../utils/clipboard';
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

  // Извлекаем id секции или якорного блока из URL hash
  const rawHash = useMemo(() => {
    try {
      return decodeURIComponent((location.hash || '').replace(/^#/, ''));
    } catch {
      return (location.hash || '').replace(/^#/, '');
    }
  }, [location.hash]);

  // Поиск активной секции по ID или вложенному якорю блока
  const matchedSection = useMemo(() => {
    if (!sections.length) return null;
    return (
      sections.find((sec) => sec.id.toLowerCase() === rawHash.toLowerCase()) ||
      (rawHash
        ? sections.find((sec) =>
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
          )
        : null)
    );
  }, [sections, rawHash]);

  const activeSection = matchedSection || sections[0];
  const activeSectionId = activeSection ? activeSection.id : '';

  // Плавная прокрутка к целевому элементу, если в URL указан якорный хэш блока
  useEffect(() => {
    if (!rawHash) return;
    if (activeSectionId && activeSectionId.toLowerCase() === rawHash.toLowerCase()) {
      return;
    }
    const timer = setTimeout(() => {
      let targetElement = document.getElementById(rawHash);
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

  // Динамический заголовок вкладки и favicon
  useDocumentMeta({ projectData, activeSection });

  // Предзагрузка кастомной иконки степпера для мгновенного отображения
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

  // Клавиатурная навигация по разделам (стрелочки / W / S / русские Ц / Ы)
  useTzKeyboardNav({
    sections,
    activeSectionId,
    onNavigate: handleMenuClick,
  });

  const handleShareSection = useCallback(async () => {
    if (!activeSection) return;
    const shareUrl = `${window.location.href.split('#')[0]}#${activeSection.id}`;

    if (location.hash !== `#${activeSection.id}`) {
      navigate(`${location.pathname}#${activeSection.id}`, { replace: true });
    }

    const success = await copyToClipboard(shareUrl);
    if (success) {
      setIsCopiedLink(true);
      if (copyLinkTimeoutRef.current) {
        clearTimeout(copyLinkTimeoutRef.current);
      }
      copyLinkTimeoutRef.current = setTimeout(() => {
        setIsCopiedLink(false);
      }, 2200);
    }
  }, [activeSection, location.hash, location.pathname, navigate]);

  // Если проект не найден
  if (!projectData) {
    return (
      <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#0a0a0a', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
        <p>Проект не найден</p>
        <Link to="/" style={{ color: '#3b82f6', fontSize: '1rem', marginTop: '1rem' }}>
          Вернуться на главную
        </Link>
      </div>
    );
  }

  const { designSystem, title } = projectData;
  const stepperIcon = designSystem.stepperIcon || designSystem.indicatorIcon;
  const bgStyles = resolveBackgroundStyles(designSystem);

  const projectBanner = resolveBannerConfig(
    projectData.header || projectData.banner || designSystem.header || designSystem.banner,
    bgStyles.bgColor
  );

  const sectionBanner = resolveBannerConfig(
    activeSection?.header || activeSection?.banner,
    bgStyles.bgColor
  );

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

  return (
    <ProjectDesignProvider projectData={projectData}>
      <div className="tz-page-wrapper" style={pageStyles}>
        {/* ДИНАМИЧЕСКИЙ СКРОЛЛБАР БРАУЗЕРА */}
        <style>{`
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
          html {
            scrollbar-width: thin;
            scrollbar-color: ${designSystem.colors.accent} ${bgStyles.bgColor};
          }
        `}</style>

        {/* ШАПКА ПРОЕКТА */}
        <TzHeader title={title} banner={projectBanner} />

        <div className="tz-layout-columns">
          <main className="tz-main-content">
            {activeSection && (
              <div
                key={activeSectionId}
                id={activeSectionId}
                className="animate-fade-in-up"
                style={
                  activeSection.background
                    ? resolveBackgroundStyles({
                        background: activeSection.background,
                        colors: designSystem.colors,
                      })
                    : undefined
                }
              >
                {/* Опциональный баннер секции */}
                {sectionBanner && (
                  <div
                    className="tz-section-banner"
                    style={
                      sectionBanner.height
                        ? { '--section-banner-height': `${sectionBanner.height}px` }
                        : undefined
                    }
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

                {/* Заголовок раздела с кнопкой шаринга */}
                <SectionHeader
                  title={activeSection.title || activeSection.menuTitle}
                  menuTitle={activeSection.menuTitle}
                  isCopied={isCopiedLink}
                  onShare={handleShareSection}
                />

                {/* Блоки контента */}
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
                        block.type === 'CharacterCard' ? { isSingleCharacter } : {};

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
            <div
              className="tz-mobile-overlay"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}

          {/* Боковая навигация */}
          <StepperNav
            sections={sections}
            activeSectionId={activeSectionId}
            isOpen={isMobileMenuOpen}
            stepperIcon={stepperIcon}
            onSelect={handleMenuClick}
          />
        </div>

        {/* Кнопка мобильного меню */}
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
