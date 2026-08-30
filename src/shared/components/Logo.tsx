import { Link } from "@/app/routes/Link";

interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`brand-logo ${compact ? "brand-logo--compact" : ""}`}
      aria-label="ALFFREDO Carnes — início"
    >
      <img
        className="brand-logo__official-mark"
        src="/logo-oficial-alffredo.avif"
        alt=""
        aria-hidden="true"
      />
      <span className="brand-logo__wordmark" aria-hidden="true">
        <span className="brand-logo__name">ALFFREDO</span>
        <small>CARNES</small>
      </span>
    </Link>
  );
}

