import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;

  public type UserSettings = {
    userId : UserId;
    isDarkMode : Bool;
  };
};
