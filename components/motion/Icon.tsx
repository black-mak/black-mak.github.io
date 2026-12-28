/** The two working arrows, drawn rather than typed so every font agrees. */
export function Go({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`ico ico-go ${className}`} aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}
export function Down({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`ico ico-down ${className}`} aria-hidden="true">
      <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
    </svg>
  );
}
