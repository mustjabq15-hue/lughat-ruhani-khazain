/* Data fixes for Lughat Ruhani Khazain (Gemini fix spec, section 3).
   The full 23 MB data.js cannot be replaced through the GitHub MCP push
   (16 MiB snapshot limit), so these corrections are applied here, in memory,
   at load time — after data.js and before the app script. The same fixes
   are also in the patched data.js delivered alongside (see
   patched-data/apply-data-fixes.py), so the next direct git push of data.js
   makes this file unnecessary. Nothing here changes meanings: only typos,
   duplicated senses, missing commas, collapsed double spaces, and Roman
   transliterations for idioms that had none. Original quotations
   (refs[].quote) are never touched. */
(function () {
  var D = window.RK_DATA || [];
  var byWord = new Map(D.map(function (e) { return [e.word, e]; }));

  /* --- Named fixes (spec section 3) --- */
  var NAMED = [
    ["ملہم", "rekhta.english",
      "one who inspires, reveals, an inspirer, Devine angel Noun, Masculine God",
      "one who inspires, reveals, an inspirer; Divine angel; God"],
    ["بخارات", "rekhta.english",
      "fumes, exhalations vapour, steam, mist Example • Suraj ki garmi se samnudar ka pani bukhaaraat mein tabdil ho kar fiza mein jama hota hai aur barish ka sabab banta hai fog, smog jealousy, malice, enmity",
      "fumes, exhalations, vapour, steam, mist Example • Suraj ki garmi se samundar ka pani bukhaaraat mein tabdil ho kar fiza mein jama hota hai aur barish ka sabab banta hai fog, smog, jealousy, malice, enmity"],
    ["بذل", "rekhta.english",
      "generosity, charitableness munificence, generosity expense giving liberally, munificence, gift gift, donation",
      "generosity, charitableness, munificence, expense, giving liberally, gift, donation"],
    ["مرحمت", "rekhta.english",
      "favour or present, pardon, forgiveness, favour, courtesy, pity, benevolence, clemency",
      "favour or present, pardon, forgiveness, courtesy, pity, benevolence, clemency"],
    ["ادبار", "rekhta.english",
      "(Lexical) turning back, going back decline of good fortune, bad luck, ill-luck, misfortune, adversity, tribulation poverty, pennilessness, deprivation defeat, falling off from allegiance",
      "(Lexical) turning back, going back, decline of good fortune, bad luck, ill-luck, misfortune, adversity, tribulation, poverty, pennilessness, deprivation, defeat, falling off from allegiance"]
  ];
  NAMED.forEach(function (f) {
    var e = byWord.get(f[0]);
    if (e && e.rekhta && e.rekhta.english === f[2]) e.rekhta.english = f[3];
  });

  /* --- Roman transliterations for idioms that had none (41) --- */
  var ROMAN = {
    "زبان درازی": "zabaan daraazi", "پا بہ زنجیر": "paa ba zanjeer",
    "عقل کا دشمن": "aql ka dushman", "زبان زد": "zabaan zad",
    "خانہ بدوش": "khaana badosh", "خواب و خیال": "khwaab o khayaal",
    "نمک خوار": "namak khwaar", "شیطان مجسم": "shaitaan mujassam",
    "تابڑ توڑ": "taabar tor", "گرم بازاری": "garam baazaari",
    "سوال دیگر جواب دیگر": "sawaal deegar jawaab deegar",
    "پھوٹ پھوٹ کر رونا": "phoot phoot kar rona",
    "زعفران کا کھیت": "zaafraan ka khet",
    "ہاتھ کانوں پر رکھنا": "haath kaanon par rakhna",
    "ہنسی میں اڑانا": "hansi mein uraana", "تیوری چڑھانا": "tewri charhana",
    "ناک کٹانا": "naak kataana", "منہ بولا": "munh bola",
    "منہ پر ہوائیاں اڑنا": "munh par hawaaiyaan urhna",
    "ماتھا ٹھنکنا": "maatha thankna", "زبانی جمع خرچ": "zabaani jama kharch",
    "زن مرید": "zan mureed", "کشادہ پیشانی": "kushaada peshaani",
    "منظور نظر": "manzoor-e-nazar", "حرف گیری کرنا": "harf geeri karna",
    "ننگ دھڑنگ": "nang dharang", "ہوش اڑنا": "hosh urhna",
    "گول بات": "gol baat", "عرش سے فرش تک": "arsh se farsh tak",
    "دال میں کچھ کالا": "daal mein kuch kaala",
    "دریا برد ہو جانا": "dariya burd ho jaana",
    "پہاڑ ٹوٹ پڑنا": "pahaar toot parhna", "راتوں رات": "raaton raat",
    "صورت آشنا": "soorat aashna",
    "کمر بستہ": "kamar basta", "مرتے دم تک": "martay dam tak",
    "تیر بہ ہدف": "teer ba hadaf", "ہاتھ جلانا": "haath jalaana",
    "زمین آسمان کا فرق": "zameen aasmaan ka farq",
    "منہ بند کر دینا": "munh band kar dena",
    "مٹی پلید کرنا": "mitti paleed karna"
  };
  Object.keys(ROMAN).forEach(function (w) {
    var e = byWord.get(w);
    if (e && e.kind === "muhawara" && !e.roman &&
        !(e.rekhta && e.rekhta.roman) && !(e.platts && e.platts.translit)) {
      e.roman = ROMAN[w];
    }
  });

  /* --- Generic safe cleanup (meaning fields only) --- */
  var STOP = new Set(["noun", "masculine", "feminine", "singular", "plural",
    "adjective", "adverb", "verb", "intransitive verb", "transitive verb",
    "participle", "pronoun", "preposition", "conjunction", "interjection",
    "arabic", "persian", "sanskrit", "hindi", "turkish", "english",
    "portugali", "urdu", "lexical", "literal", "metaphorically",
    "figuratively", "noun, masculine", "noun, feminine"]);
  var DUP_RE = /\b([\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N}\-']*)\s+\1\b/giu;
  function cleanRekhtaEn(v) {
    var head = v, tail = "", i = v.indexOf("Example");
    if (i >= 0) { head = v.slice(0, i); tail = v.slice(i); }
    head = head.replace(DUP_RE, function (m, w, off, s) {
      return s.slice(off + m.length, off + m.length + 1) === "'" ? m : w;
    });
    var parts = head.split(","), seen = new Set(), kept = [];
    parts.forEach(function (p) {
      var k = p.trim().toLowerCase();
      if (k && !STOP.has(k) && seen.has(k)) return;
      seen.add(k); kept.push(p);
    });
    return kept.join(",") + tail;
  }
  D.forEach(function (e) {
    [["rekhta", "english"], ["rekhta", "roman"], ["platts", "english"],
     ["platts", "translit"], ["phillott", "en"]].forEach(function (p) {
      var o = e[p[0]]; if (!o || typeof o[p[1]] !== "string") return;
      var v = o[p[1]].replace(/Devine/g, "Divine").replace(/samnudar/g, "samundar")
        .replace(/ {2,}/g, " ");
      if (p[0] === "rekhta" && p[1] === "english") v = cleanRekhtaEn(v);
      o[p[1]] = v;
    });
    if (typeof e.roman === "string") {
      e.roman = e.roman.replace(/Devine/g, "Divine").replace(/ {2,}/g, " ");
    }
  });
})();
