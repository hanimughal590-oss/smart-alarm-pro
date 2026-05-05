import Map "mo:core/Map";
import List "mo:core/List";
import AlarmTypes "../types/alarms";
import CommonTypes "../types/common";
import AlarmsLib "../lib/alarms";

mixin (
  alarmsStore : Map.Map<AlarmTypes.UserId, List.List<AlarmTypes.Alarm>>,
  alarmNextIds : Map.Map<AlarmTypes.UserId, Nat>,
  alarmsPresetsStore : Map.Map<AlarmTypes.UserId, List.List<AlarmTypes.AlarmPreset>>,
) {
  // --- CRUD ---

  public shared ({ caller }) func createAlarm(
    name : Text,
    hour : Nat,
    minute : Nat,
    repeatDays : [Bool],
    toneId : Text,
  ) : async CommonTypes.Result<Nat, Text> {
    AlarmsLib.createAlarm(alarmsStore, alarmNextIds, caller, name, hour, minute, repeatDays, toneId);
  };

  public shared query ({ caller }) func getAlarms() : async [AlarmTypes.Alarm] {
    AlarmsLib.getAlarms(alarmsStore, caller);
  };

  public shared ({ caller }) func updateAlarm(
    alarm : AlarmTypes.Alarm,
  ) : async CommonTypes.Result<(), Text> {
    AlarmsLib.updateAlarm(alarmsStore, caller, alarm);
  };

  public shared ({ caller }) func deleteAlarm(
    id : Nat,
  ) : async CommonTypes.Result<(), Text> {
    AlarmsLib.deleteAlarm(alarmsStore, caller, id);
  };

  public shared ({ caller }) func toggleAlarm(
    id : Nat,
  ) : async CommonTypes.Result<(), Text> {
    AlarmsLib.toggleAlarm(alarmsStore, caller, id);
  };

  // --- Favorite Presets ---

  public shared ({ caller }) func saveFavoriteAlarm(
    preset : AlarmTypes.AlarmPreset,
  ) : async CommonTypes.Result<(), Text> {
    AlarmsLib.saveFavoriteAlarm(alarmsPresetsStore, caller, preset);
  };

  public shared query ({ caller }) func getFavoriteAlarms() : async [AlarmTypes.AlarmPreset] {
    AlarmsLib.getFavoriteAlarms(alarmsPresetsStore, caller);
  };

  public shared ({ caller }) func deleteFavoriteAlarm(
    id : Text,
  ) : async CommonTypes.Result<(), Text> {
    AlarmsLib.deleteFavoriteAlarm(alarmsPresetsStore, caller, id);
  };
};
