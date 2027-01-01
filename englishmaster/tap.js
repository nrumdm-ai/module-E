/* EnglishMaster · Word-tap layer
   Format approved 2026-12-31: tap a word -> Hebrew in place + Hebrew-letter
   transliteration with nikud and syllable dots + read-aloud in a male US voice.
   Data: word -> [hebrew, transliteration]. Words without data keep the old
   popup behaviour, so nothing breaks while the data is being written. */
(function () {
  'use strict';
  var DATA = {"a": ["a/an — מילת יחס חד־משמעית", "אֶה"], "about": ["על / אודות / בערך", "אַ·בָּאוּט"], "against": ["נגד", "אַ·גֶנְסְט"], "and": ["ו־", "אֶנְד"], "are": ["הם / הן (הווה של to be)", "אַר"], "at": ["ב־ / ליד", "אֶט"], "bee": ["דבורה", "בִּי"], "before": ["לפני", "בִּי·פוֹר"], "best": ["הכי טוב", "בֶּסְט"], "better": ["טוב יותר", "בֶּ·טֶר"], "big": ["גדול", "בִּיג"], "boxes": ["ארגזים / קופסות", "בָּקְ·סִיז"], "bring": ["להביא", "בְּרִינְג"], "built": ["בנה", "בִּילְט"], "but": ["אבל", "בַּט"], "can": ["יכול / עלול לקרות לפעמים", "קֶן"], "cannot": ["לא יכול", "קֶ·נוֹט"], "chance": ["סיכוי / סיכון", "צֶ׳נְס"], "change": ["לשנות / שינוי / להחליף", "צֵ׳ינְג׳"], "changed": ["שינתה", "צֵ׳ינְגְ׳ד"], "class": ["כיתה / מעמד", "קְלָס"], "comes": ["בא", "קַמְז"], "common": ["נפוץ / משותף", "קוֹ·מֶן"], "concrete": ["בטון", "קוֹנְ·קְרִיט"], "cope": ["להתמודד", "קוֹפּ"], "copy": ["להעתיק / העתק", "קָ·פִּי"], "day": ["יום", "דֵיי"], "days": ["ימים", "דֵיְז"], "decrease": ["להפחית / ירידה", "דִּי·קְרִיס"], "delayed": ["מתעכב / דחוי", "דִּי·לֵייד"], "design": ["עיצוב / תכנון / לתכנן", "דִּי·זַיְן"], "destroyed": ["הרס", "דִיסְ·טְרוֹיְד"], "destruction": ["הרס", "דִיסְ·טְרַקְ·שֶן"], "did": ["עשה / פועל עזר בעבר", "דִיד"], "disaster": ["אסון", "דִיסְ·אַסְ·טֶר"], "do": ["לעשות / פועל עזר", "דוּ"], "each": ["כל אחד", "אִיץ׳"], "educate": ["לחנך", "אֶ·דְיוּ·קֵייט"], "efficient": ["יעיל", "אִ·פִישֶנְט"], "emphasis": ["דגש", "אֶם·פֶּה·סִיס"], "essentially": ["בעיקרו / ביסודו", "אֶ·סֶנְ·שֶׁלִי"], "event": ["אירוע", "אִ·וֶנְט"], "every": ["כל / מדי", "אֶבְ·רִי"], "families": ["משפחות", "פֶ·מֶ·לִיז"], "feedback": ["משוב", "פִידְ·בֶּק"], "first": ["ראשון / ראשית", "פֶרְסְט"], "flood": ["שיטפון / להציף", "פְלַד"], "flooded": ["הציף / עלה על גדותיו", "פְלָ·דִיד"], "floods": ["שיטפונות", "פְלַדְז"], "flowers": ["פרחים", "פְלָאוּ·וֶרְז"], "food": ["אוכל / מזון", "פוּד"], "for": ["עבור / למשך", "פוֹר"], "fresh": ["טרי", "פְרֶשׁ"], "from": ["מ־ / מן", "פְרָם"], "fun": ["כיף", "פַן"], "garden": ["גינה", "גַרְ·דֶן"], "give": ["לתת", "גִיב"], "good": ["טוב", "גוּד"], "green": ["ירוק", "גְרִין"], "grey": ["אפור", "גְרֵיי"], "hard": ["קשה", "הַרְד"], "has": ["יש ל־ / פועל עזר", "הֶז"], "have": ["יש / פועל עזר", "הֶב"], "health": ["בריאות", "הֶלְת׳"], "help": ["לעזור / עזרה", "הֶלְפּ"], "her": ["שלה", "הֶר"], "homes": ["בתים", "הוֹמְז"], "i": ["אני", "אַי"], "idea": ["רעיון", "אַי·דִי·יָה"], "ideal": ["אידיאלי", "אַי·דִי·אַל"], "illness": ["מחלה", "אִילְ·נֶס"], "in": ["ב־ / בתוך", "אִין"], "into": ["אל תוך", "אִין·טוּ"], "introduced": ["הציג", "אִין·טְרוֹ·דְיוּסְט"], "is": ["הוא / היא (הווה של to be)", "אִיז"], "it": ["זה / זאת", "אִיט"], "lack": ["מחסור", "לֶק"], "landscape": ["נוף", "לֶנְדְ·סְקֵייפּ"], "last": ["אחרון / שעבר", "לָסְט"], "leaf": ["עלה", "לִיף"], "learned": ["למדו", "לֶרְנְד"], "least": ["הכי פחות", "לִיסְט"], "like": ["לאהוב / כמו", "לַיְק"], "likely": ["סביר", "לַיְקְ·לִי"], "little": ["מעט / קטן", "לִי·טֶל"], "made": ["עשה / הכין", "מֵייד"], "many": ["הרבה", "מֶ·נִי"], "march": ["מרץ", "מַרְץ׳"], "material": ["חומר / בד", "מַ·טִירִי·אַל"], "mayor": ["ראש העיר", "מֵיְ·אֶר"], "most": ["הכי / רוב", "מוֹסְט"], "naturally": ["באופן טבעי", "נֶ·צֶ׳רַ·לִי"], "nature": ["טבע", "נֵיי·צֵ׳ר"], "near": ["קרוב / ליד", "נִיר"], "new": ["חדש", "נוּ"], "not": ["לא", "נוֹט"], "notice": ["לשים לב / הודעה", "נוֹ·טִיס"], "now": ["עכשיו", "נָאוּ"], "objective": ["מטרה", "אוֹבְ·גֶ׳קְ·טִיב"], "of": ["של", "אוֹב"], "officially": ["רשמית", "אָ·פִישַׁ·לִי"], "old": ["ישן", "אוֹלְד"], "on": ["על / ב־", "אוֹן"], "one": ["אחד", "וָן"], "only": ["רק", "אוֹנְ·לִי"], "opened": ["נפתח / פתח", "אוֹפֶּנְד"], "other": ["אחר", "אַ·דֶ׳ר"], "our": ["שלנו", "אַר"], "ours": ["שלנו", "אַרְז"], "outside": ["בחוץ", "אָאוּטְ·סַיְד"], "participate": ["להשתתף", "פַּרְ·טִי·סִי·פֵּייט"], "particular": ["מסוים", "פַּרְ·טִי·קְיוּ·לֶר"], "past": ["עבר", "פָּסְט"], "people": ["אנשים", "פִּי·פֶּל"], "personally": ["באופן אישי", "פֶּרְ·סֶנַ·לִי"], "places": ["מקומות", "פְּלֵיְ·סִיז"], "plan": ["תכנית / תכנון", "פְּלֶן"], "planet": ["כוכב לכת", "פְּלֶ·נֶט"], "plant": ["לשתול / צמח", "פְּלֶנְט"], "plants": ["צמחים", "פְּלֶנְטְס"], "rain": ["גשם / לרדת גשם", "רֵיין"], "rained": ["ירד גשם", "רֵיינְד"], "red": ["אדום", "רֶד"], "river": ["נהר", "רִ·וֶר"], "said": ["אמר", "סֶד"], "school": ["בית ספר", "סְקוּל"], "schools": ["בתי ספר", "סְקוּלְז"], "second": ["שני / שנית", "סֶ·קֶנְד"], "small": ["קטן", "סְמוֹל"], "space": ["מקום / חלל", "סְפֵייס"], "stop": ["לעצור", "סְטָאפּ"], "streets": ["רחובות", "סְטְרִיטְס"], "students": ["תלמידים", "סְטוּ·דֶנְטְס"], "teacher": ["מורה", "טִי·צֶ׳ר"], "ten": ["עשרה / עשר", "טֶן"], "that": ["ש־ / ההוא", "דֶ׳ט"], "the": ["ה־ (הידיעה)", "דֶ׳ה"], "there": ["שם / יש", "דֶ׳ר"], "they": ["הם / הן", "דֵ׳יי"], "things": ["דברים", "תִ׳ינְגְז"], "this": ["הזה / הזאת", "דִ׳יס"], "to": ["ל־ / כדי", "טוּ"], "together": ["ביחד", "טוּ·גֶ·דֶ׳ר"], "tomato": ["עגבנייה", "טוֹ·מֵיי·טוֹ"], "tomatoes": ["עגבניות", "טוֹ·מֵיי·טוֹז"], "too": ["גם / יותר מדי", "טוּ"], "town": ["עיירה", "טָאוּן"], "twenty": ["עשרים", "טְוֶנְ·טִי"], "up": ["למעלה", "אַפּ"], "vegetables": ["ירקות", "וֶגְ·טֶ·בֶּלְז"], "walls": ["כתלים / חומות", "ווֹלְז"], "wanted": ["רצה", "וָנְ·טִיד"], "was": ["היה / הייתה", "ווֹז"], "water": ["מים / להשקות", "ווֹ·טֶר"], "way": ["דרך", "וֵיי"], "we": ["אנחנו", "וִי"], "week": ["שבוע", "וִיק"], "what": ["מה", "ווֹט"], "will": ["מילת עתיד", "וִיל"], "with": ["עם / אצל", "וִית׳"], "work": ["לעבוד / עבודה", "וֶרְק"], "workers": ["פועלים", "וֶרְ·קֶרְז"], "working": ["עובד", "וֶרְ·קִינְג"], "year": ["שנה", "יִיר"]};

  var css = ''
    + '.wtap{display:inline-block;line-height:1.3;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:6px;'
    + 'border-bottom:2px dotted #cbd5e1;padding:0 2px;transition:background .12s}'
    + '.wtap:active{background:#e2e8f0}'
    + '.wtap.on{background:#fef3c7;border-bottom-color:#d97706;vertical-align:middle;padding:1px 5px}'
    + '.wtap .when{display:none;vertical-align:middle;direction:rtl;unicode-bidi:isolate;'
    + 'font-size:.86em;font-weight:700;color:#0f766e;line-height:1.2;background:rgba(254,243,199,.95);'
    + 'border-radius:6px;padding:1px 4px}'
    + '.wtap .wtr{display:block;white-space:nowrap;direction:ltr;unicode-bidi:isolate;font-size:.62em;font-weight:600;'
    + 'color:#92400e;letter-spacing:.02em;line-height:1.2}'
    + '.wtap .wspk{font-size:.62em;color:#b45309;margin-inline-end:3px;display:inline-block}'
    + '.wtap.on .wen{display:none}'
    + '.wtap.on .when{display:inline-block}';
  var style = document.createElement('style');
  style.id = 'wtap-style';
  style.textContent = css;
  if (!document.getElementById('wtap-style')) document.head.appendChild(style);

  function canon(s) {
    return String(s).toLocaleLowerCase('en').trim().replaceAll('\u2019', "'");
  }
  function entry(word) {
    var k = canon(word);
    if (DATA[k]) return {he: DATA[k][0], tr: DATA[k][1], base: k};
    if (/'s$/.test(k) && DATA[k.slice(0, -2)]) {
      var b = DATA[k.slice(0, -2)];
      return {he: b[0] + ' + של', tr: b[1] + '\u05e1', base: k.slice(0, -2)};
    }
    return null;
  }

  /* ---- speech: prefer a male US English voice ---- */
  var synth = window.speechSynthesis || null, chosen = null, tried = 0;
  function isMale(v) {
    var id = (v.name + ' ' + v.voiceURI).toLowerCase();
    if (/female|woman|\bf\d/.test(id)) return false;
    return /(^|[^a-z])male([^a-z]|$)|#male|_male/.test(id) ||
      /david|mark|george|daniel|alex|fred|guy|ryan|aaron|arthur|eric|tom\b/.test(id);
  }
  function rank(v) {
    var id = (v.name + ' ' + v.voiceURI).toLowerCase(), s = 0;
    if (/^en[-_]us/i.test(v.lang)) s += 50;
    if (isMale(v)) s += 100;
    if (/natural|premium|enhanced|neural/i.test(id)) s += 20;
    return s;
  }
  function pick() {
    if (!synth) return;
    var all = synth.getVoices().filter(function (v) { return /^en([-_]|$)/i.test(v.lang); });
    if (!all.length) { chosen = null; return; }
    all.sort(function (a, b) { return rank(b) - rank(a); });
    var saved = null;
    try { saved = localStorage.getItem('emVoiceURI'); } catch (e) {}
    chosen = all.filter(function (v) { return v.voiceURI === saved; })[0] || all[0];
  }
  function speak(word) {
    if (!synth) return false;
    if (!chosen) { pick(); if (!chosen) return false; }
    try {
      synth.cancel();
      var u = new SpeechSynthesisUtterance(word);
      u.voice = chosen;
      u.lang = chosen.lang || 'en-US';
      u.rate = 0.92;
      u.pitch = isMale(chosen) ? 1.0 : 0.75;
      synth.speak(u);
      return true;
    } catch (e) { return false; }
  }
  if (synth) {
    pick();
    synth.onvoiceschanged = pick;
    if (++tried < 3 && !chosen) setTimeout(pick, 400);
  }

  /* ---- the chip ---- */
  function chip(shown, he, tr, onSpeak) {
    var w = document.createElement('span');
    w.className = 'wtap';
    w.setAttribute('role', 'button');
    w.setAttribute('tabindex', '0');
    w.dataset.en = shown;
    var en = document.createElement('span'); en.className = 'wen'; en.textContent = shown;
    var hn = document.createElement('span'); hn.className = 'when'; hn.dir = 'rtl';
    var sp = document.createElement('span'); sp.className = 'wspk'; sp.dir = 'ltr'; sp.textContent = '\ud83d\udd0a';
    hn.appendChild(sp);
    hn.appendChild(document.createTextNode(he));
    var trn = document.createElement('span'); trn.className = 'wtr'; trn.dir = 'ltr'; trn.textContent = tr;
    hn.appendChild(trn);
    w.appendChild(en); w.appendChild(hn);
    function toggle(e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      if (w.classList.contains('on')) { w.classList.remove('on'); return; }
      w.classList.add('on');
      if (onSpeak !== false) speak(shown);
    }
    w.addEventListener('click', toggle);
    w.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') toggle(e);
    });
    return w;
  }

  /* ---- patch the reading passages ---- */
  function patchPassages(root) {
    var terms = root.querySelectorAll('.passage button.term:not([data-wtap])');
    for (var i = 0; i < terms.length; i++) {
      var b = terms[i], d = entry(b.textContent);
      b.setAttribute('data-wtap', '1');
      if (!d) continue;
      var c = chip(b.textContent, d.he, d.tr, true);
      b.parentNode.replaceChild(c, b);
    }
  }

  /* ---- patch the vocabulary word lists ---- */
  function patchWordLists(root) {
    var items = root.querySelectorAll('.wordlist li:not([data-wtap])');
    for (var i = 0; i < items.length; i++) {
      var li = items[i];
      var bdi = li.querySelector('bdi');
      if (!bdi) continue;
      var word = bdi.textContent.trim();
      var small = li.querySelector('small');
      var d = entry(word);
      var he = d ? d.he : (small ? small.textContent.replace(/^\s*[·\-]\s*/, '').trim() : '');
      if (!he) continue;
      var tr = d ? d.tr : '';
      li.setAttribute('data-wtap', '1');
      var c = chip(word, he, tr, true);
      bdi.parentNode.replaceChild(c, bdi);
      if (small) small.remove();
    }
  }

  function patch() {
    var main = document.getElementById('main');
    if (!main) return;
    patchPassages(main);
    patchWordLists(main);
  }

  var pending = null;
  function schedule() {
    if (pending) return;
    pending = setTimeout(function () { pending = null; try { patch(); } catch (e) {} }, 60);
  }
  function safePatch() { try { patch(); } catch (e) {} }
  function init() {
    safePatch();
    try {
      var host = document.getElementById('main');
      if (host && window.MutationObserver) {
        new MutationObserver(schedule).observe(host, { childList: true, subtree: true });
      }
    } catch (e) {}
    [80, 250, 600, 1200, 2500].forEach(function (ms) { setTimeout(safePatch, ms); });
    setInterval(safePatch, 800);
  }
  function scheduleSafe() { setTimeout(safePatch, 80); }
  addEventListener('hashchange', function () {
    [60, 200, 500, 1000, 2000].forEach(function (ms) { setTimeout(safePatch, ms); });
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
