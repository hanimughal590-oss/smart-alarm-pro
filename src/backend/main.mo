import Map "mo:core/Map";
import List "mo:core/List";
import AlarmTypes "types/alarms";
import FavoriteTypes "types/favorites";
import CommonTypes "types/common";
import AlarmsApi "mixins/alarms-api";

actor {
  // ── Alarm state (stable for persistence across upgrades) ─────────────────
  stable var alarmsStore        = Map.empty<AlarmTypes.UserId, List.List<AlarmTypes.Alarm>>();
  stable var alarmNextIds       = Map.empty<AlarmTypes.UserId, Nat>();
  stable var alarmsPresetsStore = Map.empty<AlarmTypes.UserId, List.List<AlarmTypes.AlarmPreset>>();

  // ── Legacy stable vars from the previous AI Caption Generator backend ─────
  // These must be declared so the upgrade compatibility check passes.
  // They are no longer used and will remain empty after migration.
  stable var favoritesStore = Map.empty<CommonTypes.UserId, List.List<FavoriteTypes.FavoriteItem>>();
  stable var nextIds        = Map.empty<CommonTypes.UserId, Nat>();
  stable var settingsStore  = Map.empty<CommonTypes.UserId, Bool>();

  // Include alarms mixin
  include AlarmsApi(alarmsStore, alarmNextIds, alarmsPresetsStore);
};
