import { Fragment } from 'react';
import { linkifyText } from '../../utils/linkify';
import { DividerBlock } from './DividerBlock';

const DIVIDER_REGEX = /(?:^|\r?\n)[ \t]*(?:-{3,}|\*{3,}|_{3,}|<divider\s*\/?>|\[divider\])[ \t]*(?:\r?\n|$)/;

export const TextBlock = ({ title, content, dividerVariant = 'ornament', dividerIconUrl }) => {
  if (!content) return null;

  const rawSegments = content.split(DIVIDER_REGEX);

  if (rawSegments.length <= 1) {
    return (
      <div className="tz-text-block">
        {title && <h3 className="tz-text-title">{title}</h3>}
        <div className="tz-text-content">{linkifyText(content)}</div>
      </div>
    );
  }

  const segments = rawSegments.map((s) => s.trim()).filter(Boolean);

  return (
    <div className="tz-text-block">
      {title && <h3 className="tz-text-title">{title}</h3>}
      {segments.map((segment, index) => (
        <Fragment key={index}>
          {index > 0 && (
            <DividerBlock
              variant={dividerVariant}
              iconUrl={dividerIconUrl}
              isInline
            />
          )}
          <div className="tz-text-content">{linkifyText(segment)}</div>
        </Fragment>
      ))}
    </div>
  );
};
