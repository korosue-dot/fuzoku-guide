"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { LanguageSwitcher } from "./Chrome";

export default function AgeGate() {
  const { t } = useI18n();
  const [confirmed, setConfirmed] = useState<boolean | null>(null);

  useEffect(() => {
    setConfirmed(sessionStorage.getItem("age-confirmed") === "yes");
  }, []);

  if (confirmed === null || confirmed) return null;

  return (
    <div className="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="age-card">
        <div className="age-lang">
          <LanguageSwitcher />
        </div>
        <p className="eyebrow">{t.ageEyebrow}</p>
        <h2 id="age-title">{t.ageTitle}</h2>
        <p>{t.ageBody}</p>
        <div className="age-actions">
          <button
            className="button primary"
            onClick={() => {
              sessionStorage.setItem("age-confirmed", "yes");
              setConfirmed(true);
            }}
          >
            {t.ageEnter}
          </button>
          <a className="button" href="https://www.google.com">
            {t.ageExit}
          </a>
        </div>
      </div>
    </div>
  );
}
