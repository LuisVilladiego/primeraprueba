import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useAchievementTracker } from "@/hooks/useAchievementTracker";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useSettingsStore } from "@/stores/settingsStore";
import { cn } from "@/lib/utils";

export function MainLayout() {
  const { sidebarCollapsed } = useSettingsStore();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  useAchievementTracker();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-zinc-50 dark:bg-zinc-900">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col transition-all duration-300",
          sidebarCollapsed ? "md:ml-16" : "md:ml-64",
        )}
      >
        <Header onMenu={() => setMobileOpen(true)} />
        <main className="min-w-0 flex-1 overflow-x-hidden p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
