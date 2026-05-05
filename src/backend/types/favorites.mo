import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  public type FavoriteItem = {
    id : Nat;
    text : Text;
    category : Text;
    contentType : Text;
    timestamp : Timestamp;
  };

  public type FavoriteStore = {
    userId : UserId;
    items : [FavoriteItem];
    nextId : Nat;
  };
};
