// Original line drawings of each chair, side or front view, on a 120 x 120 grid.
const PATHS: Record<string, string[]> = {
  egypt: ['M28 58Q60 70 92 58', 'M34 62L86 104M86 62L34 104', 'M26 104h20M74 104h20'],
  klismos: ['M34 70h52', 'M40 70Q30 95 18 112', 'M80 70Q92 95 104 112', 'M82 70Q86 46 94 30', 'M88 27Q102 30 108 42'],
  throne: ['M36 112V30M84 112V30', 'M30 32L60 8L90 32', 'M36 50H24V70M84 50H96V70', 'M24 70H96', 'M30 70V112H90V70', 'M44 86h32v18H44z'],
  windsor: ['M30 70h60', 'M38 72L28 110M82 72L92 110', 'M33 92h54', 'M34 70C34 18 86 18 86 70', 'M48 70V34M60 70V28M72 70V34'],
  chippendale: ['M32 70h56', 'M36 72v38M84 72v38', 'M36 70V22M84 70V22', 'M33 22Q60 12 87 22', 'M54 68Q46 46 55 26M66 68Q74 46 65 26'],
};

export const CHAIR_NAMES: Record<string, string> = {
  egypt: 'Egyptian folding stool',
  klismos: 'Greek klismos',
  throne: 'Gothic throne chair',
  windsor: 'Windsor chair',
  chippendale: 'Chippendale chair',
};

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
  const paths = PATHS[id] || PATHS.klismos;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
