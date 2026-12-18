import { shuffleOptions } from "@/content/shuffle";
import { extraFor, type ExtraQuestion, type LessonExtra } from "@/content/extras";
import type { BilingualText, ContentBlock, ContentBlockContent, Exercise, Lab, Lesson, Quiz, QuizQuestion } from "@/types";

interface SupportVideo {
  url: string;
  slug?: string;
  es: string;
  en: string;
}

const introVideo: Record<number, SupportVideo> = {
  0: { url: "https://www.youtube.com/watch?v=oYxE3L-6-a8", es: "¿Cómo funciona una computadora?", en: "How does a computer work?" },
  1: { url: "https://www.youtube.com/watch?v=5NUODlQIEQw", es: "Domina la terminal en Linux (EDteam)", en: "Master the Linux terminal (EDteam, Spanish)" },
  2: { url: "https://www.youtube.com/watch?v=0OYLjqxJdcU", es: "Usuarios, grupos y permisos en Linux", en: "Users, groups and permissions in Linux (Spanish)" },
  3: { url: "https://www.youtube.com/watch?v=uunnO9yZCYk", es: "¿Qué son las redes y cómo funciona Internet?", en: "What are networks and how does the Internet work? (Spanish)" },
  4: { url: "https://www.youtube.com/watch?v=nT9ZgAOCNaA", es: "SSH desde cero: entra a un servidor remoto", en: "SSH from scratch: log into a remote server (Spanish)" },
  5: { url: "https://www.youtube.com/watch?v=3GymExBkKjE", es: "Curso de Git y GitHub desde cero (MoureDev)", en: "Git and GitHub from scratch (MoureDev, Spanish)" },
  6: { url: "https://www.youtube.com/watch?v=ABgLEKFhlZE", es: "Curso de Bash y terminal desde cero (MoureDev)", en: "Bash and terminal from scratch (MoureDev, Spanish)" },
  7: { url: "https://www.youtube.com/watch?v=UZpyvK6UGFo", es: "Introducción a Docker (Pelado Nerd)", en: "Introduction to Docker (Pelado Nerd, Spanish)" },
  8: { url: "https://www.youtube.com/watch?v=_LQv96MdtCk", es: "Instalar y configurar Nginx (Pelado Nerd)", en: "Install and configure Nginx (Pelado Nerd, Spanish)" },
  9: { url: "https://www.youtube.com/watch?v=rUZzng_Mr8c", es: "PostgreSQL y pgAdmin desde cero", en: "PostgreSQL and pgAdmin from scratch (Spanish)" },
  10: { slug: "fail2ban", url: "https://www.youtube.com/watch?v=RHH3QSAOWsU", es: "Protege tu servidor con Fail2ban", en: "Protect your server with Fail2ban (Spanish)" },
  11: { url: "https://www.youtube.com/watch?v=pyaBAxP5zuI", es: "¿Qué es AWS?", en: "What is AWS? (Spanish)" },
  12: { url: "https://www.youtube.com/watch?v=pNtcTmCiXzw", es: "GitHub Actions: automatiza tu código (MoureDev)", en: "GitHub Actions: automate your code (MoureDev, Spanish)" },
  13: { url: "https://www.youtube.com/watch?v=SR2YUReObgE", es: "¿Qué es DevOps?", en: "What is DevOps? (Spanish)" },
  14: { url: "https://www.youtube.com/watch?v=zWkNdeIxux4", es: "Terraform: infraestructura como código", en: "Terraform: infrastructure as code (Spanish)" },
  15: { url: "https://www.youtube.com/watch?v=DCoBcpOA7W4", es: "Kubernetes de novato a pro (Pelado Nerd)", en: "Kubernetes from beginner to pro (Pelado Nerd, Spanish)" },
  16: { url: "https://www.youtube.com/watch?v=GTKtb5V5GQU", es: "¿Qué es Prometheus? Métricas y Grafana", en: "What is Prometheus? Metrics and Grafana (Spanish)" },
};

const pooVideo: Record<string, SupportVideo> = {
  "codigo-espagueti": {
    url: "/__cursor/assets/poo/codigo-espagueti.mp4",
    es: "El saldo suelto",
    en: "The loose balance",
  },
  "juntar-los-datos": {
    url: "/__cursor/assets/poo/juntar-los-datos.mp4",
    es: "La ficha del diccionario",
    en: "The dictionary card",
  },
  "el-molde-y-la-pieza": {
    url: "/__cursor/assets/poo/el-molde-y-la-pieza.mp4",
    es: "Molde y pieza",
    en: "Mold and piece",
  },
  "metodos-y-self": {
    url: "/__cursor/assets/poo/metodos-y-self.mp4",
    es: "self es este cliente",
    en: "self is this customer",
  },
  "como-nace": {
    url: "/__cursor/assets/poo/como-nace.mp4",
    es: "Cómo nace el objeto",
    en: "How the object is born",
  },
  "no-toques-el-interior": {
    url: "/__cursor/assets/poo/no-toques-el-interior.mp4",
    es: "La puerta del saldo",
    en: "The balance door",
  },
  "herencia": {
    url: "/__cursor/assets/poo/herencia.mp4",
    es: "Un libro es un producto",
    en: "A book is a product",
  },
  "la-misma-orden": {
    url: "/__cursor/assets/poo/la-misma-orden.mp4",
    es: "La misma orden",
    en: "The same order",
  },
};

const secondVideo: Record<number, SupportVideo> = {
  1: { slug: "navigating-the-filesystem", url: "https://www.youtube.com/watch?v=TGhh7b9SBfU", es: "Comandos básicos para moverte por la terminal", en: "Basic commands to move around the terminal (Spanish)" },
  2: { slug: "permissions", url: "https://www.youtube.com/watch?v=91ahf7a-R7A", es: "chmod con números en un minuto", en: "chmod with numbers in one minute (Spanish)" },
  3: { slug: "tcp-and-udp", url: "https://www.youtube.com/watch?v=KbHlWaeniHE", es: "Introducción al protocolo TCP/IP", en: "Introduction to TCP/IP (Spanish)" },
  4: { slug: "ssh-keys", url: "https://www.youtube.com/watch?v=pipDdfrW_hU", es: "SSH y llaves públicas/privadas", en: "SSH and public/private keys (Spanish)" },
  7: { slug: "docker-run", url: "https://www.youtube.com/watch?v=CV_Uf3Dq-EU", es: "Docker de novato a pro (Pelado Nerd)", en: "Docker from beginner to pro (Pelado Nerd, Spanish)" },
  10: { slug: "ssh-hardening", url: "https://www.youtube.com/watch?v=c8nA5-vxuog", es: "Asegura SSH con Fail2ban en 5 minutos", en: "Secure SSH with Fail2ban in 5 minutes (Spanish)" },
  14: { slug: "providers", url: "https://www.youtube.com/watch?v=4ho0Hb0h39g", es: "Terraform: primeros pasos", en: "Terraform: first steps (Spanish)" },
};

export function supportVideos(): SupportVideo[] {
  return [...Object.values(introVideo), ...Object.values(secondVideo)];
}

export function levelOf(lesson: Lesson): number | null {
  const match = /^level-(\d+)$/.exec(lesson.moduleId);
  return match ? Number(match[1]) : null;
}

function videoFor(lesson: Lesson): SupportVideo | null {
  const level = levelOf(lesson);
  if (level === 17) return pooVideo[lesson.slug] ?? null;
  if (level == null) return null;
  const intro = introVideo[level];
  if (intro && (intro.slug ? intro.slug === lesson.slug : lesson.order === 1)) return intro;
  const second = secondVideo[level];
  return second?.slug === lesson.slug ? second : null;
}

function firstCommand(lesson: Lesson, locale: "es" | "en"): string {
  const code = lesson.contentBlocks.find((block) => block.type === "CODE");
  const content = code?.content[locale];
  const line = (content?.code ?? content?.text)?.split("\n").map((item) => item.trim()).find(Boolean);
  return line ?? "pwd";
}

function bilingualBlock(
  id: string,
  type: ContentBlock["type"],
  title: BilingualText,
  text: BilingualText,
): ContentBlock {
  return {
    id,
    type,
    order: 0,
    content: { es: { title: title.es, text: text.es }, en: { title: title.en, text: text.en } },
  };
}

function both(build: (locale: "es" | "en") => ContentBlockContent): ContentBlock["content"] {
  return { es: build("es"), en: build("en") };
}

function extraBlocks(lesson: Lesson, extra: LessonExtra) {
  const diagram: ContentBlock | null = extra.diagram
    ? {
        id: `${lesson.id}-diagram`,
        type: "DIAGRAM",
        order: 0,
        content: both((locale) => ({
          title: extra.diagram!.title[locale],
          diagramData: {
            type: extra.diagram!.type,
            nodes: extra.diagram!.nodes.map((node, index) => ({
              id: `${lesson.id}-node-${index}`,
              icon: node.icon,
              label: node.label[locale],
              description: node.description?.[locale],
            })),
          },
        })),
      }
    : null;

  const terminal: ContentBlock | null = extra.terminal?.length
    ? {
        id: `${lesson.id}-terminal`,
        type: "TERMINAL",
        order: 0,
        content: both((locale) => ({
          title: locale === "es" ? "Míralo en la terminal" : "See it in the terminal",
          terminalCommands: extra.terminal!.map((item) => ({
            command: item.command,
            output: item.output,
            explanation: item.explanation[locale],
          })),
        })),
      }
    : null;

  const practice: ContentBlock | null = extra.practice
    ? {
        id: `${lesson.id}-guided`,
        type: "EXERCISE",
        order: 0,
        content: both((locale) => ({
          title: extra.practice!.title[locale],
          goal: extra.practice!.goal[locale],
          practiceSteps: extra.practice!.steps.map((step) => ({
            instruction: step.instruction[locale],
            command: step.command,
            expected: step.expected[locale],
          })),
        })),
      }
    : null;

  const gaps = extra.gaps
    ? bilingualBlock(
        `${lesson.id}-gaps`,
        "KEY_CONCEPT",
        { es: "Lo que también debes saber", en: "What you also need to know" },
        extra.gaps,
      )
    : null;

  return { diagram, terminal, practice, gaps };
}

function arrange(lesson: Lesson, video: SupportVideo | null, extra: LessonExtra | null): ContentBlock[] {
  const blocks = [...lesson.contentBlocks]
    .filter((block) => !(extra?.practice && block.type === "TIP" && block.id === `${lesson.id}-practice`))
    .sort((a, b) => a.order - b.order);
  const extras = extra ? extraBlocks(lesson, extra) : { diagram: null, terminal: null, practice: null, gaps: null };

  const insertAfter = (predicate: (block: ContentBlock) => boolean, block: ContentBlock | null, fallbackEnd = true) => {
    if (!block || blocks.some((item) => item.id === block.id)) return;
    const index = blocks.findIndex(predicate);
    if (index >= 0) blocks.splice(index + 1, 0, block);
    else if (fallbackEnd) blocks.push(block);
  };
  const insertBefore = (predicate: (block: ContentBlock) => boolean, block: ContentBlock | null) => {
    if (!block || blocks.some((item) => item.id === block.id)) return;
    const index = blocks.findIndex(predicate);
    if (index >= 0) blocks.splice(index, 0, block);
    else blocks.push(block);
  };

  insertAfter((block) => block.type === "KEY_CONCEPT", extras.diagram);
  const lastCode = [...blocks].reverse().find((block) => block.type === "CODE");
  if (lastCode) insertAfter((block) => block.id === lastCode.id, extras.terminal);
  else insertBefore((block) => block.type === "WARNING", extras.terminal);
  insertBefore((block) => block.type === "WARNING", extras.practice);
  insertBefore((block) => block.type === "WARNING", extras.gaps);

  if (video && !blocks.some((block) => block.type === "VIDEO")) {
    const ownVideo = video.url.startsWith("/");
    blocks.splice(Math.min(1, blocks.length), 0, {
      id: `${lesson.id}-video`,
      type: "VIDEO",
      order: 0,
      content: {
        es: {
          title: video.es,
          text: ownVideo
            ? "Video corto de esta lección, con voz en español. Refuerza la idea antes de la práctica."
            : "Opcional: la lección se aprueba sin verlo, pero ayuda a fijar la idea.",
          videoUrl: video.url,
        },
        en: {
          title: video.en,
          text: ownVideo
            ? "Short video for this lesson. The voice is Spanish. It reinforces the idea before the practice."
            : "Optional: you can pass the lesson without it, but it helps the idea stick.",
          videoUrl: video.url,
        },
      },
    });
  }

  return blocks.map((block, index) => ({ ...block, order: index + 1 }));
}

function toQuizQuestion(lessonId: string, item: ExtraQuestion, index: number): QuizQuestion {
  if (item.type === "TRUE_FALSE") {
    return {
      id: `quiz-${lessonId}-x${index + 1}`,
      type: "TRUE_FALSE",
      question: item.question,
      correctAnswer: item.correct ? "true" : "false",
      explanation: item.explanation,
      points: 5,
    };
  }
  const shuffled = item.options
    ? shuffleOptions(`${lessonId}-x${index}`, item.options, Number(item.correct))
    : { options: undefined, correct: Number(item.correct) };
  return {
    id: `quiz-${lessonId}-x${index + 1}`,
    type: "MULTIPLE_CHOICE",
    question: item.question,
    options: shuffled.options,
    correctAnswer: String(shuffled.correct),
    explanation: item.explanation,
    points: 5,
  };
}

function trueFalseFrom(question: QuizQuestion): QuizQuestion | null {
  if (!question.options || Array.isArray(question.correctAnswer)) return null;
  const wrong = question.options.es.findIndex((_, index) => String(index) !== question.correctAnswer);
  if (wrong < 0) return null;
  return {
    id: `${question.id}-tf`,
    type: "TRUE_FALSE",
    question: {
      es: `${question.question.es} → «${question.options.es[wrong]}»`,
      en: `${question.question.en} → "${question.options.en[wrong]}"`,
    },
    correctAnswer: "false",
    explanation: question.explanation,
    points: 5,
  };
}

function asExercises(lesson: Lesson, questions: QuizQuestion[]): Exercise[] {
  return questions.map((question, index) => ({
    id: `ex-${lesson.id}-${index + 1}`,
    lessonId: lesson.id,
    slug: `${lesson.slug}-ex-${index + 1}`,
    type: question.type,
    question: question.question,
    options: question.options,
    correctAnswer: question.correctAnswer,
    explanation: question.explanation,
    hints: { es: [question.explanation.es], en: [question.explanation.en] },
    order: index + 1,
  }));
}

export function enrichLesson(lesson: Lesson): Lesson {
  const level = levelOf(lesson);
  const extra = level == null ? null : extraFor(level, lesson.slug);
  const contentBlocks = arrange(lesson, videoFor(lesson), extra);

  let quiz = lesson.quiz;
  let exercises = lesson.exercises;

  if (!quiz && extra?.quiz?.length) {
    quiz = {
      id: `quiz-${lesson.id}`,
      lessonId: lesson.id,
      questions: extra.quiz.map((item, index) => toQuizQuestion(lesson.id, item, index)),
      passingScore: 70,
    };
  } else if (quiz && extra?.quiz?.length) {
    const added = extra.quiz.map((item, index) => toQuizQuestion(lesson.id, item, index));
    if (exercises.length === 0) {
      exercises = asExercises(lesson, quiz.questions);
      quiz = { ...quiz, questions: added };
    } else {
      quiz = { ...quiz, questions: [...quiz.questions, ...added] };
    }
  } else if (quiz) {
    if (level !== 0 && quiz.questions.length < 4) {
      const extra = quiz.questions.map(trueFalseFrom).filter((item): item is QuizQuestion => item !== null);
      quiz = { ...quiz, questions: [...quiz.questions, ...extra] };
    }
    if (exercises.length === 0) exercises = asExercises(lesson, quiz.questions.slice(0, 3));
  }

  return {
    ...lesson,
    duration: level === 0 ? lesson.duration : Math.max(lesson.duration, 30),
    contentBlocks,
    quiz,
    exercises,
  };
}

export function enrichLab(lab: Lab, lesson?: Lesson): Lab {
  if (!lesson) return lab;
  const level = levelOf(lesson);
  const practice = level == null ? null : extraFor(level, lesson.slug)?.practice;
  if (practice) {
    return {
      ...lab,
      title: { es: `Práctica: ${practice.title.es}`, en: `Practice: ${practice.title.en}` },
      description: practice.goal,
      instructions: {
        es: practice.steps.map((step, index) => ({
          step: index + 1,
          instruction: step.command ? `${step.instruction.es}\n$ ${step.command}` : step.instruction.es,
          expectedResult: step.expected.es,
        })),
        en: practice.steps.map((step, index) => ({
          step: index + 1,
          instruction: step.command ? `${step.instruction.en}\n$ ${step.command}` : step.instruction.en,
          expectedResult: step.expected.en,
        })),
      },
      validationCriteria: practice.steps
        .filter((step) => step.command)
        .map((step) => ({ type: "command_output", check: step.command!, expected: step.expected.es })),
    };
  }
  if (lab.validationCriteria.length > 0) return lab;
  const command = firstCommand(lesson, "es");
  return {
    ...lab,
    validationCriteria: [
      { type: "command_output", check: command, expected: "Termina sin error" },
      {
        type: "custom",
        check: "Provoca el fallo de la lección y restaura el estado",
        expected: "Una frase con la causa y la corrección",
      },
    ],
  };
}
