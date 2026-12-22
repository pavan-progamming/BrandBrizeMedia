type Props = {
  className?: string;
  animate?: boolean;
};

/**
 * A single-stroke line drawing of a suspension bridge deck — the one
 * signature visual motif used across the site, echoing the circular
 * line-art of the BBM logo and the "bridge" in the brand name.
 * Kept to pure black linework, no fills, no color.
 */
export default function BridgeMotif({ className = "", animate = true }: Props) {
  return (
    <svg
      viewBox="0 0 960 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="0" y1="140" x2="960" y2="140" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <path
        d="M40 140 C 40 60, 160 20, 480 20 C 800 20, 920 60, 920 140"
        stroke="currentColor"
        strokeWidth="1.4"
        className={animate ? "bridge-draw" : ""}
        pathLength={1}
      />
      <line x1="120" y1="140" x2="167" y2="47" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="230" y1="140" x2="260" y2="32" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="340" y1="140" x2="358" y2="23" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="480" y1="140" x2="480" y2="20" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="620" y1="140" x2="602" y2="23" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="730" y1="140" x2="700" y2="32" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="840" y1="140" x2="793" y2="47" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <circle cx="40" cy="140" r="3" fill="currentColor" />
      <circle cx="920" cy="140" r="3" fill="currentColor" />
    </svg>
  );
}
