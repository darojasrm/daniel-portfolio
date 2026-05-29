import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <div className="section-header">
        <p className="section-label">Projects</p>

        <h2 className="section-title">
          Featured work built with product thinking
        </h2>

        <p className="section-description">
          Projects focused on real-world operations, business workflows, and
          modern full-stack application development.
        </p>
      </div>

      <div className="mt-14 space-y-16">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`project-showcase glass-panel glow-on-hover card-padding ${
              index % 2 !== 0 ? "reverse" : ""
            }`}
          >
            <div className="project-visual overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="h-72 w-full object-cover opacity-90 transition duration-300 hover:scale-105 hover:opacity-100"
              />
            </div>

            <div>
              <p className="mini-label">{project.category}</p>

              <h3 className="mt-3 text-2xl font-bold md:text-3xl">
                {project.title}
              </h3>

              <p className="mt-4 body-muted">{project.headline}</p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-white">
                  Why I built this
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {project.why}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-white">
                  Key features
                </h4>

                <ul className="feature-list mt-3">
                  {project.features.slice(0, 4).map((feature) => (
                    <li key={feature} className="feature-item">
                      <span className="feature-dot" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="tech-tag">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-button"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button"
                >
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
