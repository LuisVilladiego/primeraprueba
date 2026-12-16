import { useTranslation } from "@/hooks/useTranslation";
import { useUserStore } from "@/stores/userStore";
import { useProgressStore } from "@/stores/progressStore";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { listCourses } from "@/content/catalog";
import { 
  Award, 
  Lock, 
  CheckCircle, 
  Star,
} from "lucide-react";

interface Certificate {
  id: string;
  examId: string;
  moduleId: string;
  title: { es: string; en: string };
  description: { es: string; en: string };
  level: number;
  icon: string;
  color: string;
}

const palette = [
  "from-blue-500 to-cyan-500",
  "from-green-500 to-emerald-500",
  "from-purple-500 to-pink-500",
  "from-orange-500 to-red-500",
  "from-indigo-500 to-blue-500",
  "from-red-500 to-rose-500",
  "from-sky-500 to-blue-500",
  "from-teal-500 to-green-600",
];

const certificates: Certificate[] = listCourses().map(({ module }) => ({
  id: module.id,
  examId: `exam-level-${module.level}`,
  moduleId: module.id,
  title: module.title,
  description: module.description,
  level: module.level,
  icon: module.icon,
  color: palette[module.level % palette.length],
}));

export function CertificatesPage() {
  const { locale } = useTranslation();
  const { name } = useUserStore();
  const { getModuleProgress, passedExams } = useProgressStore();

  const getCertificateStatus = (cert: Certificate) => {
    if (passedExams.includes(cert.examId)) return "earned";
    if (getModuleProgress(cert.moduleId) > 0) return "in-progress";
    return "locked";
  };

  const earnedCertificates = certificates.filter(
    (c) => getCertificateStatus(c) === "earned"
  );

  return (
    <div className="mx-auto max-w-5xl">
      {/* Header */}
      <div className="mb-8 animate-[fade-in-up_0.4s_ease-out]">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500">
            <Award className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {locale === "es" ? "Mis Certificados" : "My Certificates"}
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              {locale === "es"
                ? "Obtén certificados completando niveles y aprobando exámenes"
                : "Earn certificates by completing levels and passing exams"}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <Card className="mb-8 p-6 animate-[fade-in-up_0.4s_ease-out_0.1s_both]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-zinc-500">
              {locale === "es" ? "Certificados obtenidos" : "Certificates earned"}
            </p>
            <p className="text-3xl font-bold text-zinc-900 dark:text-white">
              {earnedCertificates.length} / {certificates.length}
            </p>
          </div>
        </div>
      </Card>

      {/* Earned Certificates */}
      {earnedCertificates.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
            {locale === "es" ? "Certificados Obtenidos" : "Earned Certificates"}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {earnedCertificates.map((cert, index) => (
              <Card
                key={cert.id}
                hover
                className="overflow-hidden animate-[fade-in-up_0.4s_ease-out_both]"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className={`h-2 bg-gradient-to-r ${cert.color}`} />
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 text-3xl dark:from-amber-900/30 dark:to-orange-900/30">
                      {cert.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-zinc-900 dark:text-white">
                          {cert.title[locale as "es" | "en"]}
                        </h3>
                        <Badge variant="success" size="sm">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          {locale === "es" ? "Obtenido" : "Earned"}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-zinc-500">
                        {cert.description[locale as "es" | "en"]}
                      </p>
                      <div className="mt-3 flex items-center gap-4 text-sm text-zinc-500">
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          {locale === "es" ? "Nivel" : "Level"} {cert.level}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Available Certificates */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
          {locale === "es" ? "Certificados Disponibles" : "Available Certificates"}
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {certificates
            .filter((c) => getCertificateStatus(c) !== "earned")
            .map((cert, index) => {
              const status = getCertificateStatus(cert);
              const isLocked = status === "locked";
              const isInProgress = status === "in-progress";
              const progress = getModuleProgress(cert.moduleId);

              return (
                <Card
                  key={cert.id}
                  hover={!isLocked}
                  className={`overflow-hidden transition-all animate-[fade-in-up_0.4s_ease-out_both] ${
                    isLocked ? "opacity-60" : ""
                  }`}
                  style={{ animationDelay: `${0.3 + index * 0.05}s` }}
                >
                  <div className={`h-2 bg-gradient-to-r ${isLocked ? "from-zinc-300 to-zinc-400 dark:from-zinc-600 dark:to-zinc-700" : cert.color}`} />
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-lg text-2xl ${
                        isLocked 
                          ? "bg-zinc-100 dark:bg-zinc-800" 
                          : "bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30"
                      }`}>
                        {isLocked ? <Lock className="h-5 w-5 text-zinc-400" /> : cert.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate font-medium text-zinc-900 dark:text-white">
                            {cert.title[locale as "es" | "en"]}
                          </h3>
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          {locale === "es" ? "Nivel" : "Level"} {cert.level}
                        </p>
                      </div>
                    </div>
                    
                    <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                      {cert.description[locale as "es" | "en"]}
                    </p>

                    {isInProgress && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-zinc-500">
                            {locale === "es" ? "Progreso" : "Progress"}
                          </span>
                          <span className="font-medium text-zinc-700 dark:text-zinc-300">
                            {progress}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${cert.color} transition-all duration-500`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {isLocked && (
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-zinc-400">
                        <Lock className="h-3 w-3" />
                        {locale === "es" 
                          ? "Completa las lecciones y aprueba el examen del nivel"
                          : "Complete the lessons and pass the level exam"}
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
        </div>
      </div>

      {/* Certificate Preview Modal placeholder */}
      {earnedCertificates.length > 0 && (
        <Card className="mt-8 p-6 animate-[fade-in-up_0.4s_ease-out_0.5s_both]">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/20 dark:to-orange-900/20">
              <Award className="h-10 w-10 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
              {locale === "es" 
                ? `¡Felicidades, ${name}!` 
                : `Congratulations, ${name}!`}
            </h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {locale === "es"
                ? `Has obtenido ${earnedCertificates.length} certificado${earnedCertificates.length > 1 ? "s" : ""}. ¡Sigue aprendiendo para desbloquear más!`
                : `You've earned ${earnedCertificates.length} certificate${earnedCertificates.length > 1 ? "s" : ""}. Keep learning to unlock more!`}
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
