import { useEffect } from "react";
import { useUserStore } from "@/stores/userStore";
import { useAchievementsStore } from "@/stores/achievementsStore";
import { useProgressStore } from "@/stores/progressStore";

export function useAchievementTracker() {
  const { stats, commandsExecuted } = useUserStore();
  const { checkAchievement, unlockedAchievements } = useAchievementsStore();
  const passedExams = useProgressStore((state) => state.passedExams);

  useEffect(() => {
    checkAchievement("first-lesson", stats.lessonsCompleted);
    checkAchievement("lesson-master", stats.lessonsCompleted);
    checkAchievement("first-exam", stats.examsPassed);
    checkAchievement("exam-ace", stats.examsPassed);
    checkAchievement("lab-rat", stats.labsCompleted);
    checkAchievement("lab-expert", stats.labsCompleted);
    checkAchievement("terminal-newbie", commandsExecuted);
    checkAchievement("command-warrior", commandsExecuted);
    checkAchievement("terminal-master", commandsExecuted);
    checkAchievement("streak-starter", stats.streakDays);
    checkAchievement("streak-warrior", stats.streakDays);
    checkAchievement("streak-legend", stats.streakDays);
    checkAchievement("level-0-complete", passedExams.includes("exam-level-0") ? 1 : 0);
    checkAchievement("xp-collector", stats.totalXp);
    checkAchievement("xp-master", stats.totalXp);
  }, [stats, commandsExecuted, passedExams, checkAchievement]);

  return { unlockedCount: unlockedAchievements.length };
}
