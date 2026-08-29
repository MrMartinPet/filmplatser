const COLORS = {
  "Grundridning": "#cfe9f5",
  "Dressyr": "#e5def0",
  "Bommar": "#f1d8df",
  "Markarbete": "#dbe8db",
  "Hoppförberedande": "#eee3cf"
};

const distances = {
  travbom: "B-ponny 0,80–0,90 m · C-ponny 0,90–1,00 m · D-ponny 1,00–1,20 m · Häst 1,10–1,30 m",
  galoppbom: "B-ponny 2,25–2,50 m · C-ponny 2,50–2,75 m · D-ponny 2,75–3,00 m · Häst 3,00–3,25 m",
  travTillHinder: "B-ponny 1,90–2,00 m · C-ponny 2,10–2,20 m · D-ponny 2,30–2,40 m · Häst ca 2,50 m",
  oneStride: "B-ponny 5,60–5,80 m · C-ponny 6,20–6,40 m · D-ponny 6,80–7,00 m · Häst 7,20–7,40 m",
  threeStride: "B-ponny 11–12 m · C-ponny 12–13 m · D-ponny 13–14 m · Häst 14–15 m"
};

const exercises = [
  {
    id: 1, title: "Taktcheck på fyrkant", category: "Grundridning", level: "Bas", scale: "Takt · Kontakt",
    goal: "Hitta ett jämnt grundtempo och kontrollera att rytmen är densamma på raka spår och genom hörnen.",
    setup: "Rid på hela fyrkantsspåret. Börja i skritt, fortsätt i trav och lägg till galopp först när rytmen är stabil.",
    steps: ["Rid ett helt varv utan att ändra tempo i hörnen.", "Gör en tydlig halvhalt före varje hörn och rid fram ur hörnet utan att öka.", "Byt varv och jämför om en sida känns svårare.", "Avsluta med en övergång nedåt där takten förblir lugn."],
    focus: ["Samma rytm före, i och efter hörnet", "Stadig yttersida", "Mjuka, korta korrigeringar"],
    variation: "Räkna steg mellan två fasta punkter och försök upprepa samma antal nästa varv.",
    diagram: "square"
  },
  {
    id: 2, title: "Övergångar på serpentiner", category: "Grundridning", level: "Bas", scale: "Takt · Lösgjordhet",
    goal: "Träna balans, böjning och lydiga övergångar utan att tappa rytmen genom riktningsbytet.",
    setup: "Rid 3–4 serpentiner över hela ridbanans bredd. Anpassa bågarna så att de blir jämna.",
    steps: ["Börja i trav på första bågen.", "Gör övergång till skritt när du passerar medellinjen.", "Byt ställning och böjning, skritta några steg och trava igen.", "Upprepa åt båda håll med samma lugna rytm."],
    focus: ["Rak häst i riktningsbytet", "Övergången sker för små hjälper", "Ingen ökning när du börjar trava igen"],
    variation: "Byt skritt–trav mot trav–galopp för en mer utbildad häst.",
    diagram: "serpentine"
  },
  {
    id: 3, title: "Åttvolt med tempoväxlingar", category: "Grundridning", level: "Bas", scale: "Takt · Lösgjordhet",
    goal: "Göra hästen mer reglerbar utan att ändra gångart eller förlora balans.",
    setup: "Rid två stora volter som möts i mitten och bildar en åtta.",
    steps: ["Rid arbetstrav på första volten.", "På halva volten: rid 6–8 steg något kortare trav.", "Rid därefter fram till normalt tempo igen.", "Byt böjning i mitten och upprepa på andra volten."],
    focus: ["Rytmen ska vara densamma även när steglängden ändras", "Byt böjning i balans", "Sätet reglerar mer än handen"],
    variation: "Gör samma upplägg i galopp med få, tydliga tempoväxlingar.",
    diagram: "figure8"
  },
  {
    id: 4, title: "Fyrkantsvolten", category: "Grundridning", level: "Bas", scale: "Kontakt · Rakriktning",
    goal: "Koordinera inner skänkel och ytter tygel och få bättre kontroll på bogarna.",
    setup: "Rid en cirka 20 × 20 m fyrkant innanför spåret, med fyra tydliga hörn.",
    steps: ["Rid rakt fram till varje hörn.", "Gör en halvhalt och vänd med ytterbogen kontrollerad.", "Rid fram på nästa raka sida utan att hästen faller inåt.", "Byt varv efter några varv."],
    focus: ["Ytterbogen får inte glida ut", "Rak mellan hörnen", "Vändningen sker runt innerskänkeln"],
    variation: "Lägg in halt på en sida eller en övergång efter varje hörn.",
    diagram: "innerSquare"
  },
  {
    id: 5, title: "Skänkelvikning från kvartslinjen", category: "Dressyr", level: "Bas", scale: "Lösgjordhet · Kontakt",
    goal: "Träna sidförande skänkel, liksidighet och att hästen går framåt även när den flyttar sig åt sidan.",
    setup: "Rid upp på kvartslinjen och skänkelvik tillbaka mot långsidan.",
    steps: ["Rid rakt några steg på kvartslinjen.", "Ställ svagt från rörelseriktningen.", "Flytta undan för innerskänkeln mot långsidan.", "Rid rakt fram när du når spåret och kontrollera rytmen."],
    focus: ["Framåt före sidvärts", "Lätt ställning – inte böjning genom hela kroppen", "Båda bakbenen fortsätter arbeta"],
    variation: "Gör rörelsen i skritt först, sedan i trav.",
    diagram: "legYield"
  },
  {
    id: 6, title: "Skänkelvikning + övergång", category: "Dressyr", level: "Medel", scale: "Kontakt · Rakriktning",
    goal: "Kontrollera att hästen är framme för hjälperna och behåller sidvärtsreaktionen genom en övergång.",
    setup: "Rid skänkelvikning från kvartslinjen mot långsidan i trav.",
    steps: ["Starta skänkelvikningen i trav.", "Mitt i rörelsen: gör övergång till skritt utan att tappa sidvärtslinjen.", "Skritta 3–5 steg och trava igen.", "Rid rakt fram när du når långsidan."],
    focus: ["Övergången får inte dra hästen ur linjen", "Behåll lätt ställning", "Framåtbjudning direkt efter övergången"],
    variation: "För en mer utbildad häst: trav–halt–trav med få repetitioner.",
    diagram: "legYieldTransition"
  },
  {
    id: 7, title: "Galoppfattning ur hörn", category: "Dressyr", level: "Bas", scale: "Kontakt · Schwung",
    goal: "Förbereda rena, balanserade galoppfattningar genom att använda hörnet för böjning och ytterkontroll.",
    setup: "Rid trav på fyrkantsspåret. Fatta galopp strax efter hörnpasseringen.",
    steps: ["Rid ett lugnt, aktivt hörn i trav.", "Räta upp lätt när du lämnar hörnet.", "Ge galopphjälpen på långsidans första del.", "Galoppera 6–10 språng och bryt av i balans."],
    focus: ["Hästen väntar på hjälpen", "Ingen snabbare trav före fattningen", "Tydlig yttertygel i förberedelsen"],
    variation: "Fatta galopp från skritt när hästen är stark nog och hjälpgivningen är säker.",
    diagram: "cornerCanter"
  },
  {
    id: 8, title: "Övergångar på 20-metersvolt", category: "Dressyr", level: "Bas", scale: "Lösgjordhet · Kontakt",
    goal: "Få en uppmärksam, lösgjord häst som behåller böjning och balans genom gångartsbyten.",
    setup: "Rid på en stor volt. Markera fyra tänkta punkter som delar volten i kvartar.",
    steps: ["Rid trav mellan punkt 1 och 2.", "Gör övergång till skritt vid punkt 2.", "Trava igen vid punkt 3.", "När det känns lätt: variera placeringen så hästen inte börjar förekomma dig."],
    focus: ["Samma voltstorlek genom övergången", "Behåll böjningen", "Reaktion utan spänning"],
    variation: "Lägg in galopp på en halv volt och trav på nästa.",
    diagram: "circleTransitions"
  },
  {
    id: 9, title: "Fyra travbommar", category: "Bommar", level: "Bas", scale: "Takt · Lösgjordhet",
    goal: "Stabilisera travrytmen, aktivera benlyft och ge ryttaren ett tydligt kvitto på tempo och linje.",
    setup: "Lägg fyra bommar på marken på rak linje. Mät från bom till bom och börja hellre något kort än långt.",
    steps: ["Rid rakt mot mitten av serien i lugn arbetstrav.", "Låt hästen hitta rytmen utan att jaga genom serien.", "Rid rakt 6–8 meter efter sista bommen.", "Byt varv och repetera med pauser mellan gångerna."],
    focus: ["Rak anridning", "Samma tempo före och efter", "Stilla överkropp och följsam hand"],
    distance: distances.travbom,
    variation: "När serien känns lätt kan du variera med tre eller fem bommar.",
    diagram: "trotPoles"
  },
  {
    id: 10, title: "Tre galoppbommar på volt", category: "Bommar", level: "Medel", scale: "Takt · Rakriktning",
    goal: "Kontrollera böjning, yttersida och jämn galopprytm på böjt spår.",
    setup: "Placera tre bommar på en stor volt med jämna avstånd mätt på den linje du tänker rida.",
    steps: ["Galoppera in på volten i ett grundtempo du kan behålla.", "Rid över mitten på varje bom.", "Känn om hästen faller in eller ut och korrigera linjen före nästa varv.", "Rid få repetitioner och byt varv."],
    focus: ["Rund båge genom kroppen", "Ytterbogen följer voltspåret", "Jämna språng mellan bommarna"],
    distance: distances.galoppbom + ". På böjt spår påverkar ridlinjen avståndet – mät där hästen faktiskt ska gå.",
    variation: "Flytta bommarna något närmare eller längre isär först när rytmen är stabil.",
    diagram: "canterCircle"
  },
  {
    id: 11, title: "Solfjädern", category: "Bommar", level: "Bas", scale: "Takt · Lösgjordhet",
    goal: "Träna rytm och precision samtidigt som du kan variera steglängd genom att välja inner-, mitt- eller ytterlinje.",
    setup: "Lägg 4–5 bommar som en solfjäder på en volt: tätare i innerkant, glesare i ytterkant.",
    steps: ["Börja över mitten av bommarna i trav.", "Håll samma båge genom hela serien.", "När rytmen är stabil kan du rida något längre ut för längre steg eller längre in för kortare steg.", "Byt varv regelbundet."],
    focus: ["Välj linje före serien", "Ingen sidoförflyttning mitt över bommarna", "Rytm före steglängd"],
    variation: "Använd tre bommar för yngre eller oerfarna hästar.",
    diagram: "fan"
  },
  {
    id: 12, title: "Klockan – fyra bommar på volt", category: "Bommar", level: "Medel", scale: "Takt · Rakriktning",
    goal: "Träna jämna galoppsprång, exakt väg och kontroll av bogarna runt hela volten.",
    setup: "Placera fyra enskilda bommar som klockslagen 12, 3, 6 och 9 på en stor volt.",
    steps: ["Galoppera ett varv utan bommar och hitta linjen.", "Rid sedan mitt över alla fyra bommarna.", "Räkna galoppsprång mellan bommarna och försök upprepa samma antal.", "Justera voltstorleken – inte tempot – för att hitta jämn rytm."],
    focus: ["Samma väg varje varv", "Samma antal språng mellan bommarna", "Hästen väntar på ryttarens linje"],
    distance: "Ingen fast distans mellan klockans fyra bommar – voltdiameter och hästens galopp avgör. Standard för enstaka galoppbom på mark: " + distances.galoppbom + ".",
    variation: "Rid i trav först eller använd bara två motstående bommar.",
    diagram: "clock"
  },
  {
    id: 13, title: "Bommar på serpentin", category: "Markarbete", level: "Bas", scale: "Lösgjordhet · Rakriktning",
    goal: "Kombinera riktningsbyten med bomarbete och träna att yttersidan följer med genom varje båge.",
    setup: "Lägg en bom vid eller nära medellinjen i varje riktningsbyte på en 3-bågsserpentin.",
    steps: ["Rid serpentinen i trav.", "Räta hästen före varje bom.", "Rid rakt över bommen och byt sedan ställning och böjning.", "Behåll samma rytm på alla bågar."],
    focus: ["Rak över bommen", "Tydligt byte av böjning", "Ytterbogen får inte driva ut"],
    variation: "Lägg små volter på den båge som känns svårast.",
    diagram: "poleSerpentine"
  },
  {
    id: 14, title: "Travbommar till galoppfattning", category: "Markarbete", level: "Bas", scale: "Takt · Schwung",
    goal: "Använd travbommarna för en aktiv, jämn trav och fatta sedan galopp utan att hästen rusar.",
    setup: "Lägg 3–4 travbommar på diagonal eller långsida. Lämna gott om plats efter serien för galoppfattningen.",
    steps: ["Rid bomserien i lugn trav.", "Efter sista bommen: rid rakt 3–5 steg.", "Förbered med halvhalt och fatta galopp.", "Galoppera fram i balans och bryt av innan nästa repetition."],
    focus: ["Ingen fattning direkt över sista bommen", "Aktiv men inte snabb trav", "Ren fattning utan extra travsteg"],
    distance: distances.travbom,
    variation: "Fatta olika galopp beroende på vilket varv du rider in i efter serien.",
    diagram: "trotToCanter"
  },
  {
    id: 15, title: "Bomfyrkant med övergångar", category: "Markarbete", level: "Medel", scale: "Kontakt · Rakriktning",
    goal: "Träna precision, halvhalter och rakriktning med tydliga visuella ramar.",
    setup: "Bygg en stor fyrkant av fyra bommar på marken med öppna hörn så att du kan rida in och ut.",
    steps: ["Rid in på en sida i trav och gör övergång till skritt inne i fyrkanten.", "Rid ett rakt spår och gör ny övergång till trav innan du rider ut.", "Byt vilken öppning du använder.", "Variera med halt när hästen väntar lugnt."],
    focus: ["Övergången sker på rakt spår", "Hästen väntar utan att bli långsam i reaktionen", "Ryttaren planerar väg och blick"],
    variation: "Rid ett kvarts varv runt fyrkanten innan du lämnar den.",
    diagram: "poleSquare"
  },
  {
    id: 16, title: "Upphöjda travbommar", category: "Markarbete", level: "Medel", scale: "Lösgjordhet · Schwung",
    goal: "Öka benlyft och styrkekrav utan att ändra den lugna travrytmen.",
    setup: "Lägg 3–4 travbommar på låg säker upphöjning. Kontrollera att bommarna ligger stabilt och kan falla undan vid behov.",
    steps: ["Värm upp över vanliga bommar först.", "Rid mitt på serien i lugn trav.", "Gör färre repetitioner än med bommar på marken.", "Skritta mellan serierna och avsluta om rytmen försämras."],
    focus: ["Lugn rytm", "Fri hals och rygg", "Kvalitet före antal repetitioner"],
    distance: "För upphöjda travbommar anger SvRF att avståndet normalt behöver minskas cirka 10 cm jämfört med markbommar. Markbommar: " + distances.travbom + ".",
    variation: "Höj varannan bom mycket lite i stället för alla.",
    diagram: "raisedPoles"
  },
  {
    id: 17, title: "Travbom till litet kryss", category: "Hoppförberedande", level: "Bas", scale: "Takt · Kontakt",
    goal: "Skapa en förutsägbar anridning och låta hästen hoppa ur en stabil travrytm.",
    setup: "Lägg en travbom före ett litet kryss eller mycket lågt hinder med tydlig marklinje.",
    steps: ["Rid an i lugn trav med rak linje.", "Behåll rytmen över travbommen.", "Låt hästen lösa det lilla hindret utan att öka tempot.", "Rid rakt efter landning och sakta av i balans."],
    focus: ["Rak anridning", "Ingen fartökning mot hindret", "Följsam hand och blick framåt"],
    distance: distances.travTillHinder + ". Anpassa efter individ och träningssituation.",
    variation: "Gör övningen helt med bom på marken om ekipaget inte ska hoppa.",
    diagram: "trotCross"
  },
  {
    id: 18, title: "En galoppsprångslinje", category: "Hoppförberedande", level: "Medel", scale: "Takt · Rakriktning",
    goal: "Träna rakhet, rytm och att behålla samma galopp genom en enkel relaterad linje.",
    setup: "Två små hinder eller tydliga markbommar på rak linje med ett galoppsprång emellan.",
    steps: ["Hitta en balanserad grundgalopp före linjen.", "Rid rakt över första elementet.", "Låt ett galoppsprång komma naturligt mellan elementen.", "Rid rakt efter linjen innan du svänger."],
    focus: ["Samma galopp in och ut", "Mitt på båda elementen", "Ingen sen korrigering i distansen"],
    distance: distances.oneStride + ". Dessa är standardvärden; träningsavstånd behöver ofta kortas.",
    variation: "Lägg båda elementen som bommar på marken för ren rytmträning.",
    diagram: "oneStride"
  },
  {
    id: 19, title: "Tre galoppsprång – relaterat avstånd", category: "Hoppförberedande", level: "Medel", scale: "Schwung · Rakriktning",
    goal: "Känna och reglera en jämn galopp över en längre relation utan att tappa balans eller linje.",
    setup: "Två små hinder eller bommar på rak linje med tre galoppsprång emellan.",
    steps: ["Bestäm grundgaloppen före första elementet.", "Landningen sätter tonen – rid rakt och räkna tre språng.", "Justera i första halvan av sträckan, inte precis före nästa element.", "Rid rakt efteråt och utvärdera om rytmen var jämn."],
    focus: ["Rytm före exakt meter", "Tidiga små korrigeringar", "Rak häst genom hela linjen"],
    distance: distances.threeStride + ". På träning kan avståndet behöva kortas beroende på höjd, underlag, arena och häst.",
    variation: "Rid samma linje med markbommar och räkna språng innan du hoppar.",
    diagram: "threeStride"
  },
  {
    id: 20, title: "Mini-bana för rytm", category: "Hoppförberedande", level: "Medel", scale: "Takt · Rakriktning",
    goal: "Sätta ihop flera enkla uppgifter till en kort bana där jämn galopp och planerad väg är viktigare än höjd.",
    setup: "Använd 4–5 markbommar eller små hinder: en rak linje, en båge och en enkel diagonal.",
    steps: ["Rid banan först med allt som markbommar.", "Bestäm var du ska svänga redan före varje element.", "Behåll ett grundtempo genom hela banan.", "Efter rundan: välj en enda sak att förbättra och rid igen."],
    focus: ["Blick och ridväg", "Samma rytm på rakt och böjt spår", "En korrigering i taget"],
    distance: "Mät varje bom-/hinderrelation separat. Använd SvRF:s standardtabell som utgångspunkt och anpassa efter ekipaget.",
    variation: "Byt ordningsföljd utan att bygga om – det skapar en ny uppgift med samma material.",
    diagram: "miniCourse"
  }
];

const state = { category: "Alla", index: 0, flipped: false };
const flashcard = document.getElementById("flashcard");
const cardFront = document.getElementById("cardFront");
const cardBack = document.getElementById("cardBack");
const counter = document.getElementById("cardCounter");
const tapHint = document.getElementById("tapHint");
const categoryStrip = document.getElementById("categoryStrip");
const libraryDialog = document.getElementById("libraryDialog");
const infoDialog = document.getElementById("infoDialog");
const exerciseList = document.getElementById("exerciseList");

function filteredExercises() {
  return state.category === "Alla" ? exercises : exercises.filter(e => e.category === state.category);
}

function currentExercise() {
  const list = filteredExercises();
  if (state.index >= list.length) state.index = 0;
  return list[state.index];
}

const ROUTE_COLOR = "#704d50";
const POLE_RED = "#d8423b";
const POLE_EDGE = "#9f2c28";
const POLE_WHITE = "#fffaf6";

function arenaBase(inner = "") {
  return `<svg viewBox="0 0 520 360" role="img" aria-label="Schematisk ridbana med ridriktning och bomplacering">
    <defs>
      <marker id="rideArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="${ROUTE_COLOR}"/>
      </marker>
      <filter id="poleShadow" x="-20%" y="-40%" width="140%" height="180%">
        <feDropShadow dx="0" dy="1.4" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/>
      </filter>
    </defs>
    <rect x="34" y="28" width="452" height="304" rx="28" fill="rgba(255,255,255,.58)" stroke="#171717" stroke-width="2.4"/>
    <line x1="260" y1="42" x2="260" y2="318" stroke="#171717" stroke-width="1.25" stroke-dasharray="6 9" opacity=".12"/>
    <line x1="48" y1="180" x2="472" y2="180" stroke="#171717" stroke-width="1.25" stroke-dasharray="6 9" opacity=".08"/>
    ${inner}
  </svg>`;
}

function route(d, {dash = "", arrowEnd = true, opacity = 1} = {}) {
  return `<path d="${d}" fill="none" stroke="${ROUTE_COLOR}" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}" ${dash ? `stroke-dasharray="${dash}"` : ""} ${arrowEnd ? `marker-end="url(#rideArrow)"` : ""}/>`;
}

function dirArrow(x, y, angle) {
  return `<g transform="translate(${x} ${y}) rotate(${angle})" opacity=".96">
    <path d="M -10 -6 L 2 0 L -10 6" fill="none" stroke="${ROUTE_COLOR}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function pole(x, y, w = 100, angle = 0, {raised = false} = {}) {
  const seg = w / 5;
  const left = -w / 2;
  const supports = raised
    ? `<circle cx="${left + 9}" cy="10" r="6" fill="#7b6758" opacity=".92"/><circle cx="${w/2 - 9}" cy="10" r="6" fill="#7b6758" opacity=".92"/>`
    : "";
  return `<g transform="translate(${x} ${y}) rotate(${angle})" filter="url(#poleShadow)">
    ${supports}
    <rect x="${left}" y="-7" width="${w}" height="14" rx="7" fill="${POLE_RED}" stroke="${POLE_EDGE}" stroke-width="2"/>
    <rect x="${left + seg}" y="-6" width="${seg}" height="12" fill="${POLE_WHITE}"/>
    <rect x="${left + seg * 3}" y="-6" width="${seg}" height="12" fill="${POLE_WHITE}"/>
  </g>`;
}

function marker(x, y, label) {
  return `<g><circle cx="${x}" cy="${y}" r="16" fill="#fffdf9" stroke="#171717" stroke-width="1.8"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" font-weight="700" fill="#171717">${label}</text></g>`;
}

function courseNumber(x, y, label) {
  return `<g><circle cx="${x}" cy="${y}" r="13" fill="#171717"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#fff">${label}</text></g>`;
}

function circleRoute(cx = 260, cy = 180, r = 112) {
  return route(`M${cx} ${cy-r} A${r} ${r} 0 1 1 ${cx-1} ${cy-r}`, {arrowEnd:false});
}

function diagram(type) {
  switch(type) {
    case "square":
      return arenaBase(
        route("M105 90 H415 Q440 90 440 115 V250 Q440 275 415 275 H105 Q80 275 80 250 V115 Q80 90 105 90", {arrowEnd:false}) +
        dirArrow(275,90,0) + dirArrow(440,190,90) + dirArrow(245,275,180) + dirArrow(80,175,-90)
      );

    case "serpentine":
      return arenaBase(
        route("M70 180 C115 70 175 70 220 180 C265 290 325 290 370 180 C405 95 435 105 455 180") +
        dirArrow(145,96,8) + dirArrow(292,264,8) + dirArrow(410,118,-18)
      );

    case "figure8":
      return arenaBase(
        route("M260 180 C210 90 105 95 105 180 C105 265 210 270 260 180 C310 90 415 95 415 180 C415 265 310 270 260 180", {arrowEnd:false}) +
        dirArrow(155,104,-15) + dirArrow(155,255,165) + dirArrow(365,104,15) + dirArrow(365,255,-165)
      );

    case "innerSquare":
      return arenaBase(
        route("M150 105 H370 V255 H150 V105", {arrowEnd:false}) +
        dirArrow(260,105,0) + dirArrow(370,180,90) + dirArrow(260,255,180) + dirArrow(150,180,-90) +
        marker(150,105,"1") + marker(370,105,"2") + marker(370,255,"3") + marker(150,255,"4")
      );

    case "legYield":
      return arenaBase(
        route("M215 300 V105 L420 245") +
        dirArrow(215,215,-90) + dirArrow(310,170,34)
      );

    case "legYieldTransition":
      return arenaBase(
        route("M205 300 V110 L410 255") +
        dirArrow(205,215,-90) + dirArrow(305,180,35) + marker(308,183,"T→S")
      );

    case "cornerCanter":
      return arenaBase(
        route("M90 285 V125 Q90 85 130 85 H430") +
        dirArrow(90,200,-90) + dirArrow(265,85,0) + marker(225,85,"G")
      );

    case "circleTransitions":
      return arenaBase(
        circleRoute() + dirArrow(372,180,90) + dirArrow(148,180,-90) +
        marker(260,68,"T") + marker(372,180,"S") + marker(260,292,"T") + marker(148,180,"S")
      );

    case "trotPoles":
      return arenaBase(
        route("M260 310 V50") + dirArrow(260,282,-90) + dirArrow(260,88,-90) +
        [245,205,165,125].map(y => pole(260,y,150,0)).join("")
      );

    case "canterCircle":
      return arenaBase(
        circleRoute() + dirArrow(372,180,90) + dirArrow(185,270,-145) +
        pole(260,68,90,90) + pole(357,236,90,30) + pole(163,236,90,150)
      );

    case "fan":
      return arenaBase(
        route("M214 100 A150 150 0 0 1 320 206", {arrowEnd:true}) + dirArrow(282,140,45) +
        pole(214,100,130,-75) + pole(250,115,130,-60) + pole(281,139,130,-45) + pole(305,170,130,-30) + pole(320,206,130,-15)
      );

    case "clock":
      return arenaBase(
        circleRoute() + dirArrow(372,180,90) + dirArrow(260,292,180) +
        pole(260,68,92,90) + pole(372,180,92,0) + pole(260,292,92,90) + pole(148,180,92,0)
      );

    case "poleSerpentine":
      return arenaBase(
        route("M65 180 C110 78 165 78 205 180 C245 282 300 282 340 180 C380 78 425 90 455 180") +
        dirArrow(138,95,10) + dirArrow(275,265,8) + dirArrow(410,105,15) +
        pole(137,98,90,90) + pole(273,264,90,90) + pole(410,108,90,90)
      );

    case "trotToCanter":
      return arenaBase(
        route("M165 310 V105 C165 75 220 72 280 95 C335 116 385 150 440 105") +
        dirArrow(165,280,-90) + dirArrow(165,118,-90) + dirArrow(365,132,-15) +
        [252,217,182,147].map(y => pole(165,y,115,0)).join("") + marker(270,92,"G")
      );

    case "poleSquare":
      return arenaBase(
        route("M260 310 V50") + dirArrow(260,285,-90) + dirArrow(260,82,-90) +
        pole(260,105,165,0) + pole(385,180,150,90) + pole(260,255,165,0) + pole(135,180,150,90) +
        marker(260,180,"S")
      );

    case "raisedPoles":
      return arenaBase(
        route("M260 310 V50") + dirArrow(260,285,-90) + dirArrow(260,85,-90) +
        [245,205,165,125].map(y => pole(260,y,150,0,{raised:true})).join("")
      );

    case "trotCross":
      return arenaBase(
        route("M260 310 V55") + dirArrow(260,285,-90) + dirArrow(260,82,-90) +
        pole(260,205,130,0) + pole(260,118,155,0) + marker(350,118,"X")
      );

    case "oneStride":
      return arenaBase(
        route("M70 180 H450") + dirArrow(110,180,0) + dirArrow(410,180,0) +
        pole(150,180,150,90) + pole(370,180,150,90) + marker(260,180,"1")
      );

    case "threeStride":
      return arenaBase(
        route("M60 180 H460") + dirArrow(100,180,0) + dirArrow(420,180,0) +
        pole(115,180,150,90) + pole(405,180,150,90) +
        marker(190,180,"1") + marker(260,180,"2") + marker(330,180,"3")
      );

    case "miniCourse":
      return arenaBase(
        route("M90 310 V250 L260 180 H420 V78 H250") +
        dirArrow(90,280,-90) + dirArrow(170,220,-21) + dirArrow(335,180,0) + dirArrow(420,120,-90) + dirArrow(335,78,180) +
        pole(90,252,110,0) + pole(175,218,110,69) + pole(340,180,110,90) + pole(420,120,110,0) +
        courseNumber(125,252,"1") + courseNumber(210,202,"2") + courseNumber(340,142,"3") + courseNumber(455,120,"4")
      );

    default:
      return arenaBase();
  }
}

function render() {
  const item = currentExercise();
  const list = filteredExercises();
  state.flipped = false;
  flashcard.classList.remove("flipped");
  tapHint.textContent = "Tryck på kortet för instruktioner";
  counter.textContent = `${String(state.index + 1).padStart(2,"0")} / ${String(list.length).padStart(2,"0")}`;
  const color = COLORS[item.category];
  flashcard.style.setProperty("--card-color", color);

  cardFront.innerHTML = `
    <div class="card-visual" style="--card-color:${color}">
      <span class="card-no">KORT ${String(item.id).padStart(2,"0")}</span>
      <span class="card-badge">${item.category}</span>
      ${diagram(item.diagram)}
    </div>
    <div class="card-copy">
      <h2>${item.title}</h2>
      <p>${item.goal}</p>
      <div class="card-meta">
        <span class="meta-pill">${item.level}</span>
        <span class="meta-pill">${item.scale}</span>
      </div>
    </div>`;

  cardBack.innerHTML = `
    <div class="back-top">
      <div><span class="eyebrow">SÅ RIDER DU</span><h2>${item.title}</h2></div>
      <span class="meta-pill" style="background:${color}">${item.category}</span>
    </div>
    <section class="back-section"><h3>Bygg / förbered</h3><p>${item.setup}</p></section>
    <section class="back-section"><h3>Gör så här</h3><ol>${item.steps.map(x=>`<li>${x}</li>`).join("")}</ol></section>
    <section class="back-section"><h3>Fokusera på</h3><ul>${item.focus.map(x=>`<li>${x}</li>`).join("")}</ul></section>
    ${item.distance ? `<div class="distance-box"><strong>Avstånd / mått</strong>${item.distance}</div>` : ""}
    <section class="back-section"><h3>Variation</h3><p>${item.variation}</p></section>
    <div class="caution"><strong>Kom ihåg:</strong> Anpassa alltid svårighet och avstånd efter häst, ryttare, underlag och dagsform. Bryt ned övningen om rytm eller balans försvinner.</div>`;
}

function renderCategories() {
  const cats = ["Alla", ...Object.keys(COLORS)];
  categoryStrip.innerHTML = cats.map(cat => `<button class="category-chip ${cat === state.category ? "active" : ""}" data-category="${cat}">${cat}</button>`).join("");
}

function renderLibrary() {
  exerciseList.innerHTML = exercises.map(item => `
    <button class="exercise-row" data-id="${item.id}">
      <span class="exercise-num" style="--row-color:${COLORS[item.category]}">${String(item.id).padStart(2,"0")}</span>
      <span><strong>${item.title}</strong><small>${item.category} · ${item.level}</small></span>
      <span class="chev">›</span>
    </button>`).join("");
}

function changeCard(delta) {
  const list = filteredExercises();
  state.index = (state.index + delta + list.length) % list.length;
  render();
}

flashcard.addEventListener("click", () => {
  state.flipped = !state.flipped;
  flashcard.classList.toggle("flipped", state.flipped);
  tapHint.textContent = state.flipped ? "Tryck igen för framsidan" : "Tryck på kortet för instruktioner";
});

document.getElementById("prevBtn").addEventListener("click", () => changeCard(-1));
document.getElementById("nextBtn").addEventListener("click", () => changeCard(1));
document.getElementById("randomBtn").addEventListener("click", () => {
  const list = filteredExercises();
  if (list.length < 2) return;
  let next = state.index;
  while (next === state.index) next = Math.floor(Math.random() * list.length);
  state.index = next;
  render();
});
document.getElementById("libraryBtn").addEventListener("click", () => libraryDialog.showModal());
document.getElementById("infoBtn").addEventListener("click", () => infoDialog.showModal());

document.addEventListener("click", (event) => {
  const category = event.target.closest("[data-category]");
  if (category) {
    state.category = category.dataset.category;
    state.index = 0;
    renderCategories();
    render();
  }
  const row = event.target.closest("[data-id]");
  if (row) {
    const item = exercises.find(e => e.id === Number(row.dataset.id));
    state.category = item.category;
    state.index = filteredExercises().findIndex(e => e.id === item.id);
    renderCategories();
    render();
    libraryDialog.close();
    window.scrollTo({top: 0, behavior: "smooth"});
  }
  const close = event.target.closest("[data-close]");
  if (close) document.getElementById(close.dataset.close).close();
});

for (const dialog of [libraryDialog, infoDialog]) {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

let touchStartX = 0;
flashcard.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, {passive:true});
flashcard.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 70) {
    e.preventDefault();
    changeCard(dx < 0 ? 1 : -1);
  }
}, {passive:false});

renderCategories();
renderLibrary();
render();
