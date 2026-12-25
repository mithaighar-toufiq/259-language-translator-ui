"use strict";

/* 259 Language Translator UI - limited embedded dictionary, Roman script.
   Local only: no network, no cloud LLM, unknown words are never guessed. */

var LANGS = ["en", "hi", "ur", "te"];
var LANG_NAMES = { en: "English", hi: "Hindi (Roman)", ur: "Urdu (Roman)", te: "Telugu (Roman)" };

/* Each row: [English, Hindi Roman, Urdu Roman, Telugu Roman].
   Hindi and Urdu share much everyday vocabulary, so many rows match.
   Phrases sit in the same table and are matched before single words. */
var VOCAB = [
  ["hello", "namaste", "assalam alaikum", "namaskaram"],
  ["good morning", "suprabhaat", "subah bakhair", "shubhodayam"],
  ["good evening", "shubh sandhya", "shaam bakhair", "shubha saayantram"],
  ["good night", "shubh raatri", "shab bakhair", "shubha raatri"],
  ["how are you", "aap kaise hain", "aap kaise hain", "meeru ela unnaru"],
  ["i am fine", "main theek hoon", "main theek hoon", "nenu bagunnanu"],
  ["thank you very much", "bahut bahut dhanyavaad", "bahut bahut shukriya", "chaala dhanyavaadaalu"],
  ["thank you", "dhanyavaad", "shukriya", "dhanyavaadaalu"],
  ["please", "kripya", "baraye karam", "dayachesi"],
  ["excuse me", "maaf kijiye", "maaf kijiye", "kshaminchandi"],
  ["sorry", "maaf karna", "maaf karna", "kshaminchandi"],
  ["goodbye", "alvida", "khuda hafiz", "selavu"],
  ["see you tomorrow", "kal milte hain", "kal milte hain", "repu kaluddaam"],
  ["what is your name", "aapka naam kya hai", "aapka naam kya hai", "mee peru enti"],
  ["my name is", "mera naam hai", "mera naam hai", "naa peru"],
  ["where are you from", "aap kahan se hain", "aap kahan se hain", "meeru ekkada nunchi vachaaru"],
  ["i do not understand", "mujhe samajh nahi aaya", "mujhe samajh nahi aaya", "naaku ardham kaaledu"],
  ["please speak slowly", "kripya dheere boliye", "baraye karam aahista boliye", "dayachesi mellaga maatlaadandi"],
  ["can you help me", "kya aap meri madad kar sakte hain", "kya aap meri madad kar sakte hain", "meeru naaku sahaayam cheyagalara"],
  ["i need help", "mujhe madad chahiye", "mujhe madad chahiye", "naaku sahaayam kaavaali"],
  ["how much does this cost", "iski keemat kitni hai", "iski keemat kitni hai", "deeni dhara entha"],
  ["where is the station", "station kahan hai", "station kahan hai", "station ekkada undi"],
  ["i am hungry", "mujhe bhook lagi hai", "mujhe bhook lagi hai", "naaku aakali ga undi"],
  ["i am thirsty", "mujhe pyaas lagi hai", "mujhe pyaas lagi hai", "naaku daaham ga undi"],
  ["welcome", "swagat hai", "khush aamdeed", "swagatam"],
  ["congratulations", "badhai ho", "mubarak ho", "abhinandanalu"],
  ["happy birthday", "janmadin mubarak", "saalgirah mubarak", "puttina roju subhakaankshalu"],
  ["i love you", "main tumse pyaar karta hoon", "main tumse mohabbat karta hoon", "nenu ninnu premistunnanu"],
  ["take care", "apna khayal rakhna", "apna khayal rakhna", "jaagratha ga undu"],
  ["good luck", "shubhkamnayein", "nek tamannayein", "meeku vijayam kalagaali"],
  ["yes", "haan", "ji haan", "avunu"],
  ["no", "nahi", "nahi", "kaadu"],
  ["ok", "theek hai", "theek hai", "sare"],
  ["today", "aaj", "aaj", "ee roju"],
  ["tomorrow", "kal", "kal", "repu"],
  ["yesterday", "kal", "kal", "ninna"],
  ["now", "abhi", "abhi", "ippudu"],
  ["later", "baad mein", "baad mein", "taruvata"],
  ["morning", "subah", "subah", "udayam"],
  ["evening", "shaam", "shaam", "saayantram"],
  ["night", "raat", "raat", "raatri"],
  ["one", "ek", "ek", "okati"],
  ["two", "do", "do", "rendu"],
  ["three", "teen", "teen", "moodu"],
  ["four", "chaar", "chaar", "naalugu"],
  ["five", "paanch", "paanch", "aidu"],
  ["six", "chhah", "chhah", "aaru"],
  ["seven", "saat", "saat", "edu"],
  ["eight", "aath", "aath", "enimidi"],
  ["nine", "nau", "nau", "tommidi"],
  ["ten", "dus", "dus", "padi"],
  ["i", "main", "main", "nenu"],
  ["you", "aap", "aap", "meeru"],
  ["he", "woh", "woh", "atanu"],
  ["she", "woh", "woh", "aame"],
  ["we", "hum", "hum", "memu"],
  ["they", "woh log", "woh log", "vaaru"],
  ["friend", "dost", "dost", "snehitudu"],
  ["mother", "maa", "amma", "amma"],
  ["father", "pita", "abba", "nanna"],
  ["brother", "bhai", "bhai", "anna"],
  ["sister", "behen", "behen", "akka"],
  ["child", "baccha", "baccha", "pilla"],
  ["man", "aadmi", "aadmi", "magavaadu"],
  ["woman", "aurat", "aurat", "mahila"],
  ["teacher", "shikshak", "ustaad", "upaadhyayudu"],
  ["doctor", "doctor", "doctor", "vaidyudu"],
  ["water", "paani", "paani", "neellu"],
  ["food", "khaana", "khaana", "bhojanam"],
  ["tea", "chai", "chai", "tea"],
  ["coffee", "coffee", "coffee", "coffee"],
  ["rice", "chaawal", "chaawal", "annam"],
  ["bread", "roti", "roti", "roti"],
  ["milk", "doodh", "doodh", "paalu"],
  ["house", "ghar", "ghar", "illu"],
  ["school", "school", "school", "paathashaala"],
  ["book", "kitaab", "kitaab", "pustakam"],
  ["phone", "phone", "phone", "phone"],
  ["money", "paisa", "paisa", "dabbu"],
  ["time", "samay", "waqt", "samayam"],
  ["day", "din", "din", "roju"],
  ["road", "sadak", "sadak", "rasta"],
  ["city", "shahar", "shahar", "nagaram"],
  ["village", "gaon", "gaon", "ooru"],
  ["market", "bazaar", "bazaar", "market"],
  ["shop", "dukaan", "dukaan", "angadi"],
  ["hospital", "aspatal", "aspatal", "aasupatri"],
  ["station", "station", "station", "station"],
  ["train", "train", "train", "railu"],
  ["bus", "bus", "bus", "bussu"],
  ["car", "gaadi", "gaadi", "kaaru"],
  ["go", "jaana", "jaana", "vellatam"],
  ["come", "aana", "aana", "raavadam"],
  ["eat", "khaana", "khaana", "tinadam"],
  ["drink", "peena", "peena", "taagadam"],
  ["sleep", "sona", "sona", "nidrapovadam"],
  ["work", "kaam karna", "kaam karna", "pani cheyadam"],
  ["study", "adhyayan karna", "mutala karna", "chadavadam"],
  ["read", "padhna", "padhna", "chadavadam"],
  ["write", "likhna", "likhna", "raayadam"],
  ["speak", "bolna", "bolna", "maatlaadadam"],
  ["listen", "sunna", "sunna", "vinadam"],
  ["see", "dekhna", "dekhna", "choodadam"],
  ["buy", "kharidna", "kharidna", "konadam"],
  ["sell", "bechna", "bechna", "ammadam"],
  ["want", "chaahna", "chaahna", "kaavaali"],
  ["need", "zarurat", "zarurat", "avasaram"],
  ["like", "pasand", "pasand", "ishtam"],
  ["love", "pyaar", "mohabbat", "prema"],
  ["good", "accha", "accha", "manchi"],
  ["bad", "bura", "bura", "chedu"],
  ["big", "bada", "bada", "pedda"],
  ["small", "chhota", "chhota", "chinna"],
  ["new", "naya", "naya", "kotha"],
  ["old", "purana", "purana", "paatha"],
  ["hot", "garam", "garam", "vedi"],
  ["cold", "thanda", "thanda", "challani"],
  ["happy", "khush", "khush", "santosham"],
  ["sad", "udaas", "udaas", "baadha"],
  ["beautiful", "sundar", "khoobsurat", "andamaina"],
  ["fast", "tez", "tez", "vegamga"],
  ["slow", "dheere", "dheere", "mellaga"],
  ["easy", "aasaan", "aasaan", "sulabham"],
  ["difficult", "mushkil", "mushkil", "kashtam"],
  ["what", "kya", "kya", "enti"],
  ["where", "kahan", "kahan", "ekkada"],
  ["when", "kab", "kab", "eppudu"],
  ["why", "kyun", "kyun", "enduku"],
  ["how", "kaise", "kaise", "ela"],
  ["who", "kaun", "kaun", "evaru"],
  ["and", "aur", "aur", "mariyu"],
  ["or", "ya", "ya", "leda"],
  ["but", "lekin", "lekin", "kaani"],
  ["very", "bahut", "bahut", "chaala"],
  ["also", "bhi", "bhi", "kooda"],
  ["here", "yahan", "yahan", "ikkada"],
  ["there", "wahan", "wahan", "akkada"],
  ["left", "baayein", "baayein", "edama"],
  ["right", "daayein", "daayein", "kudi"],
  ["near", "paas", "paas", "daggara"],
  ["far", "door", "door", "dooram"],
  ["name", "naam", "naam", "peru"],
  ["help", "madad", "madad", "sahaayam"],
  ["price", "keemat", "keemat", "dhara"],
  ["home", "ghar", "ghar", "illu"]
];

var MAX_PHRASE_WORDS = 0;
VOCAB.forEach(function (row) {
  row.forEach(function (cell) {
    var n = cell.split(" ").length;
    if (n > MAX_PHRASE_WORDS) MAX_PHRASE_WORDS = n;
  });
});

/* lookup[fromLang]: normalized phrase -> vocab row. First row wins,
   which matters for ambiguous words such as Hindi/Urdu "kal"
   (tomorrow and yesterday) and "woh" (he and she). */
var LOOKUP = {};
LANGS.forEach(function (lang, langIdx) {
  LOOKUP[lang] = {};
  VOCAB.forEach(function (row) {
    var key = row[langIdx].toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(LOOKUP[lang], key)) LOOKUP[lang][key] = row;
  });
});

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function translate(text, from, to) {
  if (LANGS.indexOf(from) === -1 || LANGS.indexOf(to) === -1) throw new Error("Choose a valid language pair.");
  if (from === to) throw new Error("Source and target languages are the same. Pick a different target.");
  var raw = String(text || "").trim();
  if (!raw) throw new Error("Type something to translate first.");
  var ending = "";
  var lastChar = raw.charAt(raw.length - 1);
  if (lastChar === "?" || lastChar === "." || lastChar === "!") ending = lastChar;
  var words = raw.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
  if (!words.length) throw new Error("Type at least one word to translate.");

  var toIdx = LANGS.indexOf(to);
  var parts = [];
  var breakdown = [];
  var unknown = [];
  var matchedWords = 0;
  var i = 0;
  while (i < words.length) {
    var hit = null;
    var hitLen = 0;
    var maxTry = Math.min(MAX_PHRASE_WORDS, words.length - i);
    for (var len = maxTry; len >= 1; len--) {
      var candidate = words.slice(i, i + len).join(" ");
      if (Object.prototype.hasOwnProperty.call(LOOKUP[from], candidate)) {
        hit = LOOKUP[from][candidate];
        hitLen = len;
        break;
      }
    }
    if (hit) {
      var sourcePhrase = words.slice(i, i + hitLen).join(" ");
      parts.push(hit[toIdx]);
      breakdown.push({ source: sourcePhrase, target: hit[toIdx], known: true, phrase: hitLen > 1 });
      matchedWords += hitLen;
      i += hitLen;
    } else if (/^[0-9]+$/.test(words[i])) {
      parts.push(words[i]);
      breakdown.push({ source: words[i], target: words[i], known: true, phrase: false });
      matchedWords += 1;
      i += 1;
    } else {
      parts.push("[unknown: " + words[i] + "]");
      breakdown.push({ source: words[i], target: "[unknown: " + words[i] + "]", known: false, phrase: false });
      unknown.push(words[i]);
      i += 1;
    }
  }
  var output = parts.join(" ");
  if (output) output = output.charAt(0).toUpperCase() + output.slice(1);
  if (ending && output.slice(-1) !== "]") output += ending;
  return {
    output: output,
    breakdown: breakdown,
    unknown: unknown,
    totalWords: words.length,
    matchedWords: matchedWords,
    coveragePercent: Math.round((matchedWords / words.length) * 1000) / 10,
    from: from,
    to: to
  };
}

function makeStore(key) {
  var memory = null;
  return {
    load: function () {
      try {
        var raw = localStorage.getItem(key);
        var parsed = raw ? JSON.parse(raw) : [];
        memory = Array.isArray(parsed) ? parsed : [];
        return memory;
      } catch (e) { return memory || []; }
    },
    save: function (list) {
      memory = list.slice(0, 30);
      try { localStorage.setItem(key, JSON.stringify(memory)); } catch (e) { /* keep in-memory copy */ }
    }
  };
}
var historyStore = makeStore("t259-history");
var favoritesStore = makeStore("t259-favorites");

function $(id) { return document.getElementById(id); }
var lastResult = null;
var EXAMPLES = ["hello", "how are you", "thank you very much", "i need help", "where is the station", "good morning friend", "water and food"];

function renderBreakdown(result) {
  $("breakdown").innerHTML = result.breakdown.map(function (b) {
    return '<span class="match' + (b.known ? "" : " unknown") + '">' + escapeHtml(b.source) +
      " <b>to</b> " + escapeHtml(b.target) + (b.phrase ? " (phrase)" : "") + "</span>";
  }).join("");
}

function renderSaved(store, boxId, emptyText, withDelete) {
  var list = store.load();
  var box = $(boxId);
  if (!list.length) { box.innerHTML = '<p class="muted">' + emptyText + "</p>"; return; }
  box.innerHTML = "";
  list.forEach(function (entry, idx) {
    var wrap = document.createElement("div");
    wrap.className = "savedItem";
    var main = document.createElement("button");
    main.type = "button";
    main.className = "savedMain";
    var title = document.createElement("b");
    title.textContent = LANG_NAMES[entry.from] + " to " + LANG_NAMES[entry.to] + ": " + entry.input;
    main.appendChild(title);
    main.appendChild(document.createTextNode(entry.output));
    main.addEventListener("click", function () {
      $("fromLang").value = entry.from;
      $("toLang").value = entry.to;
      $("inputText").value = entry.input;
      onTranslate(false);
    });
    wrap.appendChild(main);
    if (withDelete) {
      var del = document.createElement("button");
      del.type = "button";
      del.textContent = "Remove";
      del.addEventListener("click", function () {
        var current = store.load();
        current.splice(idx, 1);
        store.save(current);
        renderSaved(store, boxId, emptyText, withDelete);
      });
      wrap.appendChild(del);
    }
    box.appendChild(wrap);
  });
}

function renderAllSaved() {
  renderSaved(favoritesStore, "favoritesList", "No favorites yet. Translate something and save it.", true);
  renderSaved(historyStore, "historyList", "No history yet.", false);
}

function onTranslate(recordHistory) {
  $("errorMsg").textContent = "";
  $("copyMsg").textContent = "";
  try {
    var result = translate($("inputText").value, $("fromLang").value, $("toLang").value);
    lastResult = result;
    $("outputText").value = result.output;
    $("coverageMsg").textContent = "Coverage: " + result.coveragePercent + "% (" + result.matchedWords +
      " of " + result.totalWords + " words known)" +
      (result.unknown.length ? " - unknown: " + result.unknown.join(", ") : " - no unknown words");
    renderBreakdown(result);
    if (recordHistory !== false) {
      var history = historyStore.load();
      history.unshift({ from: result.from, to: result.to, input: $("inputText").value.trim(), output: result.output });
      historyStore.save(history);
      renderAllSaved();
    }
  } catch (err) {
    lastResult = null;
    $("errorMsg").textContent = err.message;
  }
}

function renderVocab() {
  var q = $("vocabSearch").value.trim().toLowerCase();
  var rows = VOCAB.filter(function (row) {
    return !q || row.join(" ").toLowerCase().indexOf(q) !== -1;
  });
  $("vocabCount").textContent = "Showing " + rows.length + " of " + VOCAB.length +
    " dictionary entries (words and phrases). This is the full vocabulary - anything outside it is unknown.";
  $("vocabBody").innerHTML = rows.map(function (row) {
    return "<tr>" + row.map(function (cell) { return "<td>" + escapeHtml(cell) + "</td>"; }).join("") + "</tr>";
  }).join("");
}

function init() {
  $("inputText").addEventListener("input", function () {
    $("charCount").textContent = $("inputText").value.length;
  });
  $("btnTranslate").addEventListener("click", function () { onTranslate(true); });
  $("btnSwap").addEventListener("click", function () {
    var from = $("fromLang").value;
    $("fromLang").value = $("toLang").value;
    $("toLang").value = from;
    if (lastResult) $("inputText").value = lastResult.output.replace(/\[unknown: [^\]]+\]/g, "").trim();
    $("charCount").textContent = $("inputText").value.length;
    if ($("inputText").value.trim()) onTranslate(false);
  });
  $("btnClear").addEventListener("click", function () {
    $("inputText").value = "";
    $("outputText").value = "";
    $("charCount").textContent = "0";
    $("coverageMsg").textContent = "Coverage: -";
    $("errorMsg").textContent = "";
    $("breakdown").innerHTML = '<p class="muted">Nothing translated yet.</p>';
    lastResult = null;
  });
  $("btnCopy").addEventListener("click", function () {
    if (!lastResult) { $("copyMsg").textContent = "Translate something first."; return; }
    function done() { $("copyMsg").textContent = "Translation copied."; }
    function fallback() {
      $("outputText").select();
      try { document.execCommand("copy"); done(); }
      catch (e) { $("copyMsg").textContent = "Copy failed. Select the translation and copy it manually."; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastResult.output).then(done, fallback);
    } else { fallback(); }
  });
  $("btnFavorite").addEventListener("click", function () {
    if (!lastResult) { $("copyMsg").textContent = "Translate something first, then save it as a favorite."; return; }
    var favs = favoritesStore.load();
    favs.unshift({ from: lastResult.from, to: lastResult.to, input: $("inputText").value.trim(), output: lastResult.output });
    favoritesStore.save(favs);
    renderAllSaved();
    $("copyMsg").textContent = "Saved to favorites.";
  });
  $("btnClearHistory").addEventListener("click", function () {
    historyStore.save([]);
    renderAllSaved();
  });
  $("vocabSearch").addEventListener("input", renderVocab);

  var chips = $("exampleChips");
  EXAMPLES.forEach(function (ex) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = ex;
    btn.addEventListener("click", function () {
      $("fromLang").value = "en";
      if ($("toLang").value === "en") $("toLang").value = "hi";
      $("inputText").value = ex;
      $("charCount").textContent = ex.length;
      onTranslate(true);
    });
    chips.appendChild(btn);
  });

  renderVocab();
  renderAllSaved();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}

window.Translator = {
  translate: translate,
  VOCAB: VOCAB,
  LANG_NAMES: LANG_NAMES,
  MAX_PHRASE_WORDS: MAX_PHRASE_WORDS
};
