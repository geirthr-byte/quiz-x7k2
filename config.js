window.QUIZ_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbzmHv49cMIMGRKDiDgynQrGLLLNlLonehv8EwHUCJknHKz-ktC6o6aN0EB55ha-y88-Lw/exec",
  TITLE: "Dåpsquiz – Hvor godt kjenner du Jakob?",
  QUIZ_ID: "jakob1",
  GREET_TO: "Jakob",
};
// type: choice | number | text. tip:true = tippespørsmål uten fasit. Fasit ligger i Code.gs.
window.QUIZ_QUESTIONS = [
 {
  "id": "q16",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hvem er dette?",
  "image": "img/q16.jpg",
  "options": [
   "Jakob",
   "Tobias",
   "Elise",
   "Theodor"
  ]
 },
 {
  "id": "q1",
  "type": "choice",
  "round": "Runde 1 – Jakob-fakta",
  "text": "Hvor lang var Jakob da han ble født?",
  "options": [
   "48 cm",
   "50 cm",
   "52 cm",
   "64 cm – nesten lengre enn Bestefar!"
  ]
 },
 {
  "id": "q2",
  "type": "choice",
  "round": "Runde 1 – Jakob-fakta",
  "text": "Hva veide Jakob ved fødselen?",
  "options": [
   "3 250 gram",
   "3 580 gram",
   "3 886 gram",
   "5 800 gram – nesten mer enn Bestefar"
  ]
 },
 {
  "id": "q3",
  "type": "choice",
  "round": "Runde 1 – Jakob-fakta",
  "text": "Hva veier Jakob omtrent nå, 4,5 måneder gammel?",
  "options": [
   "5,5 kg",
   "6,5 kg",
   "7,5 kg",
   "15 kg"
  ]
 },
 {
  "id": "q4",
  "type": "choice",
  "round": "Runde 1 – Jakob-fakta",
  "text": "Hvilken dato ble Jakob født?",
  "options": [
   "14. juli",
   "15. juli",
   "16. juli"
  ]
 },
 {
  "id": "q5",
  "type": "choice",
  "round": "Runde 1 – Jakob-fakta",
  "text": "Hvem deler Jakob bursdag med?",
  "options": [
   "Bestemor",
   "Tante Anja",
   "Kongen"
  ]
 },
 {
  "id": "q6",
  "type": "choice",
  "round": "Runde 2 – Jakobs personlighet",
  "text": "Hva beskriver Jakob best?",
  "options": [
   "En alvorlig liten filosof",
   "En skikkelig grinebiter",
   "En blid gutt som smiler til det meste",
   "En mellomleder med store forventninger"
  ]
 },
 {
  "id": "q7",
  "type": "choice",
  "round": "Runde 2 – Jakobs personlighet",
  "text": "Hva er Jakobs favorittaktivitet?",
  "options": [
   "Babygymmen",
   "Se på søsknene",
   "Die",
   "Våkennetter"
  ]
 },
 {
  "id": "q8",
  "type": "choice",
  "round": "Runde 2 – Jakobs personlighet",
  "text": "Hva er mest sannsynlig å få Jakob til å smile?",
  "options": [
   "Et morsomt ansikt",
   "En kjent stemme",
   "Oppmerksomhet fra familien",
   "Alt ovennevnte – han er lett å bestikke"
  ]
 },
 {
  "id": "q9",
  "type": "choice",
  "round": "Runde 2 – Jakobs personlighet",
  "text": "Hva er Jakobs største styrke så langt?",
  "options": [
   "Eksepsjonell blidhet",
   "Imponerende matlyst",
   "Evnen til å sjarmere alle",
   "Å få hele familien til å tilpasse seg hans timeplan"
  ]
 },
 {
  "id": "q10",
  "type": "choice",
  "round": "Runde 3 – Babyeksamen",
  "text": "Hvor mange bein har en nyfødt baby omtrent?",
  "options": [
   "206",
   "250",
   "270",
   "350"
  ]
 },
 {
  "id": "q11",
  "type": "choice",
  "round": "Runde 3 – Babyeksamen",
  "text": "Hvor mange bleier bruker en baby i snitt det første leveåret?",
  "options": [
   "500",
   "1 500",
   "2 500–3 000",
   "Tilsvarende 1 Bitcoin"
  ]
 },
 {
  "id": "q12",
  "type": "choice",
  "round": "Runde 3 – Babyeksamen",
  "text": "Hvor mange timer søvn trenger en baby på 4–5 måneder vanligvis i døgnet?",
  "options": [
   "8–10 timer",
   "10–12 timer",
   "12–16 timer",
   "20 timer, men aldri når foreldrene ønsker det"
  ]
 },
 {
  "id": "q13",
  "type": "choice",
  "round": "Runde 4 – Fremtiden til Jakob",
  "text": "Hva blir Jakobs første ord?",
  "options": [
   "Mamma",
   "Pappa",
   "Tobias",
   "«Mer!»"
  ],
  "tip": true,
  "lead": "Jakobs første ord blir",
  "quips": [
   "trygt valg – hun har tross alt gjort mesteparten av jobben.",
   "mamma later som det går helt fint.",
   "noen har tydeligvis drevet valgkamp.",
   "matlysten er det ingen som tviler på."
  ]
 },
 {
  "id": "q14",
  "type": "choice",
  "round": "Runde 4 – Fremtiden til Jakob",
  "text": "Hvem kommer Jakob til å bli mest lik når han vokser opp?",
  "options": [
   "Mamma",
   "Pappa",
   "En god blanding",
   "Seg selv – med foreldrenes verste egenskaper"
  ],
  "tip": true,
  "lead": "Han kommer til å ligne mest på",
  "quips": [
   "gratulerer, Jakob!",
   "det går nok bra likevel.",
   "diplomatisk svart – ingen ble fornærmet.",
   "lykke til, mamma og pappa!"
  ]
 },
 {
  "id": "q15",
  "type": "choice",
  "round": "Runde 4 – Fremtiden til Jakob",
  "text": "Hva er mest sannsynlig at Jakob kommer til å gjøre når han blir tenåring?",
  "options": [
   "Rydde rommet frivillig",
   "Stå opp tidlig i helgene",
   "Spørre om penger",
   "Fortsatt smile seg ut av alle problemer"
  ],
  "tip": true,
  "lead": "Som tenåring kommer han til å",
  "quips": [
   "optimismen i dette selskapet er rørende.",
   "han trener jo på det allerede.",
   "start sparingen nå.",
   "det virker jo i dag, så hvorfor slutte?"
  ]
 }
];

window.QUIZ_AVATARS = [
  ["🦊", "Rask Rev"], ["🐻", "Bamse Bjørn"], ["🦉", "Klok Ugle"], ["🐧", "Kul Pingvin"],
  ["🐙", "Åtte-Armer"], ["🦄", "Enhjørning"], ["🐢", "Turbo Skilpadde"], ["🦁", "Løvehjerte"],
  ["🐸", "Hoppe Frosk"], ["🐳", "Store Hval"], ["🦔", "Pigg Svin"], ["🐝", "Travel Bie"],
];

// Robust API-kall: starter et nytt forsøk hvis et kall henger, og bruker det første som svarer.
window.quizApi = function (qs, o) {
  o = o || {}; const tries = o.tries || 5, hedge = o.hedge || 3500, timeout = o.timeout || 12000;
  return new Promise((res, rej) => {
    let done = false, started = 0, failed = 0; const ctls = [];
    const start = () => {
      if (done || started >= tries) return; started++;
      const c = new AbortController(); ctls.push(c);
      const kill = setTimeout(() => c.abort(), timeout);
      fetch(window.QUIZ_CONFIG.API_URL + '?' + qs + '&t=' + Date.now() + '_' + started, { credentials: 'omit', cache: 'no-store', signal: c.signal })
        .then(r => r.json())
        .then(d => { clearTimeout(kill); if (done) return; done = true; clearInterval(iv); ctls.forEach(x => { if (x !== c) x.abort(); }); res(d); })
        .catch(() => { clearTimeout(kill); if (done) return; failed++; if (failed >= tries) { done = true; clearInterval(iv); rej(new Error('tidsavbrudd')); } else start(); });
    };
    const iv = setInterval(start, hedge); start();
  });
};
