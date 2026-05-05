import { c as createLucideIcon, r as reactExports, ac as ThemeContext, j as jsxRuntimeExports, B as Bell, A as AlarmClock } from "./index-6TjpUQbx.js";
import { M as Moon } from "./moon-BNZbSS88.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$4);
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
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
];
const Sun = createLucideIcon("sun", __iconNode$1);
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
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
function useTheme() {
  return reactExports.useContext(ThemeContext);
}
const SNOOZE_OPTIONS = [5, 10, 15];
const SNOOZE_KEY = "smart_alarm_snooze_duration";
function SectionHeader({ title }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-6 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: title }) });
}
function Divider() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border ml-[56px]" });
}
function SettingsRow({
  icon,
  label,
  sublabel,
  right,
  "data-ocid": ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 px-4 py-0 min-h-[56px] bg-card",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 flex items-center justify-center rounded-xl bg-muted text-muted-foreground flex-shrink-0", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: label }),
          sublabel && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: sublabel })
        ] }),
        right && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 ml-2", children: right })
      ]
    }
  );
}
function ThemeToggle({
  checked,
  onToggle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      role: "switch",
      "aria-checked": checked,
      "aria-label": "Toggle dark mode",
      onClick: onToggle,
      type: "button",
      "data-ocid": "settings.dark_mode_toggle",
      className: [
        "relative inline-flex items-center w-14 h-7 rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 tap-target",
        checked ? "bg-primary" : "bg-muted"
      ].join(" "),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: [
            "inline-flex items-center justify-center w-6 h-6 rounded-full bg-card shadow-elevated transition-transform duration-300",
            checked ? "translate-x-[30px]" : "translate-x-0.5"
          ].join(" "),
          children: checked ? /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-3 h-3 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "w-3 h-3 text-muted-foreground" })
        }
      )
    }
  );
}
function SnoozePicker({
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "fieldset",
    {
      className: "flex items-center gap-1 bg-muted rounded-xl p-0.5 border-0",
      "aria-label": "Snooze duration",
      children: SNOOZE_OPTIONS.map((opt) => {
        const active = opt === value;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "aria-pressed": active,
            onClick: () => onChange(opt),
            "data-ocid": `settings.snooze_option_${opt}`,
            className: [
              "px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 min-h-[32px]",
              active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            ].join(" "),
            children: [
              opt,
              "m"
            ]
          },
          opt
        );
      })
    }
  );
}
function SettingsPage() {
  const { isDark, toggleTheme } = useTheme();
  const [isSaving, setIsSaving] = reactExports.useState(false);
  const [snoozeDuration, setSnoozeDuration] = reactExports.useState(() => {
    const stored = localStorage.getItem(SNOOZE_KEY);
    const parsed = stored ? Number.parseInt(stored, 10) : 5;
    return SNOOZE_OPTIONS.includes(parsed) ? parsed : 5;
  });
  function handleSnoozeChange(v) {
    setSnoozeDuration(v);
    localStorage.setItem(SNOOZE_KEY, String(v));
  }
  async function handleThemeToggle() {
    toggleTheme();
    setIsSaving(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-fade-in pb-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Appearance" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl mx-3 overflow-hidden shadow-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsRow,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-4 h-4" }),
        label: "Dark Mode",
        sublabel: isDark ? "On — Dark theme active" : "Off — Light theme active",
        right: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, { checked: isDark, onToggle: handleThemeToggle }),
        "data-ocid": "settings.dark_mode_row"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Alarm Preferences" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl mx-3 overflow-hidden shadow-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col px-4 py-3 min-h-[64px] bg-card gap-2",
          "data-ocid": "settings.snooze_row",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 flex items-center justify-center rounded-xl bg-muted text-muted-foreground flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Default Snooze Duration" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                  "Alarm will snooze for",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-semibold", children: [
                    snoozeDuration,
                    " minutes"
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pl-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              SnoozePicker,
              {
                value: snoozeDuration,
                onChange: handleSnoozeChange
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SettingsRow,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "w-4 h-4" }),
          label: "Alarm Ringtone Volume",
          sublabel: "Uses system media volume",
          "data-ocid": "settings.volume_row"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "App Info" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl mx-3 overflow-hidden shadow-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SettingsRow,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "w-4 h-4 text-primary" }),
          label: "Smart Alarm Pro",
          sublabel: "Wake up smarter, every day",
          "data-ocid": "settings.app_name_row"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SettingsRow,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4" }),
          label: "Version",
          sublabel: "1.0.0",
          right: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-md", children: "v1.0.0" }),
          "data-ocid": "settings.version_row"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SettingsRow,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
          label: "Description",
          sublabel: "Set multiple alarms with custom tones, snooze, daily reminders, and wake up to motivational quotes.",
          "data-ocid": "settings.description_row"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "About" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl mx-3 overflow-hidden shadow-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SettingsRow,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-4 h-4 text-primary" }),
          label: "Powered by caffeine.ai",
          sublabel: "Built with caffeine.ai — the fastest way to ship apps",
          "data-ocid": "settings.credits_row"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SettingsRow,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4" }),
          label: "Platform",
          sublabel: "Running on Internet Computer (ICP)",
          "data-ocid": "settings.platform_row"
        }
      )
    ] }),
    isSaving && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-center text-xs text-muted-foreground mt-4",
        "data-ocid": "settings.save_loading_state",
        children: "Saving preference…"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6" })
  ] });
}
export {
  SettingsPage
};
