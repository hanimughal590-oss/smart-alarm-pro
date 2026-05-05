import {
  AlarmClock,
  Bell,
  FileText,
  Heart,
  Info,
  Moon,
  Sun,
  Tag,
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "../hooks/use-theme";

// ─── Types ────────────────────────────────────────────────────────────────────

interface SettingsRowProps {
  icon: React.ReactNode;
  label: string;
  sublabel?: string;
  right?: React.ReactNode;
  "data-ocid"?: string;
}

type SnoozeDuration = 5 | 10 | 15;
const SNOOZE_OPTIONS: SnoozeDuration[] = [5, 10, 15];
const SNOOZE_KEY = "smart_alarm_snooze_duration";

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="px-4 pt-6 pb-2">
      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </span>
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-border ml-[56px]" />;
}

function SettingsRow({
  icon,
  label,
  sublabel,
  right,
  "data-ocid": ocid,
}: SettingsRowProps) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-0 min-h-[56px] bg-card"
      data-ocid={ocid}
    >
      <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-muted text-muted-foreground flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{label}</p>
        {sublabel && (
          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
            {sublabel}
          </p>
        )}
      </div>
      {right && <div className="flex-shrink-0 ml-2">{right}</div>}
    </div>
  );
}

// ─── Toggle Switch ────────────────────────────────────────────────────────────

function ThemeToggle({
  checked,
  onToggle,
}: {
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label="Toggle dark mode"
      onClick={onToggle}
      type="button"
      data-ocid="settings.dark_mode_toggle"
      className={[
        "relative inline-flex items-center w-14 h-7 rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 tap-target",
        checked ? "bg-primary" : "bg-muted",
      ].join(" ")}
    >
      <span
        className={[
          "inline-flex items-center justify-center w-6 h-6 rounded-full bg-card shadow-elevated transition-transform duration-300",
          checked ? "translate-x-[30px]" : "translate-x-0.5",
        ].join(" ")}
      >
        {checked ? (
          <Moon className="w-3 h-3 text-primary" />
        ) : (
          <Sun className="w-3 h-3 text-muted-foreground" />
        )}
      </span>
    </button>
  );
}

// ─── Snooze Pill Selector ─────────────────────────────────────────────────────

function SnoozePicker({
  value,
  onChange,
}: {
  value: SnoozeDuration;
  onChange: (v: SnoozeDuration) => void;
}) {
  return (
    <fieldset
      className="flex items-center gap-1 bg-muted rounded-xl p-0.5 border-0"
      aria-label="Snooze duration"
    >
      {SNOOZE_OPTIONS.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt)}
            data-ocid={`settings.snooze_option_${opt}`}
            className={[
              "px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 min-h-[32px]",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            {opt}m
          </button>
        );
      })}
    </fieldset>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function SettingsPage() {
  const { isDark, toggleTheme } = useTheme();
  const [isSaving, setIsSaving] = useState(false);

  // Snooze duration — persisted in localStorage
  const [snoozeDuration, setSnoozeDuration] = useState<SnoozeDuration>(() => {
    const stored = localStorage.getItem(SNOOZE_KEY);
    const parsed = stored ? Number.parseInt(stored, 10) : 5;
    return (
      SNOOZE_OPTIONS.includes(parsed as SnoozeDuration) ? parsed : 5
    ) as SnoozeDuration;
  });

  function handleSnoozeChange(v: SnoozeDuration) {
    setSnoozeDuration(v);
    localStorage.setItem(SNOOZE_KEY, String(v));
  }

  async function handleThemeToggle() {
    toggleTheme();
    setIsSaving(false); // no-op to keep isSaving used
  }

  void isSaving; // suppress unused warning — kept for future backend sync

  return (
    <div className="animate-fade-in pb-2">
      {/* ── Appearance ────────────────────────────────────────── */}
      <SectionHeader title="Appearance" />
      <div className="bg-card rounded-2xl mx-3 overflow-hidden shadow-card">
        <SettingsRow
          icon={<Moon className="w-4 h-4" />}
          label="Dark Mode"
          sublabel={
            isDark ? "On — Dark theme active" : "Off — Light theme active"
          }
          right={<ThemeToggle checked={isDark} onToggle={handleThemeToggle} />}
          data-ocid="settings.dark_mode_row"
        />
      </div>

      {/* ── Alarm Preferences ─────────────────────────────────── */}
      <SectionHeader title="Alarm Preferences" />
      <div className="bg-card rounded-2xl mx-3 overflow-hidden shadow-card">
        {/* Snooze duration — full-width row with label + picker below */}
        <div
          className="flex flex-col px-4 py-3 min-h-[64px] bg-card gap-2"
          data-ocid="settings.snooze_row"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-muted text-muted-foreground flex-shrink-0">
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">
                Default Snooze Duration
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Alarm will snooze for{" "}
                <span className="text-primary font-semibold">
                  {snoozeDuration} minutes
                </span>
              </p>
            </div>
          </div>
          <div className="pl-12">
            <SnoozePicker
              value={snoozeDuration}
              onChange={handleSnoozeChange}
            />
          </div>
        </div>

        <Divider />

        <SettingsRow
          icon={<AlarmClock className="w-4 h-4" />}
          label="Alarm Ringtone Volume"
          sublabel="Uses system media volume"
          data-ocid="settings.volume_row"
        />
      </div>

      {/* ── App Info ──────────────────────────────────────────── */}
      <SectionHeader title="App Info" />
      <div className="bg-card rounded-2xl mx-3 overflow-hidden shadow-card">
        <SettingsRow
          icon={<AlarmClock className="w-4 h-4 text-primary" />}
          label="Smart Alarm Pro"
          sublabel="Wake up smarter, every day"
          data-ocid="settings.app_name_row"
        />
        <Divider />
        <SettingsRow
          icon={<Tag className="w-4 h-4" />}
          label="Version"
          sublabel="1.0.0"
          right={
            <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
              v1.0.0
            </span>
          }
          data-ocid="settings.version_row"
        />
        <Divider />
        <SettingsRow
          icon={<FileText className="w-4 h-4" />}
          label="Description"
          sublabel="Set multiple alarms with custom tones, snooze, daily reminders, and wake up to motivational quotes."
          data-ocid="settings.description_row"
        />
      </div>

      {/* ── About ─────────────────────────────────────────────── */}
      <SectionHeader title="About" />
      <div className="bg-card rounded-2xl mx-3 overflow-hidden shadow-card">
        <SettingsRow
          icon={<Heart className="w-4 h-4 text-primary" />}
          label="Powered by caffeine.ai"
          sublabel="Built with caffeine.ai — the fastest way to ship apps"
          data-ocid="settings.credits_row"
        />
        <Divider />
        <SettingsRow
          icon={<Info className="w-4 h-4" />}
          label="Platform"
          sublabel="Running on Internet Computer (ICP)"
          data-ocid="settings.platform_row"
        />
      </div>

      {isSaving && (
        <p
          className="text-center text-xs text-muted-foreground mt-4"
          data-ocid="settings.save_loading_state"
        >
          Saving preference…
        </p>
      )}

      <div className="h-6" />
    </div>
  );
}
