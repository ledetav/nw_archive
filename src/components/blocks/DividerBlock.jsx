export const DividerBlock = ({ variant = 'ornament', iconUrl, text, isInline = false }) => {
  return (
    <div
      className={`tz-divider tz-divider-${variant} ${isInline ? 'tz-divider--inline' : ''}`}
      role="separator"
      aria-hidden="true"
    >
      <div className="tz-divider-line left" />
      <div className="tz-divider-center">
        {iconUrl ? (
          <img src={iconUrl} alt="" className="tz-divider-img" />
        ) : (
          <svg
            className="tz-divider-svg"
            viewBox="0 0 64 24"
            width="64"
            height="24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Center diamond star */}
            <path
              d="M32 2 C34 8, 38 12, 47 12 C38 12, 34 16, 32 22 C30 16, 26 12, 17 12 C26 12, 30 8, 32 2 Z"
              fill="var(--heading-main, #D3925E)"
            />
            {/* Inner accent core */}
            <circle cx="32" cy="12" r="2.75" fill="var(--accent, #B13E18)" />
            {/* Outer secondary droplets */}
            <circle cx="10" cy="12" r="1.75" fill="var(--heading-secondary, #807698)" />
            <circle cx="54" cy="12" r="1.75" fill="var(--heading-secondary, #807698)" />
          </svg>
        )}
        {text && <span className="tz-divider-text">{text}</span>}
      </div>
      <div className="tz-divider-line right" />
    </div>
  );
};

