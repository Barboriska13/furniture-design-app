import drawings from './drawings.json';

// Original line drawings on a 120 x 120 grid. Each drawing is split into named parts,
// so "label the part" exercises can make each part tappable.
type Drawing = { name: string; parts: Record<string, string[]>; labels?: Record<string, string> };
export const DRAWINGS = drawings as Record<string, Drawing>;

export const CHAIR_NAMES: Record<string, string> = Object.fromEntries(
  Object.entries(DRAWINGS).map(([id, d]) => [id, d.name]),
);

export function Chair({
  id,
  size = 56,
  color = 'var(--ink)',
  stroke = 5,
  label,
}: {
  id: string;
  size?: number;
  color?: string;
  stroke?: number;
  label?: string;
}) {
  const d = DRAWINGS[id] || DRAWINGS.klismos;
  const paths = Object.values(d.parts).flat();
  // Detailed drawings (anatomy, tables, joints) use a finer line than the simple chair icons.
  const sw = id.includes('-') ? stroke * 0.6 : stroke;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {paths.map((p) => (
        <path key={p} d={p} />
      ))}
    </svg>
  );
}

/** A drawing whose parts can be tapped. `colors` overrides the colour of single parts.
 * Parts listed later in drawings.json sit on top, so small parts must come after the large ones around them. */
export function TappableDrawing({
  id,
  size = 240,
  colors = {},
  disabled,
  onPick,
}: {
  id: string;
  size?: number;
  colors?: Record<string, string>;
  disabled?: boolean;
  onPick: (part: string) => void;
}) {
  const d = DRAWINGS[id];
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" strokeLinecap="round" strokeLinejoin="round" role="group" aria-label={d.name}>
      {Object.entries(d.parts).map(([part, paths]) => {
        const c = colors[part] ?? 'var(--ink)';
        return (
          <g
            key={part}
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-label={d.labels?.[part] ?? part}
            onClick={() => !disabled && onPick(part)}
            onKeyDown={(e) => {
              if (!disabled && (e.key === 'Enter' || e.key === ' ')) onPick(part);
            }}
            style={{ cursor: disabled ? 'default' : 'pointer', outline: 'none' }}
          >
            {paths.map((p) => (
              <path
                key={`hit-${p}`}
                d={p}
                stroke="transparent"
                strokeWidth={10}
                fill={p.trim().endsWith('z') ? 'transparent' : 'none'}
                pointerEvents={p.trim().endsWith('z') ? 'all' : 'stroke'}
              />
            ))}
            {paths.map((p) => (
              <path key={p} d={p} stroke={c} strokeWidth={c === 'var(--ink)' ? 2.5 : 4} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
