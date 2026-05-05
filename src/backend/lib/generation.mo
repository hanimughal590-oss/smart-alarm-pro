import OutCall "mo:caffeineai-http-outcalls/outcall";
import CommonTypes "../types/common";
import GenTypes "../types/generation";
import Text "mo:core/Text";

module {
  public func buildPrompt(category : GenTypes.Category, contentType : GenTypes.ContentType) : Text {
    let categoryContext = switch (category) {
      case "Love" "romantic love, ishq, mohabbat, pyaar";
      case "Sad" "sadness, dard, gham, dukh, heartbreak";
      case "Funny" "humor, mazaak, funny, hassi, comedy";
      case "Islamic" "Islamic wisdom, dua, quran, hadith, Allah, faith";
      case "Motivational" "motivation, hausla, himmat, success, mehnat";
      case _ "life, zindagi, feelings";
    };

    let formatInstructions = switch (contentType) {
      case "WhatsApp Status" "a single short WhatsApp status under 150 characters. It should be punchy and shareable.";
      case "Instagram Caption" "an Instagram caption under 200 characters with 3-5 relevant hashtags at the end. Make it aesthetic and engaging.";
      case "Quote" "a single one-liner wisdom quote. Deep and meaningful.";
      case _ "a short social media text.";
    };

    "You are a creative writer for South Asian social media users. " #
    "Write " # formatInstructions # " " #
    "The theme is: " # categoryContext # ". " #
    "Mix Urdu, Hindi, and English naturally (Roman script is fine). " #
    "Make it culturally relevant and emotionally resonant for Urdu/Hindi audience. " #
    "Reply with ONLY the text, no explanations, no quotes around it.";
  };

  public func generateContent(
    category : GenTypes.Category,
    contentType : GenTypes.ContentType,
    transform : OutCall.Transform,
  ) : async CommonTypes.Result<Text, Text> {
    let prompt = buildPrompt(category, contentType);

    let requestBody = "{\"model\":\"gpt-4o-mini\",\"messages\":[{\"role\":\"user\",\"content\":\"" #
      escapeJson(prompt) # "\"}],\"max_tokens\":200,\"temperature\":0.9}";

    try {
      let responseJson = await OutCall.httpPostRequest(
        "https://api.openai.com/v1/chat/completions",
        [],
        requestBody,
        transform,
      );
      #ok(responseJson);
    } catch (_e) {
      #err("Generation failed. Please try again.");
    };
  };

  private func escapeJson(text : Text) : Text {
    var result = text.replace(#text("\\"), "\\\\");
    result := result.replace(#text("\""), "\\\"");
    result := result.replace(#char('\n'), "\\n");
    result := result.replace(#char('\r'), "\\r");
    result := result.replace(#char('\t'), "\\t");
    result;
  };
};
