import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { AlarmClock, Star, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { useBackend } from "../hooks/use-backend";
import { ALARM_TONES, DAY_LABELS } from "../types";
import type { AlarmPreset } from "../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(hour: bigint, minute: bigint): string {
  return `${String(Number(hour)).padStart(2, "0")}:${String(Number(minute)).padStart(2, "0")}`;
}

function getRepeatLabel(days: boolean[]): string {
  const active = days
    .map((on, i) => (on ? DAY_LABELS[i] : null))
    .filter(Boolean);
  if (active.length === 0) return "One time";
  if (active.length === 7) return "Every day";
  if (active.length === 5 && !days[0] && !days[6]) return "Weekdays";
  if (active.length === 2 && days[0] && days[6]) return "Weekends";
  return active.join(", ");
}

// ─── BackendAlarmPreset — matches backend.d.ts shape ─────────────────────────

interface BackendAlarmPreset {
  id: string;
  name: string;
  hour: bigint;
  minute: bigint;
  repeatDays: boolean[];
  toneId: string;
  createdAt: bigint;
  enabled: boolean;
  snoozeCount: bigint;
}

function toAlarmPreset(p: BackendAlarmPreset): AlarmPreset {
  return {
    id: p.id,
    name: p.name,
    hour: p.hour,
    minute: p.minute,
    repeatDays: p.repeatDays,
    toneId: p.toneId,
  };
}

// ─── FavoriteAlarmCard ────────────────────────────────────────────────────────

interface FavoriteAlarmCardProps {
  preset: AlarmPreset;
  index: number;
  onDelete: (id: string) => void;
  onUse: (preset: AlarmPreset) => void;
  isUsing: boolean;
}

function FavoriteAlarmCard({
  preset,
  index,
  onDelete,
  onUse,
  isUsing,
}: FavoriteAlarmCardProps) {
  const tone = ALARM_TONES.find((t) => t.id === preset.toneId);

  return (
    <div
      data-ocid={`favorites.item.${index + 1}`}
      className="rounded-2xl bg-card border border-border shadow-card p-4 animate-slide-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Top row: time + name + delete */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p
            className="alarm-time leading-none"
            style={{ color: "oklch(var(--accent-alarm))" }}
          >
            {formatTime(preset.hour, preset.minute)}
          </p>
          <p className="text-sm font-medium text-foreground mt-1 truncate">
            {preset.name || "Alarm Preset"}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {getRepeatLabel(preset.repeatDays)}
          </p>
        </div>

        {/* Star badge */}
        <div
          className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "oklch(var(--accent-snooze) / 0.15)" }}
        >
          <Star
            className="w-4 h-4"
            style={{ color: "oklch(var(--accent-snooze))" }}
            fill="currentColor"
          />
        </div>
      </div>

      {/* Tone + actions row */}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
        {tone && (
          <>
            <span className="text-base" aria-hidden>
              {tone.emoji}
            </span>
            <span className="text-xs text-muted-foreground flex-1 truncate">
              {tone.name}
            </span>
          </>
        )}
        {!tone && <span className="flex-1" />}

        {/* Use Alarm button */}
        <Button
          type="button"
          size="sm"
          data-ocid={`favorites.use_button.${index + 1}`}
          onClick={() => onUse(preset)}
          disabled={isUsing}
          className="h-9 px-3 rounded-xl text-xs font-semibold text-background transition-smooth tap-target"
          style={{ background: "oklch(var(--accent-alarm))" }}
        >
          {isUsing ? "Adding…" : "Use Alarm"}
        </Button>

        {/* Delete */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button
              type="button"
              aria-label="Delete favorite"
              data-ocid={`favorites.delete_button.${index + 1}`}
              className="tap-target w-9 h-9 rounded-xl bg-destructive/10 hover:bg-destructive/20 flex items-center justify-center text-destructive transition-smooth flex-shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent
            data-ocid={`favorites.delete_dialog.${index + 1}`}
            className="max-w-xs mx-auto rounded-2xl"
          >
            <AlertDialogHeader>
              <AlertDialogTitle>Remove from favorites?</AlertDialogTitle>
              <AlertDialogDescription>
                "{preset.name}" will be removed from your saved presets.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel
                data-ocid={`favorites.cancel_button.${index + 1}`}
              >
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                data-ocid={`favorites.confirm_button.${index + 1}`}
                onClick={() => onDelete(preset.id)}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Remove
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function FavoriteSkeleton({ index }: { index: number }) {
  return (
    <div
      className="rounded-2xl bg-card border border-border p-4 animate-pulse"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="h-9 w-28 rounded-lg bg-muted mb-2" />
          <div className="h-4 w-24 rounded bg-muted mb-1" />
          <div className="h-3 w-16 rounded bg-muted" />
        </div>
        <div className="w-9 h-9 rounded-xl bg-muted" />
      </div>
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
        <div className="w-5 h-5 rounded bg-muted" />
        <div className="h-3 w-20 rounded bg-muted flex-1" />
        <div className="h-9 w-24 rounded-xl bg-muted" />
        <div className="w-9 h-9 rounded-xl bg-muted" />
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div
      data-ocid="favorites.empty_state"
      className="flex flex-col items-center justify-center text-center py-20 px-6 animate-fade-in"
    >
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center mb-5 shadow-elevated"
        style={{ background: "oklch(var(--accent-snooze) / 0.12)" }}
      >
        <Star
          size={36}
          style={{ color: "oklch(var(--accent-snooze))" }}
          fill="currentColor"
        />
      </div>
      <h2 className="text-xl font-semibold text-foreground mb-2">
        No saved presets yet
      </h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
        Save an alarm as a favorite from the Alarms tab — tap the{" "}
        <AlarmClock className="inline w-4 h-4 align-middle" /> star icon on any
        alarm card.
      </p>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

interface FavoritesPageProps {
  onNavigateToAlarms?: () => void;
}

export function FavoritesPage({ onNavigateToAlarms }: FavoritesPageProps) {
  const { actor, isFetching } = useBackend();
  const [favorites, setFavorites] = useState<AlarmPreset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingId, setUsingId] = useState<string | null>(null);

  const loadFavorites = useCallback(async () => {
    if (!actor) return;
    setLoading(true);
    setError(null);
    try {
      const items = (await actor.getFavoriteAlarms()) as BackendAlarmPreset[];
      setFavorites(items.map(toAlarmPreset));
    } catch {
      setError("Could not load favorites. Please retry.");
    } finally {
      setLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    if (!actor || isFetching) return;
    loadFavorites();
  }, [actor, isFetching, loadFavorites]);

  const handleDelete = useCallback(
    async (id: string) => {
      if (!actor) return;
      try {
        const res = await actor.deleteFavoriteAlarm(id);
        if (res.__kind__ === "ok") {
          setFavorites((prev) => prev.filter((f) => f.id !== id));
          toast.success("Preset removed.");
        } else {
          toast.error("Could not remove preset.");
        }
      } catch {
        toast.error("Could not remove preset.");
      }
    },
    [actor],
  );

  const handleUse = useCallback(
    async (preset: AlarmPreset) => {
      if (!actor) return;
      setUsingId(preset.id);
      try {
        const res = await actor.createAlarm(
          preset.name || "Alarm",
          preset.hour,
          preset.minute,
          preset.repeatDays,
          preset.toneId,
        );
        if (res.__kind__ === "ok") {
          toast.success(`Alarm "${preset.name}" added! ⏰`);
          onNavigateToAlarms?.();
        } else {
          toast.error(res.err || "Could not create alarm.");
        }
      } catch {
        toast.error("Could not create alarm.");
      } finally {
        setUsingId(null);
      }
    },
    [actor, onNavigateToAlarms],
  );

  return (
    <div data-ocid="favorites.page" className="flex flex-col pb-4">
      {/* Page header */}
      <div className="px-4 pt-5 pb-3">
        <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">
          Favorite Presets
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {loading
            ? "Loading…"
            : favorites.length > 0
              ? `${favorites.length} saved preset${favorites.length !== 1 ? "s" : ""}`
              : "Your saved alarm presets"}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 space-y-3">
        {loading ? (
          <>
            <div data-ocid="favorites.loading_state" className="sr-only">
              Loading favorites…
            </div>
            {[0, 1, 2].map((i) => (
              <FavoriteSkeleton key={i} index={i} />
            ))}
          </>
        ) : error ? (
          <div
            data-ocid="favorites.error_state"
            className="mt-6 rounded-2xl bg-destructive/10 border border-destructive/20 p-5 text-center"
          >
            <p className="text-destructive text-sm font-medium">{error}</p>
            <button
              type="button"
              data-ocid="favorites.retry_button"
              className="mt-3 text-xs text-muted-foreground underline hover:text-foreground transition-colors"
              onClick={loadFavorites}
            >
              Retry
            </button>
          </div>
        ) : favorites.length === 0 ? (
          <EmptyState />
        ) : (
          favorites.map((preset, idx) => (
            <FavoriteAlarmCard
              key={preset.id}
              preset={preset}
              index={idx}
              onDelete={handleDelete}
              onUse={handleUse}
              isUsing={usingId === preset.id}
            />
          ))
        )}
      </div>
    </div>
  );
}
