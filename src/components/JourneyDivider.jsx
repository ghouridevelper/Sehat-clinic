export default function JourneyDivider({ label }) {
  return (
    <div className="flex items-center gap-4 my-2" role="presentation">
      <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
      <svg width="100%" height="2" className="flex-1" preserveAspectRatio="none">
        <line x1="0" y1="1" x2="100%" y2="1" className="journey-line animated" />
      </svg>
      {label && <span className="eyebrow shrink-0">{label}</span>}
      <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
    </div>
  );
}
