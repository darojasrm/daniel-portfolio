import Reveal from "./Reveal";
import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-container">
      <Reveal className="section-header">
        <p className="section-label">Skills</p>

        <h2 className="section-title">What I’ve used in shipped work</h2>

        <p className="section-description">
          Every tool here appears in my work at Grupo LyN, in Loonly or in this
          site.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {skillCategories.map((category, index) => (
          <Reveal key={category.title} delay={(index % 2) * 0.1}>
            <article className="glass-panel glow-on-hover hover-lift h-full rounded-3xl card-padding">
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
          </Reveal>
        ))}
      </div>
    </section>
  );
}
