import { linkifyText } from '../../utils/linkify';

export const TextBlock = ({ title, content }) => (
  <div className="tz-text-block">
    {title && <h3 className="tz-text-title">{title}</h3>}
    <p className="tz-text-content">{linkifyText(content)}</p>
  </div>
);