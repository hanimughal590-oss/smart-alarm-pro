import Map "mo:core/Map";
import List "mo:core/List";
import FavTypes "../types/favorites";
import CommonTypes "../types/common";
import FavoritesLib "../lib/favorites";

mixin (
  favoritesStore : Map.Map<FavTypes.UserId, List.List<FavTypes.FavoriteItem>>,
  nextIds : Map.Map<FavTypes.UserId, Nat>,
) {
  public shared ({ caller }) func saveFavorite(
    text : Text,
    category : Text,
    contentType : Text,
  ) : async CommonTypes.Result<Nat, Text> {
    FavoritesLib.saveFavorite(favoritesStore, nextIds, caller, text, category, contentType);
  };

  public shared query ({ caller }) func getFavorites() : async [FavTypes.FavoriteItem] {
    FavoritesLib.getFavorites(favoritesStore, caller);
  };

  public shared ({ caller }) func deleteFavorite(id : Nat) : async CommonTypes.Result<(), Text> {
    FavoritesLib.deleteFavorite(favoritesStore, caller, id);
  };
};
