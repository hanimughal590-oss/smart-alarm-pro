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
import {
  AlarmClock,
  Bell,
  Edit2,
  Moon,
  Plus,
  Star,
  Trash2,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { InterstitialAdModal } from "../components/InterstitialAdModal";
import { useBackend } from "../hooks/use-backend";
import { ALARM_TONES, DAY_LABELS, MOTIVATIONAL_QUOTES } from "../types";
import type { Alarm } from "../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(hour: bigint, minute: bigint): string {
  const h = Number(hour);
  const m = Number(minute);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function getRepeatLabel(days: boolean[]): string {
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const active = days
    .map((on, i) => (on ? names[i] : null))
    .filter((x): x is string => x !== null);
  if (active.length === 0) return "One time";
  if (active.length === 7) return "Every day";
  if (active.length === 5 && !days[0] && !days[6]) return "Weekdays";
  if (active.length === 2 && days[0] && days[6]) return "Weekends";
  return active.join(", ");
}

function getTone(toneId: string) {
  return ALARM_TONES.find((t) => t.id === toneId) ?? ALARM_TONES[0];
}

function getRandomQuote(): string {
  return MOTIVATIONAL_QUOTES[
    Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)
  ];
}

// ─── Web Audio Tone Synthesizer ───────────────────────────────────────────────

let audioCtx: AudioContext | null = null;
let activeOscillators: OscillatorNode[] = [];

function stopAlarmAudio() {
  for (const osc of activeOscillators) {
    try {
      osc.stop();
    } catch {
      /* ignore if already stopped */
    }
  }
  activeOscillators = [];
}

function playAlarmTone(toneId: string) {
  stopAlarmAudio();
  try {
    if (!audioCtx) audioCtx = new AudioContext();
    const ctx = audioCtx;

    const toneFreqs: Record<string, number[]> = {
      gentle_rise: [440, 523, 659],
      digital_beep: [880, 880, 880],
      morning_birds: [587, 659, 784, 659],
      cosmic_pulse: [220, 330, 440, 550],
      zen_chime: [528, 528, 792],
      energize: [660, 880, 1100, 880],
    };

    const freqs = toneFreqs[toneId] ?? toneFreqs.gentle_rise;
    const noteDuration = toneId === "digital_beep" ? 0.12 : 0.28;
    const noteGap = toneId === "digital_beep" ? 0.08 : 0.1;

    // Play a repeating pattern
    function scheduleCycle(startTime: number) {
      let t = startTime;
      for (const freq of freqs) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = toneId === "digital_beep" ? "square" : "sine";
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.35, t + 0.02);
        gain.gain.linearRampToValueAtTime(0, t + noteDuration);

        osc.start(t);
        osc.stop(t + noteDuration + noteGap);
        activeOscillators.push(osc);
        t += noteDuration + noteGap;
      }
      return t + 0.4; // gap between cycles
    }

    let nextStart = ctx.currentTime + 0.05;
    // Schedule 6 cycles (~repeats for ~10 seconds)
    for (let i = 0; i < 6; i++) {
      nextStart = scheduleCycle(nextStart);
    }
  } catch {
    /* AudioContext may be blocked until user gesture — safe to ignore */
  }
}

// ─── AlarmCard ────────────────────────────────────────────────────────────────

interface AlarmCardProps {
  alarm: Alarm;
  index: number;
  onToggle: (id: bigint) => void;
  onDelete: (id: bigint) => void;
  onEdit: (alarm: Alarm) => void;
  onFavorite: (alarm: Alarm) => void;
}

function AlarmCard({
  alarm,
  index,
  onToggle,
  onDelete,
  onEdit,
  onFavorite,
}: AlarmCardProps) {
  const tone = getTone(alarm.toneId);
  return (
    <div
      data-ocid={`alarms.item.${index + 1}`}
      className="rounded-2xl bg-card border border-border shadow-card p-4 animate-slide-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Time + label */}
        <div className="flex-1 min-w-0">
          <p
            className="alarm-time leading-none"
            style={{
              color: alarm.enabled
                ? "oklch(var(--accent-alarm))"
                : "oklch(var(--muted-foreground))",
            }}
          >
            {formatTime(alarm.hour, alarm.minute)}
          </p>
          <p className="text-sm font-medium text-foreground mt-1 truncate">
            {alarm.name || "Alarm"}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {getRepeatLabel(alarm.repeatDays)}
          </p>
        </div>

        {/* Toggle switch */}
        <button
          type="button"
          role="switch"
          aria-checked={alarm.enabled}
          aria-label={`Toggle ${alarm.name}`}
          data-ocid={`alarms.toggle.${index + 1}`}
          onClick={() => onToggle(alarm.id)}
          className="mt-1 relative inline-flex items-center w-12 h-7 rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring tap-target flex-shrink-0"
          style={{
            backgroundColor: alarm.enabled
              ? "oklch(var(--accent-alarm))"
              : "oklch(var(--muted))",
          }}
        >
          <span
            className="inline-block w-5 h-5 rounded-full bg-card shadow-elevated transition-transform duration-300"
            style={{
              transform: alarm.enabled ? "translateX(22px)" : "translateX(3px)",
            }}
          />
        </button>
      </div>

      {/* Action row */}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
        <span className="text-base" aria-hidden>
          {tone.emoji}
        </span>
        <span className="text-xs text-muted-foreground flex-1 truncate">
          {tone.name}
        </span>
        {alarm.snoozeCount > 0 && (
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground flex-shrink-0">
            Snoozed {alarm.snoozeCount}x
          </span>
        )}

        <button
          type="button"
          aria-label="Save to favorites"
          data-ocid={`alarms.favorite_button.${index + 1}`}
          onClick={() => onFavorite(alarm)}
          className="tap-target w-9 h-9 rounded-xl bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth"
        >
          <Star className="w-4 h-4" />
        </button>

        <button
          type="button"
          aria-label="Edit alarm"
          data-ocid={`alarms.edit_button.${index + 1}`}
          onClick={() => onEdit(alarm)}
          className="tap-target w-9 h-9 rounded-xl bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth"
        >
          <Edit2 className="w-4 h-4" />
        </button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button
              type="button"
              aria-label="Delete alarm"
              data-ocid={`alarms.delete_button.${index + 1}`}
              className="tap-target w-9 h-9 rounded-xl bg-destructive/10 hover:bg-destructive/20 flex items-center justify-center text-destructive transition-smooth"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent
            data-ocid={`alarms.delete_dialog.${index + 1}`}
            className="max-w-xs mx-auto rounded-2xl"
          >
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this alarm?</AlertDialogTitle>
              <AlertDialogDescription>
                "{alarm.name || "Alarm"}" will be permanently removed.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel
                data-ocid={`alarms.delete_cancel.${index + 1}`}
              >
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                data-ocid={`alarms.delete_confirm.${index + 1}`}
                onClick={() => onDelete(alarm.id)}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}

// ─── AlarmFormModal ───────────────────────────────────────────────────────────

interface AlarmFormState {
  name: string;
  hour: string;
  minute: string;
  toneId: string;
  repeatDays: boolean[];
}

const DEFAULT_FORM: AlarmFormState = {
  name: "",
  hour: "07",
  minute: "00",
  toneId: "gentle_rise",
  repeatDays: [false, true, true, true, true, true, false],
};

interface AlarmFormProps {
  open: boolean;
  editing: Alarm | null;
  onClose: () => void;
  onSave: (form: AlarmFormState, editingId: bigint | null) => void;
  isSaving: boolean;
}

function AlarmForm({
  open,
  editing,
  onClose,
  onSave,
  isSaving,
}: AlarmFormProps) {
  const [form, setForm] = useState<AlarmFormState>(DEFAULT_FORM);

  useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name,
        hour: String(Number(editing.hour)).padStart(2, "0"),
        minute: String(Number(editing.minute)).padStart(2, "0"),
        toneId: editing.toneId,
        repeatDays: [...editing.repeatDays],
      });
    } else {
      setForm(DEFAULT_FORM);
    }
  }, [editing]);

  if (!open) return null;

  function toggleDay(i: number) {
    setForm((prev) => {
      const days = [...prev.repeatDays];
      days[i] = !days[i];
      return { ...prev, repeatDays: days };
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const h = Math.min(23, Math.max(0, Number.parseInt(form.hour, 10) || 0));
    const m = Math.min(59, Math.max(0, Number.parseInt(form.minute, 10) || 0));
    onSave(
      {
        ...form,
        hour: String(h).padStart(2, "0"),
        minute: String(m).padStart(2, "0"),
      },
      editing ? editing.id : null,
    );
  }

  return (
    <dialog
      open
      aria-label={editing ? "Edit alarm" : "Add alarm"}
      data-ocid="alarm_form.dialog"
      className="fixed inset-0 z-40 m-0 w-screen h-screen max-w-none max-h-none p-0 border-0 bg-background/90 backdrop-blur-sm flex items-end justify-center"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[430px] bg-card rounded-t-3xl border-t border-border p-5 pb-8 shadow-elevated animate-slide-up"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-lg text-foreground">
            {editing ? "Edit Alarm" : "New Alarm"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            data-ocid="alarm_form.close_button"
            className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth tap-target"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Time pickers */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="flex flex-col items-center gap-1">
            <label
              htmlFor="alarm-form-hour"
              className="text-xs text-muted-foreground uppercase tracking-wide"
            >
              Hour
            </label>
            <input
              id="alarm-form-hour"
              type="number"
              min={0}
              max={23}
              value={form.hour}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  hour: e.target.value.padStart(2, "0"),
                }))
              }
              data-ocid="alarm_form.hour_input"
              className="w-20 h-16 rounded-2xl bg-muted border border-border text-center font-display text-3xl font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <span className="font-display text-3xl font-bold text-foreground mt-4">
            :
          </span>
          <div className="flex flex-col items-center gap-1">
            <label
              htmlFor="alarm-form-minute"
              className="text-xs text-muted-foreground uppercase tracking-wide"
            >
              Min
            </label>
            <input
              id="alarm-form-minute"
              type="number"
              min={0}
              max={59}
              value={form.minute}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  minute: e.target.value.padStart(2, "0"),
                }))
              }
              data-ocid="alarm_form.minute_input"
              className="w-20 h-16 rounded-2xl bg-muted border border-border text-center font-display text-3xl font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {/* Name */}
        <div className="mb-4">
          <label
            className="block text-xs text-muted-foreground uppercase tracking-wide mb-1.5"
            htmlFor="alarm-name"
          >
            Label
          </label>
          <input
            id="alarm-name"
            type="text"
            placeholder="Morning alarm"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            data-ocid="alarm_form.name_input"
            className="w-full h-11 px-3 rounded-xl bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Repeat days */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
            Repeat
          </p>
          <div className="flex gap-1.5">
            {DAY_LABELS.map((day, i) => (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(i)}
                data-ocid={`alarm_form.day_${day.toLowerCase()}`}
                className={[
                  "flex-1 h-9 rounded-xl text-xs font-semibold transition-smooth tap-target",
                  form.repeatDays[i]
                    ? "text-background"
                    : "bg-muted text-muted-foreground hover:bg-secondary",
                ].join(" ")}
                style={
                  form.repeatDays[i]
                    ? { background: "oklch(var(--accent-alarm))" }
                    : undefined
                }
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Tone */}
        <div className="mb-6">
          <label
            className="block text-xs text-muted-foreground uppercase tracking-wide mb-1.5"
            htmlFor="alarm-tone"
          >
            Tone
          </label>
          <div className="flex gap-2 items-center">
            <select
              id="alarm-tone"
              value={form.toneId}
              onChange={(e) =>
                setForm((p) => ({ ...p, toneId: e.target.value }))
              }
              data-ocid="alarm_form.tone_select"
              className="flex-1 h-11 px-3 rounded-xl bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none"
            >
              {ALARM_TONES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.emoji} {t.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              aria-label="Preview tone"
              data-ocid="alarm_form.tone_preview_button"
              onClick={() => {
                stopAlarmAudio();
                try {
                  if (!audioCtx) audioCtx = new AudioContext();
                  const ctx = audioCtx;
                  const toneFreqs: Record<string, number[]> = {
                    gentle_rise: [440, 523, 659],
                    digital_beep: [880, 880, 880],
                    morning_birds: [587, 659, 784, 659],
                    cosmic_pulse: [220, 330, 440, 550],
                    zen_chime: [528, 528, 792],
                    energize: [660, 880, 1100, 880],
                  };
                  const freqs = toneFreqs[form.toneId] ?? toneFreqs.gentle_rise;
                  const noteDuration =
                    form.toneId === "digital_beep" ? 0.12 : 0.2;
                  const noteGap = 0.05;
                  let t = ctx.currentTime + 0.05;
                  for (const freq of freqs) {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.type =
                      form.toneId === "digital_beep" ? "square" : "sine";
                    osc.frequency.setValueAtTime(freq, t);
                    gain.gain.setValueAtTime(0, t);
                    gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
                    gain.gain.linearRampToValueAtTime(0, t + noteDuration);
                    osc.start(t);
                    osc.stop(t + noteDuration + noteGap);
                    activeOscillators.push(osc);
                    t += noteDuration + noteGap;
                    if (t - (ctx.currentTime + 0.05) >= 1.0) break;
                  }
                  setTimeout(() => stopAlarmAudio(), 1000);
                } catch {
                  /* AudioContext blocked — ignore */
                }
              }}
              className="w-11 h-11 rounded-xl bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-smooth flex-shrink-0 tap-target"
            >
              ▶
            </button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={isSaving}
          data-ocid="alarm_form.submit_button"
          className="w-full h-[52px] rounded-2xl text-base font-display font-semibold text-background"
          style={{ background: "oklch(var(--accent-alarm))" }}
        >
          {isSaving ? "Saving…" : editing ? "Save Changes" : "Add Alarm"}
        </Button>
      </form>
    </dialog>
  );
}

// ─── AlarmTriggerModal ────────────────────────────────────────────────────────

interface TriggeredAlarm {
  alarm: Alarm;
  quote: string;
}

interface AlarmTriggerModalProps {
  triggered: TriggeredAlarm;
  onSnooze: (alarm: Alarm) => void;
  onDismiss: (alarm: Alarm) => void;
  onFavorite: (alarm: Alarm) => void;
}

function AlarmTriggerModal({
  triggered,
  onSnooze,
  onDismiss,
  onFavorite,
}: AlarmTriggerModalProps) {
  const { alarm, quote } = triggered;
  const tone = getTone(alarm.toneId);
  const snoozeDuration =
    Number.parseInt(
      localStorage.getItem("smart_alarm_snooze_duration") ?? "5",
      10,
    ) || 5;

  // Animate pulsing glow on the bell icon
  return (
    <dialog
      open
      aria-label="Alarm ringing"
      data-ocid="alarm_trigger.dialog"
      className="fixed inset-0 z-50 m-0 flex flex-col items-center justify-center w-screen h-screen max-w-none max-h-none p-0 border-0 animate-fade-in"
      style={{ background: "oklch(var(--background) / 0.97)" }}
    >
      {/* Background accent ring */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 40%, oklch(var(--accent-alarm) / 0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex flex-col items-center gap-6 px-8 text-center max-w-[380px] w-full">
        {/* Animated bell */}
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center shadow-elevated animate-pulse-glow"
          style={{ background: "oklch(var(--accent-alarm) / 0.18)" }}
        >
          <Bell
            size={48}
            className="animate-[wiggle_0.5s_ease-in-out_infinite]"
            style={{ color: "oklch(var(--accent-alarm))" }}
          />
        </div>

        {/* Time display */}
        <div>
          <p
            className="font-display font-bold leading-none"
            style={{
              fontSize: "4rem",
              color: "oklch(var(--accent-alarm))",
              letterSpacing: "-0.03em",
            }}
          >
            {formatTime(alarm.hour, alarm.minute)}
          </p>
          <p className="text-lg font-semibold text-foreground mt-1">
            {alarm.name || "Alarm"}
          </p>
          <p className="text-sm text-muted-foreground mt-0.5">
            {tone.emoji} {tone.name}
          </p>
        </div>

        {/* Motivational quote */}
        <div
          className="rounded-2xl border border-border p-4 w-full"
          style={{ background: "oklch(var(--card))" }}
        >
          <p className="text-sm text-muted-foreground italic leading-relaxed">
            "{quote}"
          </p>
        </div>

        {/* Action buttons */}
        <div className="w-full flex flex-col gap-3">
          <Button
            onClick={() => onSnooze(alarm)}
            data-ocid="alarm_trigger.snooze_button"
            className="w-full h-14 rounded-2xl font-display font-semibold text-base"
            style={{
              background: "oklch(var(--accent-snooze) / 0.2)",
              color: "oklch(var(--accent-snooze))",
              border: "1px solid oklch(var(--accent-snooze) / 0.4)",
            }}
          >
            <Moon className="w-5 h-5 mr-2" />
            Snooze {snoozeDuration} min
          </Button>

          <Button
            onClick={() => onDismiss(alarm)}
            data-ocid="alarm_trigger.dismiss_button"
            className="w-full h-14 rounded-2xl font-display font-semibold text-base text-background"
            style={{ background: "oklch(var(--accent-alarm))" }}
          >
            <Zap className="w-5 h-5 mr-2" />
            Dismiss
          </Button>

          <button
            type="button"
            onClick={() => onFavorite(alarm)}
            data-ocid="alarm_trigger.favorite_button"
            className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth py-2 tap-target"
          >
            <Star className="w-4 h-4" />
            Save as favorite
          </button>
        </div>
      </div>
    </dialog>
  );
}

// ─── Skeletons ────────────────────────────────────────────────────────────────

function AlarmSkeleton({ index }: { index: number }) {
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
        <div className="w-12 h-7 rounded-full bg-muted mt-1" />
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div
      data-ocid="alarms.empty_state"
      className="flex flex-col items-center justify-center text-center py-16 px-6 animate-fade-in"
    >
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center mb-5 shadow-elevated"
        style={{ background: "oklch(var(--accent-alarm) / 0.15)" }}
      >
        <AlarmClock size={36} style={{ color: "oklch(var(--accent-alarm))" }} />
      </div>
      <h2 className="text-xl font-semibold text-foreground mb-2">
        No alarms yet
      </h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
        Tap + to add your first alarm. Wake up smarter with custom tones and
        daily motivational quotes!
      </p>
      <Button
        onClick={onAdd}
        data-ocid="alarms.empty_add_button"
        className="h-12 px-6 rounded-2xl font-display font-semibold text-background"
        style={{ background: "oklch(var(--accent-alarm))" }}
      >
        <Plus className="w-5 h-5 mr-2" />
        Add Your First Alarm
      </Button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function AlarmsPage() {
  const { actor, isFetching } = useBackend();
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Alarm | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const [triggered, setTriggered] = useState<TriggeredAlarm | null>(null);

  // Track which alarm IDs have already fired this minute to avoid re-triggering
  const firedRef = useRef<Set<string>>(new Set());
  const actionCountRef = useRef(0);

  // ── Load alarms ──────────────────────────────────────────────────────────────
  const loadAlarms = useCallback(async () => {
    if (!actor) return;
    setLoading(true);
    setError(null);
    try {
      const items = await actor.getAlarms();
      const sorted = [...items].sort((a, b) => {
        const aMin = Number(a.hour) * 60 + Number(a.minute);
        const bMin = Number(b.hour) * 60 + Number(b.minute);
        return aMin - bMin;
      });
      setAlarms(sorted);
    } catch {
      setError("Could not load alarms. Please retry.");
    } finally {
      setLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    if (!actor || isFetching) return;
    loadAlarms();
  }, [actor, isFetching, loadAlarms]);

  // ── Client-side alarm checker ─────────────────────────────────────────────
  useEffect(() => {
    const check = () => {
      if (triggered) return; // Don't stack modals
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes();
      const key = `${h}:${m}`;

      for (const alarm of alarms) {
        if (!alarm.enabled) continue;
        if (Number(alarm.hour) !== h || Number(alarm.minute) !== m) continue;

        const fireKey = `${String(alarm.id)}:${key}`;
        if (firedRef.current.has(fireKey)) continue;

        // Check repeat day (0=Sun, 1=Mon, …)
        const dayIdx = now.getDay();
        const repeats = alarm.repeatDays.some(Boolean);
        if (repeats && !alarm.repeatDays[dayIdx]) continue;

        firedRef.current.add(fireKey);
        playAlarmTone(alarm.toneId);
        setTriggered({ alarm, quote: getRandomQuote() });
        break; // One alarm at a time
      }
    };

    // Run immediately once, then every 10 seconds
    check();
    const interval = setInterval(check, 10_000);
    return () => clearInterval(interval);
  }, [alarms, triggered]);

  // Clean up fired keys when minute changes
  useEffect(() => {
    const clearFired = setInterval(() => {
      const now = new Date();
      const key = `${now.getHours()}:${now.getMinutes()}`;
      // Remove keys from previous minutes
      const toDelete: string[] = [];
      for (const k of firedRef.current) {
        if (!k.endsWith(key)) toDelete.push(k);
      }
      for (const k of toDelete) firedRef.current.delete(k);
    }, 60_000);
    return () => clearInterval(clearFired);
  }, []);

  // ── Ad helper ────────────────────────────────────────────────────────────────
  const maybeShowAd = useCallback(() => {
    actionCountRef.current += 1;
    if (actionCountRef.current % 3 === 0) setShowAd(true);
  }, []);

  // ── CRUD handlers ────────────────────────────────────────────────────────────
  const handleToggle = useCallback(
    async (id: bigint) => {
      if (!actor) return;
      try {
        await actor.toggleAlarm(id);
        setAlarms((prev) =>
          prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)),
        );
        maybeShowAd();
      } catch {
        toast.error("Could not toggle alarm.");
      }
    },
    [actor, maybeShowAd],
  );

  const handleDelete = useCallback(
    async (id: bigint) => {
      if (!actor) return;
      try {
        await actor.deleteAlarm(id);
        setAlarms((prev) => prev.filter((a) => a.id !== id));
        toast.success("Alarm deleted.");
      } catch {
        toast.error("Could not delete alarm.");
      }
    },
    [actor],
  );

  const handleFavorite = useCallback(
    async (alarm: Alarm) => {
      if (!actor) return;
      try {
        const preset = {
          id: String(alarm.id),
          name: alarm.name,
          hour: alarm.hour,
          minute: alarm.minute,
          repeatDays: alarm.repeatDays,
          toneId: alarm.toneId,
          enabled: alarm.enabled,
          snoozeCount: alarm.snoozeCount,
          createdAt: alarm.createdAt,
        };
        const res = await actor.saveFavoriteAlarm(preset);
        if (res.__kind__ === "ok") {
          toast.success("Saved to favorites ⭐");
        } else {
          toast.error("Could not save. Try again.");
        }
      } catch {
        toast.error("Could not save. Try again.");
      }
    },
    [actor],
  );

  const handleSave = useCallback(
    async (form: AlarmFormState, editingId: bigint | null) => {
      if (!actor) return;
      setIsSaving(true);
      try {
        const hour = BigInt(Number.parseInt(form.hour, 10));
        const minute = BigInt(Number.parseInt(form.minute, 10));

        if (editingId !== null) {
          const alarm = alarms.find((a) => a.id === editingId);
          if (!alarm) return;
          const updated: Alarm = {
            ...alarm,
            name: form.name || "Alarm",
            hour,
            minute,
            toneId: form.toneId,
            repeatDays: form.repeatDays,
          };
          const res = await actor.updateAlarm(updated);
          if (res.__kind__ === "ok") {
            setAlarms((prev) =>
              prev.map((a) => (a.id === editingId ? updated : a)),
            );
            toast.success("Alarm updated.");
          } else {
            toast.error(res.err || "Update failed.");
          }
        } else {
          const res = await actor.createAlarm(
            form.name || "Alarm",
            hour,
            minute,
            form.repeatDays,
            form.toneId,
          );
          if (res.__kind__ === "ok") {
            toast.success("Alarm created! ⏰");
            await loadAlarms();
          } else {
            toast.error(res.err || "Could not create alarm.");
          }
        }

        setFormOpen(false);
        setEditing(null);
        maybeShowAd();
      } catch {
        toast.error("Something went wrong. Try again.");
      } finally {
        setIsSaving(false);
      }
    },
    [actor, alarms, loadAlarms, maybeShowAd],
  );

  // ── Trigger modal handlers ────────────────────────────────────────────────
  const handleSnooze = useCallback((alarm: Alarm) => {
    stopAlarmAudio();
    setTriggered(null);

    const snoozeDuration =
      Number.parseInt(
        localStorage.getItem("smart_alarm_snooze_duration") ?? "5",
        10,
      ) || 5;

    // Reschedule: add snooze duration minutes to current time
    const snoozeTime = new Date(Date.now() + snoozeDuration * 60 * 1000);
    const snoozeAlarm: Alarm = {
      ...alarm,
      hour: BigInt(snoozeTime.getHours()),
      minute: BigInt(snoozeTime.getMinutes()),
      // Don't persist snooze — it's transient
    };

    // Temporarily add a snooze entry to state (won't be persisted)
    setAlarms((prev) => {
      const exists = prev.find((a) => a.id === alarm.id);
      if (!exists) return prev;
      return prev.map((a) => (a.id === alarm.id ? snoozeAlarm : a));
    });

    // After snooze fires, restore original alarm
    const snoozeMs = snoozeDuration * 60 * 1000;
    setTimeout(() => {
      setAlarms((prev) => prev.map((a) => (a.id === alarm.id ? alarm : a)));
    }, snoozeMs + 60_000);

    toast.success(`Snoozed for ${snoozeDuration} minutes 😴`);
  }, []);

  const handleDismiss = useCallback(
    (alarm: Alarm) => {
      stopAlarmAudio();
      setTriggered(null);

      // For one-time alarms (no repeat), disable after dismiss
      if (!alarm.repeatDays.some(Boolean)) {
        setAlarms((prev) =>
          prev.map((a) => (a.id === alarm.id ? { ...a, enabled: false } : a)),
        );
        if (actor) {
          actor.toggleAlarm(alarm.id).catch(() => {
            /* silent */
          });
        }
      }
    },
    [actor],
  );

  const handleTriggerFavorite = useCallback(
    async (alarm: Alarm) => {
      await handleFavorite(alarm);
    },
    [handleFavorite],
  );

  const openAddForm = useCallback(() => {
    setEditing(null);
    setFormOpen(true);
  }, []);

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col pb-4" data-ocid="alarms.page">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">
            My Alarms
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {alarms.length > 0
              ? `${alarms.filter((a) => a.enabled).length} of ${alarms.length} active`
              : "No alarms set"}
          </p>
        </div>
        <Button
          onClick={openAddForm}
          data-ocid="alarms.add_button"
          className="h-11 px-4 rounded-2xl font-display font-semibold text-background flex items-center gap-1.5 tap-target"
          style={{ background: "oklch(var(--accent-alarm))" }}
        >
          <Plus className="w-5 h-5" />
          Add
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 space-y-3">
        {loading ? (
          <>
            <div data-ocid="alarms.loading_state" className="sr-only">
              Loading alarms…
            </div>
            {[0, 1, 2].map((i) => (
              <AlarmSkeleton key={i} index={i} />
            ))}
          </>
        ) : error ? (
          <div
            data-ocid="alarms.error_state"
            className="mt-6 rounded-2xl bg-destructive/10 border border-destructive/20 p-5 text-center"
          >
            <p className="text-destructive text-sm font-medium">{error}</p>
            <button
              type="button"
              data-ocid="alarms.retry_button"
              className="mt-3 text-xs text-muted-foreground underline hover:text-foreground transition-colors"
              onClick={loadAlarms}
            >
              Try again
            </button>
          </div>
        ) : alarms.length === 0 ? (
          <EmptyState onAdd={openAddForm} />
        ) : (
          alarms.map((alarm, idx) => (
            <AlarmCard
              key={String(alarm.id)}
              alarm={alarm}
              index={idx}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={(a) => {
                setEditing(a);
                setFormOpen(true);
              }}
              onFavorite={handleFavorite}
            />
          ))
        )}
      </div>

      {/* Floating add button (visible when list is populated) */}
      {!loading && !error && alarms.length > 0 && (
        <button
          type="button"
          onClick={openAddForm}
          data-ocid="alarms.fab_add_button"
          aria-label="Add alarm"
          className="fixed bottom-24 right-4 w-14 h-14 rounded-full shadow-elevated flex items-center justify-center transition-smooth hover:scale-105 active:scale-95 tap-target z-20"
          style={{ background: "oklch(var(--accent-alarm))" }}
        >
          <Plus className="w-7 h-7 text-background" />
        </button>
      )}

      {/* Alarm form sheet */}
      <AlarmForm
        open={formOpen}
        editing={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
        isSaving={isSaving}
      />

      {/* Alarm trigger full-screen modal */}
      {triggered && (
        <AlarmTriggerModal
          triggered={triggered}
          onSnooze={handleSnooze}
          onDismiss={handleDismiss}
          onFavorite={handleTriggerFavorite}
        />
      )}

      {/* Interstitial ad */}
      <InterstitialAdModal open={showAd} onDismiss={() => setShowAd(false)} />
    </div>
  );
}
