import { Bell } from "lucide-react";
import type { ReactNode } from "react";
import type { TabType } from "../types";
import { AdBanner } from "./AdBanner";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: ReactNode;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  headerRight?: ReactNode;
}

const TAB_TITLES: Record<TabType, string> = {
  alarms: "Smart Alarm Pro",
  favorites: "Favorite Alarms",
  settings: "Settings",
};

export function Layout({
  children,
  activeTab,
  onTabChange,
  headerRight,
}: LayoutProps) {
  return (
    <div className="min-h-dvh w-full flex justify-center bg-background">
      <div
        className="relative w-full flex flex-col"
        style={{ maxWidth: 430, minHeight: "100dvh" }}
      >
        {/* Header */}
        <header
          className="flex items-center gap-3 px-4 bg-card border-b border-border shadow-card"
          style={{ height: 58, minHeight: 58 }}
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "oklch(var(--accent-alarm))" }}
          >
            <Bell
              className="w-4 h-4"
              style={{ color: "oklch(0.11 0 0)" }}
              strokeWidth={2.5}
            />
          </div>
          <h1 className="flex-1 font-display font-bold text-base text-foreground truncate">
            {TAB_TITLES[activeTab]}
          </h1>
          {headerRight ? (
            <div className="flex items-center gap-2">{headerRight}</div>
          ) : null}
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden bg-background">
          {children}
        </main>

        {/* Bottom navigation */}
        <BottomNav activeTab={activeTab} onTabChange={onTabChange} />

        {/* Ad banner */}
        <AdBanner />
      </div>
    </div>
  );
}
