/**
 * Боковая панель навигации (Stepper) по разделам технического задания
 *
 * @param {Object} props
 * @param {Array} props.sections - Список разделов проекта
 * @param {string} props.activeSectionId - ID активного раздела
 * @param {boolean} props.isOpen - Открыта ли панель на мобильных устройствах
 * @param {string|null} props.stepperIcon - Пользовательская иконка для активной точки
 * @param {Function} props.onSelect - Callback выбора раздела при клике
 */
export function StepperNav({
  sections = [],
  activeSectionId,
  isOpen = false,
  stepperIcon,
  onSelect,
}) {
  return (
    <aside className={`tz-sidebar ${isOpen ? 'open' : ''}`}>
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
                    onSelect(sec.id);
                  }
                }}
                className={`tz-stepper-btn ${isActive ? 'active' : ''}`}
                title={`Раздел: ${sec.menuTitle} (#${sec.id})`}
                aria-current={isActive ? 'true' : undefined}
              >
                <div className="tz-stepper-indicator desktop-indicator">
                  <div className="tz-stepper-line" />
                  {isActive && (
                    <div
                      className={`tz-stepper-dot ${stepperIcon ? 'has-custom-icon' : ''}`}
                    />
                  )}
                </div>

                <span className="tz-stepper-text">{sec.menuTitle}</span>

                <div className="tz-stepper-indicator mobile-indicator">
                  <div className="tz-stepper-line" />
                  {isActive && (
                    <div
                      className={`tz-stepper-dot ${stepperIcon ? 'has-custom-icon' : ''}`}
                    />
                  )}
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

