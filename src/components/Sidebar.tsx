import { useState, type ReactNode } from "react";
import {
  ChevronDown,
  ChevronRight,
  Code2,
  Contact,
  FileCode2,
  Folder,
  FolderOpen,
  GraduationCap,
  Home,
  Layers3,
  User,
  Wrench,
} from "lucide-react";

type TreeGroupProps = {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
};

const TreeGroup = ({
  title,
  icon,
  children,
  defaultOpen = false,
}: TreeGroupProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-1 rounded px-2 py-1.5 text-left text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
      >
        {isOpen ? (
          <ChevronDown size={16} />
        ) : (
          <ChevronRight size={16} />
        )}

        {icon}

        <span>{title}</span>
      </button>

      {isOpen && (
        <div className="ml-[18px] border-l border-slate-700/70 pl-3">
          {children}
        </div>
      )}
    </div>
  );
};

const Sidebar = () => {
  const linkStyle =
    "flex items-center gap-2 rounded px-2 py-1.5 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white";

  return (
    <aside className="fixed left-0 top-0 z-50 hidden h-screen w-72 flex-col border-r border-[#303030] bg-[#181818] md:flex">
      {/* Header */}
      <div className="border-b border-[#303030] px-4 py-5">
        <a href="#home" className="block">
          <h1 className="text-lg font-bold text-white">Hamza Lagzouli</h1>

          <p className="mt-1 text-xs leading-5 text-slate-400">
            Full Stack Developer
          </p>
        </a>
      </div>

      {/* Explorer title */}
      <div className="px-4 pb-2 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Portfolio Explorer
        </p>
      </div>

      {/* Navigation tree */}
      <nav className="flex-1 overflow-y-auto px-2 pb-6">
        <a href="#home" className={linkStyle}>
          <Home size={16} />
          <span>Home</span>
        </a>

        <TreeGroup
          title="Profil"
          icon={<Folder size={16} />}
          defaultOpen
        >
          <a href="#about" className={linkStyle}>
            <User size={15} />
            <span>about-me.tsx</span>
          </a>

          <a href="#skills" className={linkStyle}>
            <Code2 size={15} />
            <span>skills.ts</span>
          </a>
        </TreeGroup>

        <TreeGroup
          title="Projects"
          icon={<FolderOpen size={16} />}
          defaultOpen
        >
          <a href="#projects" className={linkStyle}>
            <ChevronDown size={14} />
            <FolderOpen size={15} />
            <span>SGME-PARC-INFO</span>
          </a>

          <div className="ml-[18px] border-l border-slate-700/70 pl-3">
            <a href="#projects" className={linkStyle}>
              <FileCode2 size={15} />
              <span>README.md</span>
            </a>

            <a href="#projects" className={linkStyle}>
              <FileCode2 size={15} />
              <span>technologies.json</span>
            </a>
          </div>
        </TreeGroup>

        <TreeGroup title="Career" icon={<Folder size={16} />}>
          <a href="#experience" className={linkStyle}>
            <Wrench size={15} />
            <span>experience.tsx</span>
          </a>

          <a href="#education" className={linkStyle}>
            <GraduationCap size={15} />
            <span>education.tsx</span>
          </a>
        </TreeGroup>

        <a href="#contact" className={linkStyle}>
          <Contact size={16} />
          <span>contact.tsx</span>
        </a>
      </nav>

      {/* Footer */}
      <div className="border-t border-[#303030] px-4 py-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Layers3 size={14} />
          <span>React + TypeScript</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;