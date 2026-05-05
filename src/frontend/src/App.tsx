import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { Layout } from "./components/Layout";
import { SplashScreen } from "./components/SplashScreen";
import { ThemeContext } from "./context/ThemeContext";
import type { TabType } from "./types";

const AlarmsPage = lazy(() =>
  import("./pages/AlarmsPage").then((m) => ({ default: m.AlarmsPage })),
);
const FavoritesPage = lazy(() =>
  import("./pages/FavoritesPage").then((m) => ({ default: m.FavoritesPage })),
);
const SettingsPage = lazy(() =>
  import("./pages/SettingsPage").then((m) => ({ default: m.SettingsPage })),
);

export default function App() {
  const [splashVisible, setSplashVisible] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("alarms");
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    const timer = setTimeout(() => setSplashVisible(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <SplashScreen visible={splashVisible} />

      {!splashVisible && (
        <Layout activeTab={activeTab} onTabChange={setActiveTab}>
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-48">
                <div className="w-8 h-8 rounded-full bg-primary animate-pulse" />
              </div>
            }
          >
            {activeTab === "alarms" && <AlarmsPage />}
            {activeTab === "favorites" && (
              <FavoritesPage
                onNavigateToAlarms={() => setActiveTab("alarms")}
              />
            )}
            {activeTab === "settings" && <SettingsPage />}
          </Suspense>
        </Layout>
      )}
    </ThemeContext.Provider>
  );
}
