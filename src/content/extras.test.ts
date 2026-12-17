import { describe, expect, it } from "vitest";
import { allExtras, type ExtraQuestion } from "@/content/extras";
import { getCourse } from "@/content/catalog";
import type { BilingualText } from "@/types";

function filled(text: BilingualText | undefined): boolean {
  return Boolean(text && text.es.trim() && text.en.trim());
}

function questionProblems(question: ExtraQuestion): string[] {
  const problems: string[] = [];
  if (!filled(question.question)) problems.push("pregunta vacía");
  if (!filled(question.explanation)) problems.push("explicación vacía");
  if (question.type === "TRUE_FALSE") {
    if (typeof question.correct !== "boolean") problems.push("correct debe ser boolean");
  } else {
    const es = question.options?.es ?? [];
    const en = question.options?.en ?? [];
    if (es.length < 2 || es.length > 4) problems.push("entre 2 y 4 opciones");
    if (es.length !== en.length) problems.push("opciones es/en desiguales");
    if (es.some((option) => !option.trim()) || en.some((option) => !option.trim())) problems.push("opción vacía");
    if (typeof question.correct !== "number" || question.correct < 0 || question.correct >= es.length) {
      problems.push("índice correcto fuera de rango");
    }
  }
  return problems;
}

describe("contenido extra de las lecciones", () => {
  for (const level of allExtras()) {
    describe(`nivel ${level.level}`, () => {
      const course = getCourse(level.level);
      const slugs = new Set(course?.lessons.map((lesson) => lesson.slug) ?? []);

      it("existe el curso", () => {
        expect(course).not.toBeNull();
      });

      for (const [slug, extra] of Object.entries(level.lessons)) {
        it(`${slug} es válido`, () => {
          const problems: string[] = [];
          if (!slugs.has(slug)) problems.push("slug inexistente en el curso");
          if (extra.fixes && level.level <= 1) problems.push("fixes solo aplica a niveles 2-16");
          for (const [key, value] of Object.entries(extra.fixes ?? {})) {
            if (!filled(value)) problems.push(`fixes.${key} vacío`);
          }
          if (extra.gaps && !filled(extra.gaps)) problems.push("gaps vacío");
          if (extra.diagram) {
            if (!filled(extra.diagram.title)) problems.push("diagrama sin título");
            if (extra.diagram.nodes.length < 2) problems.push("diagrama con menos de 2 nodos");
            extra.diagram.nodes.forEach((node, index) => {
              if (!filled(node.label)) problems.push(`nodo ${index} sin etiqueta`);
            });
          }
          extra.terminal?.forEach((item, index) => {
            if (!item.command.trim()) problems.push(`terminal ${index} sin comando`);
            if (!filled(item.explanation)) problems.push(`terminal ${index} sin explicación`);
          });
          if (extra.practice) {
            if (!filled(extra.practice.title) || !filled(extra.practice.goal)) problems.push("práctica sin título u objetivo");
            if (extra.practice.steps.length < 3) problems.push("práctica con menos de 3 pasos");
            extra.practice.steps.forEach((step, index) => {
              if (!filled(step.instruction) || !filled(step.expected)) problems.push(`paso ${index} incompleto`);
            });
          }
          extra.quiz?.forEach((question, index) => {
            questionProblems(question).forEach((problem) => problems.push(`quiz ${index}: ${problem}`));
          });
          expect(problems).toEqual([]);
        });
      }
    });
  }
});

describe("cobertura del contenido extra", () => {
  it("cada lección de los niveles 0 a 17 tiene diagrama, terminal, práctica y desafío final", () => {
    const missing: string[] = [];
    for (let level = 0; level <= 17; level += 1) {
      const course = getCourse(level);
      const extras = allExtras().find((item) => item.level === level);
      for (const lesson of course?.lessons ?? []) {
        const extra = extras?.lessons[lesson.slug];
        if (!extra?.diagram || !extra.terminal?.length || !extra.practice || (extra.quiz?.length ?? 0) < 4) {
          missing.push(`${level}/${lesson.slug}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("cada lección termina con al menos 4 preguntas en el desafío", () => {
    for (let level = 0; level <= 17; level += 1) {
      for (const lesson of getCourse(level)?.lessons ?? []) {
        expect(lesson.quiz?.questions.length ?? 0, `${level}/${lesson.slug}`).toBeGreaterThanOrEqual(4);
      }
    }
  });
});
