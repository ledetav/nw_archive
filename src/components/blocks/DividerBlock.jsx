export const DividerBlock = ({ variant = 'ornament', iconUrl, text, isInline = false }) => {
  const isInlineDivider = isInline || variant === 'inline';

  return (
    <div
      className={`tz-divider tz-divider-${variant} ${isInlineDivider ? 'tz-divider--inline' : ''}`}
      role="separator"
      aria-hidden="true"
    >
      <div className="tz-divider-line left" />
      <div className="tz-divider-center">
        {iconUrl ? (
          <img src={iconUrl} alt="" className="tz-divider-img" />
        ) : isInlineDivider ? (
          <svg
            className="tz-divider-inline-svg"
            viewBox="0 0 120 24"
            width="120"
            height="24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Left flourish vine & leaf */}
            <path
              d="M51 12 C44 11 36 8 28 12 C24 14 20 13 16 11.5"
              stroke="var(--heading-main, #D3925E)"
              strokeWidth="1.1"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M38 10 C34 7 30 8 32 11.5 C34.5 11.5 36.5 10.8 38 10 Z"
              fill="var(--heading-secondary, #807698)"
              opacity="0.85"
            />
            <circle cx="16" cy="11.5" r="1.5" fill="var(--accent, #B13E18)" />
            <circle cx="8" cy="12" r="1" fill="var(--heading-secondary, #807698)" opacity="0.65" />

            {/* Nightshade (Solanum) 5-petal blossom */}
            <g className="tz-divider-blossom">
              {/* Top petal */}
              <path
                d="M60 12 C58.2 9 57.5 5.5 60 3.5 C62.5 5.5 61.8 9 60 12 Z"
                fill="var(--heading-main, #D3925E)"
                opacity="0.95"
              />
              {/* Top-right petal */}
              <path
                d="M60 12 C62.5 10.2 65.5 9.5 68 11 C66 13.2 62.8 13 60 12 Z"
                fill="var(--heading-main, #D3925E)"
                opacity="0.95"
              />
              {/* Bottom-right petal */}
              <path
                d="M60 12 C62 13.8 63.8 16.5 63 19 C60.8 17.8 59.8 15 60 12 Z"
                fill="var(--heading-main, #D3925E)"
                opacity="0.95"
              />
              {/* Bottom-left petal */}
              <path
                d="M60 12 C60.2 15 59.2 17.8 57 19 C56.2 16.5 58 13.8 60 12 Z"
                fill="var(--heading-main, #D3925E)"
                opacity="0.95"
              />
              {/* Top-left petal */}
              <path
                d="M60 12 C57.2 13 54 13.2 52 11 C54.5 9.5 57.5 10.2 60 12 Z"
                fill="var(--heading-main, #D3925E)"
                opacity="0.95"
              />
            </g>

            {/* Central Pistil & Core */}
            <circle cx="60" cy="12" r="2.5" fill="var(--heading-secondary, #807698)" />
            <circle cx="60" cy="12" r="1.4" fill="var(--accent, #B13E18)" />

            {/* Right flourish vine & leaf */}
            <path
              d="M69 12 C76 11 84 8 92 12 C96 14 100 13 104 11.5"
              stroke="var(--heading-main, #D3925E)"
              strokeWidth="1.1"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M82 10 C86 7 90 8 88 11.5 C85.5 11.5 83.5 10.8 82 10 Z"
              fill="var(--heading-secondary, #807698)"
              opacity="0.85"
            />
            <circle cx="104" cy="11.5" r="1.5" fill="var(--accent, #B13E18)" />
            <circle cx="112" cy="12" r="1" fill="var(--heading-secondary, #807698)" opacity="0.65" />
          </svg>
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
