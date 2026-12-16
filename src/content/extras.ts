import type { BilingualText } from "@/types";

export interface ExtraTerminal {
  command: string;
  output: string;
  explanation: BilingualText;
}

export interface ExtraDiagramNode {
  icon?: string;
  label: BilingualText;
  description?: BilingualText;
}

export interface ExtraDiagram {
  type: "flowchart" | "comparison";
  title: BilingualText;
  nodes: ExtraDiagramNode[];
}

export interface ExtraPracticeStep {
  instruction: BilingualText;
  command?: string;
  expected: BilingualText;
}

export interface ExtraPractice {
  title: BilingualText;
  goal: BilingualText;
  steps: ExtraPracticeStep[];
}

export interface ExtraQuestion {
  type: "MULTIPLE_CHOICE" | "TRUE_FALSE";
  question: BilingualText;
  options?: { es: string[]; en: string[] };
  correct: number | boolean;
  explanation: BilingualText;
}

export interface LessonFixes {
  why?: BilingualText;
  concept?: BilingualText;
  commands?: BilingualText;
  practice?: BilingualText;
  warning?: BilingualText;
}

export interface LessonExtra {
  fixes?: LessonFixes;
  gaps?: BilingualText;
  diagram?: ExtraDiagram;
  terminal?: ExtraTerminal[];
  practice?: ExtraPractice;
  quiz?: ExtraQuestion[];
}

export interface LevelExtras {
  level: number;
  lessons: Record<string, LessonExtra>;
}

const files = import.meta.glob<LevelExtras>("./curriculum/extras/level-*.json", {
  eager: true,
  import: "default",
});

const byLevel = new Map<number, LevelExtras>();
for (const file of Object.values(files)) {
  byLevel.set(file.level, file);
}

export function extrasForLevel(level: number): LevelExtras | null {
  return byLevel.get(level) ?? null;
}

export function extraFor(level: number, slug: string): LessonExtra | null {
  return byLevel.get(level)?.lessons[slug] ?? null;
}

export function allExtras(): LevelExtras[] {
  return [...byLevel.values()].sort((a, b) => a.level - b.level);
}
