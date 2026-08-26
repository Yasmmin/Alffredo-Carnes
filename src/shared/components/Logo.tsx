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
      <span>ALFFREDO</span>
      <small>CARNES</small>
    </Link>
  );
}

