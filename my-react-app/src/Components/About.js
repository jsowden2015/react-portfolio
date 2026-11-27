import React from 'react';
import { ABOUT, SOCIAL_LINKS } from '../config/constants';

const linkedInUrl = SOCIAL_LINKS.find((link) => link.icon === 'fa-linkedin')?.href;

const About = () => {
  return (
    <article className="about">
      <header className="page-header">
        <h1>{ABOUT.title}</h1>
        <p className="page-lede">{ABOUT.lede}</p>
      </header>

      <p className="about-summary">{ABOUT.summary}</p>

      <section className="about-block" aria-labelledby="about-experience">
        <h2 id="about-experience" className="about-section-title">
          Experience
        </h2>
        {ABOUT.roles.map((job) => (
          <div key={`${job.role}-${job.org}`} className="about-role">
            <p className="about-role-title">
              {job.role}
              <span className="about-role-org"> · {job.org}</span>
            </p>
            <p className="about-role-detail">{job.detail}</p>
            {job.highlights?.length > 0 && (
              <ul className="about-highlights">
                {job.highlights.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <section className="about-block" aria-labelledby="about-skills">
        <h2 id="about-skills" className="about-section-title">
          Skills
        </h2>
        <div className="about-skill-groups">
          {ABOUT.skillGroups.map((group) => (
            <div key={group.label} className="about-skill-group">
              <h3>{group.label}</h3>
              <ul className="project-tags" aria-label={`${group.label} skills`}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {linkedInUrl && (
        <p className="about-footer">
          Full history on{' '}
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Justin Sowden's LinkedIn profile (opens in new tab)"
          >
            LinkedIn
          </a>
          .
        </p>
      )}
    </article>
  );
};

export default About;
