window.QUIZ_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbzmHv49cMIMGRKDiDgynQrGLLLNlLonehv8EwHUCJknHKz-ktC6o6aN0EB55ha-y88-Lw/exec",
  TITLE: "Dåpsquiz",
  QUIZ_ID: "jakob1",
  GREET_TO: "Jakob",
  ALLOW_TEST: true, // testmodus via ?test=1 i adressen. Sett til false før selve dagen.
};
// type: choice | number | text. tip:true = tippespørsmål uten fasit. Fasit ligger i Code.gs.
window.QUIZ_QUESTIONS = [
 {
  "id": "q16",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hvem er dette?",
  "options": [
   "Jakob",
   "Tobias",
   "Elise",
   "Theodor"
  ],
  "image": "img/q16.jpg"
 },
 {
  "id": "q17",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hvilken kroppsdel er ferdig vokst og utviklet ved fødselen?",
  "options": [
   "Hjernen",
   "Øynene",
   "Ørene",
   "Ingen av dem"
  ]
 },
 {
  "id": "q18",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hvilket dyr har omtrent like lang graviditet som mennesker?",
  "options": [
   "Sjimpanse",
   "Hund",
   "Elefant",
   "Katt"
  ]
 },
 {
  "id": "q19",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hvor gammel er et barn vanligvis når det begynner å miste sine første melketenner?",
  "options": [
   "4 år",
   "6 år",
   "8 år",
   "10 år"
  ]
 },
 {
  "id": "q20",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hvor mange barn ble født i Norge i 2025?",
  "options": [
   "31 000",
   "38 000",
   "46 000",
   "55 000"
  ]
 },
 {
  "id": "q21",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hva er den vanligste fødselsvekten hos nyfødte i Norge omtrent?",
  "options": [
   "2 500 gram",
   "3 000 gram",
   "3 500 gram",
   "4 500 gram"
  ]
 },
 {
  "id": "q22",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hvem av gjestene har et navn med betydningen «Vakker som Tor»?",
  "options": [
   "Turid",
   "Tor",
   "Theodor",
   "Anja"
  ]
 },
 {
  "id": "q23",
  "type": "choice",
  "round": "Oppvarming",
  "text": "I hvilken av disse månedene fødes det flest barn i Norge nå for tiden?",
  "options": [
   "Januar",
   "Mars",
   "Juli",
   "September"
  ]
 },
 {
  "id": "q28",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hvem av gjestene har bursdag i dag?",
  "options": [
   "Oddvar",
   "Thomas",
   "Turid",
   "Jenny"
  ],
  "peek": {
   "img": "img/jakob-hatt.png",
   "line": "Hipp hipp hurra!",
   "sides": [
    "l",
    "b"
   ]
  }
 },
 {
  "id": "q33",
  "type": "choice",
  "round": "Oppvarming",
  "text": "Hva het presten i dag?",
  "options": [
   "Hanne Strømtangen",
   "Hanne Elstrøm",
   "Hanne Volt",
   "Hanne Strømmen"
  ]
 },
 {
  "id": "q24",
  "type": "choice",
  "round": "Runde 1 – Jakob-fakta",
  "text": "Hva betyr navnet Jakob?",
  "options": [
   "Han som holder i sælen",
   "Han som holder i hælen",
   "Han som holder i tælen",
   "Den utvalgte"
  ]
 },
 {
  "id": "q1",
  "type": "choice",
  "round": "Runde 1 – Jakob-fakta",
  "text": "Hvor lang var Jakob da han ble født?",
  "options": [
   "52 cm",
   "54 cm",
   "56 cm",
   "64 cm – nesten lengre enn Bestefar!"
  ]
 },
 {
  "id": "q2",
  "type": "choice",
  "round": "Runde 1 – Jakob-fakta",
  "text": "Hva veide Jakob ved fødselen?",
  "options": [
   "3 480 gram",
   "3 886 gram",
   "4 120 gram",
   "5 800 gram – nesten mer enn Bestefar!"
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
   "15. juni",
   "13. juli",
   "14. juli",
   "15. juli"
  ]
 },
 {
  "id": "q5",
  "type": "choice",
  "round": "Runde 1 – Jakob-fakta",
  "text": "Hvem deler Jakob bursdag med?",
  "options": [
   "Kongen",
   "Dronningen",
   "Bestemor",
   "Tante Anja"
  ]
 },
 {
  "id": "q29",
  "type": "choice",
  "round": "Runde 2 – Dåpstrivia",
  "text": "Hva symboliserte dåpsvannet i kristen tradisjon?",
  "options": [
   "Rikdom",
   "Renselse og nytt liv",
   "Styrke",
   "Lang levetid"
  ]
 },
 {
  "id": "q30",
  "type": "choice",
  "round": "Runde 2 – Dåpstrivia",
  "text": "Hva var en gammel skikk knyttet til dåpskjolen?",
  "options": [
   "Den skulle være rød",
   "Den skulle brennes etter dåpen",
   "Den skulle sys av barnets mor samme dag",
   "Den skulle gå i arv i familien"
  ]
 },
 {
  "id": "q31",
  "type": "choice",
  "round": "Runde 2 – Dåpstrivia",
  "text": "Hvorfor fikk barnet ofte mange faddere?",
  "options": [
   "For at flere skulle dele ansvaret for barnets kristne oppdragelse",
   "For å vise hvor rik familien var",
   "For å få flere gaver",
   "For å sikre at barnet fikk et langt navn"
  ]
 },
 {
  "id": "q32",
  "type": "choice",
  "round": "Runde 2 – Dåpstrivia",
  "text": "Hva var en vanlig gave til dåpsbarnet i gamle dager?",
  "options": [
   "En hestesko",
   "En klokke",
   "En sølvskje",
   "En lommekniv"
  ]
 },
 {
  "id": "q10",
  "type": "choice",
  "round": "Runde 3 – Babyeksamen",
  "text": "Hvor mange bein har en nyfødt baby omtrent?",
  "options": [
   "150",
   "206",
   "250",
   "270"
  ]
 },
 {
  "id": "q25",
  "type": "choice",
  "round": "Runde 3 – Babyeksamen",
  "text": "Hvor mange ganger raskere slår hjertet til en baby enn hjertet til en voksen omtrent?",
  "options": [
   "Halvparten så raskt",
   "Like raskt",
   "2 ganger",
   "4 ganger"
  ]
 },
 {
  "id": "q11",
  "type": "choice",
  "round": "Runde 3 – Babyeksamen",
  "text": "Hvor mange bleier bruker en baby i snitt det første leveåret?",
  "options": [
   "2 500–3 000",
   "4 000–5 000",
   "6 000–7 000",
   "Tilsvarende 1 Bitcoin"
  ]
 },
 {
  "id": "q12",
  "type": "choice",
  "round": "Runde 3 – Babyeksamen",
  "text": "Hvor mange timer søvn trenger en baby på 4–5 måneder vanligvis i døgnet?",
  "options": [
   "10–12 timer",
   "12–16 timer",
   "16–18 timer",
   "20 timer, men aldri når foreldrene ønsker det"
  ]
 },
 {
  "id": "q26",
  "type": "choice",
  "round": "Runde 3 – Babyeksamen",
  "text": "Hva er den vanligste øyenfargen hos nyfødte i Europa?",
  "options": [
   "Blå/grå",
   "Brun",
   "Grønn",
   "Rød"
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
 },
 {
  "id": "q27",
  "type": "choice",
  "round": "Runde 4 – Fremtiden til Jakob",
  "text": "Hvilken idrett begynner Jakob med først?",
  "options": [
   "Golf – Foooooooore!",
   "Fotball – Heia Kråkerøy!",
   "Karate – Wax on, wax off.",
   "Sjakk – Checkmate!"
  ],
  "tip": true,
  "lead": "Første idrett blir",
  "quips": [
   "bestill tee-time til 2040.",
   "Kråkerøy kan bare glede seg.",
   "foreldrene bør øve på blokkeringer.",
   "Magnus Carlsen bør se seg over skulderen."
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

// Gjestenavn til navnegeneratoren (doble navn deles opp)
window.QUIZ_NAMES = ["Jakob","Tobias","Elise","Geir","Thomas","Jorid","Klara","Helene","Oddvar","Anja","Tor","Andreas","Ole","Sigve","Ingunn","Jenny","Nora","Vilde","Daniel","Turid","Roar","Ann","Christin","Frode","Markus","Theodor","Jonas","Lisa","Selma"];
// Mikser starten av ett navn med slutten av et annet, delt ved stavelser
window.quizMashName = function () {
  const N = window.QUIZ_NAMES || [], V = 'aeiouyæøå';
  const isV = ch => V.includes(ch.toLowerCase());
  const cut = n => { // posisjon rett før konsonanten foran siste vokalgruppe
    let i = n.length - 1; while (i > 0 && !isV(n[i])) i--; while (i > 0 && isV(n[i - 1])) i--;
    return i > 0 && !isV(n[i - 1]) ? i - 1 : i;
  };
  const head = n => { const c = cut(n); if (c >= 2 || (c === 1 && isV(n[0]))) return n.slice(0, c); let i = 0; while (i < n.length && !isV(n[i])) i++; while (i < n.length && isV(n[i])) i++; return n.slice(0, i); };
  const tail = n => { const c = cut(n); return c > 0 ? n.slice(c) : n.slice(Math.max(0, n.search(/[aeiouyæøå]/i))); };
  const pick = () => N[Math.floor(Math.random() * N.length)];
  for (let t = 0; t < 60; t++) {
    const a = pick(), b = pick(); if (!a || !b || a === b) continue;
    const h = head(a), tl = tail(b).toLowerCase();
    if (isV(h[h.length - 1]) && isV(tl[0])) continue; // unngå vokalkrasj
    const r = h + tl; if (['none', 'null'].includes(r.toLowerCase()) || /geil|pikk|kuk|fitt|rass|tiss|dritt|hore|bæsj|puk/i.test(r)) continue;
    if (r.length < 4 || r.length > 11 || N.some(x => x.toLowerCase() === r.toLowerCase()) || /(.)\1\1/.test(r)) continue;
    return r[0].toUpperCase() + r.slice(1);
  }
  return '';
};

// Påskeegg: Jakob titter inn fra kanten 1–2 ganger per quiz med en snakkeboble
window.QUIZ_PEEK = { imgs: ["img/jakob.png", "img/jakob2.png"], lines: ["Psst … jeg vet svaret!", "Ikke spør meg, jeg er 4 måneder.", "Er du sikker på det?", "Bestefar jukser!", "Jeg ville valgt melk.", "Ga-ga. Altså: feil.", "Mamma kan dette.", "Skynd deg, jeg er sulten!", "LOL", "FEIL!", "Nå driter du deg ut!"] };
