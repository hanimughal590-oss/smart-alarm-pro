# Design Brief: Smart Alarm Pro

## Direction
Smart Alarm Pro — Android Material Design 3-inspired alarm clock with dark mode default, clean minimalism, and bold cyan accent energy.

## Tone
Modern, functional, energetic. Dark premium tech aesthetic with satisfying micro-interactions for alarm management.

## Differentiation
Bold cyan/teal accent on deep navy backgrounds creates magnetic visual hierarchy. Smooth toggle switches and tap feedback deliver premium alarm clock feel.

## Color Palette

| Token | OKLCH | Role |
| --- | --- | --- |
| `--background` | 0.11 0 0 (deep navy charcoal) | Dark page background |
| `--foreground` | 0.96 0 0 (near-white) | Primary text |
| `--card` | 0.16 0 0 (slightly lighter navy) | Alarm card surfaces |
| `--primary` | 0.75 0.15 190 (vibrant cyan) | Action CTAs, primary interactive |
| `--accent` | 0.75 0.15 190 (vibrant cyan) | Highlights, accent text |
| `--accent-alarm` | 0.75 0.15 190 (bright cyan) | Active alarm time, toggle ON |
| `--accent-snooze` | 0.72 0.18 65 (warm orange) | Snooze action |
| `--accent-delete` | 0.68 0.21 22 (red) | Delete/dismiss |
| `--destructive` | 0.68 0.21 22 (red) | Destructive actions |
| `--border` | 0.25 0 0 (subtle grey) | Card dividers |
| `--muted` | 0.2 0 0 (dark grey) | Disabled, OFF state |

## Typography

| Role | Font | Usage |
| --- | --- | --- |
| Display | Space Grotesk (600) | Alarm time (2.25rem), section headers |
| Body | DM Sans (400/500) | Alarm labels, buttons, descriptive text |
| Mono | System monospace | (Reserved) |

## Elevation & Depth

Minimal shadow hierarchy enforces functional zones: cards lift via `shadow-card` (0 4px 12px), modals via `shadow-elevated` (0 8px 24px). Header/footer borders define zones without shadows.

## Structural Zones

| Zone | Background | Border | Notes |
| --- | --- | --- | --- |
| Header | `bg-card` | `border-b border-border` | Title + settings toggle |
| Alarms List | `bg-background` | — | Scrollable card stack |
| Alarm Card | `bg-card` | — | Rounded 12px, time in cyan, toggle right |
| Add Button | `bg-accent` | — | Floating action, cyan, 44px+ |
| Navigation | `bg-card` | `border-t border-border` | Bottom tabs: Alarms, Favorites, Settings |
| Ad Banner | `bg-muted/20` | `border-t border-border/40` | Fixed footer placeholder |

## Spacing & Rhythm

16px base unit. Cards 16px padding, 12px gaps between alarms. Buttons 44px minimum height. 24px page edges (mobile safe).

## Component Patterns

- **Alarm Card**: Rounded-lg (12px), `bg-card`, time in `alarm-time` class (cyan, 2.25rem), label in `text-foreground`, toggle switch ON/OFF right-aligned
- **Toggle Switch**: 48×28px, rounded-full, smooth 0.3s transition, cyan when active
- **Button**: Rounded-md (8px), 44px height, DM Sans 500, `transition-smooth`
- **Tab Nav**: Underline active indicator in cyan, smooth slide

## Motion

| Animation | Duration | Timing | Use |
| --- | --- | --- | --- |
| `fade-in` | 0.4s | ease-in-out | Page load, modal entrance |
| `slide-up` | 0.4s | ease-out | Alarm card entrance |
| `transition-smooth` | 0.3s | cubic-bezier(0.4, 0, 0.2, 1) | Toggle flip, button hover, state changes |

## Constraints

- Mobile-first: max-width 430px, centered on desktop
- Dark mode always on
- Min touch target: 44px (buttons, tabs, toggles)
- No gradients, solid colors only
- High contrast: cyan accent on navy ensures 7:1 readability
- No glassmorphism or floating orbs

## Signature Detail

**Alarm Time in Cyan**: Time display locks to `alarm-time` class with bright cyan accent, establishing immediate visual hierarchy. ON/OFF toggle mirrors accent color state, creating tactile satisfaction.

