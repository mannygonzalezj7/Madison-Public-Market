import { privacy } from "@/content/privacy";

function PrivacyList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 space-y-2 font-[family-name:var(--font-body)] text-base leading-relaxed text-[#1b2a4a] md:text-lg">
      {items.map((bullet) => {
        const split = bullet.indexOf(":");
        const hasLabel = split > 0 && split < 48;
        return (
          <li key={bullet.slice(0, 48)}>
            {hasLabel ? (
              <>
                <span className="font-bold">{bullet.slice(0, split + 1)}</span>
                {bullet.slice(split + 1)}
              </>
            ) : (
              bullet
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function PrivacyPolicyView() {
  return (
    <section className="bg-secondary px-6 py-16 md:px-16 md:py-24">
      <article className="mx-auto max-w-[1000px]">
        <h1 className="font-[family-name:var(--font-body)] text-3xl font-bold leading-tight text-[#1b2a4a] md:text-4xl">
          {privacy.title}
        </h1>
        <p className="mt-6 font-[family-name:var(--font-body)] text-base text-[#1b2a4a] md:text-lg">
          Effective Date: {privacy.effectiveDate}
          <br />
          Last Updated: {privacy.lastUpdated}
        </p>

        {privacy.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="text-style-body mt-4 text-mpm-text">
            {paragraph}
          </p>
        ))}

        {privacy.sections.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="font-[family-name:var(--font-body)] text-2xl font-bold text-[#1b2a4a] md:text-3xl">
              {section.title}
            </h2>

            {"subsections" in section && section.subsections
              ? section.subsections.map((sub) => (
                  <div key={sub.title} className="mt-6">
                    <h3 className="font-[family-name:var(--font-body)] text-lg font-bold text-mpm-text">
                      {sub.title}
                    </h3>
                    <p className="text-style-body mt-2 text-mpm-text">{sub.body}</p>
                    {"bullets" in sub && sub.bullets ? (
                      <PrivacyList items={sub.bullets} />
                    ) : null}
                  </div>
                ))
              : null}

            {"body" in section && section.body ? (
              <p className="text-style-body mt-4 text-mpm-text">{section.body}</p>
            ) : null}

            {"paragraphs" in section && section.paragraphs
              ? section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-style-body mt-4 text-mpm-text"
                  >
                    {paragraph}
                  </p>
                ))
              : null}

            {"bullets" in section && section.bullets ? (
              <PrivacyList items={section.bullets} />
            ) : null}

            {"paragraphsAfter" in section && section.paragraphsAfter
              ? section.paragraphsAfter.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-style-body mt-4 text-mpm-text"
                  >
                    {paragraph}
                  </p>
                ))
              : null}
          </section>
        ))}
      </article>
    </section>
  );
}
