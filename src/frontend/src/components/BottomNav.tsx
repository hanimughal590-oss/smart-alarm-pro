import { AlarmClock, Settings, Star } from "lucide-react";
import type { TabType } from "../types";

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const TABS: { id: TabType; label: string; Icon: React.ElementType }[] = [
  { id: "alarms", label: "Alarms", Icon: AlarmClock },
  { id: "favorites", label: "Favorites", Icon: Star },
  { id: "settings", label: "Settings", Icon: Settings },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav
      className="flex items-stretch bg-card border-t border-border"
      style={{ minHeight: 60 }}
      aria-label="Bottom navigation"
    >
      {TABS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            data-ocid={`nav.${id}_tab`}
            onClick={() => onTabChange(id)}
            className={[
              "flex-1 flex flex-col items-center justify-center gap-1 tap-target transition-smooth select-none",
              isActive
                ? "text-accent-alarm"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
            style={
              isActive ? { color: "oklch(var(--accent-alarm))" } : undefined
            }
            aria-current={isActive ? "page" : undefined}
          >
            <Icon
              className={[
                "w-5 h-5 transition-smooth",
                isActive ? "scale-110" : "",
              ].join(" ")}
              strokeWidth={isActive ? 2.5 : 1.8}
            />
            <span
              className={[
                "text-xs font-body transition-smooth",
                isActive ? "font-semibold" : "font-normal",
              ].join(" ")}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
