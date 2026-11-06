import { useProjectDesign } from '../../context/ProjectDesignContext';

export const DividerBlock = ({ variant = 'ornament', iconUrl, text, isInline = false }) => {
  const isInlineDivider = isInline || variant === 'inline';
  const { dividerIcon, inlineDividerIcon } = useProjectDesign();

  const effectiveIcon =
    iconUrl ||
    (isInlineDivider
      ? inlineDividerIcon || dividerIcon
      : dividerIcon);

  return (
    <div
      className={`tz-divider tz-divider-${variant} ${isInlineDivider ? 'tz-divider--inline' : ''}`}
      role="separator"
      aria-hidden="true"
    >
      <div className="tz-divider-line left" />
      <div className="tz-divider-center">
        {effectiveIcon ? (
          <img
            src={effectiveIcon}
            alt=""
            className={isInlineDivider ? 'tz-divider-inline-img' : 'tz-divider-img'}
          />
        ) : isInlineDivider ? (
          <svg
            className="tz-divider-inline-svg"
            viewBox="0 0 120 24"
            width="120"
            height="24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Universal clean geometric flourish fallback */}
            <path
              d="M10 12 H48 M72 12 H110"
              stroke="var(--heading-secondary, #807698)"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.6"
            />
            <polygon
              points="60,6 66,12 60,18 54,12"
              fill="var(--heading-main, #D3925E)"
            />
            <circle cx="48" cy="12" r="1.5" fill="var(--accent, #B13E18)" />
            <circle cx="72" cy="12" r="1.5" fill="var(--accent, #B13E18)" />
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
