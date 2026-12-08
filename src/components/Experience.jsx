import Reveal from "./Reveal";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section-container">
      <Reveal className="section-header">
        <p className="section-label">Experience</p>

        <h2 className="section-title">Building production software on a team</h2>

        <p className="section-description">
          The code is private, so here is what I built and how it was checked.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6">
        {experience.map((job) => (
          <Reveal key={job.company}>
            <article className="glass-panel glow-on-hover rounded-3xl card-padding">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold">{job.role}</h3>
                  <p className="mt-1 text-cyan-300">
                    {job.company}
                    <span className="text-slate-400"> · {job.companyNote}</span>
                  </p>
                </div>

                <div className="text-sm text-slate-400 sm:text-right">
                  <p>{job.period}</p>
                  <p>{job.location}</p>
                </div>
              </div>

              <p className="mt-6 body-muted">{job.summary}</p>

              <ul className="feature-list mt-6">
                {job.highlights.map((item) => (
                  <li key={item} className="feature-item">
                    <span className="feature-dot" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {job.stack.map((item) => (
                  <span key={item} className="tech-tag">
                    {item}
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
