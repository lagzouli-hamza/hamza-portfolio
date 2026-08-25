import { useState } from "react";

import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  Folder,
  FolderOpen,
  Layers3,
} from "lucide-react";
import type { EditorFile, FileId } from "../types/editor";

type SidebarProps = {
  files: EditorFile[];
  activeFile: FileId | null;
  openFiles: FileId[];
  onOpenFile: (fileId: FileId) => void;
};

const Sidebar = ({
  files,
  activeFile,
  openFiles,
  onOpenFile,
}: SidebarProps) => {
  const [isProjectOpen, setIsProjectOpen] = useState(true);
  return (
    <aside className="flex h-screen w-72 shrink-0 flex-col border-r border-[#303030] bg-[#181818]">
      {/* Profile */}
      <div className="border-b border-[#303030] px-4 py-5">
        <h1 className="text-lg font-bold text-white">
          Hamza Lagzouli
        </h1>

        <p className="mt-1 font-mono text-xs text-slate-500">
          Full Stack Developer
        </p>
      </div>

      {/* Explorer title */}
      <div className="flex items-center justify-between px-4 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
          Explorer
        </span>

        <span className="font-mono text-[10px] text-slate-600">
          PORTFOLIO
        </span>
      </div>

      {/* Project folder */}
<button
  type="button"
  onClick={() => setIsProjectOpen((current) => !current)}
  aria-expanded={isProjectOpen}
  className="flex w-full items-center gap-1 px-2 py-2 text-left font-mono text-xs font-semibold uppercase text-slate-300 transition hover:bg-[#2a2d2e] hover:text-white"
>
  {isProjectOpen ? (
    <ChevronDown size={15} />
  ) : (
    <ChevronRight size={15} />
  )}

  {isProjectOpen ? (
    <FolderOpen size={16} className="text-yellow-400" />
  ) : (
    <Folder size={16} className="text-yellow-400" />
  )}

  <span>hamza-portfolio</span>
</button>

{/* Files container */}
<nav className="flex-1 overflow-y-auto pb-5">
  <div
    className={`grid transition-[grid-template-rows] duration-200 ease-out ${
      isProjectOpen
        ? "grid-rows-[1fr]"
        : "grid-rows-[0fr]"
    }`}
  >
    <div className="overflow-hidden">
      {files.map((file) => {
        const isActive = activeFile === file.id;
        const isOpen = openFiles.includes(file.id);

        return (
          <button
            key={file.id}
            type="button"
            onClick={() => onOpenFile(file.id)}
            className={`relative flex w-full items-center gap-2 border-l-2 py-2 pl-8 pr-3 text-left font-mono text-xs transition ${
              isActive
                ? "border-[#007acc] bg-[#37373d] text-white"
                : "border-transparent text-slate-400 hover:bg-[#2a2d2e] hover:text-white"
            }`}
          >
            <FileCode2
              size={15}
              style={{ color: file.color }}
            />

            <span className="min-w-0 flex-1 truncate">
              {file.name}
            </span>

            {isOpen && (
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />
            )}
          </button>
        );
      })}
    </div>
  </div>
</nav>

      {/* Sidebar footer */}
      <div className="border-t border-[#303030] px-4 py-4">
        <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500">
          <Layers3 size={13} />
          <span>React + TypeScript</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;