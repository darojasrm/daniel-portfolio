import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section-container">
      <Reveal className="glass-panel hero-glow rounded-3xl card-padding text-center">
        <p className="section-label">Contact</p>

        <h2 className="section-title max-w-3xl mx-auto">
          Looking for a junior developer?
        </h2>

        <p className="section-description mx-auto">
          I’m based in Toronto and open to junior software developer roles.
          Email is the fastest way to reach me.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="mailto:darojasrm@gmail.com" className="primary-button">
            Email Me
          </a>

          <a
            href="https://github.com/darojasrm"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            View GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/daniel-rojas-developer"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            LinkedIn
          </a>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
          Built with React, Vite and Tailwind CSS ·{" "}
          <a
            href="https://github.com/darojasrm/daniel-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white"
          >
            Source on GitHub
          </a>
        </div>
      </Reveal>
    </section>
  );
}
