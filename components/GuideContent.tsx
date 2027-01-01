"use client";

import { useI18n } from "@/lib/i18n";

/** Render **bold** markers in dictionary strings. */
function renderRich(text: string) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>,
  );
}

export default function GuideContent() {
  const { t } = useI18n();

  return (
    <section className="section narrow">
      <p className="eyebrow">{t.guideEyebrow}</p>
      <h1>{t.guideTitle}</h1>

      {t.guideSections.map((section) => (
        <div key={section.title}>
          <h2>{section.title}</h2>
          {section.ordered ? (
            <ol>
              {section.items.map((item) => (
                <li key={item}>{renderRich(item)}</li>
              ))}
            </ol>
          ) : (
            <ul>
              {section.items.map((item) => (
                <li key={item}>{renderRich(item)}</li>
              ))}
            </ul>
          )}
        </div>
      ))}

      <p className="notice">{t.guideNotice}</p>
    </section>
  );
}
