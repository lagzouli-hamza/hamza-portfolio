import { personalInfo } from "../data/portfolio";

const About = () => {
  const informations = [
    {
      label: "Expérience",
      value: "3+ ans",
    },
    {
      label: "Localisation",
      value: "Tanger, Maroc",
    },
    {
      label: "Formation",
      value: "Licence Génie Informatique",
    },
    {
      label: "Spécialité",
      value: "Développement Full Stack",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen border-b border-[#303030] bg-[#1e1e1e]"
    >
        <div className="sticky top-0 z-40 bg-[#181818] shadow-md">

      {/* Tab dyal VS Code */}
      <div className="flex h-11 items-center border-b border-[#303030] bg-[#181818]">
        <div className="flex h-full items-center gap-2 border-r border-[#303030] bg-[#1e1e1e] px-5 font-mono text-sm text-slate-300">
          <span className="font-bold text-sky-400">TSX</span>
          <span>about.tsx</span>
          <span className="ml-3 text-slate-500">×</span>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="flex h-9 items-center gap-2 border-b border-[#303030] px-5 font-mono text-xs text-slate-500">
        <span>src</span>
        <span>›</span>
        <span>sections</span>
        <span>›</span>
        <span className="text-slate-300">about.tsx</span>
      </div>
</div>
      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        {/* Section title */}
        <div className="mb-12">
          <p className="font-mono text-sm text-[#6a9955]">
            {"// Découvrez mon parcours"}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            À propos de moi
          </h2>

          <div className="mt-4 h-[2px] w-20 bg-[#007acc]" />
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Editor code */}
          <div className="overflow-hidden border border-[#3c3c3c] bg-[#181818] shadow-xl">
            {/* File header */}
            <div className="flex items-center justify-between border-b border-[#3c3c3c] bg-[#252526] px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="font-bold text-sky-400">TS</span>
                <span className="text-slate-400">developer-profile.ts</span>
              </div>

              <span className="font-mono text-xs text-slate-600">
                UTF-8
              </span>
            </div>

            {/* Code content */}
            <div className="flex overflow-x-auto py-6 pr-6 font-mono text-sm leading-8">
              {/* Line numbers */}
              <div className="select-none border-r border-[#303030] px-4 text-right text-slate-600">
                {Array.from({ length: 16 }, (_, index) => (
                  <div key={index}>{index + 1}</div>
                ))}
              </div>

              {/* Code */}
              <div className="min-w-[570px] pl-5">
               
                

                <p>
                  <span className="text-[#569cd6]">const</span>{" "}
                  <span className="text-[#4fc1ff]">developer</span>
                  <span className="text-[#d4d4d4]">: </span>
                  <span className="text-[#4ec9b0]">Developer</span>{" "}
                  <span className="text-[#d4d4d4]">= {"{"}</span>
                </p>

                <p className="pl-5">
                  <span className="text-[#9cdcfe]">name</span>
                  <span className="text-[#d4d4d4]">: </span>
                  <span className="text-[#ce9178]">
                    "{personalInfo.name}"
                  </span>
                  <span className="text-[#d4d4d4]">,</span>
                </p>

                <p className="pl-5">
                  <span className="text-[#9cdcfe]">role</span>
                  <span className="text-[#d4d4d4]">: </span>
                  <span className="text-[#ce9178]">
                    "Développeur Full Stack"
                  </span>
                  <span className="text-[#d4d4d4]">,</span>
                </p>

                <p className="pl-5">
                  <span className="text-[#9cdcfe]">location</span>
                  <span className="text-[#d4d4d4]">: </span>
                  <span className="text-[#ce9178]">
                    "{personalInfo.location}"
                  </span>
                  <span className="text-[#d4d4d4]">,</span>
                </p>

                <p>
                  <span className="text-[#d4d4d4]">{"};"}</span>
                </p>

                <br />

                <p className="text-[#6a9955]">{"/**"}</p>

                <p className="max-w-2xl whitespace-normal pl-5 text-[#6a9955]">
                  {"* "}
                  {personalInfo.description}
                </p>

                <p className="max-w-2xl whitespace-normal pl-5 text-[#6a9955]">
                  {"* "}
                  Je conçois également des outils d’automatisation et des
                  applications internes afin de simplifier les tâches
                  quotidiennes et améliorer la productivité.
                </p>

                <p className="text-[#6a9955]">{"*/"}</p>
              </div>
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between bg-[#007acc] px-4 py-1.5 font-mono text-[11px] text-white">
              <span>main*</span>
              <span>Ln 16, Col 1</span>
              <span>TypeScript</span>
            </div>
          </div>

          {/* Informations cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {informations.map((information, index) => (
              <div
                key={information.label}
                className="group border border-[#3c3c3c] bg-[#252526] p-5 transition duration-300 hover:border-[#007acc] hover:bg-[#292929]"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-sm text-[#569cd6]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                      {information.label}
                    </p>

                    <p className="mt-2 font-medium leading-6 text-slate-200 transition group-hover:text-white">
                      {information.value}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Objectif */}
            <div className="border border-[#3c3c3c] bg-[#181818] p-5">
              <p className="font-mono text-xs text-[#6a9955]">
                {"// Mon objectif"}
              </p>

              <p className="mt-3 leading-7 text-slate-400">
                Créer des applications fiables, modernes et faciles à utiliser,
                tout en développant mes compétences dans des projets Full Stack
                professionnels.
              </p>

              <div className="mt-5 flex items-center gap-2 font-mono text-xs text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Disponible pour de nouvelles opportunités
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;