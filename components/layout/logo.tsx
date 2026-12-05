import { existsSync } from "node:fs";
import { join } from "node:path";

// The logo shows once the file is saved at public/stake-india-logo.png; until then the text wordmark stands in.
const LOGO = "/stake-india-logo.png";
const hasLogo = existsSync(join(process.cwd(), "public", LOGO));

export function Logo({ className, preload = false }: { className: string; preload?: boolean }) {
  return hasLogo ? (
    <img
      src={LOGO}
      alt="Stake India"
      width={1500}
      height={598}
      loading={preload ? "eager" : "lazy"}
      className={className}
    />
  ) : (
    <span className="font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-fg">
      Stake<span className="text-accent">India</span>
    </span>
  );
}
