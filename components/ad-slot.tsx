type Props = { name: string; className?: string };
export function AdSlot({ name, className = "" }: Props) {
  // Add your Adsterra code inside the matching slot below after your site is approved.
  // Keep the placeholder visible during development; it is not an advertisement.
  const slot = process.env.NEXT_PUBLIC_ADSTERRA_SLOT;
  return (
    <div className={`ad-slot ${className}`} aria-label="Advertisement">
      <span className="ad-label">ADVERTISEMENT</span>
      {slot ? (
        <div className="ad-code-area" data-ad-slot={slot} data-placement={name}>
          {/* Paste the exact Adsterra-provided script/snippet here, or create a dedicated component per ad unit. */}
          <span>Ad placement ready · {name}</span>
        </div>
      ) : (
        <div className="ad-placeholder">
          <span className="ad-plus">＋</span>
          <span><strong>{name} placement</strong><small>Adsterra code can be added here</small></span>
        </div>
      )}
    </div>
  );
}
