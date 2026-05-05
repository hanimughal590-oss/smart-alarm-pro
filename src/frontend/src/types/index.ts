export type TabType = "alarms" | "favorites" | "settings";

export interface Alarm {
  id: bigint;
  name: string;
  hour: bigint;
  minute: bigint;
  enabled: boolean;
  repeatDays: boolean[];
  toneId: string;
  snoozeCount: bigint;
  createdAt: bigint;
}

export interface AlarmPreset {
  id: string;
  name: string;
  hour: bigint;
  minute: bigint;
  repeatDays: boolean[];
  toneId: string;
}

export interface AlarmTone {
  id: string;
  name: string;
  emoji: string;
}

export const ALARM_TONES: AlarmTone[] = [
  { id: "gentle_rise", name: "Gentle Rise", emoji: "🌅" },
  { id: "digital_beep", name: "Digital Beep", emoji: "📟" },
  { id: "morning_birds", name: "Morning Birds", emoji: "🐦" },
  { id: "cosmic_pulse", name: "Cosmic Pulse", emoji: "🌌" },
  { id: "zen_chime", name: "Zen Chime", emoji: "🔔" },
  { id: "energize", name: "Energize", emoji: "⚡" },
];

export const DAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export const MOTIVATIONAL_QUOTES = [
  "Rise and shine! Every morning is a new opportunity.",
  "Today is a great day to be alive. Make it count!",
  "Your only limit is your mind. Wake up and crush it!",
  "Success starts the moment you get out of bed.",
  "Good morning! Great things are coming your way.",
  "Every sunrise brings new possibilities. Seize them!",
  "Wake up with determination. Go to bed with satisfaction.",
  "The early bird catches the worm — you've got this!",
];
