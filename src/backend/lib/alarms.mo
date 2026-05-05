import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/alarms";
import CommonTypes "../types/common";

module {
  public type Alarm = Types.Alarm;
  public type AlarmPreset = Types.AlarmPreset;
  public type UserId = CommonTypes.UserId;

  // CRUD

  public func createAlarm(
    store : Map.Map<UserId, List.List<Alarm>>,
    nextIds : Map.Map<UserId, Nat>,
    caller : UserId,
    name : Text,
    hour : Nat,
    minute : Nat,
    repeatDays : [Bool],
    toneId : Text,
  ) : CommonTypes.Result<Nat, Text> {
    let id = switch (nextIds.get(caller)) {
      case (?n) n;
      case null 0;
    };
    nextIds.add(caller, id + 1);

    let alarm : Alarm = {
      id;
      name;
      hour;
      minute;
      enabled = true;
      repeatDays;
      toneId;
      snoozeCount = 0;
      createdAt = Time.now();
    };

    let userAlarms = switch (store.get(caller)) {
      case (?list) list;
      case null List.empty<Alarm>();
    };
    userAlarms.add(alarm);
    store.add(caller, userAlarms);

    #ok id;
  };

  public func getAlarms(
    store : Map.Map<UserId, List.List<Alarm>>,
    caller : UserId,
  ) : [Alarm] {
    switch (store.get(caller)) {
      case (?list) list.toArray();
      case null [];
    };
  };

  public func updateAlarm(
    store : Map.Map<UserId, List.List<Alarm>>,
    caller : UserId,
    alarm : Alarm,
  ) : CommonTypes.Result<(), Text> {
    switch (store.get(caller)) {
      case null #err "No alarms found";
      case (?list) {
        let idx = list.findIndex(func(a : Alarm) : Bool = a.id == alarm.id);
        switch (idx) {
          case null #err "Alarm not found";
          case (?i) {
            list.put(i, alarm);
            #ok ();
          };
        };
      };
    };
  };

  public func deleteAlarm(
    store : Map.Map<UserId, List.List<Alarm>>,
    caller : UserId,
    id : Nat,
  ) : CommonTypes.Result<(), Text> {
    switch (store.get(caller)) {
      case null #err "No alarms found";
      case (?list) {
        let idx = list.findIndex(func(a : Alarm) : Bool = a.id == id);
        switch (idx) {
          case null #err "Alarm not found";
          case (?_) {
            let filtered = list.filter(func(a : Alarm) : Bool = a.id != id);
            store.add(caller, filtered);
            #ok ();
          };
        };
      };
    };
  };

  public func toggleAlarm(
    store : Map.Map<UserId, List.List<Alarm>>,
    caller : UserId,
    id : Nat,
  ) : CommonTypes.Result<(), Text> {
    switch (store.get(caller)) {
      case null #err "No alarms found";
      case (?list) {
        let idx = list.findIndex(func(a : Alarm) : Bool = a.id == id);
        switch (idx) {
          case null #err "Alarm not found";
          case (?i) {
            let alarm = list.at(i);
            list.put(i, { alarm with enabled = not alarm.enabled });
            #ok ();
          };
        };
      };
    };
  };

  // Favorites / Presets

  public func saveFavoriteAlarm(
    presetsStore : Map.Map<UserId, List.List<AlarmPreset>>,
    caller : UserId,
    preset : AlarmPreset,
  ) : CommonTypes.Result<(), Text> {
    let userPresets = switch (presetsStore.get(caller)) {
      case (?list) list;
      case null List.empty<AlarmPreset>();
    };
    let idx = userPresets.findIndex(func(p : AlarmPreset) : Bool = p.id == preset.id);
    switch (idx) {
      case (?i) userPresets.put(i, preset);
      case null userPresets.add(preset);
    };
    presetsStore.add(caller, userPresets);
    #ok ();
  };

  public func getFavoriteAlarms(
    presetsStore : Map.Map<UserId, List.List<AlarmPreset>>,
    caller : UserId,
  ) : [AlarmPreset] {
    switch (presetsStore.get(caller)) {
      case (?list) list.toArray();
      case null [];
    };
  };

  public func deleteFavoriteAlarm(
    presetsStore : Map.Map<UserId, List.List<AlarmPreset>>,
    caller : UserId,
    id : Text,
  ) : CommonTypes.Result<(), Text> {
    switch (presetsStore.get(caller)) {
      case null #err "No favorites found";
      case (?list) {
        let idx = list.findIndex(func(p : AlarmPreset) : Bool = p.id == id);
        switch (idx) {
          case null #err "Favorite alarm not found";
          case (?_) {
            let filtered = list.filter(func(p : AlarmPreset) : Bool = p.id != id);
            presetsStore.add(caller, filtered);
            #ok ();
          };
        };
      };
    };
  };
};
