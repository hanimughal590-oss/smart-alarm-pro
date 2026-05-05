import type { Alarm, AlarmPreset, backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  createAlarm: async (_name, _hour, _minute, _repeatDays, _toneId) => ({
    __kind__: "ok" as const,
    ok: BigInt(1),
  }),
  getAlarms: async (): Promise<Alarm[]> => [
    {
      id: BigInt(1),
      name: "Morning Alarm",
      hour: BigInt(7),
      minute: BigInt(30),
      enabled: true,
      repeatDays: [false, true, true, true, true, true, false],
      toneId: "gentle_rise",
      snoozeCount: BigInt(0),
      createdAt: BigInt(Date.now()),
    },
    {
      id: BigInt(2),
      name: "Workout",
      hour: BigInt(6),
      minute: BigInt(0),
      enabled: false,
      repeatDays: [false, false, false, true, false, false, false],
      toneId: "energize",
      snoozeCount: BigInt(0),
      createdAt: BigInt(Date.now() - 86400000),
    },
  ],
  updateAlarm: async (_alarm: Alarm) => ({ __kind__: "ok" as const, ok: null }),
  deleteAlarm: async (_id: bigint) => ({ __kind__: "ok" as const, ok: null }),
  toggleAlarm: async (_id: bigint) => ({ __kind__: "ok" as const, ok: null }),
  saveFavoriteAlarm: async (_preset: AlarmPreset) => ({
    __kind__: "ok" as const,
    ok: null,
  }),
  getFavoriteAlarms: async (): Promise<AlarmPreset[]> => [],
  deleteFavoriteAlarm: async (_id: string) => ({
    __kind__: "ok" as const,
    ok: null,
  }),
};
