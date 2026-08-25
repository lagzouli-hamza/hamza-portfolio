import { X } from "lucide-react";
import type { EditorFile, FileId } from "../types/editor";

type EditorTabsProps = {
  files: EditorFile[];
  openFiles: FileId[];
  activeFile: FileId | null;
  onSelect: (fileId: FileId) => void;
  onClose: (fileId: FileId) => void;
};

const EditorTabs = ({
  files,
  openFiles,
  activeFile,
  onSelect,
  onClose,
}: EditorTabsProps) => {
  const openedFiles = openFiles
    .map((fileId) => files.find((file) => file.id === fileId))
    .filter((file): file is EditorFile => Boolean(file));

  return (
    <div className="flex h-11 min-w-0 overflow-x-auto border-b border-[#303030] bg-[#181818] md:overflow-x-hidden">
      {openedFiles.map((file) => {
        const isActive = activeFile === file.id;

        return (
          <button
            key={file.id}
            type="button"
            onClick={() => onSelect(file.id)}
            onAuxClick={(event) => {
              if (event.button === 1) {
                onClose(file.id);
              }
            }}
            className={`group relative flex h-full min-w-[125px] shrink-0 items-center gap-2 border-r border-[#303030] px-3 font-mono text-xs transition md:min-w-0 md:max-w-[170px] md:flex-1 ${
              isActive
                ? "bg-[#1e1e1e] text-white"
                : "bg-[#181818] text-slate-500 hover:bg-[#252526] hover:text-slate-300"
            }`}
          >
            {isActive && (
              <span className="absolute inset-x-0 top-0 h-[2px] bg-[#007acc]" />
            )}

            <span
              className="font-bold"
              style={{ color: file.color }}
            >
              {file.language}
            </span>

            <span className="min-w-0 flex-1 truncate text-left">
  {file.name}
</span>

            <span
              role="button"
              tabIndex={0}
              aria-label={`Fermer ${file.name}`}
              onClick={(event) => {
                event.stopPropagation();
                onClose(file.id);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.stopPropagation();
                  onClose(file.id);
                }
              }}
              className="ml-2 flex h-5 w-5 shrink-0 items-center justify-center rounded opacity-60 transition hover:bg-[#3c3c3c] hover:opacity-100"
            >
              <X size={13} />
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default EditorTabs;