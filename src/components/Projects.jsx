import Reveal from "./Reveal";
import { projects } from "../data/projects";

const liveProjects = projects.filter((project) => project.status === "live");
const buildingProjects = projects.filter(
  (project) => project.status === "building",
);

function BulletList({ items }) {
  return (
    <ul className="feature-list mt-3">
      {items.map((item) => (
        <li key={item} className="feature-item">
          <span className="feature-dot" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StackTags({ stack }) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((item) => (
        <span key={item} className="tech-tag">
          {item}
        </span>
      ))}
    </div>
  );
}

function LiveProject({ project, reverse }) {
  return (
    <article
      className={`project-showcase glass-panel glow-on-hover card-padding ${
        reverse ? "reverse" : ""
      }`}
    >
      <div className="project-visual self-start overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
        <img
          src={project.image}
          alt={`${project.title} dashboard`}
          className="w-full object-cover object-top opacity-90 transition duration-300 hover:scale-105 hover:opacity-100"
        />
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="mini-label">{project.category}</p>
          <span className="status-pill status-live">Live</span>
        </div>

        <h3 className="mt-3 text-2xl font-bold md:text-3xl">{project.title}</h3>

        <p className="mt-4 body-muted">{project.headline}</p>

        <div className="mt-6">
          <h4 className="text-sm font-semibold text-white">Why I built it</h4>
          <p className="mt-2 text-sm leading-6 text-slate-400">{project.why}</p>
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-semibold text-white">What it does</h4>
          <BulletList items={project.features} />
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-semibold text-white">
            Engineering decisions
          </h4>
          <BulletList items={project.decisions} />
        </div>

        <div className="mt-6">
          <StackTags stack={project.stack} />
        </div>

        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            Try the demo
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            Source Code
          </a>
        </div>

        {project.demoNote && (
          <p className="mt-3 text-xs text-slate-400">{project.demoNote}</p>
        )}
      </div>
    </article>
  );
}

function BuildingProject({ project }) {
  return (
    <article className="glass-panel-soft rounded-3xl card-padding">
      <div className="flex flex-wrap items-center gap-3">
        <p className="mini-label">{project.category}</p>
        <span className="status-pill status-building">Currently building</span>
      </div>

      <h3 className="mt-3 text-xl font-bold">{project.title}</h3>

      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
        {project.headline}
      </p>

      <div className="mt-5">
        <StackTags stack={project.stack} />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <Reveal className="section-header">
        <p className="section-label">Projects</p>

        <h2 className="section-title">
          Featured work built with product thinking
        </h2>

        <p className="section-description">
          Full-stack applications built around real workflows — from the
          database schema to the deployed product.
        </p>
      </Reveal>

      <div className="mt-14 space-y-16">
        {liveProjects.map((project, index) => (
          <Reveal key={project.id}>
            <LiveProject project={project} reverse={index % 2 !== 0} />
          </Reveal>
        ))}
      </div>

      {buildingProjects.length > 0 && (
        <div className="mt-10 grid gap-6">
          {buildingProjects.map((project) => (
            <Reveal key={project.id}>
              <BuildingProject project={project} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
