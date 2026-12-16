import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useAchievementTracker } from "@/hooks/useAchievementTracker";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useSettingsStore } from "@/stores/settingsStore";
import { cn } from "@/lib/utils";

export function MainLayout() {
  const { sidebarCollapsed } = useSettingsStore();
  const { pathname } = useLocation();
  useAchievementTracker();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <Sidebar />
      <div
        className={cn(
          "flex flex-1 flex-col transition-all duration-300",
          sidebarCollapsed ? "ml-16" : "ml-64"
        )}
      >
        <Header />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
