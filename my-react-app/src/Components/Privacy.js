import React from 'react';
import { PRIVACY } from '../config/constants';

const Privacy = () => {
  return (
    <article className="privacy">
      <header className="page-header">
        <h1>{PRIVACY.title}</h1>
        <p className="page-lede">{PRIVACY.lede}</p>
        <p className="privacy-updated">Last updated: {PRIVACY.updated}</p>
      </header>

      {PRIVACY.sections.map((section) => {
        const headingId = `privacy-${section.heading
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')}`;

        return (
          <section
            key={section.heading}
            className="privacy-section"
            aria-labelledby={headingId}
          >
            <h2 id={headingId}>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        );
      })}
    </article>
  );
};

export default Privacy;
