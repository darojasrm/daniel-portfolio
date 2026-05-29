import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-container">
      <div className="section-header">
        <p className="section-label">Skills</p>

        <h2 className="section-title">Current tech stack and focus areas</h2>

        <p className="section-description">
          My current focus is building full-stack applications, backend systems,
          and business-oriented software with practical real-world utility.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {skillCategories.map((category) => (
          <article
            key={category.title}
            className="glass-panel glow-on-hover hover-lift rounded-3xl card-padding"
          >
            <h3 className="text-2xl font-bold">{category.title}</h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              {category.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span key={skill} className="tech-tag">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
