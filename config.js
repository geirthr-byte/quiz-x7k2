// === Rediger her ===
window.QUIZ_CONFIG = {
  // Lim inn Web App-URL fra Google Apps Script (Deploy > New deployment > Web app)
  API_URL: "https://script.google.com/macros/s/AKfycbzmHv49cMIMGRKDiDgynQrGLLLNlLonehv8EwHUCJknHKz-ktC6o6aN0EB55ha-y88-Lw/exec",
  TITLE: "Julequiz POC",
  QUIZ_ID: "poc1",
};

// Spørsmål. Fasit ligger IKKE her (den ligger i Code.gs), så deltagere kan ikke jukse via kildekoden.
// type: "choice" (velg alternativ) | "number" (angi tall) | "text" (fritekst)
window.QUIZ_QUESTIONS = [
  { id: "q1", type: "choice", text: "Hva er hovedstaden i Norge?", options: ["Bergen", "Oslo", "Trondheim", "Fredrikstad"] },
  { id: "q2", type: "number", text: "Hvor mange fylker har Norge i 2026?", unit: "fylker" },
  { id: "q3", type: "choice", text: "Hvilken farge har en moden banan?", options: ["Grønn", "Gul", "Blå"] },
  { id: "q4", type: "text",   text: "Hva heter Fredrikstads gamle festningsby?" },
  { id: "q5", type: "number", text: "Hvor mange minutter er det i et døgn?" },
];

// Alias + avatarer deltagerne velger blant
window.QUIZ_AVATARS = [
  ["🦊", "Rask Rev"], ["🐻", "Bamse Bjørn"], ["🦉", "Klok Ugle"], ["🐧", "Kul Pingvin"],
  ["🐙", "Åtte-Armer"], ["🦄", "Enhjørning"], ["🐢", "Turbo Skilpadde"], ["🦁", "Løvehjerte"],
  ["🐸", "Hoppe Frosk"], ["🐳", "Store Hval"], ["🦔", "Pigg Svin"], ["🐝", "Travel Bie"],
];
