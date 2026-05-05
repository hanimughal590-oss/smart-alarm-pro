import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, A as AlarmClock, S as Star, B as Bell } from "./index-6TjpUQbx.js";
import { B as Button, u as useBackend, a as ue, A as AlertDialog, b as AlertDialogTrigger, T as Trash2, c as AlertDialogContent, d as AlertDialogHeader, e as AlertDialogTitle, f as AlertDialogDescription, g as AlertDialogFooter, h as AlertDialogCancel, i as AlertDialogAction, D as DAY_LABELS, j as ALARM_TONES, M as MOTIVATIONAL_QUOTES } from "./index-Ds8pH567.js";
import { M as Moon } from "./moon-BNZbSS88.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function InterstitialAdModal({
  open,
  onDismiss
}) {
  const dismissBtnRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    if (open) {
      (_a = dismissBtnRef.current) == null ? void 0 : _a.focus();
    }
  }, [open]);
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      "aria-label": "Advertisement",
      open: true,
      className: "fixed inset-0 z-50 m-0 flex items-center justify-center bg-background/90 backdrop-blur-sm animate-fade-in w-screen h-screen max-w-none max-h-none p-0 border-0",
      "data-ocid": "interstitial_ad.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onDismiss,
            "data-ocid": "interstitial_ad.close_button",
            className: "absolute top-4 right-4 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth tap-target",
            "aria-label": "Dismiss ad",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[360px] mx-6 flex flex-col items-center gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full rounded-2xl bg-card border-2 border-dashed border-border p-8 flex flex-col items-center gap-3 text-center shadow-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "⏰" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-widest", children: "Advertisement" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-[120px] rounded-xl bg-muted/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-display font-semibold text-lg", children: "Smart Alarm Pro Ad" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Premium alarm features await. Stay focused!" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              ref: dismissBtnRef,
              onClick: onDismiss,
              "data-ocid": "interstitial_ad.dismiss_button",
              className: "w-full h-[52px] text-base font-display font-semibold rounded-2xl",
              variant: "outline",
              children: "Continue to Smart Alarm Pro"
            }
          )
        ] })
      ]
    }
  );
}
function formatTime(hour, minute) {
  const h = Number(hour);
  const m = Number(minute);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
function getRepeatLabel(days) {
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const active = days.map((on, i) => on ? names[i] : null).filter((x) => x !== null);
  if (active.length === 0) return "One time";
  if (active.length === 7) return "Every day";
  if (active.length === 5 && !days[0] && !days[6]) return "Weekdays";
  if (active.length === 2 && days[0] && days[6]) return "Weekends";
  return active.join(", ");
}
function getTone(toneId) {
  return ALARM_TONES.find((t) => t.id === toneId) ?? ALARM_TONES[0];
}
function getRandomQuote() {
  return MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
}
let audioCtx = null;
let activeOscillators = [];
function stopAlarmAudio() {
  for (const osc of activeOscillators) {
    try {
      osc.stop();
    } catch {
    }
  }
  activeOscillators = [];
}
function playAlarmTone(toneId) {
  stopAlarmAudio();
  try {
    let scheduleCycle = function(startTime) {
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
      return t + 0.4;
    };
    if (!audioCtx) audioCtx = new AudioContext();
    const ctx = audioCtx;
    const toneFreqs = {
      gentle_rise: [440, 523, 659],
      digital_beep: [880, 880, 880],
      morning_birds: [587, 659, 784, 659],
      cosmic_pulse: [220, 330, 440, 550],
      zen_chime: [528, 528, 792],
      energize: [660, 880, 1100, 880]
    };
    const freqs = toneFreqs[toneId] ?? toneFreqs.gentle_rise;
    const noteDuration = toneId === "digital_beep" ? 0.12 : 0.28;
    const noteGap = toneId === "digital_beep" ? 0.08 : 0.1;
    let nextStart = ctx.currentTime + 0.05;
    for (let i = 0; i < 6; i++) {
      nextStart = scheduleCycle(nextStart);
    }
  } catch {
  }
}
function AlarmCard({
  alarm,
  index,
  onToggle,
  onDelete,
  onEdit,
  onFavorite
}) {
  const tone = getTone(alarm.toneId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `alarms.item.${index + 1}`,
      className: "rounded-2xl bg-card border border-border shadow-card p-4 animate-slide-up",
      style: { animationDelay: `${index * 60}ms` },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "alarm-time leading-none",
                style: {
                  color: alarm.enabled ? "oklch(var(--accent-alarm))" : "oklch(var(--muted-foreground))"
                },
                children: formatTime(alarm.hour, alarm.minute)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mt-1 truncate", children: alarm.name || "Alarm" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: getRepeatLabel(alarm.repeatDays) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              role: "switch",
              "aria-checked": alarm.enabled,
              "aria-label": `Toggle ${alarm.name}`,
              "data-ocid": `alarms.toggle.${index + 1}`,
              onClick: () => onToggle(alarm.id),
              className: "mt-1 relative inline-flex items-center w-12 h-7 rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring tap-target flex-shrink-0",
              style: {
                backgroundColor: alarm.enabled ? "oklch(var(--accent-alarm))" : "oklch(var(--muted))"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "inline-block w-5 h-5 rounded-full bg-card shadow-elevated transition-transform duration-300",
                  style: {
                    transform: alarm.enabled ? "translateX(22px)" : "translateX(3px)"
                  }
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3 pt-3 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", "aria-hidden": true, children: tone.emoji }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex-1 truncate", children: tone.name }),
          alarm.snoozeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground flex-shrink-0", children: [
            "Snoozed ",
            alarm.snoozeCount,
            "x"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Save to favorites",
              "data-ocid": `alarms.favorite_button.${index + 1}`,
              onClick: () => onFavorite(alarm),
              className: "tap-target w-9 h-9 rounded-xl bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Edit alarm",
              "data-ocid": `alarms.edit_button.${index + 1}`,
              onClick: () => onEdit(alarm),
              className: "tap-target w-9 h-9 rounded-xl bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": "Delete alarm",
                "data-ocid": `alarms.delete_button.${index + 1}`,
                className: "tap-target w-9 h-9 rounded-xl bg-destructive/10 hover:bg-destructive/20 flex items-center justify-center text-destructive transition-smooth",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              AlertDialogContent,
              {
                "data-ocid": `alarms.delete_dialog.${index + 1}`,
                className: "max-w-xs mx-auto rounded-2xl",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete this alarm?" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
                      '"',
                      alarm.name || "Alarm",
                      '" will be permanently removed.'
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      AlertDialogCancel,
                      {
                        "data-ocid": `alarms.delete_cancel.${index + 1}`,
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      AlertDialogAction,
                      {
                        "data-ocid": `alarms.delete_confirm.${index + 1}`,
                        onClick: () => onDelete(alarm.id),
                        className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                        children: "Delete"
                      }
                    )
                  ] })
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const DEFAULT_FORM = {
  name: "",
  hour: "07",
  minute: "00",
  toneId: "gentle_rise",
  repeatDays: [false, true, true, true, true, true, false]
};
function AlarmForm({
  open,
  editing,
  onClose,
  onSave,
  isSaving
}) {
  const [form, setForm] = reactExports.useState(DEFAULT_FORM);
  reactExports.useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name,
        hour: String(Number(editing.hour)).padStart(2, "0"),
        minute: String(Number(editing.minute)).padStart(2, "0"),
        toneId: editing.toneId,
        repeatDays: [...editing.repeatDays]
      });
    } else {
      setForm(DEFAULT_FORM);
    }
  }, [editing]);
  if (!open) return null;
  function toggleDay(i) {
    setForm((prev) => {
      const days = [...prev.repeatDays];
      days[i] = !days[i];
      return { ...prev, repeatDays: days };
    });
  }
  function handleSubmit(e) {
    e.preventDefault();
    const h = Math.min(23, Math.max(0, Number.parseInt(form.hour, 10) || 0));
    const m = Math.min(59, Math.max(0, Number.parseInt(form.minute, 10) || 0));
    onSave(
      {
        ...form,
        hour: String(h).padStart(2, "0"),
        minute: String(m).padStart(2, "0")
      },
      editing ? editing.id : null
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "dialog",
    {
      open: true,
      "aria-label": editing ? "Edit alarm" : "Add alarm",
      "data-ocid": "alarm_form.dialog",
      className: "fixed inset-0 z-40 m-0 w-screen h-screen max-w-none max-h-none p-0 border-0 bg-background/90 backdrop-blur-sm flex items-end justify-center",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "w-full max-w-[430px] bg-card rounded-t-3xl border-t border-border p-5 pb-8 shadow-elevated animate-slide-up",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: editing ? "Edit Alarm" : "New Alarm" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  "data-ocid": "alarm_form.close_button",
                  className: "w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth tap-target",
                  "aria-label": "Close",
                  children: "✕"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "alarm-form-hour",
                    className: "text-xs text-muted-foreground uppercase tracking-wide",
                    children: "Hour"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "alarm-form-hour",
                    type: "number",
                    min: 0,
                    max: 23,
                    value: form.hour,
                    onChange: (e) => setForm((p) => ({
                      ...p,
                      hour: e.target.value.padStart(2, "0")
                    })),
                    "data-ocid": "alarm_form.hour_input",
                    className: "w-20 h-16 rounded-2xl bg-muted border border-border text-center font-display text-3xl font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl font-bold text-foreground mt-4", children: ":" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "alarm-form-minute",
                    className: "text-xs text-muted-foreground uppercase tracking-wide",
                    children: "Min"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "alarm-form-minute",
                    type: "number",
                    min: 0,
                    max: 59,
                    value: form.minute,
                    onChange: (e) => setForm((p) => ({
                      ...p,
                      minute: e.target.value.padStart(2, "0")
                    })),
                    "data-ocid": "alarm_form.minute_input",
                    className: "w-20 h-16 rounded-2xl bg-muted border border-border text-center font-display text-3xl font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  className: "block text-xs text-muted-foreground uppercase tracking-wide mb-1.5",
                  htmlFor: "alarm-name",
                  children: "Label"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "alarm-name",
                  type: "text",
                  placeholder: "Morning alarm",
                  value: form.name,
                  onChange: (e) => setForm((p) => ({ ...p, name: e.target.value })),
                  "data-ocid": "alarm_form.name_input",
                  className: "w-full h-11 px-3 rounded-xl bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-2", children: "Repeat" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: DAY_LABELS.map((day, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => toggleDay(i),
                  "data-ocid": `alarm_form.day_${day.toLowerCase()}`,
                  className: [
                    "flex-1 h-9 rounded-xl text-xs font-semibold transition-smooth tap-target",
                    form.repeatDays[i] ? "text-background" : "bg-muted text-muted-foreground hover:bg-secondary"
                  ].join(" "),
                  style: form.repeatDays[i] ? { background: "oklch(var(--accent-alarm))" } : void 0,
                  children: day
                },
                day
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  className: "block text-xs text-muted-foreground uppercase tracking-wide mb-1.5",
                  htmlFor: "alarm-tone",
                  children: "Tone"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "alarm-tone",
                    value: form.toneId,
                    onChange: (e) => setForm((p) => ({ ...p, toneId: e.target.value })),
                    "data-ocid": "alarm_form.tone_select",
                    className: "flex-1 h-11 px-3 rounded-xl bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none",
                    children: ALARM_TONES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: t.id, children: [
                      t.emoji,
                      " ",
                      t.name
                    ] }, t.id))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Preview tone",
                    "data-ocid": "alarm_form.tone_preview_button",
                    onClick: () => {
                      stopAlarmAudio();
                      try {
                        if (!audioCtx) audioCtx = new AudioContext();
                        const ctx = audioCtx;
                        const toneFreqs = {
                          gentle_rise: [440, 523, 659],
                          digital_beep: [880, 880, 880],
                          morning_birds: [587, 659, 784, 659],
                          cosmic_pulse: [220, 330, 440, 550],
                          zen_chime: [528, 528, 792],
                          energize: [660, 880, 1100, 880]
                        };
                        const freqs = toneFreqs[form.toneId] ?? toneFreqs.gentle_rise;
                        const noteDuration = form.toneId === "digital_beep" ? 0.12 : 0.2;
                        const noteGap = 0.05;
                        let t = ctx.currentTime + 0.05;
                        for (const freq of freqs) {
                          const osc = ctx.createOscillator();
                          const gain = ctx.createGain();
                          osc.connect(gain);
                          gain.connect(ctx.destination);
                          osc.type = form.toneId === "digital_beep" ? "square" : "sine";
                          osc.frequency.setValueAtTime(freq, t);
                          gain.gain.setValueAtTime(0, t);
                          gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
                          gain.gain.linearRampToValueAtTime(0, t + noteDuration);
                          osc.start(t);
                          osc.stop(t + noteDuration + noteGap);
                          activeOscillators.push(osc);
                          t += noteDuration + noteGap;
                          if (t - (ctx.currentTime + 0.05) >= 1) break;
                        }
                        setTimeout(() => stopAlarmAudio(), 1e3);
                      } catch {
                      }
                    },
                    className: "w-11 h-11 rounded-xl bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-smooth flex-shrink-0 tap-target",
                    children: "▶"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isSaving,
                "data-ocid": "alarm_form.submit_button",
                className: "w-full h-[52px] rounded-2xl text-base font-display font-semibold text-background",
                style: { background: "oklch(var(--accent-alarm))" },
                children: isSaving ? "Saving…" : editing ? "Save Changes" : "Add Alarm"
              }
            )
          ]
        }
      )
    }
  );
}
function AlarmTriggerModal({
  triggered,
  onSnooze,
  onDismiss,
  onFavorite
}) {
  const { alarm, quote } = triggered;
  const tone = getTone(alarm.toneId);
  const snoozeDuration = Number.parseInt(
    localStorage.getItem("smart_alarm_snooze_duration") ?? "5",
    10
  ) || 5;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      open: true,
      "aria-label": "Alarm ringing",
      "data-ocid": "alarm_trigger.dialog",
      className: "fixed inset-0 z-50 m-0 flex flex-col items-center justify-center w-screen h-screen max-w-none max-h-none p-0 border-0 animate-fade-in",
      style: { background: "oklch(var(--background) / 0.97)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 60% 40% at 50% 40%, oklch(var(--accent-alarm) / 0.12) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col items-center gap-6 px-8 text-center max-w-[380px] w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-24 h-24 rounded-full flex items-center justify-center shadow-elevated animate-pulse-glow",
              style: { background: "oklch(var(--accent-alarm) / 0.18)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Bell,
                {
                  size: 48,
                  className: "animate-[wiggle_0.5s_ease-in-out_infinite]",
                  style: { color: "oklch(var(--accent-alarm))" }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-display font-bold leading-none",
                style: {
                  fontSize: "4rem",
                  color: "oklch(var(--accent-alarm))",
                  letterSpacing: "-0.03em"
                },
                children: formatTime(alarm.hour, alarm.minute)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-foreground mt-1", children: alarm.name || "Alarm" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
              tone.emoji,
              " ",
              tone.name
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-2xl border border-border p-4 w-full",
              style: { background: "oklch(var(--card))" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground italic leading-relaxed", children: [
                '"',
                quote,
                '"'
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => onSnooze(alarm),
                "data-ocid": "alarm_trigger.snooze_button",
                className: "w-full h-14 rounded-2xl font-display font-semibold text-base",
                style: {
                  background: "oklch(var(--accent-snooze) / 0.2)",
                  color: "oklch(var(--accent-snooze))",
                  border: "1px solid oklch(var(--accent-snooze) / 0.4)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-5 h-5 mr-2" }),
                  "Snooze ",
                  snoozeDuration,
                  " min"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => onDismiss(alarm),
                "data-ocid": "alarm_trigger.dismiss_button",
                className: "w-full h-14 rounded-2xl font-display font-semibold text-base text-background",
                style: { background: "oklch(var(--accent-alarm))" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 mr-2" }),
                  "Dismiss"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => onFavorite(alarm),
                "data-ocid": "alarm_trigger.favorite_button",
                className: "flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth py-2 tap-target",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" }),
                  "Save as favorite"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function AlarmSkeleton({ index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "rounded-2xl bg-card border border-border p-4 animate-pulse",
      style: { animationDelay: `${index * 80}ms` },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-28 rounded-lg bg-muted mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-24 rounded bg-muted mb-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-16 rounded bg-muted" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-7 rounded-full bg-muted mt-1" })
      ] })
    }
  );
}
function EmptyState({ onAdd }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "alarms.empty_state",
      className: "flex flex-col items-center justify-center text-center py-16 px-6 animate-fade-in",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-20 h-20 rounded-full flex items-center justify-center mb-5 shadow-elevated",
            style: { background: "oklch(var(--accent-alarm) / 0.15)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { size: 36, style: { color: "oklch(var(--accent-alarm))" } })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-foreground mb-2", children: "No alarms yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed max-w-xs mb-6", children: "Tap + to add your first alarm. Wake up smarter with custom tones and daily motivational quotes!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: onAdd,
            "data-ocid": "alarms.empty_add_button",
            className: "h-12 px-6 rounded-2xl font-display font-semibold text-background",
            style: { background: "oklch(var(--accent-alarm))" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-5 h-5 mr-2" }),
              "Add Your First Alarm"
            ]
          }
        )
      ]
    }
  );
}
function AlarmsPage() {
  const { actor, isFetching } = useBackend();
  const [alarms, setAlarms] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [isSaving, setIsSaving] = reactExports.useState(false);
  const [showAd, setShowAd] = reactExports.useState(false);
  const [triggered, setTriggered] = reactExports.useState(null);
  const firedRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const actionCountRef = reactExports.useRef(0);
  const loadAlarms = reactExports.useCallback(async () => {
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
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    loadAlarms();
  }, [actor, isFetching, loadAlarms]);
  reactExports.useEffect(() => {
    const check = () => {
      if (triggered) return;
      const now = /* @__PURE__ */ new Date();
      const h = now.getHours();
      const m = now.getMinutes();
      const key = `${h}:${m}`;
      for (const alarm of alarms) {
        if (!alarm.enabled) continue;
        if (Number(alarm.hour) !== h || Number(alarm.minute) !== m) continue;
        const fireKey = `${String(alarm.id)}:${key}`;
        if (firedRef.current.has(fireKey)) continue;
        const dayIdx = now.getDay();
        const repeats = alarm.repeatDays.some(Boolean);
        if (repeats && !alarm.repeatDays[dayIdx]) continue;
        firedRef.current.add(fireKey);
        playAlarmTone(alarm.toneId);
        setTriggered({ alarm, quote: getRandomQuote() });
        break;
      }
    };
    check();
    const interval = setInterval(check, 1e4);
    return () => clearInterval(interval);
  }, [alarms, triggered]);
  reactExports.useEffect(() => {
    const clearFired = setInterval(() => {
      const now = /* @__PURE__ */ new Date();
      const key = `${now.getHours()}:${now.getMinutes()}`;
      const toDelete = [];
      for (const k of firedRef.current) {
        if (!k.endsWith(key)) toDelete.push(k);
      }
      for (const k of toDelete) firedRef.current.delete(k);
    }, 6e4);
    return () => clearInterval(clearFired);
  }, []);
  const maybeShowAd = reactExports.useCallback(() => {
    actionCountRef.current += 1;
    if (actionCountRef.current % 3 === 0) setShowAd(true);
  }, []);
  const handleToggle = reactExports.useCallback(
    async (id) => {
      if (!actor) return;
      try {
        await actor.toggleAlarm(id);
        setAlarms(
          (prev) => prev.map((a) => a.id === id ? { ...a, enabled: !a.enabled } : a)
        );
        maybeShowAd();
      } catch {
        ue.error("Could not toggle alarm.");
      }
    },
    [actor, maybeShowAd]
  );
  const handleDelete = reactExports.useCallback(
    async (id) => {
      if (!actor) return;
      try {
        await actor.deleteAlarm(id);
        setAlarms((prev) => prev.filter((a) => a.id !== id));
        ue.success("Alarm deleted.");
      } catch {
        ue.error("Could not delete alarm.");
      }
    },
    [actor]
  );
  const handleFavorite = reactExports.useCallback(
    async (alarm) => {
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
          createdAt: alarm.createdAt
        };
        const res = await actor.saveFavoriteAlarm(preset);
        if (res.__kind__ === "ok") {
          ue.success("Saved to favorites ⭐");
        } else {
          ue.error("Could not save. Try again.");
        }
      } catch {
        ue.error("Could not save. Try again.");
      }
    },
    [actor]
  );
  const handleSave = reactExports.useCallback(
    async (form, editingId) => {
      if (!actor) return;
      setIsSaving(true);
      try {
        const hour = BigInt(Number.parseInt(form.hour, 10));
        const minute = BigInt(Number.parseInt(form.minute, 10));
        if (editingId !== null) {
          const alarm = alarms.find((a) => a.id === editingId);
          if (!alarm) return;
          const updated = {
            ...alarm,
            name: form.name || "Alarm",
            hour,
            minute,
            toneId: form.toneId,
            repeatDays: form.repeatDays
          };
          const res = await actor.updateAlarm(updated);
          if (res.__kind__ === "ok") {
            setAlarms(
              (prev) => prev.map((a) => a.id === editingId ? updated : a)
            );
            ue.success("Alarm updated.");
          } else {
            ue.error(res.err || "Update failed.");
          }
        } else {
          const res = await actor.createAlarm(
            form.name || "Alarm",
            hour,
            minute,
            form.repeatDays,
            form.toneId
          );
          if (res.__kind__ === "ok") {
            ue.success("Alarm created! ⏰");
            await loadAlarms();
          } else {
            ue.error(res.err || "Could not create alarm.");
          }
        }
        setFormOpen(false);
        setEditing(null);
        maybeShowAd();
      } catch {
        ue.error("Something went wrong. Try again.");
      } finally {
        setIsSaving(false);
      }
    },
    [actor, alarms, loadAlarms, maybeShowAd]
  );
  const handleSnooze = reactExports.useCallback((alarm) => {
    stopAlarmAudio();
    setTriggered(null);
    const snoozeDuration = Number.parseInt(
      localStorage.getItem("smart_alarm_snooze_duration") ?? "5",
      10
    ) || 5;
    const snoozeTime = new Date(Date.now() + snoozeDuration * 60 * 1e3);
    const snoozeAlarm = {
      ...alarm,
      hour: BigInt(snoozeTime.getHours()),
      minute: BigInt(snoozeTime.getMinutes())
      // Don't persist snooze — it's transient
    };
    setAlarms((prev) => {
      const exists = prev.find((a) => a.id === alarm.id);
      if (!exists) return prev;
      return prev.map((a) => a.id === alarm.id ? snoozeAlarm : a);
    });
    const snoozeMs = snoozeDuration * 60 * 1e3;
    setTimeout(() => {
      setAlarms((prev) => prev.map((a) => a.id === alarm.id ? alarm : a));
    }, snoozeMs + 6e4);
    ue.success(`Snoozed for ${snoozeDuration} minutes 😴`);
  }, []);
  const handleDismiss = reactExports.useCallback(
    (alarm) => {
      stopAlarmAudio();
      setTriggered(null);
      if (!alarm.repeatDays.some(Boolean)) {
        setAlarms(
          (prev) => prev.map((a) => a.id === alarm.id ? { ...a, enabled: false } : a)
        );
        if (actor) {
          actor.toggleAlarm(alarm.id).catch(() => {
          });
        }
      }
    },
    [actor]
  );
  const handleTriggerFavorite = reactExports.useCallback(
    async (alarm) => {
      await handleFavorite(alarm);
    },
    [handleFavorite]
  );
  const openAddForm = reactExports.useCallback(() => {
    setEditing(null);
    setFormOpen(true);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col pb-4", "data-ocid": "alarms.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-5 pb-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground tracking-tight", children: "My Alarms" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: alarms.length > 0 ? `${alarms.filter((a) => a.enabled).length} of ${alarms.length} active` : "No alarms set" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAddForm,
          "data-ocid": "alarms.add_button",
          className: "h-11 px-4 rounded-2xl font-display font-semibold text-background flex items-center gap-1.5 tap-target",
          style: { background: "oklch(var(--accent-alarm))" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-5 h-5" }),
            "Add"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-4 space-y-3", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "alarms.loading_state", className: "sr-only", children: "Loading alarms…" }),
      [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmSkeleton, { index: i }, i))
    ] }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "alarms.error_state",
        className: "mt-6 rounded-2xl bg-destructive/10 border border-destructive/20 p-5 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-sm font-medium", children: error }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "alarms.retry_button",
              className: "mt-3 text-xs text-muted-foreground underline hover:text-foreground transition-colors",
              onClick: loadAlarms,
              children: "Try again"
            }
          )
        ]
      }
    ) : alarms.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { onAdd: openAddForm }) : alarms.map((alarm, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlarmCard,
      {
        alarm,
        index: idx,
        onToggle: handleToggle,
        onDelete: handleDelete,
        onEdit: (a) => {
          setEditing(a);
          setFormOpen(true);
        },
        onFavorite: handleFavorite
      },
      String(alarm.id)
    )) }),
    !loading && !error && alarms.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: openAddForm,
        "data-ocid": "alarms.fab_add_button",
        "aria-label": "Add alarm",
        className: "fixed bottom-24 right-4 w-14 h-14 rounded-full shadow-elevated flex items-center justify-center transition-smooth hover:scale-105 active:scale-95 tap-target z-20",
        style: { background: "oklch(var(--accent-alarm))" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-7 h-7 text-background" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlarmForm,
      {
        open: formOpen,
        editing,
        onClose: () => {
          setFormOpen(false);
          setEditing(null);
        },
        onSave: handleSave,
        isSaving
      }
    ),
    triggered && /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlarmTriggerModal,
      {
        triggered,
        onSnooze: handleSnooze,
        onDismiss: handleDismiss,
        onFavorite: handleTriggerFavorite
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(InterstitialAdModal, { open: showAd, onDismiss: () => setShowAd(false) })
  ] });
}
export {
  AlarmsPage
};
