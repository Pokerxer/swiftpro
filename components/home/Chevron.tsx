import Image from "next/image";

// The forward chevron from the Swift logo, used as the arrow on links and buttons.
export default function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 12 14" aria-hidden="true">
      <path d="M0 0h6l6 7-6 7H0l6-7z" fill="currentColor" />
    </svg>
  );
}

// The company logo saved at public/logo.svg (chevron, "Swift" in cyan, white lettering), made for dark backgrounds.
const LOGO_RATIO = 583.2 / 236.675;

export function SiteLogo({ height = 52, priority = false }: { height?: number; priority?: boolean }) {
  return (
    <Image
      src="/logo.svg"
      alt="Swift Professional Solutions"
      width={Math.round(height * LOGO_RATIO)}
      height={height}
      priority={priority}
    />
  );
}
