const STORAGE_KEY = "astra-k-6151382903";

const QUESTIONS = [
  {
    id: "1",
    cat: "formal",
    q: "Czy ogłoszenie o sprzedaży samochodu jest wciąż aktualne?",
    hint: "Zadaj to bez marki i modelu. Konto „Marcin” jest na Otomoto od 2014. Jeśli zapyta „ale który samochód?”, sprzedaje ich więcej, niż mówi etykieta „osoba prywatna”.",
    ad: "Ogłoszenie z 6 grudnia 2026, ID 6151382903, Poznań Stare Miasto."
  },
  {
    id: "2",
    cat: "formal",
    q: "Czy jest Pan wpisany bezpośrednio w dowód rejestracyjny jako właściciel?",
    hint: "Porównaj dowód osobisty z dowodem rejestracyjnym, zanim usiądziesz za kierownicą. „Sprzedaję dla brata” albo brak wpisu to powód, żeby zwolnić tempo.",
    ad: "W ogłoszeniu: osoba prywatna, drugi właściciel."
  },
  {
    id: "3",
    cat: "formal",
    q: "Czyje dane będą widniały na umowie kupna-sprzedaży?",
    hint: "Na umowie ma być właściciel z dowodu rejestracyjnego. Imię i nazwisko przepisz do notatki i porównaj znak po znaku.",
  },
  {
    id: "4",
    cat: "formal",
    q: "Ile oryginalnych kluczyków jest w zestawie i czy oba działają?",
    hint: "Poproś, żeby otworzył auto drugim kluczykiem. Dorabiany klucz albo jeden pilot przy „zadbany, drugi właściciel” jest do zejścia z ceny.",
  },
  {
    id: "5",
    cat: "formal",
    q: "Do kiedy dokładnie ważne jest badanie techniczne i ubezpieczenie OC?",
    hint: "Sprawdź daty w dowodzie i w polisie, nie w ogłoszeniu. Pieczątki przeglądów porównaj z przebiegiem.",
    ad: "Ogłoszenie: przegląd do 25.07.2027, OC do 14.06.2027."
  },
  {
    id: "6",
    cat: "formal",
    q: "Czy samochód pochodzi z polskiego salonu, czy został sprowadzony?",
    hint: "Pierwsza rejestracja 31 lipca 2018 i kraj pochodzenia „Polska” są w ogłoszeniu. Poproś o fakturę zakupu ze salonu albo umowę i zgodność VIN.",
    ad: "Ogłoszenie: polski salon. Otomoto: kraj pochodzenia Polska, zarejestrowany w Polsce."
  },
  {
    id: "7",
    cat: "formal",
    q: "Ilu właścicieli w Polsce miał dotychczas ten pojazd?",
    hint: "Drugiego właściciela ma potwierdzać dowód i historia, nie zdanie w opisie. Dopytaj, od kiedy auto jest u niego i jaki był przebieg przy zakupie.",
    ad: "Ogłoszenie: „jestem drugim właścicielem”."
  },
  {
    id: "8",
    cat: "formal",
    q: "Czy ma Pan przy sobie faktury i książkę serwisową z ostatnich wymian?",
    hint: "„Serwisowany w ASO” w filtrze Otomoto to deklaracja. Chcesz papier: olej, filtry, klima z października, ewentualnie hamulce i zawieszenie.",
    ad: "Ogłoszenie: olej i filtry co 20 tys. km. W październiku napełniono i uszczelniono klimatyzację. Deklaracja: serwis ASO, przebieg udokumentowany."
  },
  {
    id: "9",
    cat: "body",
    q: "Które elementy nadwozia były powtórnie lakierowane lub szpachlowane?",
    hint: "Najpierw niech sam wskaże elementy. Potem miernik. Rozjazd między odpowiedzią a liczbami zapisujesz jako uwagę albo czerwoną flagę.",
    ad: "Ogłoszenie: lakier bardzo dobry, normalne ślady użytkowania. Pole „bezwypadkowy: tak” to deklaracja sprzedawcy."
  },
  {
    id: "10",
    cat: "body",
    q: "Czy na całym samochodzie jest fabryczna warstwa lakieru?",
    hint: "Przy 7 latach i 181 tys. km drobne odpryski są normalne. „W stu procentach fabryczny” przy świeżo równej masce brzmij podejrzliwie i mierz.",
  },
  {
    id: "11",
    cat: "body",
    q: "Czy zgadza się Pan na zbadanie całej karoserii miernikiem grubości lakieru?",
    hint: "Odmowa albo „nie ma czasu” przy tym haśle zamyka temat. Mierz stal: maska, błotniki, drzwi, dach, klapa, progi. Zderzaki są z tworzywa.",
  },
  {
    id: "12",
    cat: "body",
    q: "Czy na rantach błotników, dołach drzwi, klapie albo progach jest korozja lub purchle?",
    hint: "Obejdź auto z latarką przy ziemi, także nadkola od środka jeśli da się zajrzeć. Purchle pod lakierem na feldze albo krawędzi to utlenione aluminium, nie „patyna”.",
  },
  {
    id: "13",
    cat: "body",
    q: "W jakim stanie jest podwozie i ramy pomocnicze? Widać rdzę od spodu?",
    hint: "Na parkingu zobaczysz progi i podłużnice z boku. Resztę ma zobaczyć stacja na kanale. Świeży czarny baranek na samym środku podłogi, a brudne boki, zapisz jako uwagę.",
  },
  {
    id: "14",
    cat: "body",
    q: "Czy lakier był ostatnio polerowany albo dostał powłokę?",
    hint: "Świeży wosk i czernidło na oponach to standard przed sprzedażą. Piękny połysk nie mówi nic o grubości lakieru.",
  },
  {
    id: "15",
    cat: "body",
    q: "Czy wszystkie szyby, łącznie z czołową, są oryginalne i z rocznika auta?",
    hint: "W rogu szyby jest data. Czołowa dużo młodsza niż 2018 zwykle znaczy wymianę po kamieniu albo po uderzeniu. Sama wymiana szyby nie dyskwalifikuje, brak wzmianki przy „bezwypadkowy” — tak, dopytaj.",
  },
  {
    id: "16",
    cat: "body",
    q: "Czy zderzaki albo pas przedni były demontowane, na przykład po szkodzie parkingowej?",
    hint: "Po zdjęciu zderzaka zostają ślady na śrubach i spinkach. Zapytaj wprost o przód i o tył, osobno.",
  },
  {
    id: "17",
    cat: "engine",
    q: "Co dokładnie jest w tym momencie do zrobienia, naprawy albo wymiany?",
    hint: "Przy 181 tys. km odpowiedź „nic” jest hasłem z poradnika, nie diagnozą. Dopytaj o klocki, tarcze, opony, łączniki, olej i łańcuch. Cokolwiek wymieni, zdejmij z ceny.",
    ad: "Ogłoszenie: „w pełni sprawny” i „bez żadnego wkładu finansowego”."
  },
  {
    id: "18",
    cat: "engine",
    q: "Co konkretnie zrobiono przy ostatniej wizycie u mechanika?",
    hint: "W październiku klima była nie tylko nabijana — „uszczelniono” ją. Dopytaj, czy wlali preparat do układu, czy wymienili uszczelkę, skraplacz albo przewód. Preparat potrafi zatkać układ.",
    ad: "Ogłoszenie: w październiku napełniono i uszczelniono układ klimatyzacji."
  },
  {
    id: "19",
    cat: "engine",
    q: "Czy mechanik mówił, że wkrótce będą do wymiany tarcze, klocki albo elementy zawieszenia?",
    hint: "Przy tym przebiegu zużyte klocki i łączniki są zwyczajne. Ważne, czy są już na ostatniej kresce. Na jeździe próbnej posłuchaj progów i torowiska.",
  },
  {
    id: "20",
    cat: "engine",
    q: "Czy silnik ma zapocenia albo wycieki oleju, zwłaszcza na łączeniu ze skrzynią?",
    hint: "Zajrzyj pod auto i na miskę po postoju. Suchy kurz jest w porządku. Świeży olej na obudowie albo na osłonie pod silnikiem — nie.",
  },
  {
    id: "21",
    cat: "engine",
    q: "Czy silnik poci się z uszczelki pokrywy zaworów?",
    hint: "„Ten model tak ma” nie jest odpowiedzią. Wymiana uszczelki przy tym silniku wymaga zdejmowania osprzętu i łatwo wchodzi w kilkaset do ponad tysiąca złotych robocizny.",
  },
  {
    id: "22",
    cat: "engine",
    q: "Czy między wymianami trzeba dolewać olej?",
    hint: "Poproś o bagnet przy zimnym albo o wskazanie, kiedy ostatnio lał i ile. Regularne dolewki przy 1.4 Turbo to temat pierścieni, odmy albo turbosprężarki, nie kosmetyka.",
  },
  {
    id: "23",
    cat: "engine",
    q: "Co ile kilometrów wymieniano olej i filtry?",
    hint: "Co 20 tys. km da się obronić tylko fakturami i dobrym olejem. Dla tego 1.4 Turbo z wtryskiem bezpośrednim bezpieczniejszy rytm to 10–15 tys. km. Brak papieru = uwaga, nie „OK”.",
    ad: "Ogłoszenie: olej i filtry co 20 tys. km."
  },
  {
    id: "24",
    cat: "engine",
    q: "Jakiej marki olej i jakiej normy lano do tego silnika?",
    hint: "Szukasz normy Dexos 1 Gen 2 (albo nowszej Gen 3). Dexos 2 nie jest tym samym i słabiej chroni ten silnik przed przedwczesnym zapłonem przy niskich obrotach, od którego pękają tłoki. Poproś o fakturę albo zdjęcie butelki.",
    ad: "Jednostka z ogłoszenia to 1.4 Turbo 150 KM, najpewniej B14XFT z wtryskiem bezpośrednim."
  },
  {
    id: "25",
    cat: "engine",
    q: "Czy łańcuch rozrządu był wymieniany, czy od nowości jest fabryczny?",
    hint: "Łańcuch nie ma stałego interwału, ale przy 150–200 tys. km bywa już wyciągnięty. Wymiana zwykle kosztuje kilka tysięcy złotych. Brak wymiany nie skreśla auta — skreśla je grzechot na zimno albo brak zgody, żebyś go usłyszał.",
  },
  {
    id: "26",
    cat: "engine",
    q: "Czy po porannym odpaleniu na zimno słychać metaliczny dźwięk albo grzechot łańcucha przez pierwsze sekundy?",
    hint: "To pytanie zadajesz przy zimnej masce, nie po jeździe sprzedawcy pod sklep. Nagraj pierwsze 15 sekund osobnym przyciskiem w sekcji „Na miejscu”. Grzechot, który znika, to czerwona flaga.",
  },
  {
    id: "27",
    cat: "engine",
    q: "W jakiej kondycji jest turbosprężarka? Była regenerowana? Czuje Pan spadek mocy?",
    hint: "Na jeździe próbnej od 2 tys. obrotów w górę auto 150 KM ma wyraźnie ciągnąć, bez dziury i bez gwizdu syreny. Zapach spalin w kabinie przy dodaniu gazu zapisz.",
  },
  {
    id: "28",
    cat: "engine",
    q: "Czy kiedykolwiek montowano albo próbowano montować instalację LPG?",
    hint: "Zajrzyj przy wlewie, pod zderzak i w okolice wielozaworu. LPG przy bezpośrednim wtrysku tej jednostki to zła wiadomość. Ogłoszenie mówi o benzynie — i tak sprawdź fizycznie.",
  },
  {
    id: "29",
    cat: "drive",
    q: "Czy na 5. i 6. biegu słychać szum, huczenie albo wycie ze skrzyni?",
    hint: "Ta Astra ma ręczną skrzynię z rodziny M32, nowszą niż w starszych Oplach, ale szum łożysk na wysokich biegach nadal się zdarza. Jedź ok. 80 km/h na 5. i ok. 100 km/h na 6. Dźwięk, który rośnie z prędkością, a nie znika po wysprzęgleniu, to skrzynia.",
  },
  {
    id: "30",
    cat: "drive",
    q: "Czy lewarek rusza się do przodu albo do tyłu, gdy na 5. lub 6. biegu dodajesz i puszczasz gaz?",
    hint: "Zrób to na prostej, bez zmiany biegów: gaz i odpuszczenie. Lewarek ma zostać w dłoni. Samoczynny ruch to luz w układzie i powód do odejścia albo mocnej negocjacji.",
  },
  {
    id: "31",
    cat: "drive",
    q: "Czy biegi wchodzą lekko, bez zgrzytów, także wsteczny na zimno?",
    hint: "Przejedź wszystkie biegi dwa razy. Zgrzyt wstecznego raz na zimno bywa drobiazgiem. Wyskakujący bieg albo siłowa walka z lewarkiem — nie.",
  },
  {
    id: "32",
    cat: "drive",
    q: "Czy zawieszenie jest ciche na poprzecznych nierównościach i torowisku?",
    hint: "W Poznaniu tory załatwią ten test. Stuk z jednej strony często oznacza łącznik stabilizatora: tanio, ale ma być ujawniony, a nie „tego nie słychać”.",
  },
  {
    id: "33",
    cat: "drive",
    q: "Czy przy szybszej jeździe kierownica drży albo auto ściąga w jedną stronę?",
    hint: "Puść lekko kierownicę na równej prostej przy 70–90 km/h. Ściąganie to geometria, opona albo przeszłość zawieszenia po uderzeniu.",
  },
  {
    id: "34",
    cat: "cabin",
    q: "Czy climatronic, podgrzewana kierownica i oba podgrzewane fotele działają?",
    hint: "Włącz każdy przycisk i potrzymaj dłoń. Klima ma chłodzić zimnym powietrzem po kilku minutach — w październiku układ był uszczelniany, więc to sprawdzasz, a nie zakładasz.",
    ad: "Ogłoszenie: dwustrefowy climatronic, podgrzewane fotele i kierownica, fotele AGR z regulacją lędźwi."
  },
  {
    id: "35",
    cat: "cabin",
    q: "Czy IntelliLink działa płynnie i odpala Apple CarPlay albo Android Auto?",
    hint: "Podepnij swój telefon kablem. Samo menu radia nie wystarczy. Zawieszony ekran przy „bogatej wersji Dynamic” jest argumentem do ceny.",
    ad: "Ogłoszenie i wyposażenie: IntelliLink, CarPlay, Android Auto, Bluetooth, USB, ekran dotykowy."
  },
  {
    id: "36",
    cat: "cabin",
    q: "Czy Opel Eye — pas ruchu, znaki i hamowanie awaryjne — działa bez błędów?",
    hint: "Na desce nie może zostać kontrolka asystenta. Kamera przy szybie ma być na swoim miejscu, bez taśmy i bez martwego pola z folii. Na jeździe zobacz, czy czytuje znaki.",
    ad: "Ogłoszenie: ostrzeganie przed kolizją, asystent pasa, rozpoznawanie znaków."
  },
  {
    id: "37",
    cat: "cabin",
    q: "Czy na desce świeci się jakakolwiek kontrolka, w tym Check Engine?",
    hint: "Odpal, poczekaj aż zgasną kontrolki serwisowe i zrób zdjęcie deski. Potem włącz zapłon drugi raz. Brak kontrolki nie wyklucza skasowanego błędu — dlatego i tak jedziesz na diagnostykę komputerową.",
  },
  {
    id: "38",
    cat: "cabin",
    q: "Czy w samochodzie palono papierosy i czy wnętrze było prane chemicznie?",
    hint: "Wąchaj nawiew na zamkniętym obiegu, bagażnik, pasy i miejsce pod fotelami. Świeży zapach „nowego samochodu” w 8-letnim aucie często jest odświeżaczem po praniu.",
    ad: "Ogłoszenie: nigdy nie palone, wnętrze czyste."
  },
  {
    id: "39",
    cat: "cabin",
    q: "Czy jedziemy na moją stację diagnostyczną albo do ASO, na mój koszt, gdy auto jest zimne?",
    hint: "W ogłoszeniu już się na to zgodził. Ustal konkretny termin, zanim zaczniesz negocjować cenę. „Dziś nie mogę, ale auto jest idealne” przy ciepłym silniku — nie domykaj zakupu.",
    ad: "Ogłoszenie: zgoda na dowolną stację diagnostyczną albo ASO."
  },
  {
    id: "40",
    cat: "cabin",
    q: "Dlaczego sprzedaje Pan to auto właśnie teraz?",
    hint: "Słuchaj konkretu: drugie auto, zmiana na coś większego, wyjazd. Unik i presja „jutro biorą je inni” to punkt z poradnika. Drugiej osobie powtórz potem tę historię i porównajcie wersje.",
  },
  {
    id: "41",
    cat: "formal",
    q: "Czy kupował Pan to auto bezpośrednio od właściciela wpisanego w dowód, czy przez pośredników? Ile umów jest w komplecie?",
    hint: "Z listy do handlarza: im dłuższy łańcuszek umów, tym większe ryzyko błędu w VIN i blokady rejestracji. Jeśli nie jest w dowodzie, dopytaj, czy poprzedni sprzedawca był właścicielem z dowodu.",
    ad: "Ogłoszenie: osoba prywatna, drugi właściciel — i tak sprawdź papiery."
  },
  {
    id: "42",
    cat: "formal",
    q: "Czy auto brało udział w kolizji albo szkodzie, nawet drobnej parkingowej?",
    hint: "Nie pytaj tylko „czy było malowane”. Pytanie o szkodę zmusza do odpowiedzi tak/nie. Potem porównaj z miernikiem i szczelinami.",
    ad: "W filtrze Otomoto: bezwypadkowy — tak. To deklaracja, nie wyrok."
  },
  {
    id: "43",
    cat: "formal",
    q: "Czy mogę dostać numer rejestracyjny albo VIN przed wizytą, żebym sprawdził historię?",
    hint: "CEPiK / raport historii przed wyjazdem oszczędza drogę. Odmowa albo zwlekanie przy „zadbany drugi właściciel” jest sygnałem.",
  },
  {
    id: "44",
    cat: "formal",
    q: "Czy przed moim przyjazdem auto postoi kilka godzin nieodpalane, żebym zobaczył zimny start?",
    hint: "Ustal to już w rozmowie, nie na parkingu przy ciepłej masce. Bez zimnego startu nie ocenisz łańcucha przy 181 tys. km.",
  },
  {
    id: "45",
    cat: "engine",
    q: "Proszę pokazać fakturę / rachunek na wymianę sprzęgła z wysprzęglikiem — data, przebieg, warsztat i VIN.",
    hint: "Sprzedający mówił, że ma udokumentowane, nowo wymienione sprzęgło z wysprzęglikiem. Bez papieru w ręku to tylko hasło. Sprawdź: data niedawna, przebieg zbliżony do licznika, ten sam VIN, komplet: tarcza/docisk/łożysko (wysprzęglik). Zdjęcie faktury zapisz w telefonie.",
    ad: "Deklaracja sprzedającego: udokumentowane, nowo wymienione sprzęgło z wysprzęglikiem."
  },
  {
    id: "46",
    cat: "drive",
    q: "Czy olej w manualnej skrzyni był kiedykolwiek wymieniany?",
    hint: "Producent często mówi „dożywotni”. W praktyce przy M32 wymiana co 60–80 tys. km wydłuża życie łożysk. „Nigdy” przy tym przebiegu zapisujesz jako uwagę.",
  },
  {
    id: "47",
    cat: "cabin",
    q: "Czy jest drugi komplet opon? Jaki bieżnik i rok produkcji (DOT) mają lato oraz zima?",
    hint: "Na boku opony cztery cyfry DOT: tydzień i rok. Stare albo łyse opony 17″ to gotowy argument do ceny.",
    ad: "Ogłoszenie: komplet opon zimowych."
  },
  {
    id: "48",
    cat: "formal",
    q: "Czy auto było flotowe, służbowe, w leasingu firmowym albo intensywnie jeździło w mieście na krótkich dystansach?",
    hint: "Krótkie trasy i miasto szkodzą turbosprężarce i odmie bardziej niż trasa. Dopytaj o styl użytkowania poprzedniego właściciela.",
    ad: "Ogłoszenie: polski salon, drugi właściciel — dopytaj, jak jeździł pierwszy."
  }
];

const state = loadState();
const audioFlags = new Set();
let dbPromise = null;
let recorder = null;
let recordStream = null;
let recordTimer = null;
let recordStarted = 0;
let activeRecordId = null;

function loadState() {
  const empty = {
    answers: {},
    watches: {},
    spot: {},
    plan: {},
    nego: {},
    negoText: {},
    paint: {},
    decision: "",
    decisionNote: "",
    priceMax: "",
    big: false,
    dev: false
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    return Object.assign(empty, JSON.parse(raw));
  } catch (err) {
    return empty;
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const el = document.getElementById("save-state");
    if (el) {
      const now = new Date();
      el.textContent = "Zapisane w tym telefonie · " + now.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" });
    }
  } catch (err) {
    const el = document.getElementById("save-state");
    if (el) el.textContent = "Nie udało się zapisać. Wyłącz tryb prywatny przeglądarki.";
  }
}

function answerOf(id) {
  if (!state.answers[id]) state.answers[id] = { text: "", asked: false, ok: false, warn: false, stop: false };
  return state.answers[id];
}

function statusOf(entry) {
  if (entry.stop) return "stop";
  if (entry.warn) return "warn";
  if (entry.ok) return "ok";
  return "";
}

function openDb() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open("astra-k-check", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("audio");
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

async function idbPut(id, blob) {
  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction("audio", "readwrite");
    tx.objectStore("audio").put(blob, id);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  audioFlags.add(id);
}

async function idbGet(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("audio", "readonly");
    const req = tx.objectStore("audio").get(id);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function idbDelete(id) {
  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction("audio", "readwrite");
    tx.objectStore("audio").delete(id);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  audioFlags.delete(id);
}

async function idbKeys() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("audio", "readonly");
    const req = tx.objectStore("audio").getAllKeys();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function mimeChoice() {
  if (typeof MediaRecorder === "undefined") return "";
  const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
  return types.find((type) => MediaRecorder.isTypeSupported(type)) || "";
}

function $(sel, root) {
  return (root || document).querySelector(sel);
}

function setRecordUi(id, mode, seconds) {
  const box = document.querySelector(`[data-rec="${cssEscape(id)}"]`);
  if (!box) return;
  box.dataset.mode = mode;
  const label = $(".rec-time", box);
  if (label) {
    if (mode === "recording") label.textContent = formatTime(seconds || 0);
    else if (mode === "saved") label.textContent = "Nagranie jest w telefonie";
    else label.textContent = "";
  }
}

function formatTime(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function cssEscape(value) {
  if (window.CSS && CSS.escape) return CSS.escape(value);
  return String(value).replace(/"/g, '\\"');
}

async function startRecording(id) {
  if (!navigator.mediaDevices || typeof MediaRecorder === "undefined") {
    alert("Ta przeglądarka nie nagra dźwięku. Wpisz odpowiedź tekstem. Na iPhonie otwórz stronę w Safari.");
    return;
  }
  if (recorder && recorder.state === "recording") await stopRecording();
  try {
    recordStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (err) {
    alert("Mikrofon jest zablokowany. Zezwól na mikrofon dla tej strony albo wpisz odpowiedź tekstem.");
    return;
  }
  const mime = mimeChoice();
  try {
    recorder = new MediaRecorder(recordStream, mime ? { mimeType: mime } : undefined);
  } catch (err) {
    recorder = new MediaRecorder(recordStream);
  }
  const chunks = [];
  const recordedId = id;
  const activeRecorder = recorder;
  activeRecorder.ondataavailable = (event) => {
    if (event.data && event.data.size) chunks.push(event.data);
  };
  activeRecorder.onstop = async () => {
    const blob = new Blob(chunks, { type: activeRecorder.mimeType || mime || "audio/webm" });
    if (recordStream) recordStream.getTracks().forEach((track) => track.stop());
    recordStream = null;
    if (blob.size > 0) {
      try {
        await idbPut(recordedId, blob);
      } catch (err) {
        alert("Nagranie nie zostało zapisane w telefonie. Wpisz odpowiedź tekstem i nie zamykaj karty, jeśli dźwięk jeszcze gra.");
        setRecordUi(recordedId, "idle", 0);
        return;
      }
      const entry = answerOf(recordedId);
      entry.asked = true;
      const card = document.querySelector(`.q[data-id="${cssEscape(recordedId)}"]`);
      if (card) {
        const asked = card.querySelector('[data-k="asked"]');
        if (asked) asked.checked = true;
        paintCard(card, entry);
      }
      save();
      await mountPlayer(recordedId);
      updateProgress();
    }
    setRecordUi(recordedId, audioFlags.has(recordedId) ? "saved" : "idle", 0);
  };
  activeRecordId = id;
  recordStarted = Date.now();
  recorder.start(250);
  setRecordUi(id, "recording", 0);
  recordTimer = setInterval(() => {
    if (activeRecordId === id) setRecordUi(id, "recording", Math.floor((Date.now() - recordStarted) / 1000));
  }, 250);
}

function stopRecording() {
  return new Promise((resolve) => {
    if (recordTimer) clearInterval(recordTimer);
    recordTimer = null;
    if (!recorder || recorder.state !== "recording") {
      activeRecordId = null;
      resolve();
      return;
    }
    recorder.addEventListener("stop", () => {
      activeRecordId = null;
      resolve();
    }, { once: true });
    try { recorder.requestData(); } catch (err) { /* część przeglądarek nie wspiera requestData */ }
    recorder.stop();
  });
}

async function mountPlayer(id) {
  const slot = document.querySelector(`[data-player="${cssEscape(id)}"]`);
  if (!slot) return;
  const blob = await idbGet(id);
  slot.replaceChildren();
  if (!blob) {
    setRecordUi(id, "idle", 0);
    return;
  }
  audioFlags.add(id);
  const url = URL.createObjectURL(blob);
  const audio = document.createElement("audio");
  audio.controls = true;
  audio.preload = "metadata";
  audio.src = url;
  slot.appendChild(audio);
  setRecordUi(id, "saved", 0);
  const card = document.querySelector(`.q[data-id="${cssEscape(id)}"]`);
  if (card) card.dataset.hasAudio = "1";
}

async function deleteRecording(id) {
  if (!audioFlags.has(id)) return;
  if (!confirm("Usunąć to nagranie z telefonu?")) return;
  await idbDelete(id);
  const slot = document.querySelector(`[data-player="${cssEscape(id)}"]`);
  if (slot) {
    slot.querySelectorAll("audio").forEach((audio) => {
      if (audio.src) URL.revokeObjectURL(audio.src);
    });
    slot.replaceChildren();
  }
  const card = document.querySelector(`.q[data-id="${cssEscape(id)}"]`);
  if (card) delete card.dataset.hasAudio;
  setRecordUi(id, "idle", 0);
  updateProgress();
}

function paintCard(card, entry) {
  const status = statusOf(entry);
  card.dataset.status = status;
  const badge = $(".badge", card);
  if (!badge) return;
  if (status === "stop") badge.textContent = "Czerwona flaga";
  else if (status === "warn") badge.textContent = "Uwaga";
  else if (status === "ok") badge.textContent = "OK";
  else if (entry.asked) badge.textContent = "Zadane";
  else badge.textContent = "Do zadania";
}

function renderQuestions() {
  const root = document.getElementById("questions");
  const frag = document.createDocumentFragment();
  QUESTIONS.forEach((item) => {
    const entry = answerOf(item.id);
    const card = document.createElement("article");
    card.className = "q";
    card.dataset.id = item.id;
    card.dataset.cat = item.cat;
    card.dataset.hay = (item.q + " " + item.hint + " " + (item.ad || "")).toLowerCase();
    card.innerHTML = `
      <header class="q-top">
        <span class="num">${item.id}</span>
        <span class="badge"></span>
      </header>
      <h3>${escapeHtml(item.q)}</h3>
      ${item.ad ? `<p class="ad">${escapeHtml(item.ad)}</p>` : ""}
      <details>
        <summary>Podpowiedź do tej Astry</summary>
        <p>${escapeHtml(item.hint)}</p>
      </details>
      <div class="checks">
        <label class="chk"><input type="checkbox" data-k="asked"> Zadane</label>
        <label class="chk ok"><input type="checkbox" data-k="ok"> Jest OK</label>
        <label class="chk warn"><input type="checkbox" data-k="warn"> Uwaga</label>
        <label class="chk stop"><input type="checkbox" data-k="stop"> Czerwona flaga</label>
      </div>
      <textarea id="ans-${item.id}" rows="3" placeholder="" inputmode="text" enterkeyhint="done"></textarea>
    `;
    card.querySelector('[data-k="asked"]').checked = !!entry.asked;
    card.querySelector('[data-k="ok"]').checked = !!entry.ok;
    card.querySelector('[data-k="warn"]').checked = !!entry.warn;
    card.querySelector('[data-k="stop"]').checked = !!entry.stop;
    card.querySelector("textarea").value = entry.text || "";
    const status = statusOf(entry);
    ["ok", "warn", "stop"].forEach((name) => {
      entry[name] = status === name;
      card.querySelector(`[data-k="${name}"]`).checked = status === name;
    });
    paintCard(card, entry);
    frag.appendChild(card);
  });
  root.appendChild(frag);

  root.addEventListener("change", onQuestionChange);
  root.addEventListener("input", onQuestionInput);
  root.addEventListener("focusin", (event) => {
    if (event.target.tagName === "TEXTAREA") keepFieldAboveKeyboard(event.target);
  });
}

let kbField = null;
let kbTimer = null;

function visibleBottom() {
  const vv = window.visualViewport;
  if (vv) return vv.offsetTop + vv.height;
  return window.innerHeight;
}

function keepFieldAboveKeyboard(field) {
  kbField = field;
  document.body.classList.add("kb-open");
  const bump = () => {
    if (!kbField) return;
    const card = kbField.closest(".q") || kbField;
    const rect = kbField.getBoundingClientRect();
    const topLimit = 90;
    const bottomLimit = visibleBottom() - 28;
    if (rect.bottom > bottomLimit) {
      window.scrollBy({ top: rect.bottom - bottomLimit + 24, left: 0, behavior: "smooth" });
    } else if (rect.top < topLimit) {
      window.scrollBy({ top: rect.top - topLimit - 12, left: 0, behavior: "smooth" });
    } else if (card) {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < topLimit) window.scrollBy({ top: cardTop - topLimit - 8, left: 0, behavior: "smooth" });
    }
  };
  clearTimeout(kbTimer);
  requestAnimationFrame(bump);
  kbTimer = setTimeout(bump, 280);
  setTimeout(bump, 560);
}

function onQuestionChange(event) {
  const box = event.target;
  if (box.type !== "checkbox") return;
  const card = box.closest(".q");
  const entry = answerOf(card.dataset.id);
  const key = box.dataset.k;
  if (key === "asked") {
    entry.asked = box.checked;
  } else if (box.checked) {
    ["ok", "warn", "stop"].forEach((name) => {
      entry[name] = name === key;
      const other = card.querySelector(`[data-k="${name}"]`);
      if (other && name !== key) other.checked = false;
    });
    entry.asked = true;
    card.querySelector('[data-k="asked"]').checked = true;
  } else {
    entry[key] = false;
  }
  paintCard(card, entry);
  save();
  updateProgress();
}

function onQuestionInput(event) {
  const area = event.target;
  if (area.tagName !== "TEXTAREA") return;
  const card = area.closest(".q");
  const entry = answerOf(card.dataset.id);
  entry.text = area.value;
  if (area.value.trim()) {
    entry.asked = true;
    card.querySelector('[data-k="asked"]').checked = true;
  }
  paintCard(card, entry);
  save();
  updateProgress();
}

function onQuestionClick(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const box = button.closest("[data-rec]");
  if (!box) return;
  const id = box.dataset.rec;
  const act = button.dataset.act;
  if (act === "rec") startRecording(id);
  if (act === "stop") stopRecording();
  if (act === "del") deleteRecording(id);
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function bindSimpleChecks(selector, bucket) {
  document.querySelectorAll(selector).forEach((box) => {
    const key = box.dataset.key;
    box.checked = !!state[bucket][key];
    box.addEventListener("change", () => {
      state[bucket][key] = box.checked;
      save();
      updateProgress();
    });
  });
}

function bindPaint() {
  document.querySelectorAll("[data-paint]").forEach((input) => {
    const key = input.dataset.paint;
    input.value = state.paint[key] || "";
    input.addEventListener("input", () => {
      state.paint[key] = input.value;
      save();
    });
  });
}

function bindNegoText() {
  document.querySelectorAll("[data-nego-text]").forEach((input) => {
    const key = input.dataset.negoText;
    input.value = state.negoText[key] || "";
    input.addEventListener("input", () => {
      state.negoText[key] = input.value;
      save();
    });
    input.addEventListener("focusin", () => keepFieldAboveKeyboard(input));
  });
}

function bindDecision() {
  document.querySelectorAll('input[name="decision"]').forEach((radio) => {
    radio.checked = state.decision === radio.value;
    radio.addEventListener("change", () => {
      if (radio.checked) {
        state.decision = radio.value;
        save();
        updateProgress();
      }
    });
  });
  const note = document.getElementById("decision-note");
  note.value = state.decisionNote || "";
  note.addEventListener("input", () => {
    state.decisionNote = note.value;
    save();
  });
  const price = document.getElementById("price-max");
  price.value = state.priceMax || "";
  price.addEventListener("input", () => {
    state.priceMax = price.value;
    save();
  });
}

function updateProgress() {
  let judged = 0;
  let stops = 0;
  let warns = 0;
  let oks = 0;
  QUESTIONS.forEach((item) => {
    const entry = answerOf(item.id);
    const status = statusOf(entry);
    if (status || entry.asked || (entry.text || "").trim() || audioFlags.has(item.id)) judged += 1;
    if (status === "stop") stops += 1;
    if (status === "warn") warns += 1;
    if (status === "ok") oks += 1;
  });
  const total = QUESTIONS.length;
  const left = total - judged;
  const pct = Math.round((judged / total) * 100);
  const topLabel = document.getElementById("top-progress-label");
  const topBar = document.getElementById("top-progress-bar");
  if (topLabel) {
    topLabel.innerHTML = "<strong>" + judged + "</strong>/" + total + " · zostało <strong>" + left + "</strong>";
  }
  if (topBar) topBar.style.width = pct + "%";
  const spotDone = document.querySelectorAll("[data-spot]:checked").length;
  const spotAll = document.querySelectorAll("[data-spot]").length;
  const spotLabel = document.getElementById("spot-count");
  if (spotLabel) spotLabel.textContent = spotDone + " / " + spotAll + " punktów „na miejscu”";
  const planDone = document.querySelectorAll("[data-plan]:checked").length;
  const planAll = document.querySelectorAll("[data-plan]").length;
  const planLabel = document.getElementById("plan-count");
  if (planLabel) planLabel.textContent = "Postęp planu: " + planDone + " / " + planAll + " punktów odhaczone.";
}

function applyFilter() {
  const active = document.querySelector(".chip.active");
  const cat = active ? active.dataset.cat : "all";
  const search = document.getElementById("search");
  const query = search ? search.value.trim().toLowerCase() : "";
  document.querySelectorAll(".q").forEach((card) => {
    const matchesCat = cat === "all" || card.dataset.cat === cat;
    const matchesQuery = !query || card.dataset.hay.includes(query);
    card.hidden = !(matchesCat && matchesQuery);
  });
}

function exportNotes() {
  const lines = [];
  lines.push("Opel Astra K Sports Tourer 2018, 1.4 Turbo 150 KM");
  lines.push("Ogłoszenie: https://www.otomoto.pl/osobowe/oferta/opel-astra-ID6IizHh.html");
  lines.push("ID 6151382903 · 32 000 zł · 181 576 km · Poznań");
  lines.push("Notatka z " + new Date().toLocaleString("pl-PL"));
  lines.push("Moja granica ceny: " + (state.priceMax || "—") + " zł");
  lines.push("");
  lines.push("Plan oględzin (Bielicowa / Naramowice, 90–120 min)");
  document.querySelectorAll("[data-plan]").forEach((box) => {
    lines.push((box.checked ? "[x] " : "[ ] ") + box.dataset.label);
  });
  lines.push("");
  lines.push("Negocjacje");
  document.querySelectorAll("[data-nego]").forEach((box) => {
    lines.push((box.checked ? "[x] " : "[ ] ") + box.dataset.label);
  });
  document.querySelectorAll("[data-nego-text]").forEach((input) => {
    if ((input.value || "").trim()) lines.push("- " + input.dataset.negoText + ": " + input.value.trim());
  });
  lines.push("");
  lines.push("Pilnowane z poradnika");
  document.querySelectorAll("[data-watch]").forEach((box) => {
    lines.push((box.checked ? "[x] " : "[ ] ") + box.dataset.label);
  });
  lines.push("");
  lines.push("Miernik lakieru (µm)");
  document.querySelectorAll("[data-paint]").forEach((input) => {
    lines.push("- " + input.dataset.label + ": " + (input.value || "—"));
  });
  lines.push("");
  lines.push("Na miejscu");
  document.querySelectorAll("[data-spot]").forEach((box) => {
    lines.push((box.checked ? "[x] " : "[ ] ") + box.dataset.label);
  });
  lines.push("");
  const decisionText = { buy: "Biorę po pozytywnym raporcie ze stacji", talk: "Negocjuję, umowy dziś nie podpisuję", walk: "Odchodzę" };
  lines.push("Decyzja: " + (decisionText[state.decision] || "jeszcze nie"));
  if (state.decisionNote) lines.push(state.decisionNote);
  lines.push("");
  lines.push("Pytania");
  QUESTIONS.forEach((item) => {
    const entry = answerOf(item.id);
    const status = statusOf(entry);
    const name = status === "stop" ? "CZERWONA FLAGA" : status === "warn" ? "UWAGA" : status === "ok" ? "OK" : entry.asked ? "ZADANE" : "PUSTE";
    lines.push("");
    lines.push(item.id + ". " + item.q);
    lines.push("Status: " + name + (audioFlags.has(item.id) ? " · jest nagranie w tym telefonie" : ""));
    lines.push(entry.text ? entry.text : "(brak tekstu)");
  });
  lines.push("");
  lines.push("Nagrania nie wchodzą do tego pliku. Zostają w przeglądarce, w której je zrobiłeś.");
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "astra-k-notatki.txt";
  link.click();
  URL.revokeObjectURL(link.href);
}

function resetAll() {
  if (!confirm("Wyczyścić odpowiedzi, checkboxy i nagrania w tym telefonie?")) return;
  localStorage.removeItem(STORAGE_KEY);
  openDb().then((db) => {
    const tx = db.transaction("audio", "readwrite");
    tx.objectStore("audio").clear();
    tx.oncomplete = () => location.reload();
  }).catch(() => location.reload());
}

function setupChrome() {
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((other) => other.classList.remove("active"));
      chip.classList.add("active");
      applyFilter();
    });
  });
  const search = document.getElementById("search");
  if (search) search.addEventListener("input", applyFilter);
  document.getElementById("export-notes").addEventListener("click", exportNotes);
  document.getElementById("reset-all").addEventListener("click", resetAll);
  document.body.classList.toggle("big", !!state.big);
  document.body.addEventListener("click", onQuestionClick);

  const devToggle = document.getElementById("dev-toggle");
  if (devToggle) {
    if (state.dev) document.body.classList.add("dev-on");
    devToggle.addEventListener("click", () => {
      state.dev = !state.dev;
      document.body.classList.toggle("dev-on", !!state.dev);
      save();
      if (state.dev) {
        const plan = document.getElementById("plan");
        if (plan) plan.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  const onViewport = () => {
    if (kbField && document.activeElement === kbField) keepFieldAboveKeyboard(kbField);
  };
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", onViewport);
    window.visualViewport.addEventListener("scroll", onViewport);
  }
  document.addEventListener("focusout", (event) => {
    if (event.target && event.target.tagName === "TEXTAREA") {
      setTimeout(() => {
        if (!document.activeElement || document.activeElement.tagName !== "TEXTAREA") {
          kbField = null;
          document.body.classList.remove("kb-open");
        }
      }, 80);
    }
  });

  if (!location.hash || location.hash === "#") {
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }
}

async function restoreAudio() {
  try {
    const keys = await idbKeys();
    keys.forEach((key) => audioFlags.add(String(key)));
    await Promise.all([...audioFlags].map((id) => mountPlayer(id)));
  } catch (err) {
    console.warn(err);
  }
  updateProgress();
}

function registerSw() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

bindSimpleChecks("[data-watch]", "watches");
bindSimpleChecks("[data-spot]", "spot");
bindSimpleChecks("[data-plan]", "plan");
bindSimpleChecks("[data-nego]", "nego");
bindPaint();
bindNegoText();
bindDecision();
renderQuestions();
setupChrome();
updateProgress();
restoreAudio();
registerSw();
