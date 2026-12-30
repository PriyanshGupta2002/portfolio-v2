import Reveal from "./Reveal";
import data from "@/data/portfolio.json";

export default function AgentOSShowcase() {
  const project = data.projects.find((item) => item.showcase);
  if (!project) return null;

  const { showcase } = project;
  const links = project.links ?? [];

  return (
    <section className="agentos" id="agentos" aria-labelledby="agentos-title">
      <div className="agentos__stage" data-scroll-stage="pin">
        <div className="agentos__pin">
          <span className="agentos__glow" aria-hidden="true" />
          <span className="agentos__grid" aria-hidden="true" />

          <div className="container agentos__stage-inner">
            <div className="agentos__intro">
              <p className="eyebrow eyebrow--dark eyebrow--left">
                {showcase.eyebrow}
              </p>
              <h2 className="agentos__title" id="agentos-title">
                Agent<span className="serif">OS</span>
                <span className="agentos__title-dot">.</span>
              </h2>
              <p className="agentos__subhead">{showcase.subhead}</p>
              <p className="agentos__copy">{showcase.overview}</p>

              {links.length > 0 && (
                <div className="agentos__actions">
                  {links.map((link, index) => (
                    <a
                      key={link.label}
                      className={index === 0 ? "btn" : "btn btn--ghost"}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="agentos__console">
              <div className="agentos__console-bar">
                <span className="agentos__status">
                  <span className="agentos__status-dot" aria-hidden="true" />
                  System map
                </span>
                <span className="agentos__console-meta">
                  FastAPI · LangGraph · PostgreSQL
                </span>
              </div>

              <ol className="agentos__layers" aria-label="AgentOS architecture">
                {showcase.architecture.map((layer, index) => (
                  <li
                    key={layer.name}
                    className="agentos__layer"
                    data-scroll-step
                  >
                    <span className="agentos__layer-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="agentos__layer-name">{layer.name}</div>
                      <p className="agentos__layer-detail">{layer.detail}</p>
                      <p className="agentos__layer-stack">{layer.stack}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="container agentos__metrics">
            {showcase.metrics.map((metric) => (
              <div key={metric.label} className="agentos__metric">
                <span className="agentos__metric-value">{metric.value}</span>
                <span className="agentos__metric-label">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="agentos__details">
        <div className="container">
          <Reveal className="agentos__details-head">
            <p className="eyebrow eyebrow--dark eyebrow--left">
              Engineering highlights
            </p>
            <h3 className="agentos__details-title">
              Built for the failure cases.
            </h3>
            <p className="agentos__details-sub">
              Reliability in an agent platform is mostly what happens around
              the model: transactions, approvals, retries, memory boundaries
              and the data that must never leave the process.
            </p>
          </Reveal>

          <div className="agentos__capabilities">
            {showcase.capabilities.map((capability, index) => (
              <Reveal
                key={capability.title}
                delay={(index % 2) * 80}
                className="agentos-cap"
              >
                <article className="agentos-cap__card">
                  <span className="agentos-cap__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4>{capability.title}</h4>
                  <p>{capability.summary}</p>
                  {capability.detail && (
                    <p className="agentos-cap__detail">{capability.detail}</p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="agentos__stack">
            <span className="agentos__stack-label">Stack</span>
            <ul className="agentos__chips" aria-label="AgentOS technologies">
              {project.stack.map((item) => (
                <li key={item} className="agentos__chip">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
