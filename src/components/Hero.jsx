import Reveal from "./Reveal";
import { projects } from "../data/projects";

const statusLabels = {
  live: { text: "Live", className: "text-emerald-300" },
  building: { text: "Building", className: "text-amber-300" },
};

export default function Hero() {
  return (
    <section id="home" className="section-container hero-layout">
      <Reveal>
        <p className="hero-badge">
          Full-stack developer · Toronto, ON
        </p>

        <h1 className="hero-title">
          I build web apps from database to deploy.
        </h1>

        <p className="hero-description">
          I’m Daniel, a full-stack developer working with React, TypeScript,
          Node.js and PostgreSQL. At Grupo LyN I build scheduling and
          resource-planning features for a construction company’s planning
          platform. On my own I built Loonly, a live expense and tax tracker for
          Canadian freelancers.
        </p>

        <div className="hero-actions">
          <a href="#experience" className="primary-button">
            See my work
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/darojasrm"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/daniel-rojas-developer"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            LinkedIn
          </a>

          <a href="mailto:darojasrm@gmail.com" className="hover:text-white">
            Email
          </a>
        </div>
      </Reveal>

      <Reveal className="glass-panel hero-panel" delay={0.15}>
        <div className="relative grid gap-4">
          <div className="dashboard-card">
            <div className="mb-8 flex gap-3">
              <span className="window-dot bg-red-400" />
              <span className="window-dot bg-yellow-400" />
              <span className="window-dot bg-green-400" />
            </div>

            <pre className="code-preview">
              {`const loonly = {
  frontend: "React + Tailwind",
  api: "Express + JWT",
  database: "PostgreSQL",
  status: "live",
};`}
            </pre>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="dashboard-mini-card">
              <p className="mini-label">Currently</p>
              <p className="mt-3 text-sm text-slate-100">
                Full-Stack Developer at Grupo LyN
              </p>
            </div>

            <div className="dashboard-mini-card">
              <p className="mini-label">Strongest at</p>
              <p className="mt-3 text-sm text-slate-100">
                PostgreSQL + React
              </p>
            </div>
          </div>

          <div className="project-pipeline">
            <h3 className="font-bold text-white">Project Pipeline</h3>

            <div className="mt-4 grid gap-3">
              {projects.map((project) => (
                <a
                  key={project.id}
                  href="#projects"
                  className="pipeline-row hover:border-cyan-300/30"
                >
                  <span>{project.title}</span>
                  <span className={statusLabels[project.status].className}>
                    {statusLabels[project.status].text}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
