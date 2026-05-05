import OutCall "mo:caffeineai-http-outcalls/outcall";
import CommonTypes "../types/common";
import GenerationLib "../lib/generation";

mixin () {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared func generateContent(
    category : Text,
    contentType : Text,
  ) : async CommonTypes.Result<Text, Text> {
    await GenerationLib.generateContent(category, contentType, transform);
  };
};
