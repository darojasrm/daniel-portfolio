const pipelineProjects = [
  "Service Operations Platform",
  "Expense Tracker Dashboard",
  "AI Portfolio Builder Concept",
];

export default function Hero() {
  return (
    <section id="home" className="section-container hero-layout">
      <div>
        <p className="hero-badge">
          Software developer focused on full-stack web applications and business
          systems
        </p>

        <h1 className="hero-title">
          I build digital tools that solve operational problems.
        </h1>

        <p className="hero-description">
          I’m Daniel, a software developer focused on practical web
          applications, backend systems, and product-focused software that
          improves workflows, organization, and user experience.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            View Projects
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
            href="https://www.linkedin.com/in/daniel-rojas-088897216"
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
      </div>

      <div className="glass-panel hero-panel">
        <div className="relative grid gap-4">
          <div className="dashboard-card">
            <div className="mb-8 flex gap-3">
              <span className="window-dot bg-red-400" />
              <span className="window-dot bg-yellow-400" />
              <span className="window-dot bg-green-400" />
            </div>

            <pre className="code-preview">
              {`const developer = {
  focus: "Full-Stack Web Apps",
  builds: "Business Systems",
  mindset: "Product Thinking"
};`}
            </pre>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="dashboard-mini-card">
              <p className="mini-label">Current Focus</p>
              <p className="mt-3 text-sm text-slate-100">APIs + Dashboards</p>
            </div>

            <div className="dashboard-mini-card">
              <p className="mini-label">Building</p>
              <p className="mt-3 text-sm text-slate-100">Workflow Tools</p>
            </div>
          </div>

          <div className="project-pipeline">
            <h3 className="font-bold text-white">Project Pipeline</h3>

            <div className="mt-4 grid gap-3">
              {pipelineProjects.map((project) => (
                <div key={project} className="pipeline-row">
                  <span>{project}</span>
                  <span className="text-cyan-300">Active</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
