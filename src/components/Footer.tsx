import { ArrowUp, Mail, MapPin, Terminal } from "lucide-react";
import { personalInfo } from "../data/portfolio";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-[#303030] bg-[#181818] text-slate-400">
      {/* Terminal header */}
      <div className="flex items-center justify-between border-b border-[#303030] bg-[#252526] px-5 py-3">
        <div className="flex items-center gap-2 font-mono text-xs">
          <Terminal size={15} className="text-emerald-400" />

          <span className="text-white">TERMINAL</span>

          <span className="text-slate-600">footer.sh</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2 border border-[#3c3c3c] bg-[#181818] px-3 py-2 font-mono text-xs text-slate-400 transition duration-200 hover:-translate-y-0.5 hover:border-[#007acc] hover:text-white hover:shadow-[0_0_20px_rgba(0,122,204,0.18)]"
        >
          <ArrowUp size={14} />
          Retour en haut
        </button>
      </div>

      {/* Footer content */}
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3 lg:px-12">
        {/* Profile */}
        <div>
          <p className="font-mono text-xs text-[#6a9955]">
            {"// Développeur"}
          </p>

          <h2 className="mt-3 text-xl font-bold text-white">
            {personalInfo.name}
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-400">
            Développeur Full Stack spécialisé en Java, Spring Boot, React,
            TypeScript et MySQL.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="font-mono text-xs text-[#6a9955]">
            {"// Navigation"}
          </p>

          <nav className="mt-4 grid grid-cols-2 gap-3 font-mono text-sm">
            <a
              href="#about"
              className="transition hover:text-sky-400"
            >
              about.tsx
            </a>

            <a
              href="#skills"
              className="transition hover:text-sky-400"
            >
              skills.tsx
            </a>

            <a
              href="#projects"
              className="transition hover:text-sky-400"
            >
              projects.tsx
            </a>

            <a
              href="#experience"
              className="transition hover:text-sky-400"
            >
              experience.tsx
            </a>

            <a
              href="#education"
              className="transition hover:text-sky-400"
            >
              education.tsx
            </a>

            <a
              href="#contact"
              className="transition hover:text-sky-400"
            >
              contact.tsx
            </a>
          </nav>
        </div>

        {/* Contact */}
        <div>
          <p className="font-mono text-xs text-[#6a9955]">
            {"// Contact"}
          </p>

          <div className="mt-4 space-y-4 font-mono text-sm">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-start gap-3 transition hover:text-sky-400"
            >
              <Mail size={16} className="mt-0.5 shrink-0" />
              <span className="break-all">{personalInfo.email}</span>
            </a>

            <p className="flex items-center gap-3">
              <MapPin size={16} className="shrink-0" />
              <span>{personalInfo.location}</span>
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/TON-USERNAME"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center border border-[#3c3c3c] bg-[#252526] text-xs font-bold text-slate-300 transition hover:border-[#007acc] hover:text-white"
                aria-label="GitHub"
              >
                GH
              </a>

              <a
                href="https://www.linkedin.com/in/TON-PROFIL"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center border border-[#3c3c3c] bg-[#252526] text-xs font-bold text-slate-300 transition hover:border-[#007acc] hover:text-white"
                aria-label="LinkedIn"
              >
                in
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal output */}
      <div className="border-t border-[#303030] bg-[#141414] px-6 py-5 font-mono text-xs lg:px-12">
        <div className="mx-auto max-w-7xl space-y-2">
          <p>
            <span className="text-emerald-400">hamza@portfolio</span>
            <span className="text-slate-500">:</span>
            <span className="text-sky-400">~/footer</span>
            <span className="text-slate-300">$ echo "Merci pour votre visite"</span>
          </p>

          <p className="text-emerald-400">
            ✓ Portfolio chargé avec succès
          </p>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-[#303030] bg-[#252526] px-6 py-3">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 font-mono text-[11px] text-slate-500 sm:flex-row">
          <p>
            © {currentYear} Hamza Lagzouli. Tous droits réservés.
          </p>

          <p>
            Développé avec{" "}
            <span className="text-[#569cd6]">React</span>
            {" + "}
            <span className="text-[#4fc1ff]">TypeScript</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;