import type { EnglishSupport, VerificationStatus } from "@/lib/types";

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const label = {
    verified: "✓ Verified",
    official_site: "Official site states",
    unverified: "Unverified",
  }[status];
  return <span className={`badge badge-${status}`}>{label}</span>;
}

export function EnglishBadge({ level }: { level: EnglishSupport }) {
  const label = {
    full: "English: Full",
    basic: "English: Basic",
    none: "English: None",
    unknown: "English: Unknown",
  }[level];
  return <span className="badge badge-neutral">{label}</span>;
}
