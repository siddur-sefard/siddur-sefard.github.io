// Hebrew calendar, the day's additions, and zmanim. No outside library.
const Day = (() => {
  const rd = (y, m, d) => Math.floor(Date.UTC(y, m - 1, d) / 864e5) + 719163;
  const fromRd = n => { const t = new Date((n - 719163) * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; };
  const EPOCH = -1373427;
  const leap = y => (7 * y + 1) % 19 < 7;
  const elapsed = y => {
    const months = Math.floor((235 * y - 234) / 19), parts = 12084 + 13753 * months;
    let day = 29 * months + Math.floor(parts / 25920);
    if ((3 * (day + 1)) % 7 < 3) day++;
    return day;
  };
  const newYear = y => {
    const a = elapsed(y - 1), b = elapsed(y), c = elapsed(y + 1);
    return EPOCH + b + (c - b === 356 ? 2 : b - a === 382 ? 1 : 0);
  };
  // months are numbered from Nisan = 1; Adar (or Adar I) = 12, Adar II = 13
  const len = (y, m) => {
    const days = newYear(y + 1) - newYear(y);
    if ([2, 4, 6, 10, 13].includes(m)) return 29;
    if (m === 12) return leap(y) ? 30 : 29;
    if (m === 8) return days % 10 === 5 ? 30 : 29;
    if (m === 9) return days % 10 === 3 ? 29 : 30;
    return 30;
  };
  const order = y => [7, 8, 9, 10, 11, 12, ...(leap(y) ? [13] : []), 1, 2, 3, 4, 5, 6];
  const heb = n => {
    let y = Math.floor((n - EPOCH) / 365.2468) + 2;
    while (newYear(y) > n) y--;
    let left = n - newYear(y);
    for (const m of order(y)) { const l = len(y, m); if (left < l) return { y, m, d: left + 1 }; left -= l; }
  };
  const isYomTov = (h, il) => {
    const { m, d } = h;
    return m === 7 && ([1, 2, 10, 15, 22].includes(d) || (!il && [16, 23].includes(d)))
      || m === 1 && ([15, 21].includes(d) || (!il && [16, 22].includes(d)))
      || m === 3 && (d === 6 || (!il && d === 7));
  };
  const chanukahDay = h => { const n = h.m === 9 && h.d >= 25 ? h.d - 24 : h.m === 10 && h.d < 5 ? len(h.y, 9) - 24 + h.d : 0; return n <= 8 ? n : 0; };
  // days with no Tachanun at Shacharit
  const noTachanun = (n, il) => {
    const h = heb(n), { m, d } = h, dow = n % 7, adar = leap(h.y) ? 13 : 12;
    return dow === 6 || isYomTov(h, il) || d === 1 || d === 30 || m === 1 || (m === 2 && (d === 14 || d === 18)) || (m === 3 && d <= 12)
      || (m === 5 && (d === 15 || d === 9 || (d === 10 && dow === 0))) || (m === 6 && d === 29) || (m === 7 && d >= 9)
      || !!chanukahDay(h) || (m === 11 && d === 15) || ([12, adar].includes(m) && (d === 14 || d === 15));
  };
  // n = day number of the daytime the prayer belongs to; svc = shacharit | mincha | maariv | musaf | none
  function vars(n, svc, il) {
    const h = heb(n), { y, m, d } = h, dow = n % 7, g = fromRd(n), adar = leap(y) ? 13 : 12;
    const at = (mm, a, b = a) => m === mm && d >= a && d <= b;
    const shabbat = dow === 6, yomTov = isYomTov(h, il), cd = chanukahDay(h);
    const chp = at(1, il ? 16 : 17, 20), chs = at(7, il ? 16 : 17, 21), ch = chp || chs;
    const rc = d === 30 || (d === 1 && m !== 7);
    const tz = (mm, day) => (at(mm, day) && !shabbat) || (at(mm, day + 1) && dow === 0);
    const gedaliah = tz(7, 3), tevet = at(10, 10), esther = m === adar && ((d === 13 && !shabbat) || (d === 11 && dow === 4)), tammuz = tz(4, 17), av9 = tz(5, 9);
    const night = svc === 'maariv', fast = av9 || (!night && (gedaliah || tevet || esther || tammuz));
    const omerDay = at(1, 16, 30) ? d - 15 : m === 2 ? d + 15 : at(3, 1, 5) ? d + 44 : 0;
    const decStart = 5 + (((g.y + 1) % 4 === 0 && ((g.y + 1) % 100 !== 0 || (g.y + 1) % 400 === 0)) ? 1 : 0);
    const winterMonth = [8, 9, 10, 11, 12, 13].includes(m);
    const beforePesach = m === 1 && d < 15;
    const purim = m === adar && d === 14, ayt = at(7, 1, 10);
    const hallel = rc || ch || !!cd || yomTov && ![1, 2, 10].includes(d * (m === 7));
    const noT = noTachanun(n, il);
    let ytWeek = false; for (let k = 1; k <= 5; k++) ytWeek = ytWeek || isYomTov(heb(n - dow + k), il);
    return {
      dow, hDay: d, hMonth: m, hYear: y, il, diaspora: !il, leapYear: leap(y),
      shacharit: svc === 'shacharit', mincha: svc === 'mincha', maariv: night, musaf: svc === 'musaf',
      shabbat, yomTov, weekday: !shabbat && !yomTov, erevShabbat: dow === 5, motzaeiShabbat: night && dow === 0,
      motzaeiYomTov: night && isYomTov(heb(n - 1), il) && !yomTov, yomTovThisWeek: ytWeek,
      cholHamoed: ch, cholHamoedPesach: chp, cholHamoedSukkot: chs, roshChodesh: rc, roshChodeshDay: d === 30 ? 1 : d === 1 && len(y, m === 1 ? adar : m === 8 ? 7 : m - 1) === 30 ? 2 : 1,
      roshHashana: at(7, 1, 2), yomKippur: at(7, 10), erevYomKippur: at(7, 9), aseretYemeiTeshuva: ayt,
      sukkot: at(7, 15, 21), hoshanaRaba: at(7, 21), hoshanaDay: at(7, 15, 21) ? d - 14 : 0, shminiAtzeret: at(7, 22), simchatTorah: at(7, il ? 22 : 23),
      pesach: at(1, 15, il ? 21 : 22), erevPesach: at(1, 14), shavuot: at(3, 6, il ? 6 : 7),
      chanukah: !!cd, chanukahDay: cd, purim, shushanPurim: m === adar && d === 15, purimKatan: leap(y) && m === 12 && (d === 14 || d === 15),
      fastDay: fast, publicFast: fast && !av9, tishaBav: av9, tzomGedaliah: gedaliah, asaraBTevet: tevet, taanitEsther: esther, tzomTammuz: tammuz,
      shabbatShuva: shabbat && at(7, 3, 9), shabbatMevarchim: shabbat && d > 22 && d < 30 && m !== 6, 
      omer: omerDay > 0, omerDay, lagBaomer: omerDay === 33,
      mashivHaruach: at(7, 23, 30) || (at(7, 22) && (svc === 'musaf' || svc === 'mincha')) || winterMonth || beforePesach || (at(1, 15) && (night || svc === 'shacharit')),
      talUmatar: beforePesach || (il ? (m === 8 && d >= 7) || [9, 10, 11, 12, 13].includes(m)
        : (winterMonth && (g.m < 5 || (g.m === 12 && g.d >= decStart)))),
      hallel, wholeHallel: hallel && (!!cd || at(7, 15, 23) || at(3, 6, 7) || at(1, 15, il ? 15 : 16)), halfHallel: hallel && !cd && (rc || at(1, il ? 16 : 17, 22)),
      // El Erech Apayim, Lamenatzeach and Beis Yaakov are left out on fewer days than Tachanun
      elErech: !(shabbat || yomTov || rc || ch || cd || av9 || at(1, 14) || at(7, 9) || ([12, adar].includes(m) && (d === 14 || d === 15))),
      tachanunShacharit: !noT,
      tachanunMincha: !noT && dow !== 5 && !(noTachanun(n + 1, il) && !(heb(n + 1).m === 6 && heb(n + 1).d === 29) && !(heb(n + 1).m === 7 && heb(n + 1).d === 9)),
      monThu: dow === 1 || dow === 4,
      torahReading: svc === 'mincha' ? fast || shabbat : !night && (dow === 1 || dow === 4 || rc || ch || !!cd || purim || fast || shabbat || yomTov),
      avinuMalkeinu: at(7, 9) ? undefined : !shabbat && !av9 && !(svc === 'mincha' && (dow === 5 || (m === adar && d === 13))) && ((ayt && !night) || fast),
      ledavid: m === 6 || at(7, 1, 22) || (at(5, 30) ? undefined : false),
      birkatKohanimChazzan: av9 ? undefined : il ? undefined : svc === 'shacharit' || svc === 'musaf' || (svc === 'mincha' && fast),
      houseOfMourning: false, kohanim: svc === 'maariv' || svc === 'mincha' && !fast ? false : undefined, false: false, true: true
    };
  }
  // three-valued: true, false, or undefined (= we can't know, so the page shows it)
  const cache = {};
  function test(expr, v) {
    if (!expr) return true;
    const tok = cache[expr] ||= expr.match(/&&|\|\||[=!<>]=|[()!<>]|\w+/g); let i = 0;
    const or = () => { let a = and(); while (tok[i] === '||') { i++; const b = and(); a = a === true || b === true ? true : a === undefined || b === undefined ? undefined : false; } return a; };
    const and = () => { let a = not(); while (tok[i] === '&&') { i++; const b = not(); a = a === false || b === false ? false : a === undefined || b === undefined ? undefined : true; } return a; };
    const not = () => { if (tok[i] === '!') { i++; const a = not(); return a === undefined ? a : !a; } return cmp(); };
    const atom = () => { if (tok[i] === '(') { i++; const a = or(); i++; return a; } const t = tok[i++]; return /^\d+$/.test(t) ? +t : v[t]; };
    const cmp = () => {
      const a = atom(), op = tok[i];
      if (!/^([=!<>]=|<|>)$/.test(op || '')) return typeof a === 'number' ? !!a : a;
      i++; const b = atom();
      if (a === undefined || b === undefined) return undefined;
      return op === '==' ? a === b : op === '!=' ? a !== b : op === '<=' ? a <= b : op === '>=' ? a >= b : op === '<' ? a < b : a > b;
    };
    return or();
  }
  // sun times, NOAA method. Returns UTC milliseconds.
  function sun(n, lat, lon) {
    const R = Math.PI / 180, base = (n - 719163) * 864e5;
    const solve = (zen, dir) => {
      let t = base + 432e5 - lon * 24e4;
      for (let k = 0; k < 4; k++) {
        const T = (t / 864e5 + 2440587.5 - 2451545) / 36525;
        const L = (280.46646 + T * 36000.76983) % 360, M = 357.52911 + T * 35999.05029, e = .016708634 - T * 4.2037e-5;
        const C = Math.sin(M * R) * (1.914602 - T * .004817) + Math.sin(2 * M * R) * .019993 + Math.sin(3 * M * R) * .000289;
        const om = 125.04 - 1934.136 * T, la = L + C - .00569 - .00478 * Math.sin(om * R);
        const ob = 23.439291 - T * .0130042 + .00256 * Math.cos(om * R), dec = Math.asin(Math.sin(ob * R) * Math.sin(la * R));
        const q = Math.tan(ob * R / 2) ** 2;
        const eq = 4 / R * (q * Math.sin(2 * L * R) - 2 * e * Math.sin(M * R) + 4 * e * q * Math.sin(M * R) * Math.cos(2 * L * R) - .5 * q * q * Math.sin(4 * L * R) - 1.25 * e * e * Math.sin(2 * M * R));
        const noon = base + (720 - 4 * lon - eq) * 6e4;
        if (!dir) { t = noon; continue; }
        const c = (Math.cos(zen * R) - Math.sin(lat * R) * Math.sin(dec)) / (Math.cos(lat * R) * Math.cos(dec));
        if (Math.abs(c) > 1) return NaN;
        t = noon + dir * Math.acos(c) / R * 24e4;
      }
      return t;
    };
    const rise = solve(90.833, -1), set = solve(90.833, 1), hr = (set - rise) / 12, m = 6e4, a = rise - 72 * m, mh = (set + 72 * m - a) / 12;
    return { alot: a, rise, shmaMga: a + 3 * mh, shma: rise + 3 * hr, tefila: rise + 4 * hr, noon: rise + 6 * hr, minchaG: rise + 6.5 * hr, minchaK: rise + 9.5 * hr, plag: rise + 10.75 * hr, set, tzet: solve(98.5, 1), rt: set + 72 * m, candles: set - 18 * m };
  }
  // the molad, in UTC milliseconds (the molad is told in Yerushalayim time, 2:20:56.5 ahead of UTC)
  const molad = (y, m) => { const k = Math.floor((235 * y - 234) / 19) + order(y).indexOf(m), p = k * 765433 + 5604; return (EPOCH - 719163) * 864e5 + p * 1e4 / 3 - 216e5 - 8456500; };
  // Kiddush Levanah on the night that begins Hebrew day n: from 3 days after the molad, or from 7, until half the month (14 days 18:22).
  // Not on Shabbos or Yom Tov night, not before Tisha B'Av or Yom Kippur is over (Rema 426:2, 602:1).
  function levana(n, lat, lon, il) {
    const D = 864e5, h0 = heb(n); if (h0.d > 17) return null;
    const M = molad(h0.y, h0.m), t3 = M + 3 * D, t7 = M + 7 * D, end = M + 14 * D + 66120000, first = n - h0.d + 1;
    const nights = []; for (let k = first + 1; k < first + 17; k++) {
      const h = heb(k), dow = k % 7; if (dow === 6 || isYomTov(h, il) || h.m === 7 && h.d < 11 || h.m === 5 && (h.d < 10 || h.d === 10 && dow === 0)) continue;
      const a = sun(k - 1, lat, lon).tzet, b = Math.min(sun(k, lat, lon).alot, end); nights.push({ n: k, a, b });
    }
    const from = t => { const x = nights.find(x => Math.max(x.a, t) < x.b); return x && { n: x.n, at: Math.max(x.a, t), mid: t > x.a }; }, last = nights.filter(x => x.a < x.b).pop(), me = nights.find(x => x.n === n);
    if (!me || Math.max(me.a, t3) >= me.b) return null;
    return { three: from(t3), seven: from(t7), last: last.n, until: last.b, half: last.b === end };
  }
  const gem = n => { let s = ''; for (const [v, l] of [[400, 'ת'], [300, 'ש'], [200, 'ר'], [100, 'ק'], [90, 'צ'], [80, 'פ'], [70, 'ע'], [60, 'ס'], [50, 'נ'], [40, 'מ'], [30, 'ל'], [20, 'כ']]) while (n >= v) { s += l; n -= v; } if (n === 15) s += 'טו'; else if (n === 16) s += 'טז'; else { if (n >= 10) { s += 'י'; n -= 10; } if (n) s += 'אבגדהוזחט'[n - 1]; } return s.length > 1 ? s.slice(0, -1) + '״' + s.slice(-1) : s + '׳'; };
  const name = h => ['', 'ניסן', 'אייר', 'סיון', 'תמוז', 'אב', 'אלול', 'תשרי', 'חשון', 'כסלו', 'טבת', 'שבט', leap(h.y) ? 'אדר א׳' : 'אדר', 'אדר ב׳'][h.m];
  // the sedra of a Shabbos: the list runs from one Simchas Torah to the next, and the paired sedras are joined so it comes out right before Pesach, Tisha B'Av and Rosh Hashana
  const SED = 'בראשית נח לך_לך וירא חיי_שרה תולדות ויצא וישלח וישב מקץ ויגש ויחי שמות וארא בא בשלח יתרו משפטים תרומה תצוה כי_תשא ויקהל פקודי ויקרא צו שמיני תזריע מצורע אחרי קדושים אמור בהר בחוקתי במדבר נשא בהעלותך שלח קרח חוקת בלק פינחס מטות מסעי דברים ואתחנן עקב ראה שופטים כי_תצא כי_תבוא נצבים וילך האזינו'.split(' ').map(x => x.replace('_', ' '));
  const rdOf = (y, m, d) => { let n = newYear(y); for (const k of order(y)) { if (k === m) return n + d - 1; n += len(y, k); } };
  const YEAR = {};
  function sedras(y, il) {
    const key = y + (il ? 'i' : ''); if (YEAR[key]) return YEAR[key];
    const out = {}, free = (a, b) => { const L = []; for (let n = a + (6 - a % 7 + 7) % 7; n < b; n += 7) { const h = heb(n); if (!isYomTov(h, il) && !(h.m === 1 && h.d >= 15 && h.d <= 21) && !(h.m === 7 && h.d >= 15 && h.d <= 21)) L.push(n); } return L; };
    const start = rdOf(y, 7, il ? 23 : 24), pesach = rdOf(y, 1, 15), av = rdOf(y, 5, 9), rh = newYear(y + 1);
    let i = 0;
    const put = (L, last, pairs) => {
      let extra = last - i + 1 - L.length; const J = new Set();
      for (const q of pairs) if (extra > 0) { J.add(q); extra--; }
      for (const n of L) { if (J.has(i)) { out[n] = SED[i] + '־' + SED[i + 1]; i += 2; } else out[n] = SED[i++]; }
    };
    const a = free(start, pesach), b = free(pesach, av + 1), c = free(b[b.length - 1] + 1, rh);
    put(a, leap(y) ? a.length - 1 : 24, [21]);
    const n3 = 43 - i + 1 - b.length; // how many pairs this summer needs
    put(b, 43, leap(y) ? [41, 38] : n3 === 3 ? [26, 28, 41] : [26, 28, 31, 41, 38]);
    put(c, 50, []);
    const two = [1, 2].includes(rh % 7); if (!two && c.length) out[c[c.length - 1]] += '־' + SED[51];
    free(rh, rdOf(y + 1, 7, 15)).forEach((n, k) => { out[n] = SED[two ? 51 + k : 52]; });
    return YEAR[key] = out;
  }
  // what is read on a Monday or Thursday: the number of the next sedra (0-52), 53 = Vezos Habracha
  function leyn(n, il) {
    for (let s = n + 6 - n % 7, k = 0; k < 6; k++, s += 7) {
      const h = heb(s), y = h.m === 7 && h.d < 24 ? h.y - 1 : h.y, p = sedras(y, il)[s] || (h.m === 7 && sedras(h.y, il)[s]);
      if (p) { const i = SED.indexOf(p.split('־')[0]), t = heb(n); return i === 0 && t.m === 7 && t.d < 15 ? 53 : i; }
    }
    return -1;
  }
  const sedra = i => i === 53 ? 'וזאת הברכה' : SED[i];
  // for any day: the coming Shabbos (or today)
  function parsha(n, il) {
    const s = n + 6 - n % 7, h = heb(s), y = h.m === 7 && h.d < 24 ? h.y - 1 : h.y, p = sedras(y, il)[s] || (h.m === 7 && sedras(h.y, il)[s]);
    if (p) return 'פרשת ' + p;
    if (h.m === 7) return h.d < 3 ? 'ראש השנה' : h.d === 10 ? 'יום כיפור' : h.d === 15 ? 'סוכות' : h.d < 22 ? 'שבת חול המועד סוכות' : 'שמיני עצרת';
    return h.m === 3 ? 'שבועות' : h.d === 15 || h.d >= 21 ? 'פסח' : 'שבת חול המועד פסח';
  }
  // the name of a special day for the luach: [short, kind, full]; kind: yt = Yom Tov, moed, fast, rc = Rosh Chodesh
  function special(n, il) {
    const h = heb(n), { m, d } = h, v = vars(n, 'shacharit', il), R = (a, k, b = a) => [a, k, b];
    if (v.roshHashana) return R('ראש השנה', 'yt'); if (v.yomKippur) return R('יום כיפור', 'yt');
    if (v.hoshanaRaba) return R('הושענא רבה', 'moed'); if (v.cholHamoed) return R('חוה״מ', 'moed', 'חול המועד ' + (m === 1 ? 'פסח' : 'סוכות'));
    if (v.yomTov) return m === 3 ? R('שבועות', 'yt') : m === 1 ? R('פסח', 'yt', d === 21 ? 'שביעי של פסח' : d === 22 ? 'אחרון של פסח' : 'פסח') : d < 20 ? R('סוכות', 'yt') : d === 22 ? R('שמיני עצרת', 'yt') : R('שמחת תורה', 'yt');
    if (v.chanukah) return R('חנוכה', 'moed', 'חנוכה, יום ' + gem(v.chanukahDay) + (v.roshChodesh ? ' · ראש חודש' : ''));
    if (v.purim) return R('פורים', 'moed'); if (v.shushanPurim) return R('שושן פורים', 'moed'); if (v.purimKatan && d === 14) return R('פורים קטן', 'rc');
    if (v.fastDay) return R(...(v.tzomGedaliah ? ['צום גדליה', 'fast'] : v.asaraBTevet ? ['עשרה בטבת', 'fast'] : v.taanitEsther ? ['תענית אסתר', 'fast'] : v.tzomTammuz ? ['י״ז בתמוז', 'fast', 'שבעה עשר בתמוז'] : ['תשעה באב', 'fast']));
    if (v.roshChodesh) return R('ר״ח', 'rc', 'ראש חודש');
    if (m === 11 && d === 15) return R('ט״ו בשבט', 'rc'); if (m === 2 && d === 14) return R('פסח שני', 'rc'); if (v.lagBaomer) return R('ל״ג בעומר', 'rc'); if (m === 5 && d === 15) return R('ט״ו באב', 'rc');
    return null;
  }
  return { molad, levana, rd, fromRd, heb, vars, test, sun, gem, name, leap, len, parsha, leyn, sedra, special };
})();
if (typeof module !== 'undefined') module.exports = Day;
