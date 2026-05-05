import { r as reactExports, j as jsxRuntimeExports, S as Star, A as AlarmClock } from "./index-6TjpUQbx.js";
import { u as useBackend, a as ue, j as ALARM_TONES, B as Button, A as AlertDialog, b as AlertDialogTrigger, T as Trash2, c as AlertDialogContent, d as AlertDialogHeader, e as AlertDialogTitle, f as AlertDialogDescription, g as AlertDialogFooter, h as AlertDialogCancel, i as AlertDialogAction, D as DAY_LABELS } from "./index-Ds8pH567.js";
function formatTime(hour, minute) {
  return `${String(Number(hour)).padStart(2, "0")}:${String(Number(minute)).padStart(2, "0")}`;
}
function getRepeatLabel(days) {
  const active = days.map((on, i) => on ? DAY_LABELS[i] : null).filter(Boolean);
  if (active.length === 0) return "One time";
  if (active.length === 7) return "Every day";
  if (active.length === 5 && !days[0] && !days[6]) return "Weekdays";
  if (active.length === 2 && days[0] && days[6]) return "Weekends";
  return active.join(", ");
}
function toAlarmPreset(p) {
  return {
    id: p.id,
    name: p.name,
    hour: p.hour,
    minute: p.minute,
    repeatDays: p.repeatDays,
    toneId: p.toneId
  };
}
function FavoriteAlarmCard({
  preset,
  index,
  onDelete,
  onUse,
  isUsing
}) {
  const tone = ALARM_TONES.find((t) => t.id === preset.toneId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `favorites.item.${index + 1}`,
      className: "rounded-2xl bg-card border border-border shadow-card p-4 animate-slide-up",
      style: { animationDelay: `${index * 60}ms` },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "alarm-time leading-none",
                style: { color: "oklch(var(--accent-alarm))" },
                children: formatTime(preset.hour, preset.minute)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mt-1 truncate", children: preset.name || "Alarm Preset" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: getRepeatLabel(preset.repeatDays) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center",
              style: { background: "oklch(var(--accent-snooze) / 0.15)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Star,
                {
                  className: "w-4 h-4",
                  style: { color: "oklch(var(--accent-snooze))" },
                  fill: "currentColor"
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3 pt-3 border-t border-border", children: [
          tone && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", "aria-hidden": true, children: tone.emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex-1 truncate", children: tone.name })
          ] }),
          !tone && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              "data-ocid": `favorites.use_button.${index + 1}`,
              onClick: () => onUse(preset),
              disabled: isUsing,
              className: "h-9 px-3 rounded-xl text-xs font-semibold text-background transition-smooth tap-target",
              style: { background: "oklch(var(--accent-alarm))" },
              children: isUsing ? "Adding…" : "Use Alarm"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": "Delete favorite",
                "data-ocid": `favorites.delete_button.${index + 1}`,
                className: "tap-target w-9 h-9 rounded-xl bg-destructive/10 hover:bg-destructive/20 flex items-center justify-center text-destructive transition-smooth flex-shrink-0",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              AlertDialogContent,
              {
                "data-ocid": `favorites.delete_dialog.${index + 1}`,
                className: "max-w-xs mx-auto rounded-2xl",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Remove from favorites?" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
                      '"',
                      preset.name,
                      '" will be removed from your saved presets.'
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      AlertDialogCancel,
                      {
                        "data-ocid": `favorites.cancel_button.${index + 1}`,
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      AlertDialogAction,
                      {
                        "data-ocid": `favorites.confirm_button.${index + 1}`,
                        onClick: () => onDelete(preset.id),
                        className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                        children: "Remove"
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
function FavoriteSkeleton({ index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl bg-card border border-border p-4 animate-pulse",
      style: { animationDelay: `${index * 80}ms` },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-28 rounded-lg bg-muted mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-24 rounded bg-muted mb-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-16 rounded bg-muted" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-muted" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3 pt-3 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded bg-muted" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-20 rounded bg-muted flex-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-24 rounded-xl bg-muted" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-muted" })
        ] })
      ]
    }
  );
}
function EmptyState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "favorites.empty_state",
      className: "flex flex-col items-center justify-center text-center py-20 px-6 animate-fade-in",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-20 h-20 rounded-full flex items-center justify-center mb-5 shadow-elevated",
            style: { background: "oklch(var(--accent-snooze) / 0.12)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                size: 36,
                style: { color: "oklch(var(--accent-snooze))" },
                fill: "currentColor"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-foreground mb-2", children: "No saved presets yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm leading-relaxed max-w-xs", children: [
          "Save an alarm as a favorite from the Alarms tab — tap the",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "inline w-4 h-4 align-middle" }),
          " star icon on any alarm card."
        ] })
      ]
    }
  );
}
function FavoritesPage({ onNavigateToAlarms }) {
  const { actor, isFetching } = useBackend();
  const [favorites, setFavorites] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const [usingId, setUsingId] = reactExports.useState(null);
  const loadFavorites = reactExports.useCallback(async () => {
    if (!actor) return;
    setLoading(true);
    setError(null);
    try {
      const items = await actor.getFavoriteAlarms();
      setFavorites(items.map(toAlarmPreset));
    } catch {
      setError("Could not load favorites. Please retry.");
    } finally {
      setLoading(false);
    }
  }, [actor]);
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    loadFavorites();
  }, [actor, isFetching, loadFavorites]);
  const handleDelete = reactExports.useCallback(
    async (id) => {
      if (!actor) return;
      try {
        const res = await actor.deleteFavoriteAlarm(id);
        if (res.__kind__ === "ok") {
          setFavorites((prev) => prev.filter((f) => f.id !== id));
          ue.success("Preset removed.");
        } else {
          ue.error("Could not remove preset.");
        }
      } catch {
        ue.error("Could not remove preset.");
      }
    },
    [actor]
  );
  const handleUse = reactExports.useCallback(
    async (preset) => {
      if (!actor) return;
      setUsingId(preset.id);
      try {
        const res = await actor.createAlarm(
          preset.name || "Alarm",
          preset.hour,
          preset.minute,
          preset.repeatDays,
          preset.toneId
        );
        if (res.__kind__ === "ok") {
          ue.success(`Alarm "${preset.name}" added! ⏰`);
          onNavigateToAlarms == null ? void 0 : onNavigateToAlarms();
        } else {
          ue.error(res.err || "Could not create alarm.");
        }
      } catch {
        ue.error("Could not create alarm.");
      } finally {
        setUsingId(null);
      }
    },
    [actor, onNavigateToAlarms]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "favorites.page", className: "flex flex-col pb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-5 pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground tracking-tight", children: "Favorite Presets" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: loading ? "Loading…" : favorites.length > 0 ? `${favorites.length} saved preset${favorites.length !== 1 ? "s" : ""}` : "Your saved alarm presets" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-4 space-y-3", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "favorites.loading_state", className: "sr-only", children: "Loading favorites…" }),
      [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FavoriteSkeleton, { index: i }, i))
    ] }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "favorites.error_state",
        className: "mt-6 rounded-2xl bg-destructive/10 border border-destructive/20 p-5 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-sm font-medium", children: error }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "favorites.retry_button",
              className: "mt-3 text-xs text-muted-foreground underline hover:text-foreground transition-colors",
              onClick: loadFavorites,
              children: "Retry"
            }
          )
        ]
      }
    ) : favorites.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) : favorites.map((preset, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      FavoriteAlarmCard,
      {
        preset,
        index: idx,
        onDelete: handleDelete,
        onUse: handleUse,
        isUsing: usingId === preset.id
      },
      preset.id
    )) })
  ] });
}
export {
  FavoritesPage
};
