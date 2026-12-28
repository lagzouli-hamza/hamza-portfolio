type Project = {
  id: number;
  title: string;
  folderName: string;
  fileName: string;
  description: string;
  features: string[];
  technologies: string[];
  architecture: { label: string; detail: string }[];
  status: "Terminé" | "En développement";
  image?: string;
  github?: string;
  demo?: string;
};
import Reveal from "../components/Reveal";
const projects: Project[] = [
  {
    id: 1,
    title: "SGME — Gestion du Parc Informatique",
    folderName: "sgme-parc-informatique",
    fileName: "README.md",
    description:
      "Application web Full Stack permettant de gérer les équipements, les employés, les pannes, les réparations, le stock, les prêts, les notifications et les rapports.",
    features: [
      "Authentification JWT et gestion des rôles",
      "Gestion des équipements et des employés",
      "Déclaration et suivi des pannes",
      "Gestion des réparations et du stock",
      "Gestion des prêts de matériel",
      "Dashboard, rapports et notifications",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "React",
      "Vite",
      "MySQL",
      "JWT",
    ],
    status: "Terminé",
    architecture: [
      { label: "Interface", detail: "React · Vite" },
      { label: "API sécurisée", detail: "Spring Boot · Security · JWT" },
      { label: "Base de données", detail: "MySQL" },
    ],
    image: "/projects/sgme.png",
    github: "",
    demo: "",
  },
  {
    id: 2,
    title: "Outils d’automatisation internes",
    folderName: "automation-tools",
    fileName: "automation.js",
    description:
      "Création de scripts et d’applications internes destinés à automatiser les tâches répétitives et à améliorer la productivité des collaborateurs.",
    features: [
      "Automatisation des tâches répétitives",
      "Création de scripts avec iMacros",
      "Traitement et organisation des données",
      "Développement d’outils internes",
      "Réduction du temps d’exécution des tâches",
    ],
    technologies: [
      "JavaScript",
      "iMacros",
      "HTML",
      "CSS",
      "Automatisation",
    ],
    status: "Terminé",
    architecture: [
      { label: "Tâches répétitives", detail: "Données à traiter" },
      { label: "Scripts", detail: "JavaScript · iMacros" },
      { label: "Outils internes", detail: "HTML · CSS" },
    ],
    image: "/projects/automation.png",
    github: "",
    demo: "",
  },
  {
    id: 3,
    title: "Food Budget Agent",
    folderName: "food-budget-agent",
    fileName: "server.js",
    description:
      "Application permettant de générer une liste de courses et un planning de repas selon le budget mensuel et les préférences alimentaires de l’utilisateur.",
    features: [
      "Calcul du budget alimentaire quotidien",
      "Génération d’une liste de courses",
      "Création d’un planning hebdomadaire",
      "Gestion des préférences alimentaires",
      "Connexion à une base de données MySQL",
    ],
    technologies: ["Node.js", "Express", "MySQL", "JavaScript", "REST API"],
    status: "En développement",
    architecture: [
      { label: "Budget et préférences", detail: "Saisie utilisateur" },
      { label: "API REST", detail: "Node.js · Express" },
      { label: "Base de données", detail: "MySQL" },
    ],
    image: "/projects/food-budget.png",
    github: "",
    demo: "",
  },
];

const Projects = () => {
  return (
    <div className="min-h-full bg-[#1e1e1e]">
        

      <Reveal className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
        {/* Titre */}
        <div className="mb-12">
          <p className="font-mono text-sm text-[#6a9955]">
            {"// Applications et solutions développées"}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Mes projets
          </h2>

          <div className="mt-4 h-[2px] w-20 bg-[#007acc]" />
        </div>

        {/* Explorer header */}
        <div className="mb-6 flex items-center justify-between border border-[#3c3c3c] bg-[#252526] px-4 py-3">
          <div className="font-mono text-xs text-slate-400">
            <span className="text-sky-400">PORTFOLIO</span>
            <span className="mx-2 text-slate-600">/</span>
            <span>projects</span>
          </div>

          <span className="font-mono text-xs text-slate-500">
            {projects.length} projets
          </span>
        </div>

        {/* Projects */}
        <div className="space-y-8">
          {projects.map((project, projectIndex) => (
            <article
              key={project.id}
              className="overflow-hidden border border-[#3c3c3c] bg-[#181818] shadow-xl transition duration-300 hover:border-[#007acc]"
            >
              {/* Project file tab */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3c3c3c] bg-[#252526] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-yellow-400">📁</span>

                  <span className="text-slate-300">
                    {project.folderName}
                  </span>

                  <span className="text-slate-600">›</span>

                  <span className="text-sky-400">{project.fileName}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      project.status === "Terminé"
                        ? "bg-emerald-400"
                        : "animate-pulse bg-yellow-400"
                    }`}
                  />

                  <span
                    className={`font-mono text-xs ${
                      project.status === "Terminé"
                        ? "text-emerald-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                {/* Preview */}
                <div className="border-b border-[#303030] bg-[#141414] p-5 lg:border-b-0 lg:border-r">
                  <div className="overflow-hidden border border-[#3c3c3c] bg-[#1e1e1e]">
                    <div className="flex items-center justify-between border-b border-[#3c3c3c] bg-[#252526] px-3 py-2">
                      <div className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                      </div>

                      <span className="font-mono text-[10px] text-slate-500">
                        preview
                      </span>
                    </div>

                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-64 w-full object-cover object-top"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                          event.currentTarget.nextElementSibling?.classList.remove(
                            "hidden",
                          );
                        }}
                      />
                    ) : null}

                    <div
                      className={`flex min-h-64 items-center justify-center bg-[#1e1e1e] p-5 ${
                        project.image ? "hidden" : ""
                      }`}
                    >
                      {/* Architecture shown until a screenshot is added */}
                      <ol className="w-full max-w-xs font-mono">
                        {project.architecture.map((step, stepIndex) => (
                          <li key={step.label}>
                            {stepIndex > 0 && (
                              <span
                                aria-hidden="true"
                                className="mx-auto block h-5 w-px bg-[#007acc]"
                              />
                            )}

                            <div className="border border-[#3c3c3c] bg-[#252526] px-4 py-2.5 text-center">
                              <p className="text-sm text-white">
                                {step.label}
                              </p>
                              <p className="mt-0.5 text-xs text-sky-400">
                                {step.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>

                {/* Informations */}
                <div className="p-6 sm:p-8">
                  <p className="font-mono text-xs text-[#6a9955]">
                    {"// Project "}
                    {String(projectIndex + 1).padStart(2, "0")}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-400">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mt-6">
                    <p className="mb-3 font-mono text-sm">
                      <span className="text-[#569cd6]">const</span>{" "}
                      <span className="text-[#4fc1ff]">features</span>{" "}
                      <span className="text-white">= [</span>
                    </p>

                    <div className="space-y-2 pl-5 font-mono text-sm">
                      {project.features.map((feature) => (
                        <p key={feature}>
                          <span className="text-[#ce9178]">
                            "{feature}"
                          </span>
                          <span className="text-slate-400">,</span>
                        </p>
                      ))}
                    </div>

                    <p className="mt-2 font-mono text-sm text-white">];</p>
                  </div>

                  {/* Technologies */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-[#3c3c3c] bg-[#252526] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-[#007acc] hover:text-sky-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-[#4c4c4c] bg-[#252526] px-4 py-2.5 font-mono text-sm text-slate-200 transition hover:border-white hover:text-white"
                      >
                        Voir le code
                      </a>
                    ) : (
                      <span className="cursor-not-allowed border border-[#3c3c3c] bg-[#202020] px-4 py-2.5 font-mono text-sm text-slate-600">
                        Code privé
                      </span>
                    )}

                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-[#007acc] px-4 py-2.5 font-mono text-sm text-white transition hover:bg-[#1689d4]"
                      >
                        Ouvrir la démo
                      </a>
                    ) : (
                      <span className="cursor-not-allowed border border-[#3c3c3c] px-4 py-2.5 font-mono text-sm text-slate-600">
                        Démo indisponible
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Status bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#007acc] px-4 py-1.5 font-mono text-[11px] text-white">
                <span>main*</span>
                <span>{project.technologies.length} technologies</span>
                <span>{project.status}</span>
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

            <span className="pb-2 text-slate-500">OUTPUT</span>
            <span className="pb-2 text-slate-500">PROBLEMS</span>
          </div>

          <div className="space-y-2 p-5 font-mono text-sm">
            <p>
              <span className="text-emerald-400">hamza@portfolio</span>
              <span className="text-slate-400">:</span>
              <span className="text-sky-400">~/projects</span>
              <span className="text-slate-300">
                $ npm run list-projects
              </span>
            </p>

            <p className="text-slate-500">
              Chargement des projets...
            </p>

            {projects.map((project) => (
              <p key={project.id} className="text-emerald-400">
                ✓ {project.folderName} loaded successfully
              </p>
            ))}

            <p>
              <span className="text-slate-400">Total:</span>{" "}
              <span className="text-yellow-300">
                {projects.length} projets disponibles
              </span>
              <span className="animate-pulse text-white"> |</span>
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default Projects;