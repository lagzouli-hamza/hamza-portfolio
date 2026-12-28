import { useEffect, useState } from "react";
import { Menu, Search, SquareTerminal, X } from "lucide-react";

import Sidebar from "./components/Sidebar";
import EditorTabs from "./components/EditorTabs";
import CommandPalette from "./components/CommandPalette";
import TerminalPanel from "./components/TerminalPanel";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Contact from "./sections/Contact";

import type { EditorFile, FileId } from "./types/editor";

const editorFiles: EditorFile[] = [
  {
    id: "home",
    name: "home.tsx",
    language: "TSX",
    color: "#38bdf8",
    component: Hero,
  },
  {
    id: "about",
    name: "about.tsx",
    language: "TSX",
    color: "#38bdf8",
    component: About,
  },
  {
    id: "skills",
    name: "skills.tsx",
    language: "TSX",
    color: "#38bdf8",
    component: Skills,
  },
  {
    id: "projects",
    name: "projects.tsx",
    language: "TSX",
    color: "#38bdf8",
    component: Projects,
  },
  {
    id: "experience",
    name: "experience.tsx",
    language: "TSX",
    color: "#38bdf8",
    component: Experience,
  },
  {
    id: "education",
    name: "education.tsx",
    language: "TSX",
    color: "#38bdf8",
    component: Education,
  },
  {
    id: "contact",
    name: "contact.tsx",
    language: "TSX",
    color: "#38bdf8",
    component: Contact,
  },
];

const getFileFromHash = (): FileId | null => {
  const hash = window.location.hash.slice(1) || "home";

  return editorFiles.find((file) => file.id === hash)?.id ?? null;
};

const App = () => {
  const [openFiles, setOpenFiles] = useState<FileId[]>(() => {
    const initialFile = getFileFromHash();

    return initialFile && initialFile !== "home"
      ? ["home", initialFile]
      : ["home"];
  });
  const [activeFile, setActiveFile] = useState<FileId | null>(
    () => getFileFromHash() ?? "home",
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const openFile = (fileId: FileId) => {
    setOpenFiles((currentFiles) => {
      if (currentFiles.includes(fileId)) {
        return currentFiles;
      }

      return [...currentFiles, fileId];
    });

    setActiveFile(fileId);
  };

  // Open the matching file when a "#section" link is clicked
  useEffect(() => {
    const handleHashChange = () => {
      const fileId = getFileFromHash();

      if (fileId) {
        openFile(fileId);
      }
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Ctrl+K / Cmd+K opens the command palette
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", handleShortcut);

    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  // Keep the URL in sync with the active file
  useEffect(() => {
    const { pathname, search } = window.location;
    const hash = activeFile && activeFile !== "home" ? `#${activeFile}` : "";

    window.history.replaceState(null, "", `${pathname}${search}${hash}`);
  }, [activeFile]);

  const openMobileFile = (fileId: FileId) => {
    openFile(fileId);
    setMobileMenuOpen(false);
  };

  const closeFile = (fileId: FileId) => {
    setOpenFiles((currentFiles) => {
      const closingIndex = currentFiles.indexOf(fileId);

      const remainingFiles = currentFiles.filter(
        (currentFile) => currentFile !== fileId,
      );

      setActiveFile((currentActiveFile) => {
        if (currentActiveFile !== fileId) {
          return currentActiveFile;
        }

        if (remainingFiles.length === 0) {
          return null;
        }

        return (
          remainingFiles[
            Math.min(closingIndex, remainingFiles.length - 1)
          ] ?? null
        );
      });

      return remainingFiles;
    });
  };

  const activeFileConfig = editorFiles.find(
    (file) => file.id === activeFile,
  );

  const ActiveComponent = activeFileConfig?.component;

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-[#1e1e1e] text-slate-300">
      {/* Desktop sidebar */}
      <div className="hidden h-full shrink-0 md:block">
        <Sidebar
          files={editorFiles}
          activeFile={activeFile}
          openFiles={openFiles}
          onOpenFile={openFile}
        />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Fermer le menu"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <div className="relative h-[100dvh] w-[85%] max-w-72 border-r border-[#3c3c3c] bg-[#181818] shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Fermer le menu"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded border border-[#3c3c3c] bg-[#252526] text-slate-400 hover:text-white"
            >
              <X size={17} />
            </button>

            <Sidebar
              files={editorFiles}
              activeFile={activeFile}
              openFiles={openFiles}
              onOpenFile={openMobileFile}
            />
          </div>
        </div>
      )}

      {/* Workspace */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Mobile top bar */}
        <header className="flex h-12 shrink-0 items-center justify-between border-b border-[#303030] bg-[#181818] px-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Ouvrir l’explorateur"
            className="flex h-8 w-8 items-center justify-center rounded border border-[#3c3c3c] bg-[#252526] text-slate-300"
          >
            <Menu size={18} />
          </button>

          <div className="min-w-0 px-3 text-center">
            <p className="truncate font-mono text-xs text-slate-300">
              {activeFileConfig?.name ?? "Hamza Portfolio"}
            </p>

            <p className="font-mono text-[9px] text-slate-600">
              HAMZA-PORTFOLIO
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Rechercher"
            className="flex h-8 w-8 items-center justify-center rounded border border-[#3c3c3c] bg-[#252526] text-slate-300"
          >
            <Search size={16} />
          </button>
        </header>

        {/* Editor tabs */}
        <EditorTabs
          files={editorFiles}
          openFiles={openFiles}
          activeFile={activeFile}
          onSelect={setActiveFile}
          onClose={closeFile}
        />

        {/* Breadcrumb */}
        {activeFileConfig && (
          <div className="flex h-8 shrink-0 items-center gap-1.5 overflow-hidden border-b border-[#303030] bg-[#1e1e1e] px-3 font-mono text-[10px] text-slate-500 sm:h-9 sm:gap-2 sm:px-5 sm:text-xs">
            <span>src</span>
            <span>›</span>
            <span>sections</span>
            <span>›</span>

            <span className="min-w-0 truncate text-slate-300">
              {activeFileConfig.name}
            </span>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="ml-auto hidden items-center gap-2 rounded border border-[#3c3c3c] bg-[#252526] px-3 py-1 text-slate-400 hover:border-[#007acc] hover:text-white md:flex"
            >
              <Search size={13} />
              Rechercher
              <kbd className="text-slate-500">Ctrl K</kbd>
            </button>
          </div>
        )}

        {/* Editor content */}
        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
          {ActiveComponent ? (
            <ActiveComponent />
          ) : (
            <div className="flex h-full items-center justify-center px-5 text-center">
              <div>
                <p className="select-none font-mono text-6xl font-bold text-[#252526]">
                  HL
                </p>

                <p className="mt-5 font-mono text-xs text-slate-600">
                  Ouvrez un fichier depuis le menu
                </p>
              </div>
            </div>
          )}
        </main>

        {terminalOpen && (
          <TerminalPanel
            files={editorFiles}
            onOpenFile={openFile}
            onClose={() => setTerminalOpen(false)}
          />
        )}

        {/* Status bar */}
        <div className="flex h-6 shrink-0 items-center justify-between gap-2 bg-[#007acc] px-2 font-mono text-[9px] text-white sm:px-4 sm:text-[10px]">
          <div className="flex items-center gap-2 sm:gap-4">
            <span>main*</span>
            <span>✓ 0 errors</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setTerminalOpen((current) => !current)}
              aria-expanded={terminalOpen}
              className="flex h-6 items-center gap-1.5 px-2 font-semibold hover:bg-white/20"
            >
              <SquareTerminal size={12} />
              Terminal
            </button>
            <span className="hidden sm:inline">UTF-8</span>
            <span className="hidden sm:inline">
              TypeScript React
            </span>
          </div>
        </div>
      </div>

      {paletteOpen && (
        <CommandPalette
          files={editorFiles}
          onOpenFile={openFile}
          onOpenTerminal={() => setTerminalOpen(true)}
          onClose={() => setPaletteOpen(false)}
        />
      )}
    </div>
  );
};

export default App;