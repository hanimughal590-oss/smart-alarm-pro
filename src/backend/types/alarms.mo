import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  // Full alarm record persisted per user
  public type Alarm = {
    id : Nat;
    name : Text;
    hour : Nat;
    minute : Nat;
    enabled : Bool;
    repeatDays : [Bool]; // Mon-Sun, 7 elements
    toneId : Text;
    snoozeCount : Nat;
    createdAt : Timestamp;
  };

  // Portable preset (id is Text for cross-device portability)
  public type AlarmPreset = {
    id : Text;
    name : Text;
    hour : Nat;
    minute : Nat;
    enabled : Bool;
    repeatDays : [Bool];
    toneId : Text;
    snoozeCount : Nat;
    createdAt : Timestamp;
  };
};
