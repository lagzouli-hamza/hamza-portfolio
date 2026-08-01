type EducationItem = {
  diploma: string;
  school: string;
  period: string;
  location: string;
  level: string;
  description: string;
  subjects: string[];
  completed: boolean;
};

const educationItems: EducationItem[] = [
  {
    diploma: "Licence en Génie Informatique",
    school: "HIGH-TECH – École des Hautes Études en Ingénierie et Technologie",
    period: "10/2025 – 07/2026",
    location: "Rabat, Maroc",
    level: "Bac +3",
    description:
      "Formation spécialisée en développement informatique, conception d’applications, bases de données, réseaux, sécurité et gestion de projets informatiques.",
    subjects: [
      "Développement Full Stack",
      "Java et Spring Boot",
      "React.js",
      "Bases de données",
      "Réseaux informatiques",
      "Cybersécurité",
      "UML et conception",
      "Gestion de projet",
    ],
    completed: true,
  },
  {
    diploma: "Technicien Spécialisé en Développement Informatique",
    school: "Institut Spécialisé de Technologie Appliquée",
    period: "2020 – 2022",
    location: "Khémisset, Maroc",
    level: "Bac +2",
    description:
      "Formation technique consacrée à la programmation, au développement d’applications, aux bases de données et à l’analyse des systèmes informatiques.",
    subjects: [
      "Algorithmique",
      "Programmation orientée objet",
      "Développement web",
      "Bases de données SQL",
      "Analyse et conception",
      "JavaScript",
      "Gestion des projets",
    ],
    completed: true,
  },
  {
    diploma: "Baccalauréat Sciences Physiques",
    school: "Lycée Abd Elkarim El Khattabi",
    period: "2018 – 2019",
    location: "Tiflet, Maroc",
    level: "Baccalauréat",
    description:
      "Formation scientifique développant les capacités d’analyse, de raisonnement logique et de résolution de problèmes.",
    subjects: [
      "Mathématiques",
      "Physique",
      "Chimie",
      "Sciences",
      "Résolution de problèmes",
    ],
    completed: true,
  },
];

const certifications = [
  "CCNA R&S Introduction to Networks",
  "CCNAv7 Switching, Routing and Wireless Essentials",
  "Programming Essentials in C",
  "Programming Essentials in Python",
  "JavaScript Essentials 1",
  "IT Essentials PC Hardware and Software",
  "Microsoft Word 2016",
  "Microsoft Excel 2016",
];

const Education = () => {
  return (
    <section
      id="education"
      className="min-h-screen border-b border-[#303030] bg-[#1e1e1e]"
    >
        <div className="sticky top-0 z-40 bg-[#181818] shadow-md">

      {/* Tab VS Code */}
      <div className="flex h-11 items-center border-b border-[#303030] bg-[#181818]">
        <div className="flex h-full items-center gap-2 border-r border-[#303030] bg-[#1e1e1e] px-5 font-mono text-sm text-slate-300">
          <span className="font-bold text-sky-400">TSX</span>
          <span>education.tsx</span>
          <span className="ml-3 text-slate-500">×</span>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="flex h-9 items-center gap-2 border-b border-[#303030] px-5 font-mono text-xs text-slate-500">
        <span>src</span>
        <span>›</span>
        <span>sections</span>
        <span>›</span>
        <span className="text-slate-300">education.tsx</span>
      </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        {/* Title */}
        <div className="mb-12">
          <p className="font-mono text-sm text-[#6a9955]">
            {"// Formation académique et certifications"}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Formation
          </h2>

          <div className="mt-4 h-[2px] w-20 bg-[#007acc]" />
        </div>

        {/* Main editor */}
        <div className="overflow-hidden border border-[#3c3c3c] bg-[#181818] shadow-xl">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3c3c3c] bg-[#252526] px-4 py-3">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="font-bold text-sky-400">TS</span>
              <span className="text-slate-300">academic-path.ts</span>
            </div>

            <span className="font-mono text-xs text-slate-600">
              {educationItems.length} diplômes
            </span>
          </div>

          {/* Introduction code */}
          <div className="border-b border-[#303030] px-5 py-5 font-mono text-sm leading-8">
            <p>
              <span className="text-[#c586c0]">interface</span>{" "}
              <span className="text-[#4ec9b0]">Education</span>{" "}
              <span className="text-[#d4d4d4]">{"{"}</span>
            </p>

            <p className="pl-5">
              <span className="text-[#9cdcfe]">diploma</span>
              <span className="text-white">: </span>
              <span className="text-[#4ec9b0]">string</span>
              <span className="text-white">;</span>
            </p>

            <p className="pl-5">
              <span className="text-[#9cdcfe]">school</span>
              <span className="text-white">: </span>
              <span className="text-[#4ec9b0]">string</span>
              <span className="text-white">;</span>
            </p>

            <p className="pl-5">
              <span className="text-[#9cdcfe]">completed</span>
              <span className="text-white">: </span>
              <span className="text-[#4ec9b0]">boolean</span>
              <span className="text-white">;</span>
            </p>

            <p className="text-[#d4d4d4]">{"}"}</p>
          </div>

          {/* Education timeline */}
          <div className="p-5 sm:p-8">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute bottom-0 left-[11px] top-0 w-px bg-[#3c3c3c]" />

              <div className="space-y-10">
                {educationItems.map((education, educationIndex) => (
                  <article
                    key={`${education.diploma}-${education.period}`}
                    className="relative pl-10"
                  >
                    {/* Timeline point */}
                    <div className="absolute left-0 top-1.5 z-10 h-6 w-6 rounded-full border-4 border-[#1e1e1e] bg-[#007acc]" />

                    {/* Card */}
                    <div className="overflow-hidden border border-[#3c3c3c] bg-[#202020] transition duration-300 hover:border-[#007acc]">
                      {/* Header card */}
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#3c3c3c] bg-[#252526] px-5 py-4">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-xs">
                            <span className="text-[#569cd6]">
                              {String(educationIndex + 1).padStart(2, "0")}
                            </span>

                            <span className="text-slate-600">/</span>

                            <span className="text-[#ce9178]">
                              {education.period}
                            </span>
                          </div>

                          <h3 className="mt-3 text-xl font-bold leading-8 text-white sm:text-2xl">
                            {education.diploma}
                          </h3>

                          <p className="mt-2 font-medium leading-7 text-sky-400">
                            {education.school}
                          </p>
                        </div>

                        <div className="font-mono text-xs sm:text-right">
                          <p className="text-slate-400">
                            {education.location}
                          </p>

                          <p className="mt-2 text-yellow-300">
                            {education.level}
                          </p>
                        </div>
                      </div>

                      {/* Body */}
                      <div className="grid gap-8 p-5 lg:grid-cols-[1fr_0.55fr] lg:p-7">
                        {/* Description */}
                        <div>
                          <p className="font-mono text-sm">
                            <span className="text-[#569cd6]">const</span>{" "}
                            <span className="text-[#4fc1ff]">formation</span>{" "}
                            <span className="text-white">= {"{"}</span>
                          </p>

                          <div className="mt-4 border-l border-[#3c3c3c] pl-5">
                            <p className="font-mono text-sm leading-7">
                              <span className="text-[#9cdcfe]">
                                description
                              </span>

                              <span className="text-white">: </span>

                              <span className="text-[#ce9178]">"</span>

                              <span className="text-slate-300">
                                {education.description}
                              </span>

                              <span className="text-[#ce9178]">"</span>

                              <span className="text-white">,</span>
                            </p>

                            <p className="mt-4 font-mono text-sm">
                              <span className="text-[#9cdcfe]">subjects</span>
                              <span className="text-white">: [</span>
                            </p>

                            <div className="mt-2 space-y-2 pl-5 font-mono text-sm">
                              {education.subjects.map((subject) => (
                                <p key={subject}>
                                  <span className="text-[#ce9178]">
                                    "{subject}"
                                  </span>
                                  <span className="text-slate-500">,</span>
                                </p>
                              ))}
                            </div>

                            <p className="mt-2 font-mono text-sm text-white">
                              ],
                            </p>

                            <p className="mt-2 font-mono text-sm">
                              <span className="text-[#9cdcfe]">completed</span>
                              <span className="text-white">: </span>

                              <span className="text-[#569cd6]">
                                {education.completed ? "true" : "false"}
                              </span>

                              <span className="text-white">,</span>
                            </p>
                          </div>

                          <p className="mt-3 font-mono text-sm text-white">
                            {"};"}
                          </p>
                        </div>

                        {/* Details panel */}
                        <div className="border-t border-[#303030] pt-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                          <p className="font-mono text-xs text-[#6a9955]">
                            {"// Informations"}
                          </p>

                          <div className="mt-4 space-y-3">
                            <div className="border border-[#3c3c3c] bg-[#181818] p-4">
                              <p className="font-mono text-xs text-slate-500">
                                Période
                              </p>

                              <p className="mt-2 text-sm text-slate-200">
                                {education.period}
                              </p>
                            </div>

                            <div className="border border-[#3c3c3c] bg-[#181818] p-4">
                              <p className="font-mono text-xs text-slate-500">
                                Niveau
                              </p>

                              <p className="mt-2 text-sm text-slate-200">
                                {education.level}
                              </p>
                            </div>

                            <div className="border border-[#3c3c3c] bg-[#181818] p-4">
                              <p className="font-mono text-xs text-slate-500">
                                Statut
                              </p>

                              <div className="mt-2 flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

                                <span className="font-mono text-sm text-emerald-400">
                                  Diplôme obtenu
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#303030] bg-[#181818] px-5 py-2 font-mono text-[10px] text-slate-500">
                        <span>{education.subjects.length} matières</span>
                        <span>{education.level}</span>
                        <span>UTF-8</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Closing */}
          <div className="border-t border-[#303030] px-5 py-4 font-mono text-sm">
            <p>
              <span className="text-[#569cd6]">export default</span>{" "}
              <span className="text-[#4fc1ff]">educationItems</span>
              <span className="text-white">;</span>
            </p>

            <p className="mt-2 text-[#6a9955]">
              {"// Apprendre, développer et progresser continuellement"}
            </p>
          </div>

          {/* Status bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#007acc] px-4 py-1.5 font-mono text-[11px] text-white">
            <span>main*</span>
            <span>No problems detected</span>
            <span>TypeScript</span>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-10 overflow-hidden border border-[#3c3c3c] bg-[#181818]">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3c3c3c] bg-[#252526] px-4 py-3">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="font-bold text-yellow-400">JSON</span>
              <span className="text-slate-300">certifications.json</span>
            </div>

            <span className="font-mono text-xs text-slate-600">
              {certifications.length} certificats
            </span>
          </div>

          {/* Certifications content */}
          <div className="p-5 sm:p-7">
            <p className="font-mono text-sm text-white">{"{"}</p>

            <p className="pl-5 font-mono text-sm">
              <span className="text-[#9cdcfe]">"certifications"</span>
              <span className="text-white">: [</span>
            </p>

            <div className="mt-3 grid gap-3 pl-5 md:grid-cols-2">
              {certifications.map((certification, index) => (
                <div
                  key={certification}
                  className="group flex items-start gap-3 border border-[#3c3c3c] bg-[#202020] p-4 transition hover:border-[#007acc]"
                >
                  <span className="select-none font-mono text-xs text-[#569cd6]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="font-mono text-sm leading-6">
                    <span className="text-[#ce9178]">"</span>

                    <span className="text-slate-300 transition group-hover:text-white">
                      {certification}
                    </span>

                    <span className="text-[#ce9178]">"</span>

                    <span className="text-slate-500">,</span>
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-3 pl-5 font-mono text-sm text-white">]</p>

            <p className="font-mono text-sm text-white">{"}"}</p>
          </div>

          {/* Bottom */}
          <div className="flex items-center justify-between border-t border-[#303030] bg-[#202020] px-4 py-2 font-mono text-[10px] text-slate-500">
            <span>{certifications.length} items</span>
            <span>JSON</span>
          </div>
        </div>

        {/* Terminal */}
        <div className="mt-10 overflow-hidden border border-[#3c3c3c] bg-[#181818]">
          <div className="flex items-center gap-6 border-b border-[#3c3c3c] bg-[#252526] px-4 py-3 font-mono text-xs">
            <span className="border-b border-white pb-2 text-white">
              TERMINAL
            </span>

            <span className="pb-2 text-slate-500">OUTPUT</span>
            <span className="pb-2 text-slate-500">PROBLEMS</span>
          </div>

          <div className="space-y-2 p-5 font-mono text-sm">
            <p>
              <span className="text-emerald-400">hamza@portfolio</span>
              <span className="text-slate-400">:</span>
              <span className="text-sky-400">~/education</span>
              <span className="text-slate-300">
                $ npm run academic-history
              </span>
            </p>

            <p className="text-slate-500">
              Chargement du parcours académique...
            </p>

            {educationItems.map((education) => (
              <p key={education.diploma} className="text-emerald-400">
                ✓ {education.diploma} loaded successfully
              </p>
            ))}

            <p>
              <span className="text-slate-400">Status:</span>{" "}
              <span className="text-yellow-300">
                Formation chargée avec succès
              </span>
              <span className="animate-pulse text-white"> |</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;