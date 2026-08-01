type SkillGroup = {
  title: string;
  fileName: string;
  color: string;
  skills: string[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    fileName: "backend.ts",
    color: "#f89820",
    skills: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JPA / Hibernate",
      "Maven",
    ],
  },
  {
    title: "Frontend",
    fileName: "frontend.tsx",
    color: "#61dafb",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
    ],
  },
  {
    title: "Bases de données",
    fileName: "database.sql",
    color: "#00758f",
    skills: ["MySQL", "Oracle", "SQL", "Modélisation relationnelle"],
  },
  {
    title: "API & Sécurité",
    fileName: "security.config.ts",
    color: "#c586c0",
    skills: [
      "REST API",
      "JWT",
      "Authentification",
      "Gestion des rôles",
      "Sécurisation des endpoints",
    ],
  },
  {
    title: "Systèmes & Réseaux",
    fileName: "infrastructure.sh",
    color: "#4ec9b0",
    skills: [
      "Administration serveurs",
      "Configuration IP",
      "Réseaux informatiques",
      "Maintenance informatique",
      "Résolution des incidents",
    ],
  },
  {
    title: "Outils & Méthodes",
    fileName: "tools.json",
    color: "#dcdcaa",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "IntelliJ IDEA",
      "UML",
      "Automatisation iMacros",
    ],
  },
];

const mainTechnologies = [
  {
    name: "Java",
    type: "language",
  },
  {
    name: "Spring Boot",
    type: "framework",
  },
  {
    name: "React",
    type: "library",
  },
  {
    name: "TypeScript",
    type: "language",
  },
  {
    name: "MySQL",
    type: "database",
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen border-b border-[#303030] bg-[#1e1e1e]"
    >
        <div className="sticky top-0 z-40 bg-[#181818] shadow-md">

      {/* Tab dyal VS Code */}
      <div className="flex h-11 items-center border-b border-[#303030] bg-[#181818]">
        <div className="flex h-full items-center gap-2 border-r border-[#303030] bg-[#1e1e1e] px-5 font-mono text-sm text-slate-300">
          <span className="font-bold text-sky-400">TSX</span>
          <span>skills.tsx</span>
          <span className="ml-3 text-slate-500">×</span>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="flex h-9 items-center gap-2 border-b border-[#303030] px-5 font-mono text-xs text-slate-500">
        <span>src</span>
        <span>›</span>
        <span>sections</span>
        <span>›</span>
        <span className="text-slate-300">skills.tsx</span>
      </div>
      </div>

      {/* Contenu */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        {/* Titre */}
        <div className="mb-12">
          <p className="font-mono text-sm text-[#6a9955]">
            {"// Technologies et compétences techniques"}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Mes compétences
          </h2>

          <div className="mt-4 h-[2px] w-20 bg-[#007acc]" />
        </div>

        {/* Technologies principales */}
        <div className="mb-10 overflow-hidden border border-[#3c3c3c] bg-[#181818]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#3c3c3c] bg-[#252526] px-4 py-3">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="font-bold text-yellow-400">JS</span>

              <span className="text-slate-400">
                main-technologies.js
              </span>
            </div>

            <span className="font-mono text-xs text-slate-600">
              JavaScript
            </span>
          </div>

          {/* Editor */}
          <div className="flex overflow-x-auto py-6 pr-6 font-mono text-sm leading-8">
            {/* Numéros */}
            <div className="select-none border-r border-[#303030] px-4 text-right text-slate-600">
              {Array.from({ length: 9 }, (_, index) => (
                <div key={index}>{index + 1}</div>
              ))}
            </div>

            {/* Code */}
            <div className="min-w-[600px] pl-5">
              <p>
                <span className="text-[#569cd6]">const</span>{" "}
                <span className="text-[#4fc1ff]">mainStack</span>{" "}
                <span className="text-[#d4d4d4]">= [</span>
              </p>

              {mainTechnologies.map((technology) => (
                <p key={technology.name} className="pl-5">
                  <span className="text-[#d4d4d4]">{"{"}</span>{" "}
                  <span className="text-[#9cdcfe]">name</span>
                  <span className="text-[#d4d4d4]">: </span>
                  <span className="text-[#ce9178]">
                    "{technology.name}"
                  </span>
                  <span className="text-[#d4d4d4]">, </span>
                  <span className="text-[#9cdcfe]">type</span>
                  <span className="text-[#d4d4d4]">: </span>
                  <span className="text-[#ce9178]">
                    "{technology.type}"
                  </span>{" "}
                  <span className="text-[#d4d4d4]">{"},"}</span>
                </p>
              ))}

              <p>
                <span className="text-[#d4d4d4]">];</span>
              </p>

              <p className="text-[#6a9955]">
                {"// Stack utilisée pour créer des applications Full Stack"}
              </p>
            </div>
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between bg-[#007acc] px-4 py-1.5 font-mono text-[11px] text-white">
            <span>main*</span>
            <span>Ln 9, Col 1</span>
            <span>JavaScript</span>
          </div>
        </div>

        {/* Groupes de compétences */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="group overflow-hidden border border-[#3c3c3c] bg-[#181818] transition duration-300 hover:-translate-y-1 hover:border-[#007acc] hover:shadow-xl"
            >
              {/* File header */}
              <div className="flex items-center justify-between border-b border-[#3c3c3c] bg-[#252526] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span
                    className="font-bold"
                    style={{ color: group.color }}
                  >
                    {group.fileName.endsWith(".tsx")
                      ? "TSX"
                      : group.fileName.endsWith(".ts")
                        ? "TS"
                        : group.fileName.endsWith(".sql")
                          ? "SQL"
                          : group.fileName.endsWith(".sh")
                            ? "SH"
                            : "JSON"}
                  </span>

                  <span className="text-slate-400">
                    {group.fileName}
                  </span>
                </div>

                <span className="text-xs text-slate-600">×</span>
              </div>

              {/* Folder title */}
              <div className="border-b border-[#303030] px-5 py-4">
                <p className="font-mono text-xs text-[#6a9955]">
                  {"// "}
                  {group.title}
                </p>

                <h3 className="mt-1 text-lg font-semibold text-slate-100">
                  {group.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-2 p-5">
                {group.skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 border border-transparent px-2 py-2 font-mono text-sm transition hover:border-[#3c3c3c] hover:bg-[#252526]"
                  >
                    <span className="w-5 select-none text-right text-xs text-slate-600">
                      {index + 1}
                    </span>

                    <span style={{ color: group.color }}>›</span>

                    <span className="text-slate-300">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom status */}
              <div className="flex items-center justify-between border-t border-[#303030] bg-[#202020] px-4 py-2 font-mono text-[10px] text-slate-500">
                <span>{group.skills.length} skills</span>
                <span>UTF-8</span>
              </div>
            </article>
          ))}
        </div>

        {/* Terminal */}
        <div className="mt-10 overflow-hidden border border-[#3c3c3c] bg-[#181818]">
          <div className="flex items-center gap-6 border-b border-[#3c3c3c] bg-[#252526] px-4 py-3 font-mono text-xs">
            <span className="border-b border-white pb-2 text-white">
              TERMINAL
            </span>

            <span className="pb-2 text-slate-500">
              OUTPUT
            </span>

            <span className="pb-2 text-slate-500">
              PROBLEMS
            </span>
          </div>

          <div className="space-y-2 p-5 font-mono text-sm">
            <p>
              <span className="text-emerald-400">
                hamza@portfolio
              </span>

              <span className="text-slate-400">:</span>

              <span className="text-sky-400">~/skills</span>

              <span className="text-slate-300">$ npm run expertise</span>
            </p>

            <p className="text-slate-500">
              Analyse des compétences techniques...
            </p>

            <p className="text-emerald-400">
              ✓ Backend skills loaded successfully
            </p>

            <p className="text-emerald-400">
              ✓ Frontend skills loaded successfully
            </p>

            <p className="text-emerald-400">
              ✓ Database and security skills loaded successfully
            </p>

            <p>
              <span className="text-slate-400">
                Status:
              </span>{" "}

              <span className="text-yellow-300">
                Toujours en apprentissage
              </span>

              <span className="animate-pulse text-white"> |</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;