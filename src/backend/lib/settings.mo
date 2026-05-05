import Map "mo:core/Map";
import SettingsTypes "../types/settings";
import CommonTypes "../types/common";

module {
  public type UserId = CommonTypes.UserId;
  public type UserSettings = SettingsTypes.UserSettings;

  public func saveThemePreference(
    store : Map.Map<UserId, Bool>,
    caller : UserId,
    isDark : Bool,
  ) : () {
    store.add(caller, isDark);
  };

  public func getThemePreference(
    store : Map.Map<UserId, Bool>,
    caller : UserId,
  ) : Bool {
    switch (store.get(caller)) {
      case (?pref) pref;
      case null true; // default: dark mode
    };
  };
};
