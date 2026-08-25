import { Download, Mail, MapPin, Terminal } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import Reveal from "../components/Reveal";
import { personalInfo } from "../data/portfolio";
import profileImage from "../assets/images/profile.jpg";
import cvFile from "../assets/CV.pdf";

const Hero = () => {
  const technologies = [
    "Java",
    "Spring Boot",
    "React",
    "TypeScript",
    "MySQL",
  ];

  return (
    <div className="min-h-full bg-[#1e1e1e]">
      
      

      {/* Main content */}
      <div className="mx-auto grid min-h-full max-w-7xl items-center gap-10 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:px-12 lg:py-16">
        {/* Left content */}
        <Reveal direction="left">
          <div>
            {/* Terminal command */}
            <div className="mb-8 flex items-center gap-2 font-mono text-sm">
              <Terminal size={18} className="text-emerald-400" />

              <span className="text-slate-500">
                hamza@portfolio:~$
              </span>

              <span className="text-slate-300">whoami</span>

              <span className="animate-pulse text-emerald-400">
                █
              </span>
            </div>

            {/* Developer object */}
            <div className="font-mono text-sm">
              <p className="transition hover:bg-[#2a2d2e]">
                <span className="text-purple-400">const</span>{" "}
                <span className="text-sky-300">developer</span>{" "}
                <span className="text-white">=</span>{" "}
                <span className="text-yellow-300">{"{"}</span>
              </p>

              <div className="ml-2 mt-3 border-l border-[#3c3c3c] pl-5">
                <p className="py-1 transition hover:bg-[#2a2d2e]">
                  <span className="text-sky-300">name:</span>{" "}
                  <span className="text-orange-300">
                    "{personalInfo.name}"
                  </span>
                  ,
                </p>

                <p className="py-1 transition hover:bg-[#2a2d2e]">
                  <span className="text-sky-300">role:</span>{" "}
                  <span className="text-orange-300">
                    "Développeur Full Stack"
                  </span>
                  ,
                </p>

                <p className="py-1 transition hover:bg-[#2a2d2e]">
                  <span className="text-sky-300">location:</span>{" "}
                  <span className="text-orange-300">
                    "{personalInfo.location}"
                  </span>
                  ,
                </p>

                <p className="py-1 transition hover:bg-[#2a2d2e]">
                  <span className="text-sky-300">available:</span>{" "}
                  <span className="text-blue-400">true</span>,
                </p>
              </div>

              <p className="mt-3 text-yellow-300">{"};"}</p>
            </div>

            {/* Description editor */}
            <div className="portfolio-card mt-7 max-w-2xl overflow-hidden border border-[#3c3c3c] bg-[#181818] font-mono">
              {/* File header */}
              <div className="flex items-center justify-between border-b border-[#3c3c3c] bg-[#252526] px-4 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-yellow-400">
                    JS
                  </span>

                  <span className="text-xs text-slate-400">
                    about-me.js
                  </span>
                </div>

                <span className="text-xs text-slate-600">×</span>
              </div>

              {/* Code content */}
              <div className="flex px-4 py-4">
                {/* Line numbers */}
                <div className="mr-4 select-none border-r border-[#303030] pr-3 text-right text-xs leading-7 text-slate-600">
                  <div>1</div>
                  <div>2</div>
                  <div>3</div>
                  <div>4</div>
                </div>

                {/* Description */}
                <div className="min-w-0 text-sm leading-7">
                  <p>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-sky-300">aboutMe</span>{" "}
                    <span className="text-white">=</span>{" "}
                    <span className="text-yellow-300">"</span>
                  </p>

                  <p className="break-words pl-4 text-[#ce9178]">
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
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="cursor-default border border-[#3c3c3c] bg-[#252526] px-3 py-1.5 font-mono text-xs text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-sky-500 hover:text-sky-400 hover:shadow-[0_5px_15px_rgba(0,122,204,0.12)]"
                >
                  {technology}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="portfolio-button bg-[#007acc] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1689d4]"
              >
                Voir mes projets
              </a>

              <a
                href="#contact"
                className="portfolio-button flex items-center gap-2 border border-[#4c4c4c] bg-[#252526] px-5 py-3 text-sm font-semibold text-slate-200 hover:border-sky-500"
              >
                <Mail size={17} />
                Me contacter
              </a>

              <a
                href={cvFile}
                download="CV_Hamza_Lagzouli.pdf"
                className="portfolio-button flex items-center gap-2 border border-[#4c4c4c] px-5 py-3 text-sm font-semibold text-slate-300 hover:border-emerald-500 hover:text-emerald-400"
              >
                <Download size={17} />
                Télécharger CV
              </a>
            </div>

            {/* Social links */}
            <div className="mt-8 flex flex-wrap items-center gap-5 text-slate-500">
             <a
  href="https://github.com/lagzouli-hamza"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Profil GitHub de Hamza Lagzouli"
  title="GitHub"
  className="portfolio-button flex h-10 w-10 items-center justify-center rounded border border-[#4c4c4c] bg-[#252526] text-xl text-slate-300 hover:border-white hover:bg-[#303030] hover:text-white"
>
  <FaGithub />
</a>

<a
  href="https://www.linkedin.com/in/hamza-lagzouli/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Profil LinkedIn de Hamza Lagzouli"
  title="LinkedIn"
  className="portfolio-button flex h-10 w-10 items-center justify-center rounded border border-[#4c4c4c] bg-[#252526] text-xl text-slate-300 hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white"
>
  <FaLinkedinIn />
</a>

              <span className="flex items-center gap-2 text-sm">
                <MapPin size={17} />
                {personalInfo.location}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Right content */}
        <Reveal
          direction="right"
          delay={150}
          className="flex justify-center lg:justify-end"
        >
          <div className="portfolio-card group w-full max-w-sm overflow-hidden border border-[#3c3c3c] bg-[#181818] shadow-2xl">
            {/* Photo header */}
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

            {/* Photo */}
            <div className="relative overflow-hidden p-4">
              <img
                src={profileImage}
                alt={personalInfo.name}
                className="h-[300px] w-full object-cover object-[center_8%] transition duration-700 sm:h-[400px] group-hover:scale-[1.03]"
              />

              {/* Availability */}
              <div className="absolute bottom-8 left-8 right-8 border border-emerald-500/30 bg-[#181818]/90 p-3 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />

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
        </Reveal>
      </div>
    </div>
  );
};

export default Hero;