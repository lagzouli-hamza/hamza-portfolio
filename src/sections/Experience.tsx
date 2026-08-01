type ExperienceItem = {
  company: string;
  position: string;
  period: string;
  location: string;
  type: string;
  current: boolean;
  tasks: string[];
  technologies?: string[];
};

const experiences: ExperienceItem[] = [
  {
    company: "STE WEB MEDIA NETWORK SARL AU",
    position:
      "Technicien Informatique et Développeur d’Outils d’Automatisation",
    period: "2023 – 2026",
    location: "Tanger, Maroc",
    type: "Expérience professionnelle",
    current: false,
    tasks: [
      "Configuration et administration des serveurs, des adresses IP et des paramètres réseau.",
      "Installation, configuration et maintenance des environnements informatiques.",
      "Création de scripts d’automatisation avec iMacros afin de réduire les tâches répétitives.",
      "Conception et développement d’applications internes pour faciliter le travail des collaborateurs.",
      "Analyse des besoins des utilisateurs et création de solutions adaptées.",
      "Assistance technique et résolution des problèmes liés aux systèmes, réseaux et applications.",
      "Optimisation des processus internes afin d’améliorer la productivité.",
    ],
    technologies: [
      "Administration serveurs",
      "Réseaux",
      "iMacros",
      "JavaScript",
      "Automatisation",
      "Support informatique",
    ],
  },
  {
    company: "Stellantis — PSA",
    position: "Opérateur de production — Ferrage",
    period: "02/2023 – 04/2023",
    location: "Kénitra, Maroc",
    type: "Expérience professionnelle",
    current: false,
    tasks: [
      "Travail au sein de la chaîne de production automobile.",
      "Montage et assemblage des portes automobiles.",
      "Respect des procédures de qualité et de sécurité.",
      "Travail en équipe dans un environnement industriel.",
    ],
    technologies: [
      "Travail en équipe",
      "Organisation",
      "Qualité",
      "Production industrielle",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen border-b border-[#303030] bg-[#1e1e1e]"
    >
      <div className="sticky top-0 z-40 bg-[#181818] shadow-md">

      {/* Tab VS Code */}
      <div className="flex h-11 items-center border-b border-[#303030] bg-[#181818]">
        <div className="flex h-full items-center gap-2 border-r border-[#303030] bg-[#1e1e1e] px-5 font-mono text-sm text-slate-300">
          <span className="font-bold text-sky-400">TSX</span>
          <span>experience.tsx</span>
          <span className="ml-3 text-slate-500">×</span>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="flex h-9 items-center gap-2 border-b border-[#303030] px-5 font-mono text-xs text-slate-500">
        <span>src</span>
        <span>›</span>
        <span>sections</span>
        <span>›</span>
        <span className="text-slate-300">experience.tsx</span>
      </div>
</div>
      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        {/* Title */}
        <div className="mb-12">
          <p className="font-mono text-sm text-[#6a9955]">
            {"// Mon parcours dans le monde professionnel"}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Expérience professionnelle
          </h2>

          <div className="mt-4 h-[2px] w-20 bg-[#007acc]" />
        </div>

        {/* Main editor */}
        <div className="overflow-hidden border border-[#3c3c3c] bg-[#181818] shadow-xl">
          {/* Editor header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3c3c3c] bg-[#252526] px-4 py-3">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="font-bold text-sky-400">TS</span>
              <span className="text-slate-300">career-history.ts</span>
            </div>

            <span className="font-mono text-xs text-slate-600">
              {experiences.length} expériences
            </span>
          </div>

          {/* Code introduction */}
          <div className="border-b border-[#303030] px-5 py-5 font-mono text-sm leading-8">
            <p>
              <span className="text-[#569cd6]">const</span>{" "}
              <span className="text-[#4fc1ff]">career</span>{" "}
              <span className="text-[#d4d4d4]">= [</span>
            </p>

            <p className="pl-5 text-[#6a9955]">
              {"// Expériences, responsabilités et compétences acquises"}
            </p>
          </div>

          {/* Experiences timeline */}
          <div className="p-5 sm:p-8">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute bottom-0 left-[11px] top-0 w-px bg-[#3c3c3c]" />

              <div className="space-y-10">
                {experiences.map((experience, experienceIndex) => (
                  <article
                    key={`${experience.company}-${experience.period}`}
                    className="relative pl-10"
                  >
                    {/* Timeline point */}
                    <div
                      className={`absolute left-0 top-1.5 z-10 h-6 w-6 rounded-full border-4 border-[#1e1e1e] ${
                        experience.current
                          ? "animate-pulse bg-emerald-400"
                          : "bg-[#007acc]"
                      }`}
                    />

                    {/* Card */}
                    <div className="overflow-hidden border border-[#3c3c3c] bg-[#202020] transition duration-300 hover:border-[#007acc]">
                      {/* Card header */}
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#3c3c3c] bg-[#252526] px-5 py-4">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-xs">
                            <span className="text-[#569cd6]">
                              {String(experienceIndex + 1).padStart(2, "0")}
                            </span>

                            <span className="text-slate-600">/</span>

                            <span className="text-[#ce9178]">
                              {experience.period}
                            </span>
                          </div>

                          <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                            {experience.position}
                          </h3>

                          <p className="mt-2 font-medium text-sky-400">
                            {experience.company}
                          </p>
                        </div>

                        <div className="text-left font-mono text-xs sm:text-right">
                          <p className="text-slate-400">
                            {experience.location}
                          </p>

                          <p className="mt-2 text-slate-600">
                            {experience.type}
                          </p>
                        </div>
                      </div>

                      {/* Card body */}
                      <div className="grid gap-8 p-5 lg:grid-cols-[1fr_0.45fr] lg:p-7">
                        {/* Tasks */}
                        <div>
                          <p className="mb-4 font-mono text-sm">
                            <span className="text-[#569cd6]">const</span>{" "}
                            <span className="text-[#4fc1ff]">
                              responsibilities
                            </span>{" "}
                            <span className="text-[#d4d4d4]">= [</span>
                          </p>

                          <div className="space-y-3 pl-4">
                            {experience.tasks.map((task, taskIndex) => (
                              <div
                                key={task}
                                className="flex items-start gap-3 font-mono text-sm leading-7"
                              >
                                <span className="mt-0.5 select-none text-xs text-slate-600">
                                  {String(taskIndex + 1).padStart(2, "0")}
                                </span>

                                <p>
                                  <span className="text-[#ce9178]">"</span>

                                  <span className="text-slate-300">
                                    {task}
                                  </span>

                                  <span className="text-[#ce9178]">"</span>

                                  <span className="text-slate-500">,</span>
                                </p>
                              </div>
                            ))}
                          </div>

                          <p className="mt-4 font-mono text-sm text-[#d4d4d4]">
                            ];
                          </p>
                        </div>

                        {/* Technologies */}
                        <div className="border-t border-[#303030] pt-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                          <p className="font-mono text-xs text-[#6a9955]">
                            {"// Compétences utilisées"}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {experience.technologies?.map((technology) => (
                              <span
                                key={technology}
                                className="border border-[#3c3c3c] bg-[#252526] px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-[#007acc] hover:text-sky-400"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>

                          <div className="mt-6 border border-[#3c3c3c] bg-[#181818] p-4 font-mono text-xs leading-6">
                            <p>
                              <span className="text-[#9cdcfe]">company</span>
                              <span className="text-white">: </span>
                              <span className="text-[#ce9178]">
                                "{experience.company}"
                              </span>
                              <span className="text-white">;</span>
                            </p>

                            <p>
                              <span className="text-[#9cdcfe]">period</span>
                              <span className="text-white">: </span>
                              <span className="text-[#ce9178]">
                                "{experience.period}"
                              </span>
                              <span className="text-white">;</span>
                            </p>

                            <p>
                              <span className="text-[#9cdcfe]">status</span>
                              <span className="text-white">: </span>

                              <span
                                className={
                                  experience.current
                                    ? "text-emerald-400"
                                    : "text-[#569cd6]"
                                }
                              >
                                {experience.current ? "active" : "completed"}
                              </span>

                              <span className="text-white">;</span>
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Card status */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#303030] bg-[#181818] px-5 py-2 font-mono text-[10px] text-slate-500">
                        <span>{experience.tasks.length} responsabilités</span>
                        <span>{experience.technologies?.length ?? 0} skills</span>
                        <span>UTF-8</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Closing code */}
          <div className="border-t border-[#303030] px-5 py-4 font-mono text-sm">
            <p className="text-[#d4d4d4]">];</p>

            <p className="mt-2 text-[#6a9955]">
              {"// Continuer à apprendre, créer et progresser"}
            </p>
          </div>

          {/* VS Code status bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#007acc] px-4 py-1.5 font-mono text-[11px] text-white">
            <span>main*</span>
            <span>No problems detected</span>
            <span>TypeScript</span>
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
              <span className="text-sky-400">~/experience</span>
              <span className="text-slate-300">
                $ npm run career-history
              </span>
            </p>

            <p className="text-slate-500">
              Chargement du parcours professionnel...
            </p>

            {experiences.map((experience) => (
              <p key={experience.company} className="text-emerald-400">
                ✓ {experience.company} loaded successfully
              </p>
            ))}

            <p>
              <span className="text-slate-400">Status:</span>{" "}
              <span className="text-yellow-300">
                Prêt pour de nouvelles opportunités
              </span>
              <span className="animate-pulse text-white"> |</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;