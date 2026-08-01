import { Download, Mail, MapPin, Terminal } from "lucide-react";

import { personalInfo } from "../data/portfolio";
import profileImage from "../assets/images/profile.jpg";
import cvFile from "../assets/CV.pdf";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen border-b border-[#303030] bg-[#1e1e1e]"
    >
        <div className="sticky top-0 z-40 bg-[#181818] shadow-md">

      {/* Tab dyal VS Code */}
      <div className="flex h-11 items-center border-b border-[#303030] bg-[#181818]">
        <div className="flex h-full items-center gap-2 border-r border-[#303030] bg-[#1e1e1e] px-5 text-sm text-slate-300">
          <span className="font-bold text-sky-400">TSX</span>
          <span>home.tsx</span>
          <span className="ml-3 text-slate-500">×</span>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="flex h-9 items-center gap-2 border-b border-[#303030] px-5 font-mono text-xs text-slate-500">
        <span>src</span>
        <span>›</span>
        <span>sections</span>
        <span>›</span>
        <span className="text-slate-300">home.tsx</span>
      </div>
</div>
      {/* Contenu principal */}
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:px-12">
        {/* Texte */}
        <div>
          {/* Terminal */}
          <div className="mb-8 flex items-center gap-2 font-mono text-sm">
            <Terminal size={18} className="text-emerald-400" />

            <span className="text-slate-500">hamza@portfolio:~$</span>

            <span className="text-slate-300">whoami</span>
          </div>

          {/* Code style */}
          <div className="font-mono text-sm">
            <p>
              <span className="text-purple-400">const</span>{" "}
              <span className="text-sky-300">developer</span>{" "}
              <span className="text-white">=</span>{" "}
              <span className="text-yellow-300">{"{"}</span>
            </p>

            <div className="ml-2 mt-3 border-l border-[#3c3c3c] pl-5">
              <p>
                <span className="text-sky-300">name:</span>{" "}
                <span className="text-orange-300">"{personalInfo.name}"</span>,
              </p>

              <p className="mt-2">
                <span className="text-sky-300">role:</span>{" "}
                <span className="text-orange-300">
                  "Développeur Full Stack"
                </span>
                ,
              </p>

              <p className="mt-2">
                <span className="text-sky-300">location:</span>{" "}
                <span className="text-orange-300">
                  "{personalInfo.location}"
                </span>
                ,
              </p>

              <p className="mt-2">
                <span className="text-sky-300">available:</span>{" "}
                <span className="text-blue-400">true</span>,
              </p>
            </div>

            <p className="mt-3 text-yellow-300">{"};"}</p>
          </div>

          

          {/* Description */}
          <div className="mt-7 max-w-2xl overflow-hidden border border-[#3c3c3c] bg-[#181818] font-mono">
            {/* Header dyal fichier */}
            <div className="flex items-center justify-between border-b border-[#3c3c3c] bg-[#252526] px-4 py-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-yellow-400">JS</span>

                <span className="text-xs text-slate-400">about-me.js</span>
              </div>

              <span className="text-xs text-slate-600">×</span>
            </div>

            {/* Description style code */}
            <div className="flex px-4 py-4">
              {/* Line numbers */}
              <div className="mr-4 select-none border-r border-[#303030] pr-3 text-right text-xs leading-7 text-slate-600">
                <div>1</div>
                <div>2</div>
                <div>3</div>
                <div>4</div>
              </div>

              {/* Content */}
              <div className="text-sm leading-7">
                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-sky-300">aboutMe</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-yellow-300">"</span>
                </p>

                <p className="pl-4 text-[#ce9178]">
                  {personalInfo.description}
                </p>

                <p>
                  <span className="text-yellow-300">"</span>
                  <span className="text-white">;</span>
                </p>
              </div>
            </div>
          </div>

          {/* Technologies */}
          <div className="mt-7 flex flex-wrap gap-2">
            {["Java", "Spring Boot", "React", "TypeScript", "MySQL"].map(
              (technology) => (
                <span
                  key={technology}
                  className="border border-[#3c3c3c] bg-[#252526] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-sky-500 hover:text-sky-400"
                >
                  {technology}
                </span>
              ),
            )}
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-[#007acc] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1689d4]"
            >
              Voir mes projets
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 border border-[#4c4c4c] bg-[#252526] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-500"
            >
              <Mail size={17} />
              Me contacter
            </a>

            <a
              href={cvFile}
              download="CV_Hamza_Lagzouli.pdf"
              className="flex items-center gap-2 border border-[#4c4c4c] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-emerald-500 hover:text-emerald-400"
            >
              <Download size={17} />
              Télécharger CV
            </a>
          </div>

          {/* Réseaux */}
          <div className="mt-8 flex flex-wrap items-center gap-5 text-slate-500">
            <a
              href="https://github.com/TON-USERNAME"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded border border-[#4c4c4c] bg-[#252526] font-mono text-xs font-bold text-slate-300 transition hover:border-white hover:text-white"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/TON-PROFIL"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-6 w-6 items-center justify-center rounded-sm bg-slate-500 text-xs font-bold text-[#1e1e1e] transition hover:bg-[#0a66c2] hover:text-white"
            >
              in
            </a>

            <span className="flex items-center gap-2 text-sm">
              <MapPin size={17} />
              {personalInfo.location}
            </span>
          </div>
        </div>

        {/* Photo */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-sm overflow-hidden border border-[#3c3c3c] bg-[#181818] shadow-2xl">
            {/* Header photo */}
            <div className="flex h-10 items-center justify-between border-b border-[#3c3c3c] bg-[#252526] px-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
              </div>

              <span className="font-mono text-xs text-slate-500">
                profile.preview
              </span>
            </div>

            {/* Image */}
            <div className="relative p-4">
              <img
                src={profileImage}
                alt={personalInfo.name}
                className="h-[400px] w-full object-cover object-[center_8%]"
              />

              <div className="absolute bottom-8 left-8 right-8 border border-emerald-500/30 bg-[#181818]/90 p-3 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

                  <span className="font-mono text-xs text-emerald-400">
                    Disponible pour de nouvelles opportunités
                  </span>
                </div>
              </div>
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between bg-[#007acc] px-4 py-1.5 font-mono text-[11px] text-white">
              <span>main*</span>
              <span>UTF-8</span>
              <span>TypeScript React</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
