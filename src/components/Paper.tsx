import type { ElementType, ReactNode } from 'react';

/**
 * A sheet of paper with a curled lower corner. The sheet is clipped to remove the corner, the
 * fold is drawn as a separate element on top, and the shadow comes from a drop-shadow on the
 * wrapper so it follows the clipped shape. Touch or hover lifts the curl a little.
 */
export function Paper({ children, className, as: Tag = 'section', curl = 'right', tilt = 0, label }: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  curl?: 'right' | 'left' | 'none';
  tilt?: number;
  label?: string;
}) {
  return (
    <Tag className={`sheet sheet-curl-${curl}${className ? ` ${className}` : ''}`} style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined} aria-label={label}>
      <div className="sheet-body">{children}</div>
      {curl !== 'none' ? <span className="sheet-fold" aria-hidden="true" /> : null}
    </Tag>
  );
}
