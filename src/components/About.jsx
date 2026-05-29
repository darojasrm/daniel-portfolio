const focusAreas = [
  "Full-stack web applications",
  "Business workflow systems",
  "Backend APIs",
  "SaaS product ideas",
];

const values = [
  {
    title: "Problem-first thinking",
    description:
      "I try to understand the workflow or business problem before jumping into code.",
  },
  {
    title: "Practical software",
    description:
      "I like building tools that feel useful, organized, and clear for real users.",
  },
  {
    title: "Product mindset",
    description:
      "I care about how software looks, feels, works, and why it should exist.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-container">
      <div className="section-header">
        <p className="section-label">About</p>

        <h2 className="section-title">
          I build with code, product thinking, and real-world problems in mind.
        </h2>

        <p className="section-description">
          I’m Daniel, a software developer focused on building practical
          full-stack applications that solve real problems.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel glow-on-hover rounded-3xl card-padding">
          <p className="mini-label">Developer Profile</p>

          <div className="mt-6 space-y-5 body-muted">
            <p>
              I’m especially interested in business tools, workflow systems,
              dashboards, and SaaS products — software that helps people
              organize work and make better decisions.
            </p>

            <p>
              My approach is not just to write code, but to understand the
              problem, design a useful solution, and build something reliable,
              organized, and easy to use.
            </p>

            <p>
              I’m currently improving my skills in React, Node.js, backend
              development, APIs, databases, and product-focused application
              design.
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="glass-panel-soft rounded-3xl card-padding">
            <p className="mini-label">Current Focus</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {focusAreas.map((item) => (
                <span key={item} className="tech-tag">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-panel-soft rounded-3xl card-padding">
            <p className="mini-label">How I Think</p>

            <div className="mt-5 grid gap-4">
              {values.map((item) => (
                <div key={item.title}>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
