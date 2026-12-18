import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";
import { useProgressStore } from "@/stores/progressStore";
import { useUserStore } from "@/stores/userStore";
import { useActiveCourse } from "@/content/useActiveCourse";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { 
  ArrowLeft, 
  ArrowRight, 
  Clock, 
  CheckCircle2,
  Lightbulb,
  AlertTriangle,
  Info,
  Code,
  BookOpen,
  Target,
} from "lucide-react";
import type { ContentBlock } from "@/types";
import { CodeWindow, Markdown } from "@/components/lesson/Markdown";
import { DiagramView } from "@/components/lesson/DiagramView";
import { GuidedPractice } from "@/components/lesson/GuidedPractice";
import { TerminalDemo } from "@/components/lesson/TerminalDemo";
import { VideoBlock } from "@/components/lesson/VideoBlock";
import { CodeRepair } from "@/components/lesson/CodeRepair";
import { pooChallengeFor } from "@/content/pooChallenges";
import { LessonChecks } from "./LessonChecks";

const calloutStyles: Record<string, { icon: typeof Info; bg: string; border: string; tone: string }> = {
  KEY_CONCEPT: { icon: Lightbulb, bg: "bg-blue-50 dark:bg-blue-900/20", border: "border-blue-200 dark:border-blue-800", tone: "text-blue-600 dark:text-blue-400" },
  TIP: { icon: Target, bg: "bg-green-50 dark:bg-green-900/20", border: "border-green-200 dark:border-green-800", tone: "text-green-600 dark:text-green-400" },
  WARNING: { icon: AlertTriangle, bg: "bg-amber-50 dark:bg-amber-900/20", border: "border-amber-200 dark:border-amber-800", tone: "text-amber-600 dark:text-amber-400" },
};

function ContentBlockRenderer({ block, locale }: { block: ContentBlock; locale: "es" | "en" }) {
  const content = block.content[locale] ?? block.content.es;

  if (block.type === "VIDEO" && content.videoUrl) {
    return <VideoBlock url={content.videoUrl} title={content.title} text={content.text} locale={locale} />;
  }

  if (block.type === "DIAGRAM" && content.diagramData) {
    return <DiagramView title={content.title} data={content.diagramData} />;
  }

  if (content.practiceSteps && content.practiceSteps.length > 0) {
    return <GuidedPractice title={content.title} goal={content.goal} steps={content.practiceSteps} locale={locale} />;
  }

  if (content.terminalCommands && content.terminalCommands.length > 0) {
    return <TerminalDemo title={content.title} commands={content.terminalCommands} locale={locale} />;
  }

  if (block.type === "CODE") {
    const code = content.code ?? content.text ?? "";
    return (
      <div>
        {content.title && <h3 className="mb-2 flex items-center gap-2 font-semibold"><Code className="h-4 w-4" />{content.title}</h3>}
        <CodeWindow code={code} />
      </div>
    );
  }

  const style = calloutStyles[block.type];
  if (style) {
    const Icon = style.icon;
    return (
      <div className={`rounded-xl border p-4 ${style.bg} ${style.border}`}>
        <div className="flex items-start gap-3">
          <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.tone}`} />
          <div className="min-w-0 flex-1">
            {content.title && <h3 className="mb-1 font-semibold">{content.title}</h3>}
            {content.text && <Markdown text={content.text} />}
            {content.items && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {content.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {content.title && <h2 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-white">{content.title}</h2>}
      {content.text && <Markdown text={content.text} />}
      {content.items && (
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {content.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      {content.code && <div className="mt-3"><CodeWindow code={content.code} /></div>}
    </div>
  );
}

export function LessonPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t, tBilingual, locale } = useTranslation();
  const { markAsCompleted, markAsStarted, getProgress } = useProgressStore();
  const { updateStats, incrementXp, recordStudyDay, stats } = useUserStore();

  const [quizPassed, setQuizPassed] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizAttempt, setQuizAttempt] = useState(0);
  const [codePassed, setCodePassed] = useState(false);
  const course = useActiveCourse();
  const lesson = course?.contentBySlug[slug || ""];
  const currentIndex = course && lesson ? course.lessons.findIndex((item) => item.slug === slug) : -1;
  const prevLesson = course && currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
  const nextLesson = course && currentIndex >= 0 && currentIndex < course.lessons.length - 1
    ? course.lessons[currentIndex + 1]
    : null;

  useEffect(() => {
    if (!lesson) return;
    const open = !lesson.quiz || lesson.quiz.questions.length === 0;
    setQuizPassed(open);
    setQuizFinished(open);
    setQuizAttempt(0);
    setCodePassed(lesson.moduleId !== "level-17" || !pooChallengeFor(lesson.slug));
  }, [lesson?.id, lesson?.quiz?.questions.length, lesson?.moduleId, lesson?.slug]);

  const lessonId = lesson?.id;
  const status = lessonId ? getProgress("LESSON", lessonId)?.status : undefined;
  useEffect(() => {
    if (lessonId && (!status || status === "NOT_STARTED")) markAsStarted("LESSON", lessonId);
  }, [lessonId, status, markAsStarted]);

  if (!course) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <p className="text-zinc-500">
          {locale === "es" ? "Nivel no encontrado" : "Level not found"}
        </p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <p className="text-zinc-500">
          {locale === "es" ? "Lección no encontrada" : "Lesson not found"}
        </p>
      </div>
    );
  }

  const progress = getProgress("LESSON", lesson.id);
  const isCompleted = progress?.status === "COMPLETED" || progress?.status === "MASTERED";

  const handleComplete = () => {
    markAsCompleted("LESSON", lesson.id, 100);
    incrementXp(50);
    recordStudyDay();
    updateStats({
      lessonsCompleted: stats.lessonsCompleted + 1,
    });

    if (nextLesson) {
      navigate(`${course.coursePath}/lessons/${nextLesson.slug}`);
    } else {
      navigate(course.coursePath);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm text-zinc-500">
        <Link to={course.coursePath} className="hover:text-zinc-900 dark:hover:text-white">
          {t("roadmap.level")} {course.level}
        </Link>
        <span>/</span>
        <span className="text-zinc-900 dark:text-white">
          {tBilingual(lesson.title)}
        </span>
      </div>

      {/* Lesson Header */}
      <Card className="mb-8 p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Badge variant="primary">
                <BookOpen className="mr-1 h-3 w-3" />
                {t("learning.lesson")} {currentIndex + 1}
              </Badge>
              {isCompleted && (
                <Badge variant="success">
                  <CheckCircle2 className="mr-1 h-3 w-3" />
                  {t("progress.completed")}
                </Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {tBilingual(lesson.title)}
            </h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {tBilingual(lesson.description)}
            </p>
          </div>
          <div className="flex items-center gap-2 text-zinc-500">
            <Clock className="h-5 w-5" />
            <span>{lesson.duration} {t("common.min")}</span>
          </div>
        </div>

        <div className="mt-4">
          <Progress
            value={currentIndex + 1}
            max={course.lessons.length}
            size="sm"
            showLabel
            label={`${t("learning.lesson")} ${currentIndex + 1}/${course.lessons.length}`}
          />
        </div>
      </Card>

      {/* Lesson Content */}
      <Card className="mb-8 p-6">
        <div className="space-y-6">
          {lesson.contentBlocks.map((block) => (
            <ContentBlockRenderer key={block.id} block={block} locale={locale === "en" ? "en" : "es"} />
          ))}
        </div>

        {lesson.moduleId === "level-17" && pooChallengeFor(lesson.slug) && (
          <CodeRepair
            key={lesson.id}
            challenge={pooChallengeFor(lesson.slug)!}
            locale={locale === "en" ? "en" : "es"}
            onPassed={setCodePassed}
          />
        )}

        <LessonChecks
          key={`${lesson.id}-${quizAttempt}`}
          exercises={lesson.exercises}
          questions={lesson.quiz?.questions ?? []}
          passingScore={lesson.quiz?.passingScore ?? 70}
          locale={locale === "en" ? "en" : "es"}
          onQuizPassed={(passed) => {
            setQuizPassed(passed);
            setQuizFinished(true);
          }}
        />

        {!isCompleted && (
          <div className="mt-8 flex flex-col items-center gap-3">
            {((quizFinished && !quizPassed) || !codePassed) && (
              <p className="text-sm text-zinc-500">
                {locale === "es"
                  ? "Supera el desafío final, y la corrección de código cuando la lección la pide, para poder completarla."
                  : "Pass the final challenge, and the code fix when the lesson asks for it, to complete it."}
              </p>
            )}
            <Button variant="primary" size="lg" onClick={handleComplete} disabled={!quizPassed || !codePassed}>
              <CheckCircle2 className="mr-2 h-5 w-5" />
              {locale === "es" ? "Marcar como completada" : "Mark as completed"}
            </Button>
          </div>
        )}
      </Card>

      {/* Navigation */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        {prevLesson ? (
          <Link to={`${course.coursePath}/lessons/${prevLesson.slug}`} className="sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("learning.previousLesson")}
            </Button>
          </Link>
        ) : (
          <div />
        )}

        {nextLesson ? (
          <Link to={`${course.coursePath}/lessons/${nextLesson.slug}`} className="sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto">
              {t("learning.nextLesson")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        ) : (
          <Link to={course.coursePath} className="sm:w-auto">
            <Button variant="primary" className="w-full sm:w-auto">
              {locale === "es" ? "Volver al curso" : "Back to course"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
