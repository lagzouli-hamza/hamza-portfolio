import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { X } from "lucide-react";
import cvFile from "../assets/CV.pdf";
import {
  education,
  experiences,
  personalInfo,
  skills,
} from "../data/portfolio";
import type { EditorFile, FileId } from "../types/editor";
import { downloadFile, openLink } from "../utils/links";

type TerminalPanelProps = {
  files: EditorFile[];
  onOpenFile: (fileId: FileId) => void;
  onClose: () => void;
};

type Entry = {
  id: number;
  command: string;
  output: string[];
};

const PROMPT = "hamza@portfolio:~$";

const shortcuts = ["help", "whoami", "skills", "experience", "projects", "cv"];

const helpLines = [
  "whoami        qui suis-je ?",
  "skills        mes compétences",
  "experience    mon parcours",
  "education     mes diplômes",
  "projects      ouvrir mes projets",
  "contact       ouvrir la page contact",
  "open <page>   ouvrir une page (ex : open skills)",
  "ls            lister les pages",
  "cv            télécharger mon CV",
  "github        ouvrir mon GitHub",
  "linkedin      ouvrir mon LinkedIn",
  "clear         vider le terminal",
];

const TerminalPanel = ({ files, onOpenFile, onClose }: TerminalPanelProps) => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [entries]);

  const openPage = (name: string): string[] => {
    const file = files.find(
      ({ id, name: fileName }) => id === name || fileName === name,
    );

    if (!file) {
      return [`Page introuvable : ${name || "(vide)"}. Tapez "ls".`];
    }

    onOpenFile(file.id);

    return [`Ouverture de ${file.name}`];
  };

  const execute = (rawCommand: string): string[] => {
    const [name, ...args] = rawCommand.toLowerCase().split(/\s+/);

    switch (name) {
      case "help":
        return helpLines;
      case "whoami":
        return [
          `${personalInfo.name}, ${personalInfo.title}`,
          personalInfo.location,
          personalInfo.description,
        ];
      case "skills":
        return [skills.join(" · ")];
      case "experience":
        return experiences.map(
          ({ period, position, company }) =>
            `${period}  ${position}, ${company}`,
        );
      case "education":
        return education.map(
          ({ period, diploma, location }) =>
            `${period}  ${diploma}, ${location}`,
        );
      case "projects":
      case "contact":
        return openPage(name);
      case "open":
      case "cd":
      case "cat":
        return openPage(args[0] ?? "");
      case "ls":
        return [files.map((file) => file.name).join("  ")];
      case "cv":
        downloadFile(cvFile, "CV_Hamza_Lagzouli.pdf");
        return ["Téléchargement de CV_Hamza_Lagzouli.pdf"];
      case "github":
        openLink(personalInfo.github);
        return [personalInfo.github];
      case "linkedin":
        openLink(personalInfo.linkedin);
        return [personalInfo.linkedin];
      case "sudo":
        return ["Permission refusée. Pour les accès admin : contact 😄"];
      default:
        return [`Commande introuvable : ${name}. Tapez "help".`];
    }
  };

  const run = (rawCommand: string) => {
    const command = rawCommand.trim();

    setInput("");
    setHistoryIndex(null);

    if (!command) return;

    setHistory((current) => [...current, command]);

    if (command.toLowerCase() === "clear") {
      setEntries([]);
      return;
    }

    const output = execute(command);

    setEntries((current) => [
      ...current,
      { id: (current.at(-1)?.id ?? 0) + 1, command, output },
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      onClose();
      return;
    }

    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    if (history.length === 0) return;

    event.preventDefault();

    const step = event.key === "ArrowUp" ? -1 : 1;
    const nextIndex = Math.max(0, (historyIndex ?? history.length) + step);

    if (nextIndex >= history.length) {
      setHistoryIndex(null);
      setInput("");
    } else {
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    }
  };

  return (
    <section
      aria-label="Terminal interactif"
      className="flex h-[40dvh] max-h-80 shrink-0 flex-col border-t border-[#007acc] bg-[#181818] font-mono text-xs"
    >
      <div className="flex shrink-0 items-center justify-between border-b border-[#303030] pl-4 pr-2">
        <span className="border-b border-white py-2 text-[11px] text-white">
          TERMINAL
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le terminal"
          className="flex h-8 w-8 items-center justify-center text-slate-400 hover:text-white"
        >
          <X size={16} />
        </button>
      </div>

      <div
        ref={scrollRef}
        aria-live="polite"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 leading-6"
      >
        <p className="text-[#6a9955]">
          {"// Tapez une commande ou choisissez-en une ci-dessous"}
        </p>

        {entries.map((entry) => (
          <div key={entry.id} className="mt-2">
            <p>
              <span className="text-emerald-400">{PROMPT}</span>{" "}
              <span className="text-white">{entry.command}</span>
            </p>

            {entry.output.map((line) => (
              <p
                key={line}
                className="whitespace-pre-wrap break-words text-slate-300"
              >
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      <div className="flex shrink-0 gap-2 overflow-x-auto px-4 pb-2">
        {shortcuts.map((shortcut) => (
          <button
            key={shortcut}
            type="button"
            onClick={() => run(shortcut)}
            className="shrink-0 rounded border border-[#3c3c3c] bg-[#252526] px-3 py-1.5 text-sky-300 hover:border-[#007acc]"
          >
            {shortcut}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex shrink-0 items-center gap-2 border-t border-[#303030] px-4"
      >
        <label htmlFor="terminal-input" className="text-emerald-400">
          <span className="hidden sm:inline">{PROMPT}</span>
          <span className="sm:hidden">$</span>
        </label>

        <input
          id="terminal-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="help"
          className="h-10 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-slate-600 sm:text-xs"
        />
      </form>
    </section>
  );
};

export default TerminalPanel;
