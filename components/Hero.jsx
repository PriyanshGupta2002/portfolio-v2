import { Fragment } from "react";
import data from "@/data/portfolio.json";

export default function Hero() {
  const { profile } = data;
  const currentExperience = data.experience.find((item) =>
    item.period?.includes("Present")
  );
  const featuredProjects = data.projects.filter((project) => project.featured).slice(0, 4);

  return (
    <section className="hero" id="overview" data-scroll-stage="pin">
      <div className="hero__pin">
        <div className="hero__aurora" aria-hidden="true">
          <span className="hero__glow hero__glow--1" />
          <span className="hero__glow hero__glow--2" />
          <span className="hero__glow hero__glow--3" />
        </div>
        <span className="hero__ghost" aria-hidden="true">
          AI SYSTEMS
        </span>

        <div className="container hero__content">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--dark eyebrow--left hero__eyebrow">
              {profile.role}
            </p>

            <h1 className="hero__title" aria-label="Priyansh Gupta.">
              <span>Priyansh</span>
              <span className="hero__title-serif">Gupta.</span>
            </h1>

            <p className="hero__gradient">
              {profile.gradientTagline.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </p>

            <p className="hero__sub">{profile.heroSubtitle}</p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#work">
                Explore the work
              </a>
              <a className="link-arrow link-arrow--dark" href="#contact">
                Get in touch <span aria-hidden="true">›</span>
              </a>
            </div>

            {(currentExperience || profile.location) && (
              <div className="hero__meta" aria-label="Current role and location">
                {currentExperience && (
                  <span className="hero__meta-item">
                    <span className="hero__meta-dot" aria-hidden="true" />
                    {currentExperience.role} at {currentExperience.company}
                  </span>
                )}
                {profile.location && (
                  <span className="hero__meta-item">{profile.location}</span>
                )}
              </div>
            )}
          </div>

          <aside className="hero__signal" aria-label="Selected project index">
            <div className="hero__signal-head">
              <span>Selected systems</span>
              <span>Index 01—{String(data.projects.length).padStart(2, "0")}</span>
            </div>
            <ol className="hero__signal-list">
              {featuredProjects.map((project, index) => (
                <li key={project.title} className="hero__signal-row">
                  <span className="hero__signal-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="hero__signal-copy">
                    <span className="hero__signal-title">{project.title}</span>
                    <span className="hero__signal-tag">{project.tag}</span>
                  </span>
                  <span className="hero__signal-arrow" aria-hidden="true">
                    ↗
                  </span>
                </li>
              ))}
            </ol>
            <div className="hero__signal-foot">
              <span>AgentOS</span>
              <span>311 backend tests</span>
              <span>22 PII types</span>
            </div>
          </aside>
        </div>

        <div className="container hero__readout-row">
          <p className="hero__readout">
            <span className="hero__readout-line" />
            Scroll to explore
          </p>
          <p className="hero__readout hero__readout--right">
            AI Engineering · LLM Systems · Full-Stack
          </p>
        </div>
      </div>
    </section>
  );
}
