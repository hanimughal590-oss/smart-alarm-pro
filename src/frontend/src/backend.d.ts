import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Alarm {
    id: bigint;
    repeatDays: Array<boolean>;
    hour: bigint;
    name: string;
    createdAt: Timestamp;
    minute: bigint;
    enabled: boolean;
    toneId: string;
    snoozeCount: bigint;
}
export type Timestamp = bigint;
export type Result = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface AlarmPreset {
    id: string;
    repeatDays: Array<boolean>;
    hour: bigint;
    name: string;
    createdAt: Timestamp;
    minute: bigint;
    enabled: boolean;
    toneId: string;
    snoozeCount: bigint;
}
export type Result_1 = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export interface backendInterface {
    createAlarm(name: string, hour: bigint, minute: bigint, repeatDays: Array<boolean>, toneId: string): Promise<Result_1>;
    deleteAlarm(id: bigint): Promise<Result>;
    deleteFavoriteAlarm(id: string): Promise<Result>;
    getAlarms(): Promise<Array<Alarm>>;
    getFavoriteAlarms(): Promise<Array<AlarmPreset>>;
    saveFavoriteAlarm(preset: AlarmPreset): Promise<Result>;
    toggleAlarm(id: bigint): Promise<Result>;
    updateAlarm(alarm: Alarm): Promise<Result>;
}
