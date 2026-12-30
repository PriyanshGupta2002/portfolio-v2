import data from "@/data/portfolio.json";

function ReelProjectCard({ project, index }) {
  const visibleStack = project.stack.slice(0, 5);
  const remainingStackCount = project.stack.length - visibleStack.length;

  return (
    <article
      className={`reel-card ${project.featured ? "reel-card--featured" : ""}`}
      data-scroll-step
    >
      <div className="reel-card__visual" aria-hidden="true">
        <span className="reel-card__index">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="reel-card__ring" />
        <span className="reel-card__line" />
        <span className="reel-card__visual-title">{project.title}</span>
        {project.featured && (
          <span className="reel-card__badge">
            {project.showcase ? "Featured project" : "Selected project"}
          </span>
        )}
      </div>

      <div className="reel-card__body">
        <span className="reel-card__tag">{project.tag}</span>
        <h3 className="reel-card__title">{project.title}</h3>
        <p className="reel-card__desc">{project.description}</p>

        <ul className="chip-row" aria-label="Technologies">
          {visibleStack.map((stackItem) => (
            <li key={stackItem} className="chip">
              {stackItem}
            </li>
          ))}
          {remainingStackCount > 0 && (
            <li className="chip">+{remainingStackCount} more</li>
          )}
        </ul>

        {project.links?.length > 0 && (
          <div className="reel-card__links">
            {project.links.map((link) => (
              <a
                key={link.label}
                className="link-arrow"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} <span aria-hidden="true">›</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function FeaturedWork() {
  const projects = data.projects;

  return (
    <section className="work-reel" id="work" aria-labelledby="work-title">
      <div className="work-reel__stage" data-scroll-stage="reel">
        <div className="work-reel__pin">
          <div className="container work-reel__head">
            <div>
              <p className="eyebrow eyebrow--dark eyebrow--left">Selected work</p>
              <h2 className="work-reel__title" id="work-title">
                Systems I&apos;ve shipped<span className="serif">.</span>
              </h2>
            </div>
            <p className="work-reel__hint">
              <span className="work-reel__hint-line" />
              Scroll to advance · {String(projects.length).padStart(2, "0")} projects
            </p>
          </div>

          <div className="work-reel__viewport">
            <div className="work-reel__track" data-reel-track>
              {projects.map((project, index) => (
                <ReelProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>

          <div className="container work-reel__progress" aria-hidden="true">
            <span className="work-reel__progress-label">01</span>
            <span className="work-reel__progress-track">
              <span className="work-reel__progress-fill" />
            </span>
            <span className="work-reel__progress-label">
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
