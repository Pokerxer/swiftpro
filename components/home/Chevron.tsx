// The forward chevron from the Swift logo, used as the arrow on links and buttons.
export default function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 12 14" aria-hidden="true">
      <path d="M0 0h6l6 7-6 7H0l6-7z" fill="currentColor" />
    </svg>
  );
}

export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 28) / 24} viewBox="0 0 24 28" aria-hidden="true">
      <path d="M0 0h14l10 14H10z" fill="#2A9FDB" />
      <path d="M10 14h14L14 28H0z" fill="#14C3EE" />
    </svg>
  );
}
