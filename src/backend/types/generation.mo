module {
  public type Category = Text; // Love | Sad | Funny | Islamic | Motivational
  public type ContentType = Text; // WhatsApp Status | Instagram Caption | Quote

  public type GenerationRequest = {
    category : Category;
    contentType : ContentType;
  };
};
