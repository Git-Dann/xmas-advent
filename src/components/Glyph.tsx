import type { SVGProps } from 'react';
import { ICONS } from './icons.generated';

/**
 * Icons from established libraries (no hand-drawn paths): Game-icons.net (CC BY 3.0) for objects,
 * Phosphor (MIT) for interface controls. See scripts/gen-icons.mjs and the asset register.
 */
export const GLYPHS = Object.keys(ICONS);

export function Glyph({ name, title, size = 24, ...rest }: { name: string; title?: string; size?: number } & SVGProps<SVGSVGElement>) {
  const [w, h, body] = ICONS[name] ?? ICONS.note!;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={size}
      height={size}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <g dangerouslySetInnerHTML={{ __html: body }} />
    </svg>
  );
}
