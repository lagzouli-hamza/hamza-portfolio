import { useState } from "react";

import Sidebar from "./components/Sidebar";
import EditorTabs from "./components/EditorTabs";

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

const App = () => {
  const [openFiles, setOpenFiles] = useState<FileId[]>(["home"]);
  const [activeFile, setActiveFile] = useState<FileId | null>("home");

  const openFile = (fileId: FileId) => {
    setOpenFiles((currentFiles) => {
      if (currentFiles.includes(fileId)) {
        return currentFiles;
      }

      return [...currentFiles, fileId];
    });

    setActiveFile(fileId);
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
    <div className="flex h-screen overflow-hidden bg-[#1e1e1e] text-slate-300">
      {/* Sidebar */}
      <div className="hidden md:block">
        <Sidebar
          files={editorFiles}
          activeFile={activeFile}
          openFiles={openFiles}
          onOpenFile={openFile}
        />
      </div>

      {/* Main workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Tabs */}
        <EditorTabs
          files={editorFiles}
          openFiles={openFiles}
          activeFile={activeFile}
          onSelect={setActiveFile}
          onClose={closeFile}
        />

        {/* Breadcrumb */}
        {activeFileConfig && (
          <div className="flex h-9 shrink-0 items-center gap-2 border-b border-[#303030] bg-[#1e1e1e] px-5 font-mono text-xs text-slate-500">
            <span>src</span>
            <span>›</span>
            <span>sections</span>
            <span>›</span>

            <span className="text-slate-300">
              {activeFileConfig.name}
            </span>
          </div>
        )}

        {/* Editor */}
        <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
          {ActiveComponent ? (
            <ActiveComponent />
          ) : (
            <div className="flex h-full items-center justify-center bg-[#1e1e1e]">
              <div className="text-center">
                <p className="select-none font-mono text-7xl font-bold text-[#252526]">
                  HL
                </p>

                <p className="mt-5 font-mono text-sm text-slate-600">
                  Sélectionnez un fichier dans l’explorateur
                </p>

                <p className="mt-2 font-mono text-xs text-slate-700">
                  Ctrl + P pour rechercher un fichier
                </p>
              </div>
            </div>
          )}
        </main>

        {/* Status bar */}
        <div className="flex h-6 shrink-0 items-center justify-between bg-[#007acc] px-4 font-mono text-[10px] text-white">
          <div className="flex items-center gap-4">
            <span>main*</span>
            <span>✓ 0 errors</span>
            <span className="hidden sm:inline">⚠ 0 warnings</span>
          </div>

          <div className="flex items-center gap-4">
            {activeFileConfig && (
              <span className="hidden sm:inline">
                {activeFileConfig.name}
              </span>
            )}

            <span>UTF-8</span>
            <span className="hidden sm:inline">
              TypeScript React
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;