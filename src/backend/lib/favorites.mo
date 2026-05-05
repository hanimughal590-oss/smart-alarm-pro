import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/favorites";
import CommonTypes "../types/common";

module {
  public type FavoriteItem = Types.FavoriteItem;
  public type UserId = CommonTypes.UserId;

  public func saveFavorite(
    store : Map.Map<UserId, List.List<FavoriteItem>>,
    nextIds : Map.Map<UserId, Nat>,
    caller : UserId,
    text : Text,
    category : Text,
    contentType : Text,
  ) : CommonTypes.Result<Nat, Text> {
    let id = switch (nextIds.get(caller)) {
      case (?n) n;
      case null 0;
    };

    let item : FavoriteItem = {
      id;
      text;
      category;
      contentType;
      timestamp = Time.now();
    };

    let userList = switch (store.get(caller)) {
      case (?list) list;
      case null List.empty<FavoriteItem>();
    };
    userList.add(item);
    store.add(caller, userList);
    nextIds.add(caller, id + 1);

    #ok(id);
  };

  public func getFavorites(
    store : Map.Map<UserId, List.List<FavoriteItem>>,
    caller : UserId,
  ) : [FavoriteItem] {
    switch (store.get(caller)) {
      case (?list) list.toArray();
      case null [];
    };
  };

  public func deleteFavorite(
    store : Map.Map<UserId, List.List<FavoriteItem>>,
    caller : UserId,
    id : Nat,
  ) : CommonTypes.Result<(), Text> {
    switch (store.get(caller)) {
      case (?list) {
        let sizeBefore = list.size();
        let filtered = list.filter(func(item : FavoriteItem) : Bool { item.id != id });
        if (filtered.size() == sizeBefore) {
          return #err("Favorite not found");
        };
        store.add(caller, filtered);
        #ok(());
      };
      case null #err("No favorites found");
    };
  };
};
