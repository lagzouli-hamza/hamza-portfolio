import { useState, type KeyboardEvent } from "react";
import { Download, FileCode2, Search, SquareTerminal } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import cvFile from "../assets/CV.pdf";
import { personalInfo } from "../data/portfolio";
import type { EditorFile, FileId } from "../types/editor";
import { downloadFile, openLink } from "../utils/links";

type CommandPaletteProps = {
  files: EditorFile[];
  onOpenFile: (fileId: FileId) => void;
  onOpenTerminal: () => void;
  onClose: () => void;
};

const labels: Record<FileId, string> = {
  home: "Accueil",
  about: "À propos",
  skills: "Compétences",
  projects: "Projets",
  experience: "Expérience",
  education: "Formation et certifications",
  contact: "Contact",
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const CommandPalette = ({
  files,
  onOpenFile,
  onOpenTerminal,
  onClose,
}: CommandPaletteProps) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands = [
    ...files.map((file) => ({
      id: file.id as string,
      label: labels[file.id],
      hint: file.name,
      icon: <FileCode2 size={16} className="text-sky-400" />,
      run: () => onOpenFile(file.id),
    })),
    {
      id: "cv",
      label: "Télécharger le CV",
      hint: "PDF",
      icon: <Download size={16} className="text-emerald-400" />,
      run: () => downloadFile(cvFile, "CV_Hamza_Lagzouli.pdf"),
    },
    {
      id: "terminal",
      label: "Ouvrir le terminal",
      hint: "interactif",
      icon: <SquareTerminal size={16} className="text-yellow-400" />,
      run: onOpenTerminal,
    },
    {
      id: "github",
      label: "Profil GitHub",
      hint: "lien externe",
      icon: <FaGithub size={16} />,
      run: () => openLink(personalInfo.github),
    },
    {
      id: "linkedin",
      label: "Profil LinkedIn",
      hint: "lien externe",
      icon: <FaLinkedinIn size={16} />,
      run: () => openLink(personalInfo.linkedin),
    },
  ];

  const results = commands.filter((command) =>
    normalize(`${command.label} ${command.hint}`).includes(
      normalize(query.trim()),
    ),
  );

  const runCommand = (index: number) => {
    const command = results[index];

    if (!command) return;

    onClose();
    command.run();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      onClose();
    } else if (event.key === "ArrowDown" && results.length > 0) {
      event.preventDefault();
      setSelectedIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length > 0) {
      event.preventDefault();
      setSelectedIndex(
        (index) => (index - 1 + results.length) % results.length,
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Palette de commandes"
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-[110] flex justify-center px-3 pt-14"
    >
      <button
        type="button"
        tabIndex={-1}
        onClick={onClose}
        aria-label="Fermer la palette"
        className="absolute inset-0 bg-black/60"
      />

      <div className="relative flex h-fit max-h-[70dvh] w-full max-w-xl flex-col overflow-hidden rounded-md border border-[#454545] bg-[#252526] shadow-2xl">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            runCommand(selectedIndex);
          }}
          className="flex shrink-0 items-center gap-3 border-b border-[#3c3c3c] px-4"
        >
          <Search size={17} className="shrink-0 text-slate-400" />

          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Rechercher une page ou une action"
            aria-label="Rechercher une page ou une action"
            className="h-12 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-slate-500"
          />
        </form>

        <ul className="overflow-y-auto py-1">
          {results.map((command, index) => (
            <li key={command.id}>
              <button
                type="button"
                onClick={() => runCommand(index)}
                onMouseMove={() => setSelectedIndex(index)}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm ${
                  index === selectedIndex
                    ? "bg-[#04395e] text-white"
                    : "text-slate-300"
                }`}
              >
                {command.icon}
                <span className="flex-1">{command.label}</span>
                <span className="font-mono text-xs text-slate-400">
                  {command.hint}
                </span>
              </button>
            </li>
          ))}

          {results.length === 0 && (
            <li className="px-4 py-4 text-sm text-slate-400">
              Aucun résultat
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default CommandPalette;
