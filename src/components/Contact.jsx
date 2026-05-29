export default function Contact() {
  return (
    <section id="contact" className="section-container">
      <div className="glass-panel hero-glow rounded-3xl card-padding text-center">
        <p className="section-label">Contact</p>

        <h2 className="section-title max-w-3xl mx-auto">
          Interested in working together?
        </h2>

        <p className="section-description mx-auto">
          I’m currently open to entry-level software development, web
          development, IT support, and internship opportunities.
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
            href="https://www.linkedin.com/in/daniel-rojas-088897216"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            LinkedIn
          </a>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
          Built with React, Tailwind CSS, and a product-focused mindset.
        </div>
      </div>
    </section>
  );
}
