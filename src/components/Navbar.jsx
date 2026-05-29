export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2.5 group">
          <img
            src="/src/assets/d-transparent-logo-icon.png"
            alt="Daniel Rojas logo"
            className="h-20 w-20 rounded-lg transition duration-300 group-hover:scale-105"
          />

          <span className="text-lg font-bold tracking-tight">
            Daniel<span className="text-cyan-400">.</span>
          </span>
        </a>

        <div className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a href="#projects" className="hover:text-white">
            Projects
          </a>
          <a href="#skills" className="hover:text-white">
            Skills
          </a>
          <a href="#about" className="hover:text-white">
            About
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </div>
        <div className="hidden md:flex gap-4 text-sm text-slate-300">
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
        </div>
      </div>
    </nav>
  );
}
