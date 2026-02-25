import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import { projectsData } from '../utils/loadProjects'; 
import { ComponentMap } from '../utils/ComponentMap';
import { MenuIcon } from '../components/layout/MenuIcon';
import '../styles/tzpage.css'; 

export function TzPage() {
  const { id } = useParams();
  
  // 1. ИСПРАВЛЕНИЕ: Берем данные синхронно! Никаких useEffect и загрузок.
  const projectData = projectsData[id];

  // 2. ИСПРАВЛЕНИЕ: Сразу при инициализации стейта ставим нужную секцию
  const [activeSectionId, setActiveSectionId] = useState(() => {
    return projectData && projectData.sections.length > 0 
      ? projectData.sections[0].id 
      : '';
  });
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (projectData && projectData.title) {
      document.title = projectData.title; // Устанавливаем тайтл из JSON
    } else {
      document.title = 'Проект не найден';
    }
    return () => {
      document.title = 'Архив Технических Заданий';
    };
  }, [projectData]);

  // Если в JSON реально нет такого проекта (кто-то ввел левый URL)
  if (!projectData) {
    return (
      <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#0a0a0a', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
        <p>Проект не найден</p>
        <Link to="/" style={{ color: '#3b82f6', fontSize: '1rem', marginTop: '1rem' }}>Вернуться на главную</Link>
      </div>
    );
  }

  const { designSystem, sections, title } = projectData;

  const pageStyles = {
    '--bg-color': designSystem.colors.background,
    '--text-main': designSystem.colors.textMain,
    '--heading-main': designSystem.colors.headingMain,
    '--heading-secondary': designSystem.colors.headingSecondary,
    '--sidebar-bg': designSystem.colors.sidebarBg,
    '--accent': designSystem.colors.accent,
    
    '--font-h1': designSystem.typography?.h1?.fontFamily || 'sans-serif',
    '--size-h1': designSystem.typography?.h1?.fontSize || '3rem',
    '--font-h2': designSystem.typography?.h2?.fontFamily || 'sans-serif',
    '--size-h2': designSystem.typography?.h2?.fontSize || '2rem',
    '--font-body': designSystem.typography?.body?.fontFamily || 'sans-serif',
    '--size-body': designSystem.typography?.body?.fontSize || '1rem',
  };

  const activeSection = sections.find(sec => sec.id === activeSectionId);

  const handleMenuClick = (sectionId) => {
    setActiveSectionId(sectionId);
    setIsMobileMenuOpen(false); 
  };

  return (
    <div className="tz-page-wrapper" style={pageStyles}>

      {/* ДИНАМИЧЕСКИЙ СКРОЛЛБАР БРАУЗЕРА */}
      <style>{`
        /* Chrome, Edge, Safari */
        ::-webkit-scrollbar {
          width: 12px;
        }
        ::-webkit-scrollbar-track {
          background: ${designSystem.colors.background};
        }
        ::-webkit-scrollbar-thumb {
          background: ${designSystem.colors.accent};
          border-radius: 6px;
          /* Граница цвета фона создает эффект, будто ползунок парит и не прилипает к краям */
          border: 3px solid ${designSystem.colors.background}; 
        }
        ::-webkit-scrollbar-thumb:hover {
          background: ${designSystem.colors.headingSecondary};
        }
        
        /* Firefox */
        html {
          scrollbar-width: thin;
          scrollbar-color: ${designSystem.colors.accent} ${designSystem.colors.background};
        }
      `}</style>
      
      <header className="tz-global-header">
        <Link to="/" className="tz-back-link" title="На главную">← На главную</Link>
        <h1 className="tz-project-title">
          {activeSection ? activeSection.menuTitle : title}
        </h1>
      </header>

      <div className="tz-layout-columns">
        
        <main className="tz-main-content">
          {activeSection && (
            <div key={activeSectionId} className="animate-fade-in-up">
               <h2 className="tz-section-title">{activeSection.menuTitle}</h2>
               <div className="tz-blocks">
                 {activeSection.blocks.map((block, index) => {
                   const BlockComponent = ComponentMap[block.type];
                   if (!BlockComponent) return null;
                   return <BlockComponent key={index} {...block.props} />;
                 })}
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
                  <button
                    onClick={() => handleMenuClick(sec.id)}
                    className={`tz-stepper-btn ${isActive ? 'active' : ''}`}
                  >
                    <div className="tz-stepper-indicator desktop-indicator">
                      <div className="tz-stepper-line"></div>
                      {isActive && <div className="tz-stepper-dot"></div>}
                    </div>

                    <span className="tz-stepper-text">{sec.menuTitle}</span>

                    <div className="tz-stepper-indicator mobile-indicator">
                      <div className="tz-stepper-line"></div>
                      {isActive && <div className="tz-stepper-dot"></div>}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

      </div>

      <button 
        className="tz-mobile-menu-btn" 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <MenuIcon isOpen={isMobileMenuOpen} />
      </button>

    </div>
  );
}