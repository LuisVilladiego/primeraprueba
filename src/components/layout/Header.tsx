import { useTranslation } from "@/hooks/useTranslation";
import { useUserStore } from "@/stores/userStore";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "./ThemeToggle";
import { Flame, Menu, Star, Zap } from "lucide-react";

export function Header({ onMenu }: { onMenu: () => void }) {
  const { t } = useTranslation();
  const { stats } = useUserStore();

  return (
    <header className="sticky top-0 z-30 flex min-h-14 items-center justify-between gap-2 border-b border-zinc-200 bg-white/80 px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80 sm:min-h-16 sm:px-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Abrir menú"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900/30">
            <Star className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-zinc-500">{t("dashboard.totalXP")}</p>
            <p className="font-semibold text-zinc-900 dark:text-white">{stats.totalXp.toLocaleString()}</p>
          </div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-white sm:hidden">{stats.totalXp.toLocaleString()}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
            <Zap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-zinc-500">{t("dashboard.currentLevel")}</p>
            <p className="font-semibold text-zinc-900 dark:text-white">{stats.level}</p>
          </div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-white sm:hidden">{stats.level}</p>
        </div>
        <div className="hidden items-center gap-1.5 sm:flex">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
            <Flame className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-zinc-500">{t("dashboard.studyStreak")}</p>
            <p className="font-semibold text-zinc-900 dark:text-white">
              {stats.streakDays} {t("dashboard.days")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <ThemeToggle />
        <LanguageSelector />
      </div>
    </header>
  );
}
