import Map "mo:core/Map";
import SettingsTypes "../types/settings";
import SettingsLib "../lib/settings";

mixin (settingsStore : Map.Map<SettingsTypes.UserId, Bool>) {
  public shared ({ caller }) func saveThemePreference(isDark : Bool) : async () {
    SettingsLib.saveThemePreference(settingsStore, caller, isDark);
  };

  public shared query ({ caller }) func getThemePreference() : async Bool {
    SettingsLib.getThemePreference(settingsStore, caller);
  };
};
