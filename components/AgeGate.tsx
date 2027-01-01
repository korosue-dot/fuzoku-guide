"use client";

import { useEffect, useState } from "react";

export default function AgeGate() {
  const [confirmed, setConfirmed] = useState<boolean | null>(null);

  useEffect(() => {
    setConfirmed(sessionStorage.getItem("age-confirmed") === "yes");
  }, []);

  if (confirmed === null || confirmed) return null;

  return (
    <div className="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="age-card">
        <p className="eyebrow">18+ only · 18歳以上限定</p>
        <h2 id="age-title">Are you 18 or older?</h2>
        <p>
          This site contains information about adult entertainment venues in
          Japan. You must be at least 18 years old to enter.
        </p>
        <p className="muted">このサイトは成人向け情報サイトです。18歳未満の方はご利用いただけません。</p>
        <div className="age-actions">
          <button
            className="button primary"
            onClick={() => {
              sessionStorage.setItem("age-confirmed", "yes");
              setConfirmed(true);
            }}
          >
            I am 18 or older — Enter
          </button>
          <a className="button" href="https://www.google.com">
            I am under 18 — Exit
          </a>
        </div>
      </div>
    </div>
  );
}
