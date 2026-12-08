import Reveal from "./Reveal";

const quickFacts = [
  { label: "Based in", value: "Toronto, ON" },
  { label: "Current role", value: "Full-Stack Developer, Grupo LyN" },
  { label: "Education", value: "Computer Programming diploma, Seneca College (2025)" },
  { label: "Languages", value: "English (professional), Spanish (native)" },
];

const workingHabits = [
  {
    title: "Start from the problem",
    description:
      "Loonly’s features came from one question: what does a freelancer need ready at tax time?",
  },
  {
    title: "Small, reviewable changes",
    description:
      "One branch and one pull request per change, and every database migration ships with a rollback script.",
  },
  {
    title: "Handle the edge cases",
    description:
      "Like keeping dates as plain YYYY-MM-DD end to end, so time zones never shift an expense to the wrong day.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-container">
      <Reveal className="section-header">
        <p className="section-label">About</p>

        <h2 className="section-title">
          I like software that solves one specific problem well.
        </h2>

        <p className="section-description">
          I pick projects with a real user and a real constraint, then take
          them all the way to a live product.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="glass-panel glow-on-hover rounded-3xl card-padding">
          <p className="mini-label">My story so far</p>

          <div className="mt-6 space-y-5 body-muted">
            <p>
              I studied Systems and Computing Engineering at Universidad de
              Caldas in Colombia, then earned a Computer Programming diploma
              from Seneca College in Toronto in 2025.
            </p>

            <p>
              Today I’m a full-stack developer at Grupo LyN, working remotely
              with a team in Spain. Each feature starts as a written spec, goes
              through its own branch and pull request, and is checked by tests
              and CI before it reaches main.
            </p>

            <p>
              Loonly, my own project, started from a specific problem:
              freelancers in Canada mix business and personal money, and tax
              season turns into guesswork. That problem drove every decision,
              from how an expense can be partly business to what the yearly
              T2125 summary needs.
            </p>
          </div>
        </Reveal>

        <Reveal className="grid gap-6" delay={0.1}>
          <div className="glass-panel-soft rounded-3xl card-padding">
            <p className="mini-label">Quick facts</p>

            <dl className="mt-5 grid gap-3">
              {quickFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs uppercase tracking-wider text-slate-500">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-sm text-slate-100">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="glass-panel-soft rounded-3xl card-padding">
            <p className="mini-label">How I work</p>

            <div className="mt-5 grid gap-4">
              {workingHabits.map((item) => (
                <div key={item.title}>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
