import type { ComponentType } from "react";

export type FileId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "contact";

export type EditorFile = {
  id: FileId;
  name: string;
  language: string;
  color: string;
  component: ComponentType;
};