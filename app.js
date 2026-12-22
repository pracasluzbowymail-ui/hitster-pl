/* Hitster PL – logika gry. Zwykły skrypt, bez bundlera. */
{
'use strict';
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY = 'hitsterpl.save.v1', PREF = 'hitsterpl.prefs.v1', CACHE = 'hitsterpl.cache.v1';
const store = {
  get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k){ try { localStorage.removeItem(k); } catch {} }
};
const DIFFS = { o: 'Original', p: 'Pro', e: 'Expert' };
const DIFF_INFO = {
  o: 'poprawne miejsce na osi czasu',
  p: 'miejsce + tytuł + wykonawca',
  e: 'miejsce + tytuł + wykonawca + dokładny rok'
};

/* ---------- baza utworów ---------- */
const mkSong = (a, t, y, tags, id) => ({ id: id || base(a + '-' + t).replace(/[^a-z0-9]+/g, '-'), a, t, y: +y, tags: tags || '', l: (tags || '').includes('l') });
const ORIG = window.SONGS_RAW.trim().split('\n').map(line => { const [a, t, y, tags] = line.split('|'); return mkSong(a, t, y, tags); });
const ORIG_BY_ID = new Map(ORIG.map(s => [s.id, s]));
const EDK = 'hitsterpl.edits.v1';
let edits = Object.assign({ mod: {}, del: [], add: [] }, store.get(EDK) || {});
const SONGS = [];
const decade = (from, to) => s => s.y >= from && s.y <= to;
const CATS = [
  { id: 'all', n: 'Wszystkie kategorie' },
  { id: 'pl', n: 'Polskie przeboje', f: s => s.l },
  { id: 'plold', n: 'Stare polskie (do 1989)', f: s => s.l && s.y <= 1989 },
  { id: 'int', n: 'Zagraniczne przeboje', f: s => !s.l },
  { id: 'dp', n: 'Disco polo', f: s => s.tags.includes('d') },
  { id: 'pop', n: 'Pop', f: s => s.tags.includes('p') },
  { id: 'rock', n: 'Rock', f: s => s.tags.includes('r') },
  { id: 'hh', n: 'Hip-hop i rap', f: s => s.tags.includes('h') },
  { id: 'film', n: 'Muzyka filmowa', f: s => s.tags.includes('f') },
  { id: 'd60', n: 'Lata 60.', f: decade(1960, 1969) },
  { id: 'd70', n: 'Lata 70.', f: decade(1970, 1979) },
  { id: 'd80', n: 'Lata 80.', f: decade(1980, 1989) },
  { id: 'd90', n: 'Lata 90.', f: decade(1990, 1999) },
  { id: 'd00', n: 'Lata 2000–2009', f: decade(2000, 2009) },
  { id: 'd10', n: 'Lata 2010–2019', f: decade(2010, 2019) },
  { id: 'd20', n: 'Lata 2020–2026', f: decade(2020, 2026) }
];
function poolFor(cats){
  if (!cats.length || cats.includes('all')) return SONGS.slice();
  const fs = CATS.filter(c => cats.includes(c.id) && c.f).map(c => c.f);
  return SONGS.filter(s => fs.some(f => f(s)));
}

/* ---------- porównywanie tekstu (literówki, zapis) ---------- */
function base(s){
  return String(s || '').toLowerCase().replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/ß/g, 'ss').replace(/æ/g, 'ae')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function clean(s){ return s.replace(/&/g, ' and ').replace(/\+/g, ' and ').replace(/[^a-z0-9 ]+/g, '').replace(/\s+/g, ' ').trim().replace(/^the /, ''); }
// warianty tytułu: rdzeń (bez nawiasów, feat., „- Remastered”) i pełny
function titleForms(t){
  let b = base(t).replace(/'/g, '').replace(/\s+-\s+.*$/, '');
  const full = clean(b.replace(/\b(feat|ft|featuring)\b\.?.*$/, '').replace(/[()[\]]/g, ' '));
  const core = clean(b.replace(/\s*[([].*?[)\]]/g, ' ').replace(/\b(feat|ft|featuring)\b\.?.*$/, ''));
  return [...new Set([core, full].filter(Boolean))];
}
function artistForms(a){
  const b = base(a).replace(/'/g, '').replace(/\./g, '');
  const forms = [clean(b)];
  if (!b.includes(',')) b.split(/\s*(?:&|\+|\bfeat\b|\bft\b|\bfeaturing\b|\bwith\b|\band\b|\bx\b|\bi\b)\s*/).forEach(p => { p = clean(p); if (p.length >= 3) forms.push(p); });
  return [...new Set(forms.filter(Boolean))];
}
function lev(a, b){
  if (a === b) return 0;
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++){
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function close(g, a){
  if (!g || !a) return false;
  if (g === a) return true;
  const gc = g.replace(/ /g, ''), ac = a.replace(/ /g, '');
  if (gc === ac) return true;
  const L = ac.length;
  const allowed = L <= 3 ? 0 : L <= 6 ? 1 : L <= 12 ? 2 : Math.floor(L * 0.2);
  if (lev(gc, ac) <= allowed) return true;
  // fragment długiego tytułu: co najmniej 70% znaków
  if (L >= 10 && gc.length >= L * 0.7 && ac.includes(gc)) return true;
  return false;
}
const matchTitle = (guess, answer) => { const gs = titleForms(guess), as = titleForms(answer); return gs.some(g => as.some(a => close(g, a))); };
// tryb dokładny (1:1): liczy się każda litera, także polskie znaki; ignorujemy tylko wielkość liter i nadmiarowe spacje
const strictNorm = v => String(v || '').toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim();
function strictTitle(g, a){
  g = strictNorm(g); if (!g) return false;
  const core = a.replace(/\s*[([].*?[)\]]/g, ' ').replace(/\s+-\s+.*$/, '');
  return [a, core].some(x => strictNorm(x) === g);
}
function strictArtist(g, a){
  g = strictNorm(g); if (!g) return false;
  const parts = [a, ...(a.includes(',') ? [] : a.split(/\s*(?:&|\+|\bfeat\.?|\bx\b|\band\b)\s*/))];
  return parts.some(x => strictNorm(x) === g);
}
const matchArtist = (guess, answer) => { const g = clean(base(guess).replace(/'/g, '').replace(/\./g, '')); return !!g && artistForms(answer).some(a => close(g, a)); };

/* ---------- iTunes Search API (JSONP → własny backend /api/search) ---------- */
const api = { order: ['jsonp', 'proxy'], fails: 0 };
let jsonpN = 0;
function jsonp(url, ms = 9000){
  return new Promise((res, rej) => {
    const cb = '__itunes_cb' + (++jsonpN) + '_' + Date.now();
    const s = document.createElement('script');
    let done = false;
    const fin = (err, data) => {
      if (done) return; done = true; clearTimeout(t);
      window[cb] = () => {}; s.remove();
      err ? rej(err) : res(data);
    };
    const t = setTimeout(() => fin(new Error('Przekroczono czas odpowiedzi')), ms);
    window[cb] = d => fin(null, d);
    s.onerror = () => fin(new Error('Błąd ładowania JSONP'));
    s.src = url + '&callback=' + cb;
    document.head.appendChild(s);
  });
}
async function itunesSearch(term, country){
  const q = `term=${encodeURIComponent(term)}&media=music&entity=song&limit=25&country=${country}`;
  for (const how of api.order){
    try {
      let d;
      if (how === 'jsonp') d = await jsonp('https://itunes.apple.com/search?' + q);
      else {
        if (!/^https?:$/.test(location.protocol)) continue;
        const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 9000);
        const r = await fetch('api/search?' + q, { signal: ctrl.signal }); clearTimeout(t);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        d = await r.json();
      }
      if (!d || !Array.isArray(d.results)) throw new Error('Zła odpowiedź');
      api.order = [how, ...api.order.filter(x => x !== how)];
      api.fails = 0;
      return d.results;
    } catch (e) { /* próbujemy kolejnej metody */ }
  }
  api.fails++;
  const err = new Error('Brak połączenia z iTunes'); err.network = true; throw err;
}
const BAD = /karaoke|tribute|originally performed|made famous|in the style of|as made famous|cover version|backing track|8-bit|8 bit|lullaby|music box|piano version|re-recorded|rerecorded|sped up|slowed|workout|tiktok/i;
const VARIANT = /\blive\b|remix|\bmix\b|acoustic|demo|instrumental|edit\)|version|unplugged|session/i;
function pickTrack(s, results){
  const title = s.t, arts = artistForms(s.a);
  const cands = results.filter(r => r && r.previewUrl && (r.kind === 'song' || r.wrapperType === 'track')
    && !BAD.test(`${r.trackName} ${r.collectionName || ''} ${r.artistName}`)
    && (() => { const ra = artistForms(r.artistName || ''); return ra.some(x => arts.some(y => close(x, y) || (x.length >= 4 && y.includes(x)) || (y.length >= 4 && x.includes(y)))); })()
    && titleForms(r.trackName || '').some(x => titleForms(title).some(y => close(x, y) || (y.length >= 5 && x.startsWith(y)) || (x.length >= 5 && y.startsWith(x)))))
    .map(r => {
      let sc = 0;
      const rt = titleForms(r.trackName)[0], st = titleForms(title)[0];
      if (rt === st) sc += 3;
      if (VARIANT.test(r.trackName) && !VARIANT.test(title)) sc -= 5;
      if (/\blive\b|karaoke|christmas party/i.test(r.collectionName || '') && !/live/i.test(title)) sc -= 3;
      return { r, sc, yr: r.releaseDate ? +String(r.releaseDate).slice(0, 4) : 9999 };
    })
    .sort((a, b) => b.sc - a.sc || a.yr - b.yr);
  if (!cands.length) return null;
  const best = cands[0].r;
  // weryfikacja roku: najwcześniejsze wydanie tego samego nagrania w iTunes
  const exact = cands.filter(c => c.sc >= 3).map(c => c.yr).filter(y => y > 1900 && y < 2100);
  const earliest = exact.length ? Math.min(...exact) : null;
  return { preview: best.previewUrl, art: (best.artworkUrl100 || '').replace(/100x100bb/, '600x600bb'), itYear: earliest };
}
function verifyYear(s, info){
  // Daty remasterów/kompilacji bywają późniejsze, nigdy wcześniejsze od oryginału.
  // Jeśli iTunes zna wcześniejsze wydanie (do 3 lat), traktujemy je jako pierwsze wydanie.
  if (info.itYear && info.itYear < s.y && s.y - info.itYear <= 3) return info.itYear;
  return s.y;
}
const cache = store.get(CACHE) || {};
async function resolveSong(s){
  const c = cache[s.id];
  if (c && c.preview && Date.now() - c.at < 7 * 864e5) return c.none ? null : c;
  const term = `${artistForms(s.a)[0]} ${titleForms(s.t)[0]}`;
  const countries = s.l ? ['PL', 'US'] : ['US', 'PL'];
  for (const ct of countries){
    const res = await itunesSearch(term, ct);
    const info = pickTrack(s, res);
    if (info){
      const out = { preview: info.preview, art: info.art, y: verifyYear(s, info), at: Date.now() };
      cache[s.id] = out; store.set(CACHE, cache);
      return out;
    }
  }
  return null;
}

/* ---------- stan ---------- */
let state = null;
const JOIN = 'hitsterpl.join.v1', TOKEN_KEY = 'hitsterpl.token.v1';
// role: 'local' (jedno urządzenie), 'host' (prowadzi grę i gra muzykę), 'client' (telefon gracza)
const net = { role: 'local', me: null, mq: null, conns: [], room: null, status: '', lobby: null, retryT: null };
const deviceToken = store.get(TOKEN_KEY) || (() => { const t = Math.random().toString(36).slice(2) + Date.now().toString(36); store.set(TOKEN_KEY, t); return t; })();
const onPhone = pid => net.role === 'host' && net.conns.some(c => c.open && c.pid === pid);
const can = pid => net.role === 'client' ? pid === net.me : !onPhone(pid);
// w grze na telefonach miejsca i odpowiedzi innych graczy są ukryte aż do odkrycia karty
const secret = () => !!(state && state.multi && net.role !== 'local');
const pickShown = () => !state.multi || state.showPick !== false;
const seen = pid => !secret() || state.turn.step === 'reveal' || can(pid);
const prefs = Object.assign({ players: [{ n: 'Gracz 1', d: 'o' }, { n: 'Gracz 2', d: 'o' }], target: 10, cats: ['all'], vol: 0.8, strict: true }, store.get(PREF) || {});
let setupDraft = JSON.parse(JSON.stringify(prefs));
const savePrefs = () => store.set(PREF, prefs);
function save(){
  if (net.role === 'client') return;
  if (state && state.phase !== 'setup') store.set(KEY, state);
  window.claude?.hot?.snapshot?.(() => state);
}
const cur = () => state.players[state.cur];
const sorted = p => p.cards.slice().sort((a, b) => a.y - b.y || a.a.localeCompare(b.a));
const slotOk = (cards, i, y) => (i === 0 || cards[i - 1].y <= y) && (i === cards.length || y <= cards[i].y);
const pById = id => state.players.find(p => p.id === id);
function shuffle(a){ for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- audio ---------- */
const audio = new Audio();
audio.preload = 'auto';
audio.volume = prefs.vol;
let audioFailGuard = 0;
audio.addEventListener('timeupdate', () => { const b = $('#prog i'); if (b) b.style.width = Math.min(100, audio.currentTime / (audio.duration || 30) * 100) + '%'; });
['play', 'pause', 'ended'].forEach(ev => audio.addEventListener(ev, playUI));
audio.addEventListener('error', () => {
  if (!state || !state.turn || !audio.getAttribute('src') || net.role === 'client') return;
  const t = state.turn;
  if (t.step === 'listen' && t.song && t.song.preview && audio.src === t.song.preview && audioFailGuard < 5){
    audioFailGuard++;
    delete cache[t.song.id]; store.set(CACHE, cache);
    toast('Fragment utworu niedostępny – losuję inny utwór');
    loadSong();
  }
});
function setSrc(url){
  if (!url){ audio.pause(); audio.removeAttribute('src'); audio.load(); return; }
  if (audio.src !== url){ audio.src = url; audio.load(); }
}
function playAudio(){ if (!audio.getAttribute('src')) return; audio.play().catch(e => { window.__playErr = String(e); if (net.role === 'client' && e && e.name === 'NotAllowedError') toast('Dotknij ▶, żeby słuchać na telefonie'); }); }
// telefony pozwalają włączyć dźwięk dopiero po dotknięciu – „odblokowujemy” odtwarzacz przy pierwszym kliknięciu
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function unlockAudio(){ if (audio.getAttribute('src')) return; audio.src = SILENT; audio.play().then(() => { if (audio.src === SILENT){ audio.pause(); audio.removeAttribute('src'); } }, () => {}); }
function playUI(){
  const b = $('#pp'); if (!b) return;
  const on = !audio.paused && !audio.ended;
  b.innerHTML = on ? ICON.pause : ICON.play;
  b.setAttribute('aria-label', on ? 'Pauza' : 'Odtwórz');
  document.body.classList.toggle('playing', on);
}
const ICON = {
  play: '<svg class="svg" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg class="svg" viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
  replay: '<svg class="svg" viewBox="0 0 24 24"><path d="M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/></svg>',
  vol: '<svg class="svg" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>'
};

/* ---------- UI pomocnicze ---------- */
let toastT;
function say(msg){ toast(msg); if (net.role === 'host') sendAll({ type: 'toast', msg }); }
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200); }
function coins(n){ return `<span class="tok" aria-label="${n} żetonów">${n <= 5 ? '<i class="coin"></i>'.repeat(n) : '<i class="coin"></i>×' + n}${n === 0 ? '<span class="muted">0</span>' : ''}</span>`; }
function modal(html){ const m = $('#modal'); m.innerHTML = `<div class="panel">${html}</div>`; m.hidden = false; m.querySelector('button')?.focus(); }
function closeModal(){ $('#modal').hidden = true; }
const RULES = `
<h2>Zasady</h2>
<ul>
<li>Każdy gracz zaczyna z <b>jedną odkrytą kartą</b> i <b>dwoma żetonami</b>.</li>
<li>W swojej turze słuchasz fragmentu i umieszczasz kartę na <b>swojej osi czasu</b> – kliknij miejsce (+) albo przeciągnij kartę z pytajnikiem.</li>
<li><b>Original</b>: wystarczy dobre miejsce. <b>Pro</b>: miejsce + tytuł + wykonawca. <b>Expert</b>: dodatkowo dokładny rok.</li>
<li>Poprawna odpowiedź = karta zostaje. Niepoprawna = karta odpada, chyba że ktoś ją <b>przechwyci</b>.</li>
<li><b>HITSTER!</b> Po zatwierdzeniu, a przed odkryciem, inni gracze mogą wydać 1 żeton i wskazać inne miejsce na osi czasu aktywnego gracza. Jeśli aktywny gracz się pomylił, a przechwytujący trafił – karta trafia do przechwytującego. Żeton przepada zawsze.</li>
<li>W grze <b>na kilku telefonach</b> przechwytujący nie widzą nawzajem swoich wyborów, a wpisany tytuł i wykonawca są ukryte do odkrycia. Miejsce gracza z tury jest po zatwierdzeniu widoczne albo ukryte – do wyboru w ustawieniach. Kilku przechwytujących może wskazać to samo miejsce – jeśli trafią, kartę dostaje ten, kto wskazał je pierwszy.</li>
<li>Żetony: +1 za poprawny tytuł i wykonawcę we własnej turze · 1 żeton = pominięcie utworu · 3 żetony = kupienie karty bez zgadywania.</li>
<li><b>Kupno karty</b> (przycisk przy graczu w tabeli wyników): każdy gracz, w dowolnym momencie, także poza swoją turą. Dostaje nową kartę z talii, od razu położoną we właściwym miejscu, i nie traci tury.</li>
<li>Tytuł i wykonawcę aplikacja sprawdza dokładnie (1:1) albo tolerancyjnie – do wyboru w ustawieniach. Po odkryciu karty gracze mogą wspólnie <b>uznać</b> odpowiedź, którą aplikacja odrzuciła.</li>
<li>Karty o tym samym roku można kłaść obok siebie w dowolnej kolejności.</li>
<li>Wygrywa pierwsza osoba, która zbierze ustaloną liczbę kart (karta startowa się liczy).</li>
</ul>
<div class="actions"><button class="btn g" data-a="close">Rozumiem</button></div>`;

/* ---------- konfiguracja ---------- */
function renderSetup(){
  const d = setupDraft;
  const saved = store.get(KEY);
  const pool = poolFor(d.cats);
  const tooFew = pool.length < d.players.length + 12;
  $('#topr').innerHTML = `<button class="btn sm ghost" data-a="rules">Zasady</button>`;
  app.innerHTML = `
  <section class="hero">
    <div>
      <h1>Ułóż historię muzyki na swojej osi czasu</h1>
      <p>Słuchaj fragmentów prawdziwych przebojów, zgaduj rok wydania i wciskaj HITSTER, gdy rywal się pomyli. Grajcie na jednym urządzeniu – telefonie, tablecie, komputerze albo telewizorze – albo każdy na swoim telefonie.</p>
    </div>
    <div class="disc" aria-hidden="true"></div>
  </section>
  ${saved && saved.phase && saved.phase !== 'setup' ? `
  <div class="panel resume">
    <div><h3>Zapisana rozgrywka</h3><div class="muted">${esc(saved.players.map(p => `${p.name} (${p.cards.length})`).join(' · '))} · do ${saved.target} kart</div></div>
    <div class="row"><button class="btn p" data-a="resume">Wznów grę</button><button class="btn ghost sm" data-a="drop">Usuń zapis</button></div>
  </div>` : ''}
  <div class="setup">
    <section class="panel">
      <h2>Gracze lub drużyny</h2>
      <div class="plist">
        ${d.players.map((p, i) => `
        <div class="prow">
          <span class="n">${i + 1}</span>
          <input type="text" id="pn${i}" data-pi="${i}" value="${esc(p.n)}" maxlength="24" aria-label="Nazwa gracza ${i + 1}">
          <div class="seg" role="group" aria-label="Poziom trudności gracza ${i + 1}">
            ${Object.entries(DIFFS).map(([k, v]) => `<button data-a="diff" data-i="${i}" data-v="${k}" class="${p.d === k ? 'on' : ''}" aria-pressed="${p.d === k}" title="${DIFF_INFO[k]}">${v}</button>`).join('')}
          </div>
          <button class="icon" data-a="delp" data-i="${i}" ${d.players.length <= 2 ? 'disabled' : ''} aria-label="Usuń gracza ${i + 1}">×</button>
        </div>`).join('')}
      </div>
      <div class="row" style="margin-top:12px">
        <button class="btn sm" data-a="addp" ${d.players.length >= 10 ? 'disabled' : ''}>+ Dodaj gracza</button>
        <span class="muted">${d.players.length} / 10</span>
      </div>
      <p class="muted" style="margin-bottom:0">Original – ${DIFF_INFO.o}. Pro – ${DIFF_INFO.p}. Expert – ${DIFF_INFO.e}.</p>
    </section>
    <section class="panel">
      <div class="field">
        <span class="lab">Karty do zwycięstwa</span>
        <div class="seg big" role="group" aria-label="Karty do zwycięstwa">
          ${[5, 7, 10, 15].map(n => `<button data-a="target" data-v="${n}" class="${d.target === n ? 'on' : ''}" aria-pressed="${d.target === n}">${n}</button>`).join('')}
        </div>
      </div>
      <div class="field">
        <span class="lab">Kategorie <span class="muted">(możesz wybrać kilka)</span></span>
        <div class="chips">
          ${CATS.map(c => `<button class="chip ${c.id === 'all' ? 'all' : ''} ${d.cats.includes(c.id) ? 'on' : ''}" data-a="cat" data-v="${c.id}" aria-pressed="${d.cats.includes(c.id)}">${c.n}</button>`).join('')}
        </div>
        <p class="${tooFew ? '' : 'muted'}" style="${tooFew ? 'color:var(--gold)' : ''}">W puli: <b>${pool.length}</b> utworów${tooFew ? ' – to mało na tę liczbę graczy, dodaj kategorię.' : ''}</p>
      </div>
      <div class="field">
        <span class="lab">Sprawdzanie tytułu i wykonawcy</span>
        <div class="seg" role="group" aria-label="Sprawdzanie tytułu i wykonawcy">
          <button data-a="strict" data-v="1" class="${d.strict !== false ? 'on' : ''}" aria-pressed="${d.strict !== false}">Dokładne 1:1</button>
          <button data-a="strict" data-v="0" class="${d.strict === false ? 'on' : ''}" aria-pressed="${d.strict === false}">Tolerancyjne (literówki)</button>
        </div>
        <p class="muted" style="margin:8px 0 0">Po odkryciu karty gracze zawsze mogą wspólnie uznać odpowiedź, którą aplikacja odrzuciła.</p>
      </div>
      <div class="field">
        <span class="lab">Gdzie gracie?</span>
        <div class="seg" role="group" aria-label="Gdzie gracie">
          <button data-a="multi" data-v="0" class="${d.multi ? '' : 'on'}" aria-pressed="${!d.multi}">Na jednym urządzeniu</button>
          <button data-a="multi" data-v="1" class="${d.multi ? 'on' : ''}" aria-pressed="${!!d.multi}">Każdy na swoim telefonie</button>
        </div>
        ${d.multi ? `<p class="muted" style="margin:8px 0 0">To urządzenie będzie ekranem gry i odtworzy muzykę – podłącz je do głośnika lub telewizora. Gracze dołączą kodem pokoju lub kodem QR.</p>
        <span class="lab" style="margin-top:14px">Muzyka</span>
        <div class="seg" role="group" aria-label="Gdzie gra muzyka">
          <button data-a="phaudio" data-v="0" class="${d.phoneAudio ? '' : 'on'}" aria-pressed="${!d.phoneAudio}">Tylko na tym urządzeniu</button>
          <button data-a="phaudio" data-v="1" class="${d.phoneAudio === true ? 'on' : ''}" aria-pressed="${d.phoneAudio === true}">Także na wszystkich telefonach</button>
          <button data-a="phaudio" data-v="turn" class="${d.phoneAudio === 'turn' ? 'on' : ''}" aria-pressed="${d.phoneAudio === 'turn'}">Na telefonie tylko w swojej turze</button>
        </div>
        ${d.phoneAudio ? `<p class="muted" style="margin:8px 0 0">${d.phoneAudio === 'turn' ? 'Fragment zagra też na telefonie gracza, który ma turę – pozostali słuchają z tego urządzenia.' : 'Każdy telefon odtworzy fragment u siebie (przydaje się, gdy gracze są w różnych miejscach).'} Telefon może poprosić o dotknięcie „Odtwórz”.</p>` : ''}
        <span class="lab" style="margin-top:14px">Miejsce gracza z tury</span>
        <div class="seg" role="group" aria-label="Miejsce gracza z tury">
          <button data-a="showpick" data-v="1" class="${d.showPick !== false ? 'on' : ''}" aria-pressed="${d.showPick !== false}">Widoczne po zatwierdzeniu</button>
          <button data-a="showpick" data-v="0" class="${d.showPick === false ? 'on' : ''}" aria-pressed="${d.showPick === false}">Ukryte do odkrycia karty</button>
        </div>
        ` : ''}
      </div>
      <button class="btn g xl" data-a="start" ${pool.length < d.players.length + 3 ? 'disabled' : ''}>Zaczynamy</button>
    </section>
  </div>
  <section class="panel joinbox edbox">
    <div><h2>Baza utworów</h2><p class="muted" style="margin:6px 0 0">${SONGS.length} utworów${nEdits() ? ` · ${nEdits()} twoich zmian` : ''}. Popraw rok, tytuł albo dodaj własne piosenki.</p></div>
    <button class="btn" data-ed="open">Edytuj bazę</button>
  </section>
  <section class="panel joinbox">
    <div><h2>Dołącz do gry znajomego</h2><p class="muted" style="margin:6px 0 0">Wpisz kod pokoju widoczny na ekranie gospodarza.</p></div>
    <form class="row" id="joinform"><input type="text" id="joincode" maxlength="4" placeholder="KOD" autocomplete="off" autocapitalize="characters" aria-label="Kod pokoju"><button class="btn p" type="submit">Dołącz</button></form>
  </section>
  <details class="panel rules"><summary>Jak grać?</summary>${RULES.replace(/<h2>.*?<\/h2>/, '').replace(/<div class="actions">.*<\/div>/s, '')}</details>`;
}
function startGame(){
  const d = setupDraft;
  prefs.players = d.players.map(p => ({ n: p.n.trim() || 'Gracz', d: p.d })); prefs.target = d.target; prefs.cats = d.cats.slice(); prefs.strict = d.strict !== false; prefs.multi = !!d.multi; prefs.phoneAudio = d.phoneAudio || false; prefs.showPick = d.showPick !== false; savePrefs();
  const pool = shuffle(poolFor(d.cats));
  const used = [];
  const players = d.players.map((p, i) => {
    const s = pool.pop(); used.push(s.id);
    return { id: 'p' + i, name: p.n.trim() || `Gracz ${i + 1}`, diff: p.d, tokens: 2, cards: [{ id: s.id, a: s.a, t: s.t, y: s.y }] };
  });
  const keep = d.multi && net.role === 'host' && net.mq && state ? { room: net.room, devices: state.devices } : null;
  if (!keep) netStop();
  state = { v: 1, phase: 'game', target: d.target, cats: d.cats.slice(), players, used, cur: 0, round: 1, silent: false, strict: d.strict !== false, multi: !!d.multi, phoneAudio: d.multi ? d.phoneAudio || false : false, showPick: d.showPick !== false, turn: null, flash: null };
  if (d.multi && !keep){ state.phase = 'lobby'; hostStart(newCode()); render(); return; }
  newTurn();
  if (keep){ state.room = keep.room; state.devices = keep.devices; save(); render(); }

}

/* ---------- tura ---------- */
function newTurn(){
  state.turn = { step: 'loading', song: null, slot: null, gT: '', gA: '', gY: '', ch: [], chActive: null, res: null };
  state.flash = null;
  loadSong();
}
let loadSeq = 0;
async function loadSong(){
  const seq = ++loadSeq;
  const t = state.turn;
  t.step = 'loading'; t.song = null; t.slot = null; t.err = null;
  setSrc(null);
  render();
  const pool = shuffle(poolFor(state.cats).filter(s => !state.used.includes(s.id)));
  if (!pool.length){ t.step = 'error'; t.err = 'empty'; render(); return; }
  if (state.silent){
    const s = pool[0]; state.used.push(s.id);
    t.song = { id: s.id, a: s.a, t: s.t, y: s.y, preview: null, art: null };
    t.step = 'listen'; save(); render(); return;
  }
  let tries = 0;
  for (const s of pool){
    if (seq !== loadSeq) return;
    if (tries++ >= 15) break;
    let info;
    try { info = await resolveSong(s); }
    catch (e){
      if (seq !== loadSeq) return;
      t.step = 'error'; t.err = 'network'; save(); render(); return;
    }
    if (seq !== loadSeq) return;
    state.used.push(s.id);
    if (!info){ say(`Brak fragmentu „${s.t}” – zastępuję innym utworem`); continue; }
    t.song = { id: s.id, a: s.a, t: s.t, y: info.y, preview: info.preview, art: info.art };
    t.step = 'listen';
    audioFailGuard = 0;
    setSrc(t.song.preview);
    save(); render(); playAudio();
    return;
  }
  t.step = 'error'; t.err = 'nopreview'; save(); render();
}
function choose(i){
  const t = state.turn;
  if (t.step === 'listen'){ t.slot = i; render(); }
  else if (t.step === 'challenge' && t.chActive){
    if ((i === t.slot && pickShown()) || (!secret() && t.ch.some(c => c.slot === i))) return;
    const p = pById(t.chActive);
    if (!p || p.tokens < 1) return;
    p.tokens--;
    t.ch.push({ pid: p.id, slot: i });
    t.chActive = null;
    say(`${p.name} przechwytuje! (−1 żeton)`);
    save(); render();
  }
}
function confirmAnswer(){
  const t = state.turn;
  if (t.slot == null){ toast('Najpierw wybierz miejsce na osi czasu'); return; }
  t.step = 'challenge'; save(); render();
}
function reveal(){
  const t = state.turn, p = cur(), s = t.song, cards = sorted(p);
  const r = { placeOk: slotOk(cards, t.slot, s.y), titleOk: false, artistOk: false, yearOk: false, titleAcc: false, artistAcc: false, winner: null, bonus: false, chRes: [] };
  if (!state.silent){
    r.titleOk = state.strict ? strictTitle(t.gT, s.t) : matchTitle(t.gT, s.t);
    r.artistOk = state.strict ? strictArtist(t.gA, s.a) : matchArtist(t.gA, s.a);
  }
  r.yearOk = parseInt(t.gY, 10) === s.y;
  t.ch.forEach(c => r.chRes.push({ pid: c.pid, ok: slotOk(cards, c.slot, s.y) }));
  t.res = r; t.step = 'reveal'; t.chActive = null;
  settle();
  save(); render(); flyCard();
}
// przyznaje kartę i żeton na podstawie wyniku (z uwzględnieniem uznania przez graczy)
function settle(){
  const t = state.turn, p = cur(), s = t.song, r = t.res;
  const tOk = r.titleOk || r.titleAcc, aOk = r.artistOk || r.artistAcc;
  const need = p.diff === 'o' ? r.placeOk
    : p.diff === 'p' ? r.placeOk && (state.silent || (tOk && aOk))
    : r.placeOk && (state.silent || (tOk && aOk)) && r.yearOk;
  r.ok = need; r.bonus = false; r.winner = null;
  if (!state.silent && tOk && aOk){ p.tokens++; r.bonus = true; }
  const card = { id: s.id, a: s.a, t: s.t, y: s.y };
  if (need){ p.cards.push(card); r.winner = p.id; }
  else {
    const w = r.chRes.find(c => c.ok);
    if (w){ pById(w.pid).cards.push(card); r.winner = w.pid; }
  }
  state.flash = r.winner ? { pid: r.winner, id: s.id } : null;
}
function unsettle(){
  const t = state.turn, r = t.res, s = t.song;
  if (r.bonus) cur().tokens = Math.max(0, cur().tokens - 1);
  if (r.winner){ const w = pById(r.winner); w.cards = w.cards.filter(c => c.id !== s.id); }
}
function acceptAnswer(field){
  const t = state.turn;
  if (!t || t.step !== 'reveal' || !t.res || t.res.bought || !['titleAcc', 'artistAcc'].includes(field)) return;
  const before = t.res.winner;
  unsettle();
  t.res[field] = !t.res[field];
  settle();
  const w = t.res.winner && pById(t.res.winner);
  say(t.res[field] ? `Gracze uznają ${field === 'titleAcc' ? 'tytuł' : 'wykonawcę'}` : 'Cofnięto uznanie');
  save(); render();
  if (t.res.winner && t.res.winner !== before) flyCard();
  if (w && t.res.winner !== before) say(`${w.name} zdobywa kartę!`);
}
function skipSong(){
  const p = cur();
  if (p.tokens < 1) return;
  p.tokens--; say(`${p.name} pomija utwór (−1 żeton)`);
  loadSong();
}
// Kupno karty: każdy gracz, w dowolnym momencie, bez utraty tury.
// Kupiona karta to nowa karta z talii, odkryta i od razu położona we właściwym miejscu osi czasu.
function canBuy(p){
  const t = state.turn;
  if (!t || p.tokens < 3 || state.phase !== 'game') return false;
  // oś aktywnego gracza nie może się zmieniać, gdy inni wskazują na niej miejsca (HITSTER)
  if (p.id === cur().id && t.step === 'challenge') return false;
  return true;
}
function buyAny(pid){
  const p = pById(pid);
  if (!p || !canBuy(p)) return;
  const pool = poolFor(state.cats).filter(s => !state.used.includes(s.id));
  if (!pool.length){ toast('W talii nie ma już kart do kupienia'); return; }
  const s = pool[Math.floor(Math.random() * pool.length)];
  state.used.push(s.id);
  p.tokens -= 3;
  p.cards.push({ id: s.id, a: s.a, t: s.t, y: s.y });
  const t = state.turn;
  if (p.id === cur().id && t.step === 'listen' && t.slot != null){ t.slot = null; }
  state.flash = { pid: p.id, id: s.id };
  if (net.role === 'host') sendAll({ type: 'toast', msg: `${p.name} kupuje kartę: ${s.t} – ${s.a} (${s.y})` });
  modal(`<h2>${esc(p.name)} kupuje kartę</h2>
    <div class="card new" style="width:180px;min-height:170px;margin:16px 0"><span class="y">${s.y}</span><span class="t">${esc(s.t)}</span><span class="a">${esc(s.a)}</span></div>
    <p class="muted">−3 żetony. Karta leży już we właściwym miejscu osi czasu.${p.id === cur().id && t.step === 'listen' ? ' Wybierz ponownie miejsce dla odtwarzanego utworu.' : ' Tura toczy się dalej.'}${p.cards.length >= state.target ? ` <b style="color:var(--green)">${esc(p.name)} ma już ${p.cards.length} kart – wygrywa po zakończeniu tej tury!</b>` : ''}</p>
    <div class="actions"><button class="btn g" data-a="close">Gramy dalej</button></div>`);
  save(); render();
}
function nextTurn(){
  const w = state.players.find(p => p.cards.length >= state.target);
  if (w){ state.phase = 'win'; state.winner = w.id; setSrc(null); save(); render(); confetti(); return; }
  state.cur = (state.cur + 1) % state.players.length;
  if (state.cur === 0) state.round++;
  newTurn();
}

/* ---------- render gry ---------- */
const deckLeft = () => state.deckLeft ?? poolFor(state.cats).filter(s => !state.used.includes(s.id)).length;
function timeline(p, o = {}){
  const cs = sorted(p), ghosts = o.ghosts || [], dis = o.disabled || new Set();
  const lbl = i => i === 0 ? `przed ${cs[0]?.y ?? ''}` : i === cs.length ? `po ${cs[i - 1].y}` : `między ${cs[i - 1].y} a ${cs[i].y}`;
  let h = '';
  for (let i = 0; i <= cs.length; i++){
    const gs = ghosts.filter(g => g.slot === i);
    if (o.slots && !gs.length) h += `<button class="slot" data-slot="${i}" ${dis.has(i) ? 'disabled' : ''} aria-label="Umieść ${lbl(i)}">+</button>`;
    gs.forEach(g => { h += `<div class="card ghost ${g.cls || ''}" data-slot="${i}">${g.icon || '?'}<small>${esc(g.label)}</small></div>`; });
    if (i < cs.length){
      const c = cs[i], isNew = state.flash && state.flash.pid === p.id && state.flash.id === c.id;
      h += `<div class="card ${isNew ? 'new' : ''}" ${isNew ? 'id="newcard"' : ''}><span class="y">${c.y}</span><span class="t">${esc(c.t)}</span><span class="a">${esc(c.a)}</span></div>`;
    }
  }
  return `<div class="tl ${o.slots ? '' : 'locked'}" ${o.id ? `id="${o.id}"` : ''}>${h}</div>`;
}
function scoreboard(){
  return `<aside class="score" aria-label="Punktacja">
    ${state.players.map((p, i) => `
    <div class="pl ${i === state.cur && state.phase === 'game' ? 'act' : ''}" data-a="peek" data-pid="${p.id}" role="button" tabindex="0" aria-label="Pokaż oś czasu: ${esc(p.name)}">
      <div class="nm"><span>${esc(p.name)}${net.role === 'client' && p.id === net.me ? ' <small class="you">(Ty)</small>' : ''}${net.role === 'host' && net.conns.some(c => c.pid === p.id && c.open) ? ' <small class="you" title="Połączony telefon">📱</small>' : ''}</span><em>${DIFFS[p.diff]}</em></div>
      <div class="bar"><i style="width:${Math.min(100, p.cards.length / state.target * 100)}%"></i></div>
      <div class="st"><span>${p.cards.length} / ${state.target} kart</span>${coins(p.tokens)}</div>
      ${state.phase === 'game' && p.tokens >= 3 && can(p.id) ? `<button class="btn sm buyany" data-a="buyany" data-pid="${p.id}" ${canBuy(p) ? '' : 'disabled title="Aktywny gracz może kupić kartę przed zatwierdzeniem lub po odkryciu"'}>Kup kartę · 3 żetony</button>` : ''}
    </div>`).join('')}
    <div class="muted" style="font-size:14px">Runda ${state.round} · ${deckLeft()} utworów w talii${state.silent ? ' · tryb bez dźwięku' : ''}</div>
  </aside>`;
}
function playerBox(t){
  const s = t.song, rev = t.step === 'reveal';
  const dragOk = !rev && ((t.step === 'listen' && can(cur().id)) || (t.step === 'challenge' && ((t.chActive && can(t.chActive)) || !!net.hitting)));
  let inner;
  if (t.step === 'loading') inner = `<div class="info"><div class="q">♪</div><small>Szukam utworu…</small></div>`;
  else if (rev) inner = `${s.art ? `<img src="${esc(s.art)}" alt="">` : ''}<div class="info"><div class="yr">${s.y}</div><h3>${esc(s.t)}</h3><div>${esc(s.a)}</div></div>`;
  else if (state.silent) inner = `<div class="info"><div class="q">?</div><h3>${esc(s.t)}</h3><div>${esc(s.a)}</div><small>Tryb bez dźwięku – zgadnij rok</small></div>`;
  else inner = `<div class="info"><div class="q">?</div><div class="eq"><i></i><i></i><i></i><i></i><i></i></div><small>${dragOk ? 'Przeciągnij mnie na oś czasu' : 'Słuchaj…'}</small></div>`;
  const ctr = s && s.preview ? `
    <div class="controls">
      <button class="pbtn" id="pp" data-a="pp" aria-label="Odtwórz">${ICON.play}</button>
      <button class="pbtn s" data-a="replay" aria-label="Odtwórz od początku">${ICON.replay}</button>
      <label class="vol"><span aria-hidden="true">${ICON.vol}</span><input type="range" id="vol" min="0" max="1" step="0.05" value="${audio.volume}" aria-label="Głośność"></label>
      <div class="prog" id="prog"><i></i></div>
    </div>` : '';
  const note = net.role === 'client' && !rev && t.step !== 'loading' && !(s && s.preview) ? '<p class="muted" style="font-size:14px;margin:10px 0 0">Muzyka gra na ekranie gospodarza.</p>' : '';
  return `<div><div class="mystery ${dragOk ? 'drag' : ''} ${rev ? 'revealed' : ''}" id="mystery">${inner}</div>${ctr}${note}</div>`;
}
function renderGame(){
  const t = state.turn, p = cur();
  $('#topr').innerHTML = roomBadge() + `<button class="btn sm ghost" data-a="rules">Zasady</button><button class="btn sm ghost" data-a="${net.role === 'client' ? 'leave' : 'menu'}">${net.role === 'client' ? 'Wyjdź' : 'Menu'}</button>`;
  let main = '';
  const mine = can(p.id);
  const head = `<div class="turnh"><div><div class="muted">Tura gracza</div><h1 class="who">${esc(p.name)}</h1></div><div class="row"><span class="badge">${DIFFS[p.diff]}: ${DIFF_INFO[p.diff]}</span>${coins(p.tokens)}</div></div>`;
  if (t.step === 'error'){
    const msg = t.err === 'network'
      ? 'Nie udało się połączyć z iTunes (brak internetu, blokada sieci lub limit zapytań). Spróbuj ponownie za chwilę albo graj w trybie bez dźwięku – wtedy widzicie tytuł i wykonawcę, a zgadujecie rok.'
      : t.err === 'empty' ? 'W talii skończyły się utwory z wybranych kategorii.' : 'Nie znalazłem dostępnych fragmentów dla kilkunastu kolejnych utworów.';
    main = net.role === 'client' ? `${head}<div class="panel warn"><h2>Problem z muzyką</h2><p>Gospodarz gry ma kłopot z pobraniem utworu. Za chwilę gra ruszy dalej.</p></div>` : `${head}<div class="panel warn"><h2>Problem z muzyką</h2><p>${msg}</p><div class="actions">
      ${t.err !== 'empty' ? '<button class="btn g" data-a="retry">Spróbuj ponownie</button>' : ''}
      ${t.err !== 'empty' && !state.silent ? '<button class="btn" data-a="silent">Graj bez dźwięku</button>' : ''}
      ${t.err === 'empty' ? '<button class="btn p" data-a="endnow">Zakończ grę</button>' : ''}</div></div>`;
  } else {
    let side = '';
    if (t.step === 'loading') side = `<h2>Losuję utwór…</h2><p class="hint">Szukam dostępnego fragmentu w iTunes.</p>`;
    if (t.step === 'listen' && !mine){
      side = `<h2>${esc(p.name)} układa kartę</h2><p class="hint">${net.role === 'client' ? 'Gracz odpowiada na swoim telefonie. Gdy zatwierdzi, możesz nacisnąć HITSTER!' : 'Czekamy na odpowiedź z telefonu gracza.'}</p>`;
    } else if (t.step === 'listen'){
      const needTA = p.diff !== 'o';
      side = `<h2>Gdzie pasuje ten utwór?</h2>
        <p class="hint">Kliknij „+” na swojej osi czasu albo przeciągnij kartę z pytajnikiem.</p>
        ${state.silent ? '' : `<div class="guess">
          <div><label for="gT">Tytuł ${needTA ? '' : '(opcjonalnie – za żeton)'}</label><input type="text" id="gT" data-g="gT" value="${esc(t.gT)}" autocomplete="off"></div>
          <div><label for="gA">Wykonawca ${needTA ? '' : '(opcjonalnie – za żeton)'}</label><input type="text" id="gA" data-g="gA" value="${esc(t.gA)}" autocomplete="off"></div>
        </div>`}
        ${p.diff === 'e' ? `<div class="guess"><div><label for="gY">Dokładny rok wydania</label><input type="number" id="gY" data-g="gY" inputmode="numeric" min="1900" max="2030" value="${esc(t.gY)}"></div></div>` : ''}
        <div class="actions">
          <button class="btn g xl" data-a="confirm" ${t.slot == null ? 'disabled' : ''}>Zatwierdź</button>
          <button class="btn" data-a="skip" ${p.tokens < 1 ? 'disabled' : ''}>Pomiń utwór · 1 żeton</button>
        </div>`;
    }
    if (t.step === 'challenge'){
      const others = state.players.filter(x => x.id !== p.id);
      const chooser = net.hitting ? pById(net.hitting) : t.chActive && pById(t.chActive);
      const pend = secret() ? pending().map(k => pById(k)).filter(Boolean) : [];
      const hidCh = secret() ? t.ch.filter(c => !can(c.pid)).map(c => pById(c.pid).name) : [];
      side = `<h2>Czy ktoś przechwytuje?</h2>
        <p class="hint">${esc(p.name)} zatwierdził(a) odpowiedź. Każdy z pozostałych graczy może za 1 żeton nacisnąć HITSTER i wskazać ${secret() && !pickShown() ? 'miejsce, w którym jego zdaniem powinna leżeć karta. Wybór gracza z tury i innych przechwytujących zobaczycie po odkryciu karty' : `inne miejsce${secret() ? '. Miejsca wskazane przez innych przechwytujących są ukryte do odkrycia karty' : ''}`}.</p>
        ${hidCh.length ? `<p class="hint"><b style="color:var(--gold)">HITSTER dali:</b> ${hidCh.map(esc).join(', ')}</p>` : ''}
        ${pend.length ? `<p class="hint">${pend.map(x => esc(x.name)).join(', ')} wybiera miejsce…</p>` : ''}
        ${chooser ? (can(chooser.id) ? `<div class="chal"><b>${esc(chooser.name)}</b>: wskaż inne miejsce na osi czasu gracza ${esc(p.name)}. <button class="btn sm ghost" data-a="chcancel">Anuluj</button></div>` : `<div class="chal"><b>${esc(chooser.name)}</b> wskazuje miejsce na osi czasu…</div>`) : `
        <div class="hitters">${others.filter(o => can(o.id)).map(o => {
          const did = t.ch.some(c => c.pid === o.id) || (net.role === 'host' && t.pend && pending().includes(o.id));
          return `<button class="btn hit" data-a="hit" data-pid="${o.id}" ${o.tokens < 1 || did ? 'disabled' : ''}>HITSTER! ${esc(o.name)} ${did ? '✓' : `(${o.tokens})`}</button>`;
        }).join('')}</div>`}
        ${mine ? `<div class="actions"><button class="btn p xl" data-a="reveal" ${chooser || pend.length ? 'disabled' : ''}>Odkryj kartę</button></div>` : ''}`;
    }
    if (t.step === 'reveal'){
      const r = t.res, s = t.song;
      const win = r.winner && pById(r.winner);
      const list = [];
      if (r.bought) list.push(`${esc(p.name)} kupuje kartę za 3 żetony.`);
      else {
        list.push(`Miejsce na osi czasu: ${r.placeOk ? '<b style="color:var(--green)">dobrze</b>' : '<b style="color:var(--red)">źle</b>'}`);
        const mark = (ok, acc) => ok ? 'dobrze' : acc ? '<b style="color:var(--green)">uznane przez graczy</b>' : 'źle';
        if (!state.silent && (p.diff !== 'o' || t.gT || t.gA)) list.push(`Tytuł: ${mark(r.titleOk, r.titleAcc)}${t.gT ? ` („${esc(t.gT)}”)` : ' (brak)'} · Wykonawca: ${mark(r.artistOk, r.artistAcc)}${t.gA ? ` („${esc(t.gA)}”)` : ' (brak)'}`);
        if (p.diff === 'e') list.push(`Rok: ${r.yearOk ? 'dobrze' : 'źle'}${t.gY ? ` (podano ${esc(t.gY)})` : ''}`);
        if (r.bonus) list.push(`<b style="color:var(--gold)">+1 żeton</b> za tytuł i wykonawcę!`);
        r.chRes.forEach(c => list.push(`HITSTER ${esc(pById(c.pid).name)}: ${c.ok ? 'trafione miejsce' : 'pudło'} (żeton zużyty)`));
      }
      const last = state.players.find(x => x.cards.length >= state.target);
      side = `<h2>${win ? `${esc(win.name)} zdobywa kartę!` : 'Karta odpada'}</h2>
        <div class="result ${win ? 'ok' : 'bad'}"><b>${esc(s.t)}</b> – ${esc(s.a)} (${s.y})${net.role !== 'client' && !r.bought ? ` <button class="linkbtn" data-ed="fix" data-id="${esc(s.id)}">zły rok? popraw</button>` : ''}<ul>${list.map(x => `<li>${x}</li>`).join('')}</ul></div>
        ${!r.bought && !state.silent && ((t.gT && !r.titleOk) || (t.gA && !r.artistOk)) ? `<div class="accept"><p class="hint" style="margin:0 0 8px">Odpowiedź była prawie dobra? Gracze mogą ją uznać – karta i żeton zostaną przyznane od nowa.</p><div class="row">
          ${t.gT && !r.titleOk ? `<button class="btn sm ${r.titleAcc ? '' : 'p'}" data-a="accept" data-v="titleAcc">${r.titleAcc ? 'Cofnij uznanie tytułu' : 'Uznajemy tytuł'}</button>` : ''}
          ${t.gA && !r.artistOk ? `<button class="btn sm ${r.artistAcc ? '' : 'p'}" data-a="accept" data-v="artistAcc">${r.artistAcc ? 'Cofnij uznanie wykonawcy' : 'Uznajemy wykonawcę'}</button>` : ''}
        </div></div>` : ''}
        ${mine ? `<div class="actions"><button class="btn g xl" data-a="next">${last ? 'Ogłoś zwycięzcę' : 'Następna tura'}</button></div>` : `<p class="hint">Czekamy, aż ${esc(p.name)} przejdzie do następnej tury.</p>`}`;
    }
    const ghosts = [];
    if (t.slot != null && (seen(p.id) || (t.step === 'challenge' && pickShown()))) ghosts.push({ slot: t.slot, label: p.name, cls: t.step === 'reveal' ? '' : '', icon: t.step === 'reveal' ? (t.res.placeOk ? '✓' : '✗') : '?' });
    t.ch.filter(c => c.slot >= 0 && seen(c.pid)).forEach(c => ghosts.push({ slot: c.slot, label: pById(c.pid).name, cls: 'ch', icon: t.step === 'reveal' ? (t.res.chRes.find(x => x.pid === c.pid)?.ok ? '✓' : '✗') : '!' }));
    if (t.step === 'reveal' && t.res.bought) ghosts.length = 0;
    const slots = (t.step === 'listen' && mine) || (t.step === 'challenge' && ((!!t.chActive && can(t.chActive)) || !!net.hitting));
    const dis = new Set(t.step === 'challenge' ? (secret() ? (pickShown() ? [t.slot] : []) : [t.slot, ...t.ch.map(c => c.slot)]) : []);
    // po odkryciu pokazujemy oś gracza aktywnego bez kart-duchów, jeśli karta już na niej leży
    const showGhosts = !(t.step === 'reveal' && t.res.winner === p.id);
    main = `${head}<div class="stage">${playerBox(t)}<div>${side}</div></div>
      <h3 style="margin:6px 0 8px">Oś czasu: ${esc(p.name)}</h3>
      ${timeline(p, { slots, ghosts: showGhosts ? ghosts : [], disabled: dis, id: 'tl-main' })}
      <div class="others">${state.players.filter(x => x.id !== p.id).map(x => `<details ${(state.flash && state.flash.pid === x.id) || (net.role === 'client' && x.id === net.me) ? 'open' : ''} id="d-${x.id}"><summary>Oś czasu: ${esc(x.name)} · ${x.cards.length} kart</summary>${timeline(x)}</details>`).join('')}</div>`;
  }
  app.innerHTML = `<div class="game"><section>${main}</section>${scoreboard()}</div>`;
  playUI();
}
function renderWin(){
  const w = pById(state.winner);
  $('#topr').innerHTML = roomBadge();
  const ranking = state.players.slice().sort((a, b) => b.cards.length - a.cards.length || b.tokens - a.tokens);
  app.innerHTML = `<section class="win">
    <div class="muted">Zwycięzca</div>
    <h1 class="who">${esc(w.name)}</h1>
    <p class="muted">${w.cards.length} kart na osi czasu po ${state.round} rundach</p>
    ${timeline(w)}
    <table><thead><tr><th>Miejsce</th><th>Gracz</th><th>Karty</th><th>Żetony</th></tr></thead><tbody>
    ${ranking.map((p, i) => `<tr><td>${i + 1}.</td><td>${esc(p.name)}</td><td>${p.cards.length}</td><td>${p.tokens}</td></tr>`).join('')}
    </tbody></table>
    ${net.role === 'client' ? '<div class="row" style="justify-content:center"><button class="btn xl" data-a="leave">Wyjdź z pokoju</button></div>' : '<div class="row" style="justify-content:center"><button class="btn g xl" data-a="again">Zagraj ponownie</button><button class="btn xl" data-a="newsetup">Nowa konfiguracja</button></div>'}
  </section>`;
}
function render(){
  const ae = document.activeElement;
  const keep = ae && ae.id && /^(gT|gA|gY|joincode|pn\d+)$/.test(ae.id) ? { id: ae.id, v: ae.value, s: ae.selectionStart, e: ae.selectionEnd } : null;
  if (ed.open && net.role !== 'client') renderEditor();
  else if (net.role === 'client' && (!state || !net.me)) renderJoin();
  else if (!state || state.phase === 'setup') renderSetup();
  else if (state.phase === 'win') renderWin();
  else if (state.phase === 'lobby') renderLobby();
  else renderGame();
  if (keep){ const el = document.getElementById(keep.id); if (el){ el.value = keep.v; el.focus(); try { el.setSelectionRange(keep.s, keep.e); } catch {} } }
  if (net.role === 'host') broadcast();
}

/* ---------- animacje ---------- */
function flyCard(){
  const target = $('#newcard'), from = $('#mystery');
  if (!target || !from || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const det = target.closest('details'); if (det) det.open = true;
  const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
  const f = document.createElement('div'); f.className = 'floater'; f.textContent = state.turn.song.y;
  document.body.appendChild(f);
  f.animate([
    { left: a.left + a.width / 2 + 'px', top: a.top + a.height / 2 + 'px', transform: 'translate(-50%,-50%) scale(1.2) rotate(-8deg)', opacity: 1 },
    { left: b.left + b.width / 2 + 'px', top: b.top + b.height / 2 + 'px', transform: 'translate(-50%,-50%) scale(.6) rotate(0)', opacity: .2 }
  ], { duration: 750, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => f.remove();
}
function confetti(){
  const cv = $('#confetti'), ctx = cv.getContext('2d');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dpr = devicePixelRatio || 1;
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.scale(dpr, dpr);
  const cols = ['#39ff88', '#a855f7', '#ff3cac', '#ffd23f', '#ffffff'];
  const ps = Array.from({ length: 220 }, () => ({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .6, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 4, r: Math.random() * 6.3, vr: (Math.random() - .5) * .3, w: 6 + Math.random() * 6, h: 8 + Math.random() * 10, c: cols[Math.floor(Math.random() * cols.length)] }));
  const end = performance.now() + 6000;
  (function frame(now){
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .03; p.r += p.vr; if (p.y > innerHeight + 20 && now < end - 1500){ p.y = -20; p.vy = 2 + Math.random() * 3; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r))); ctx.restore(); });
    if (now < end) requestAnimationFrame(frame); else ctx.clearRect(0, 0, innerWidth, innerHeight);
  })(performance.now());
}

/* ---------- przeciąganie karty (mysz + dotyk) ---------- */
let drag = null;
document.addEventListener('pointerdown', e => {
  const m = e.target.closest('#mystery.drag');
  if (!m || e.button > 0) return;
  e.preventDefault();
  const f = document.createElement('div'); f.className = 'floater'; f.textContent = '?';
  f.style.left = e.clientX + 'px'; f.style.top = e.clientY + 'px';
  document.body.appendChild(f);
  drag = { f, over: null };
});
document.addEventListener('pointermove', e => {
  if (!drag) return;
  drag.f.style.left = e.clientX + 'px'; drag.f.style.top = e.clientY + 'px';
  const el = document.elementFromPoint(e.clientX, e.clientY);
  const s = el && el.closest('#tl-main .slot:not(:disabled), #tl-main .ghost:not(.ch)');
  if (drag.over && drag.over !== s) drag.over.classList.remove('over');
  if (s) s.classList.add('over');
  drag.over = s;
});
const endDrag = e => {
  if (!drag) return;
  const d = drag; drag = null; d.f.remove();
  if (d.over && e.type === 'pointerup') act('choose', { slot: +d.over.dataset.slot });
};
document.addEventListener('pointerup', endDrag);
document.addEventListener('pointercancel', endDrag);

/* ---------- zdarzenia ---------- */
document.addEventListener('click', e => {
  const slot = e.target.closest('.slot[data-slot]');
  if (slot && !slot.disabled){ act('choose', { slot: +slot.dataset.slot }); return; }
  const b = e.target.closest('[data-a]'); if (!b) { if (e.target.id === 'modal') closeModal(); return; }
  const a = b.dataset.a, d = setupDraft;
  switch (a){
    case 'diff': d.players[+b.dataset.i].d = b.dataset.v; renderSetup(); break;
    case 'delp': d.players.splice(+b.dataset.i, 1); renderSetup(); break;
    case 'addp': if (d.players.length < 10){ d.players.push({ n: `Gracz ${d.players.length + 1}`, d: 'o' }); renderSetup(); $(`#pn${d.players.length - 1}`)?.select(); } break;
    case 'target': d.target = +b.dataset.v; renderSetup(); break;
    case 'strict': d.strict = b.dataset.v === '1'; renderSetup(); break;
    case 'accept': act('accept', { v: b.dataset.v }); break;
    case 'multi': d.multi = b.dataset.v === '1'; renderSetup(); break;
    case 'showpick': d.showPick = b.dataset.v === '1'; renderSetup(); break;
    case 'phaudio': d.phoneAudio = b.dataset.v === 'turn' ? 'turn' : b.dataset.v === '1'; renderSetup(); break;
    case 'invite': inviteModal(); break;
    case 'begin': if (state && state.phase === 'lobby' && net.role !== 'client'){ state.phase = 'game'; closeModal(); newTurn(); } break;
    case 'copylink': navigator.clipboard.writeText(roomLink()).then(() => toast('Skopiowano link'), () => {}); break;
    case 'claim': unlockAudio(); if (net.mq) net.mq.pub(topicHost(net.room), { type: 'claim', pid: b.dataset.pid, from: net.cid }); break;
    case 'leave': leaveRoom(); break;
    case 'cat': {
      const v = b.dataset.v;
      if (v === 'all') d.cats = ['all'];
      else { d.cats = d.cats.filter(c => c !== 'all'); d.cats = d.cats.includes(v) ? d.cats.filter(c => c !== v) : [...d.cats, v]; if (!d.cats.length) d.cats = ['all']; }
      renderSetup(); break;
    }
    case 'start': startGame(); break;
    case 'resume': {
      state = store.get(KEY); if (!state) return render();
      resumeState(); break;
    }
    case 'drop': store.del(KEY); renderSetup(); break;
    case 'rules': modal(RULES); break;
    case 'close': closeModal(); break;
    case 'menu': audio.pause(); save(); netStop(); state = null; setupDraft = JSON.parse(JSON.stringify(prefs)); render(); toast('Gra zapisana – możesz ją wznowić'); break;
    case 'pp': audio.paused ? playAudio() : audio.pause(); break;
    case 'replay': audio.currentTime = 0; playAudio(); break;
    case 'confirm': act('confirm', { g: guessesFromForm() }); break;
    case 'skip': act('skip'); break;
    case 'buyany': act('buyany', { pid: b.dataset.pid }); break;
    case 'hit':
      if (net.role === 'client' && state.multi){ net.hitting = b.dataset.pid; act('hitting', { on: true }); render(); }
      else act('hit', { pid: b.dataset.pid });
      break;
    case 'chcancel':
      if (net.hitting){ net.hitting = null; act('hitting', { on: false }); render(); }
      else act('chcancel');
      break;
    case 'reveal': act('reveal'); break;
    case 'next': act('next'); break;
    case 'retry': loadSong(); break;
    case 'silent': state.silent = true; toast('Tryb bez dźwięku: tytuł i wykonawca są widoczne, zgadujecie rok'); loadSong(); break;
    case 'endnow': { const best = state.players.slice().sort((x, y) => y.cards.length - x.cards.length)[0]; state.phase = 'win'; state.winner = best.id; save(); render(); confetti(); break; }
    case 'peek': { const det = $('#d-' + b.dataset.pid); if (det){ det.open = true; det.scrollIntoView({ behavior: 'smooth', block: 'center' }); } else $('#tl-main')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); break; }
    case 'again': { store.del(KEY); setupDraft = { players: state.players.map(p => ({ n: p.name, d: p.diff })), target: state.target, cats: state.cats, strict: state.strict !== false, multi: !!state.multi, phoneAudio: state.phoneAudio || false, showPick: state.showPick !== false }; startGame(); break; }
    case 'newsetup': store.del(KEY); netStop(); state = null; setupDraft = JSON.parse(JSON.stringify(prefs)); render(); break;
  }
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.pi != null){ setupDraft.players[+el.dataset.pi].n = el.value; }
  else if (el.dataset.g && state && state.turn){
    if (net.role === 'client'){ const f = el.dataset.g, v = el.value; clearTimeout(guessT[f]); guessT[f] = setTimeout(() => act('guess', { f, v }), 250); }
    else { state.turn[el.dataset.g] = el.value; save(); }
  }
  else if (el.id === 'vol'){ audio.volume = +el.value; prefs.vol = audio.volume; savePrefs(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#modal').hidden) closeModal();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pl[data-a=peek]')){ e.preventDefault(); e.target.click(); }
  if (e.key === 'Enter' && e.target.dataset && e.target.dataset.g && state?.turn?.step === 'listen' && state.turn.slot != null) act('confirm', { g: guessesFromForm() });
});
$('#logo').addEventListener('click', () => {
  if (net.role === 'client'){ leaveRoom(); return; }
  if (state && state.phase === 'game'){ audio.pause(); save(); toast('Gra zapisana – możesz ją wznowić'); }
  netStop();
  if (state && state.phase === 'win') store.del(KEY);
  state = null; setupDraft = JSON.parse(JSON.stringify(prefs)); render();
});

function resumeState(){
  // zapisana gra mogła powstać przed poprawką roku w bazie – karty bierzemy z aktualnej bazy
  const byId = new Map(SONGS.map(x => [x.id, x]));
  (state.players || []).forEach(p => p.cards.forEach(c => { const x = byId.get(c.id); if (x){ c.y = x.y; c.a = x.a; c.t = x.t; } }));
  const ts = state.turn && state.turn.song, tx = ts && byId.get(ts.id);
  if (tx) ts.y = tx.y;
  if (state.phase === 'lobby'){ hostStart(state.room || newCode()); render(); return; }
  if (state.multi && state.room && state.phase === 'game') hostStart(state.room);
  if (state.phase === 'win'){ render(); return; }
  const t = state.turn;
  if (!t || !t.song || t.step === 'loading' || t.step === 'error'){ if (!t) state.turn = {}; newTurnKeep(); return; }
  setSrc(t.song.preview || null);
  render();
  if (t.step === 'reveal') state.flash = null;
}
function newTurnKeep(){
  state.turn = { step: 'loading', song: null, slot: null, gT: '', gA: '', gY: '', ch: [], chActive: null, res: null };
  loadSong();
}

document.addEventListener('error', e => { if (e.target && e.target.tagName === 'IMG') e.target.remove(); }, true);

/* ---------- gra na wielu urządzeniach ---------- */
// Gospodarz prowadzi grę i odtwarza muzykę. Telefony graczy wysyłają ruchy, a gospodarz odsyła stan gry
// (bez tytułu, wykonawcy i roku utworu przed odkryciem karty). Wiadomości idą przez darmowy publiczny
// serwer MQTT (WebSocket), więc działa w każdej sieci – urządzenia nie muszą łączyć się bezpośrednio.
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const guessT = {}; let bcastQ = false;
const newCode = () => Array.from({ length: 4 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
const cleanCode = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), b => (b % 36).toString(36)).join('');
const BROKERS = (() => {
  const q = new URLSearchParams(location.search).get('mqtt');
  return q ? [q] : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
})();
const topicHost = room => `hitsterpl/v2/${room}/h`;
const topicDev = (room, id) => `hitsterpl/v2/${room}/d/${id}`;

// Minimalny klient MQTT 3.1.1 po WebSocket (QoS 0)
class Mq {
  constructor(url, onMsg, onClose){ this.url = url; this.onMsg = onMsg; this.onClose = onClose; this.buf = new Uint8Array(0); this.pid = 1; this.alive = false; }
  static str(s){ const b = new TextEncoder().encode(s); return [b.length >> 8, b.length & 255, ...b]; }
  static pkt(type, body){
    const len = []; let n = body.length;
    do { let d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; len.push(d); } while (n > 0);
    const out = new Uint8Array(1 + len.length + body.length); out[0] = type; out.set(len, 1); out.set(body, 1 + len.length); return out;
  }
  connect(){
    return new Promise((res, rej) => {
      let done = false;
      const fail = e => { if (!done){ done = true; rej(e); } try { this.ws && this.ws.close(); } catch {} };
      const to = setTimeout(() => fail(new Error('timeout')), 7000);
      let ws;
      try { ws = this.ws = new WebSocket(this.url, ['mqtt']); } catch (e){ clearTimeout(to); fail(e); return; }
      ws.binaryType = 'arraybuffer';
      ws.onopen = () => ws.send(Mq.pkt(0x10, [...Mq.str('MQTT'), 4, 2, 0, 30, ...Mq.str('hpl' + rid())]));
      ws.onerror = () => { clearTimeout(to); fail(new Error('ws')); };
      ws.onclose = () => { clearTimeout(to); clearInterval(this.ping); const was = this.alive; this.alive = false; if (!done){ done = true; rej(new Error('closed')); } else if (was) this.onClose && this.onClose(); };
      ws.onmessage = e => {
        const a = new Uint8Array(e.data), b = new Uint8Array(this.buf.length + a.length); b.set(this.buf); b.set(a, this.buf.length); this.buf = b;
        for (;;){
          if (this.buf.length < 2) break;
          let len = 0, mul = 1, i = 1, d;
          do { if (i >= this.buf.length) return; d = this.buf[i++]; len += (d & 127) * mul; mul *= 128; } while (d & 128);
          if (this.buf.length < i + len) break;
          const type = this.buf[0], body = this.buf.slice(i, i + len); this.buf = this.buf.slice(i + len);
          if ((type & 0xf0) === 0x20){
            clearTimeout(to);
            if (body[1] === 0){ done = true; this.alive = true; this.ping = setInterval(() => { try { ws.send(Mq.pkt(0xc0, [])); } catch {} }, 20000); res(this); }
            else fail(new Error('refused'));
          } else if ((type & 0xf0) === 0x30){
            const tl = (body[0] << 8) | body[1], topic = new TextDecoder().decode(body.slice(2, 2 + tl));
            const off = 2 + tl + (((type >> 1) & 3) ? 2 : 0);
            let m; try { m = JSON.parse(new TextDecoder().decode(body.slice(off))); } catch { m = null; }
            if (m) try { this.onMsg(topic, m); } catch (err){ console.error(err); }
          }
        }
      };
    });
  }
  sub(topic){ const id = this.pid++ & 0xffff || 1; this.ws.send(Mq.pkt(0x82, [id >> 8, id & 255, ...Mq.str(topic), 0])); }
  pub(topic, obj){
    if (!this.alive) return false;
    const t = Mq.str(topic), p = new TextEncoder().encode(JSON.stringify(obj));
    const body = new Uint8Array(t.length + p.length); body.set(t); body.set(p, t.length);
    try { this.ws.send(Mq.pkt(0x30, body)); return true; } catch { return false; }
  }
  close(){ this.alive = false; this.onClose = null; try { this.ws.send(Mq.pkt(0xe0, [])); } catch {} try { this.ws.close(); } catch {} clearInterval(this.ping); }
}
async function mqConnect(onMsg, onClose, start = 0){
  for (let k = 0; k < BROKERS.length; k++){
    const i = (start + k) % BROKERS.length;
    const m = new Mq(BROKERS[i], onMsg, onClose);
    try { await m.connect(); m.idx = i; return m; } catch {}
  }
  return null;
}
function roomLink(){
  const u = new URL(location.href); u.search = ''; u.hash = '';
  const q = new URLSearchParams(location.search).get('mqtt');
  u.searchParams.set('room', net.room); if (q) u.searchParams.set('mqtt', q);
  return u.toString();
}
function guessesFromForm(){
  const v = id => ($('#' + id) || {}).value;
  return { gT: v('gT') ?? state.turn.gT, gA: v('gA') ?? state.turn.gA, gY: v('gY') ?? state.turn.gY };
}
// Każdy ruch gracza przechodzi przez act(): lokalnie wykonuje się od razu, na telefonie trafia do gospodarza.
function act(a, o = {}){
  if (net.role === 'client'){
    if (a === 'choose' && net.hitting) net.hitting = null;
    if (net.mq && net.status === 'ok') net.mq.pub(topicHost(net.room), Object.assign({}, o, { type: 'act', a, from: net.cid }));
    else toast('Brak połączenia z gospodarzem – łączę ponownie…');
    return;
  }
  doAct(a, o, null);
}
// actor = id gracza z telefonu albo null (ekran gospodarza / jedno urządzenie może wszystko)
function doAct(a, o, actor){
  if (!state || state.phase !== 'game' || !state.turn) return;
  const t = state.turn, p = cur();
  const is = pid => actor == null || actor === pid;
  switch (a){
    case 'choose':
      if (t.step === 'listen' && is(p.id)) choose(+o.slot);
      else if (t.step === 'challenge' && t.chActive && is(t.chActive)) choose(+o.slot);
      else if (t.step === 'challenge' && actor && state.multi) challengeDirect(actor, +o.slot);
      break;
    case 'hitting':
      if (t.step === 'challenge' && actor && actor !== p.id){ t.pend = t.pend || {}; if (o.on) t.pend[actor] = Date.now(); else delete t.pend[actor]; render(); if (o.on) setTimeout(render, 21000); }
      break;
    case 'guess':
      if (t.step === 'listen' && is(p.id) && ['gT', 'gA', 'gY'].includes(o.f)){ t[o.f] = String(o.v ?? '').slice(0, 120); save(); }
      break;
    case 'confirm':
      if (t.step !== 'listen' || !is(p.id)) break;
      if (o.g) ['gT', 'gA', 'gY'].forEach(k => { if (o.g[k] != null) t[k] = String(o.g[k]).slice(0, 120); });
      confirmAnswer();
      break;
    case 'skip': if (t.step === 'listen' && is(p.id)) skipSong(); break;
    case 'hit': {
      const x = pById(o.pid);
      if (t.step === 'challenge' && !t.chActive && x && x.id !== p.id && is(x.id) && x.tokens > 0 && !t.ch.some(c => c.pid === x.id)){ t.chActive = x.id; render(); }
      break;
    }
    case 'chcancel': if (t.step === 'challenge' && t.chActive && is(t.chActive)){ t.chActive = null; render(); } break;
    case 'reveal': if (t.step === 'challenge' && !t.chActive && !pending().length && is(p.id)) reveal(); break;
    case 'next': if (t.step === 'reveal' && is(p.id)) nextTurn(); break;
    case 'buyany': if (is(o.pid)) buyAny(o.pid); break;
    case 'accept': if (t.step === 'reveal' && (o.v === 'titleAcc' || o.v === 'artistAcc' || o.v === 'both' || o.v)) acceptAnswer(o.v); break;
  }
}

const pending = () => { const t = state.turn; return t && t.pend ? Object.keys(t.pend).filter(k => Date.now() - t.pend[k] < 20000 && !t.ch.some(c => c.pid === k)) : []; };
function challengeDirect(pid, slot){
  const t = state.turn, x = pById(pid), cards = sorted(cur());
  if (!x || x.id === cur().id || (slot === t.slot && pickShown()) || x.tokens < 1 || t.ch.some(c => c.pid === x.id) || !(slot >= 0 && slot <= cards.length)) return;
  x.tokens--;
  t.ch.push({ pid: x.id, slot });
  if (t.pend) delete t.pend[x.id];
  say(`${x.name}: HITSTER! (−1 żeton)`);
  save(); render();
}
// --- gospodarz
async function hostStart(code){
  netStop(true);
  net.role = 'host'; net.room = code; net.status = 'connecting';
  if (state) state.room = code;
  const gen = net.gen = (net.gen || 0) + 1;
  const mq = await mqConnect((topic, m) => hostMsg(m), () => { if (net.gen === gen){ net.status = 'connecting'; render(); net.retryT = setTimeout(() => { if (net.gen === gen) hostStart(code); }, 2000); } });
  if (net.gen !== gen){ if (mq) mq.close(); return; }
  if (!mq){
    net.status = 'offline'; render();
    net.retryT = setTimeout(() => { if (net.gen === gen) hostStart(code); }, 5000);
    return;
  }
  net.mq = mq;
  mq.sub(topicHost(code));
  net.status = 'ok'; save(); render();
  // telefony, które były połączone przed odświeżeniem, dostaną znak, żeby się zgłosić ponownie
  clearInterval(net.beat);
  net.beat = setInterval(() => {
    const now = Date.now();
    net.conns.filter(c => c.open && now - c.last > 16000).forEach(c => dropConn(c));
  }, 4000);
}
function dropConn(c){
  c.open = false;
  net.conns = net.conns.filter(x => x !== c);
  if (c.pid && state){ const p = pById(c.pid); if (p && state.phase === 'game') toast(`${p.name}: telefon rozłączony`); }
  render();
}
function hostMsg(m){
  if (!m || typeof m !== 'object' || !state || net.role !== 'host' || typeof m.from !== 'string') return;
  const from = m.from.slice(0, 32);
  let c = net.conns.find(x => x.id === from);
  if (!c){
    if (m.type !== 'join') { if (net.mq) net.mq.pub(topicDev(net.room, from), { type: 'rejoin' }); return; }
    c = { id: from, open: true, pid: null, token: null, last: Date.now(), send(x){ net.mq && net.mq.pub(topicDev(net.room, this.id), x); } };
    net.conns.push(c);
  }
  c.last = Date.now();
  const hello = () => c.send({ type: 'hello', room: net.room, players: state.players.map(p => ({ id: p.id, name: p.name, diff: p.diff, taken: net.conns.some(x => x !== c && x.open && x.pid === p.id) })) });
  if (m.type === 'ping'){ c.send({ type: 'pong' }); return; }
  if (m.type === 'leave'){ dropConn(c); return; }
  if (m.type === 'join'){
    c.token = String(m.token || '').slice(0, 64);
    const known = state.devices && state.devices[c.token];
    // ten sam telefon mógł mieć starsze połączenie – zamykamy je
    net.conns.filter(x => x !== c && x.token === c.token).forEach(x => { x.open = false; });
    net.conns = net.conns.filter(x => x.open);
    if (known && pById(known) && !net.conns.some(x => x !== c && x.open && x.pid === known)) assign(c, known);
    else hello();
  } else if (m.type === 'claim'){
    const p = pById(m.pid);
    if (!p){ hello(); return; }
    if (net.conns.some(x => x !== c && x.open && x.pid === p.id)){ c.send({ type: 'err', msg: `${p.name} gra już na innym telefonie` }); hello(); return; }
    assign(c, p.id);
    say(`${p.name} dołącza z telefonu`);
  } else if (m.type === 'act' && c.pid){
    doAct(String(m.a), m, c.pid);
  }
}
function assign(c, pid){
  c.pid = pid;
  state.devices = state.devices || {};
  for (const k in state.devices) if (state.devices[k] === pid) delete state.devices[k];
  if (c.token) state.devices[c.token] = pid;
  c.send({ type: 'assigned', pid });
  save(); render();
}
function snapshot(pid){
  const s = JSON.parse(JSON.stringify(state));
  delete s.devices; delete s.used;
  s.deckLeft = deckLeft();
  s.online = net.conns.filter(c => c.open && c.pid).map(c => c.pid);
  const t = s.turn;
  if (t && t.song){
    const so = t.song;
    if (t.step === 'reveal') t.song = { id: so.id, a: so.a, t: so.t, y: so.y, art: so.art };
    else t.song = state.silent ? { id: 'x', a: so.a, t: so.t } : { id: 'x' };
    if (so.preview && (state.phoneAudio === true || (state.phoneAudio === 'turn' && pid === cur().id))) t.song.preview = so.preview;
  }
  if (t && t.step !== 'reveal' && s.multi){
    if (pid !== cur().id){ if (t.step !== 'challenge' || !pickShown()) t.slot = null; t.gT = t.gA = t.gY = ''; }
    t.ch = t.ch.map(c => c.pid === pid ? c : { pid: c.pid, slot: -1 });
  }
  return s;
}
function broadcast(){
  if (net.role !== 'host' || bcastQ) return;
  bcastQ = true;
  queueMicrotask(() => {
    bcastQ = false;
    if (net.role !== 'host' || !state) return;
    net.conns.forEach(c => { if (c.open && c.pid) try { c.send({ type: 'state', s: snapshot(c.pid) }); } catch {} });
  });
}
function sendAll(m){ net.conns.forEach(c => { if (c.open && c.pid) try { c.send(m); } catch {} }); }
function netStop(keepRole){
  clearTimeout(net.retryT); clearInterval(net.beat); clearInterval(net.pingT);
  if (net.role === 'host' && !keepRole) sendAll({ type: 'bye' });
  if (net.role === 'client' && net.mq) net.mq.pub(topicHost(net.room), { type: 'leave', from: net.cid });
  net.gen = (net.gen || 0) + 1;
  const mq = net.mq; net.mq = null;
  if (mq) setTimeout(() => mq.close(), keepRole ? 0 : 300);
  net.conns = [];
  if (!keepRole){ net.role = 'local'; net.me = null; net.room = null; net.lobby = null; net.status = ''; }
}
function roomBadge(){
  if (net.role === 'local' || !net.room) return '';
  const n = net.role === 'host' ? net.conns.filter(c => c.open && c.pid).length : null;
  const st = { ok: '', connecting: ' · łączenie…', offline: ' · brak sieci', error: ' · błąd' }[net.status] || '';
  return `<button class="btn sm room ${net.status === 'ok' ? 'on' : ''}" data-a="invite" title="Zaproś graczy"><b>${esc(net.room)}</b>${n != null ? ` · 📱 ${n}` : ''}${st}</button>`;
}
function qrSvg(link){ try { const q = window.qrcode(0, 'M'); q.addData(link); q.make(); return q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); } catch { return ''; } }
function renderLobby(){
  $('#topr').innerHTML = roomBadge() + `<button class="btn sm ghost" data-a="rules">Zasady</button><button class="btn sm ghost" data-a="${net.role === 'client' ? 'leave' : 'menu'}">${net.role === 'client' ? 'Wyjdź' : 'Wróć'}</button>`;
  const online = net.role === 'host' ? net.conns.filter(c => c.open && c.pid).map(c => c.pid) : (state.online || []);
  const list = state.players.map(p => {
    const on = online.includes(p.id);
    return `<li class="${on ? 'on' : ''}"><b>${esc(p.name)}</b>${net.role === 'client' && p.id === net.me ? ' <small class="you">(Ty)</small>' : ''}<span>${on ? '📱 dołączył' : net.role === 'host' ? 'czeka – albo zagra na tym ekranie' : 'jeszcze nie dołączył'}</span></li>`;
  }).join('');
  if (net.role === 'client'){
    app.innerHTML = `<section class="panel lobby"><h1>Poczekalnia</h1><p class="muted">Pokój <b class="roomcode">${esc(net.room)}</b></p><ul class="lobbyl">${list}</ul><p class="hint">Czekamy, aż gospodarz rozpocznie grę. Muzyka zagra na jego urządzeniu.</p></section>`;
    return;
  }
  const link = roomLink(), qr = qrSvg(link);
  const ready = net.status === 'ok';
  app.innerHTML = `<section class="panel lobby">
    <h1>Poczekalnia</h1>
    ${ready ? `<p>Na telefonie zeskanuj kod QR albo otwórz grę i wpisz kod w polu „Dołącz do gry”.</p>
    <div class="lobbyg"><div>${qr ? `<div class="qr">${qr}</div>` : ''}</div><div><div class="bigcode">${esc(net.room)}</div><p class="muted" style="word-break:break-all;font-size:13px">${esc(link)}</p>${navigator.clipboard ? '<button class="btn sm" data-a="copylink">Kopiuj link</button>' : ''}</div></div>`
    : `<p>${net.status === 'offline' ? 'Brak połączenia z serwerem gry – sprawdź internet. Próbuję ponownie…' : 'Tworzę pokój…'}</p><div class="spin" aria-hidden="true"></div>`}
    <h2>Gracze</h2><ul class="lobbyl">${list}</ul>
    <div class="actions"><button class="btn g xl" data-a="begin">Zaczynamy!</button></div>
    <p class="hint">Pierwsza piosenka zagra dopiero po kliknięciu „Zaczynamy!”. Gracz bez telefonu może grać na tym ekranie.</p>
  </section>`;
}
function inviteModal(){
  if (!net.room) return;
  const link = roomLink();
  const qr = qrSvg(link);
  const pl = state ? state.players.map(p => `<li>${esc(p.name)} ${net.role === 'host' ? (net.conns.some(c => c.open && c.pid === p.id) ? '<span style="color:var(--green)">📱 połączony</span>' : '<span class="muted">– gra na tym ekranie lub jeszcze nie dołączył</span>') : ''}</li>`).join('') : '';
  modal(`<h2>Pokój ${esc(net.room)}</h2>
    <p>Na telefonie zeskanuj kod QR albo otwórz grę i wpisz kod <b class="roomcode">${esc(net.room)}</b> w polu „Dołącz do gry”.</p>
    ${qr ? `<div class="qr">${qr}</div>` : ''}
    <p class="muted" style="word-break:break-all;font-size:13px">${esc(link)}</p>
    ${pl ? `<ul class="plist">${pl}</ul>` : ''}
    <p class="muted" style="font-size:14px">Muzyka gra na tym urządzeniu. Gracz bez telefonu może grać tutaj. Telefony mogą być w dowolnej sieci – Wi-Fi albo dane komórkowe.</p>
    <div class="actions">${navigator.clipboard ? '<button class="btn" data-a="copylink">Kopiuj link</button>' : ''}<button class="btn g" data-a="close">Gotowe</button></div>`);
}

// --- telefon gracza
function joinRoom(code, quiet){
  code = cleanCode(code);
  if (code.length !== 4){ toast('Kod pokoju ma 4 znaki'); return; }
  audio.pause();
  netStop();
  net.role = 'client'; net.room = code; net.status = 'connecting'; net.everConnected = false; net.missed = 0; net.cid = rid();
  store.set(JOIN, { code, at: Date.now() });
  state = null; closeModal();
  history.replaceState(null, '', roomLink());
  render();
  clientConnect(quiet);
}
async function clientConnect(){
  if (net.role !== 'client') return;
  clearTimeout(net.retryT); clearInterval(net.pingT);
  const gen = net.gen = (net.gen || 0) + 1;
  if (net.mq){ net.mq.close(); net.mq = null; }
  net.cid = net.cid || rid();
  const retry = () => { if (net.gen !== gen || net.role !== 'client') return; net.gen++; if (net.mq){ net.mq.close(); net.mq = null; } net.status = 'connecting'; render(); clearTimeout(net.retryT); net.retryT = setTimeout(clientConnect, 2500); };
  net.status = 'connecting';
  // próbujemy kolejnych serwerów, aż któryś doprowadzi do gospodarza
  for (let k = 0; k < BROKERS.length; k++){
    const i = ((net.bi || 0) + k) % BROKERS.length;
    const mq = new Mq(BROKERS[i], (topic, m) => { if (net.gen === gen){ net.lastHost = Date.now(); clientMsg(m); } }, () => retry());
    try { await mq.connect(); } catch { continue; }
    if (net.gen !== gen){ mq.close(); return; }
    net.mq = mq;
    mq.sub(topicDev(net.room, net.cid));
    net.lastHost = 0;
    const t0 = Date.now();
    const join = () => mq.pub(topicHost(net.room), { type: 'join', from: net.cid, token: deviceToken });
    setTimeout(join, 300);
    const ok = await new Promise(r => { const iv = setInterval(() => { if (net.gen !== gen){ clearInterval(iv); r(false); } else if (net.lastHost){ clearInterval(iv); r(true); } else if (Date.now() - t0 > 6000){ clearInterval(iv); r(false); } else if ((Date.now() - t0) % 2000 < 250) join(); }, 250); });
    if (net.gen !== gen) return;
    if (ok){
      net.bi = i; net.status = 'ok'; net.everConnected = true; render();
      net.pingT = setInterval(() => {
        if (net.gen !== gen){ clearInterval(net.pingT); return; }
        mq.pub(topicHost(net.room), { type: 'ping', from: net.cid });
        if (Date.now() - net.lastHost > 15000) retry();
      }, 4000);
      return;
    }
    mq.close(); net.mq = null;
  }
  if (net.gen !== gen) return;
  if (!net.everConnected){
    toast(`Nie znaleziono pokoju ${net.room}. Sprawdź kod i czy gospodarz ma otwartą grę (u gospodarza kod u góry ma być zielony).`);
    net.missed = (net.missed || 0) + 1;
    if (net.missed >= 2){ leaveRoom(true); return; }
  }
  retry();
}
function clientMsg(m){
  if (!m || typeof m !== 'object') return;
  if (m.type === 'hello'){ net.lobby = m.players; if (!net.me) render(); }
  else if (m.type === 'assigned'){ net.me = m.pid; net.lobby = null; }
  else if (m.type === 'state'){
    const prev = state; state = m.s;
    const pv = state.phase === 'game' && state.turn && state.turn.song && state.turn.song.preview;
    if (pv){ if (audio.src !== pv){ setSrc(pv); playAudio(); } }
    else if (audio.getAttribute('src')) setSrc(null);
    if (!state.turn || state.turn.step !== 'challenge' || state.turn.ch.some(c => c.pid === net.me)) net.hitting = null;
    render();
    if (prev && prev.turn && state.turn && prev.turn.step !== 'reveal' && state.turn.step === 'reveal' && state.flash) flyCard();
    if (state.phase === 'win' && prev && prev.phase !== 'win') confetti();
  }
  else if (m.type === 'toast') toast(m.msg);
  else if (m.type === 'err') toast(m.msg);
  else if (m.type === 'rejoin'){ if (net.mq) net.mq.pub(topicHost(net.room), { type: 'join', from: net.cid, token: deviceToken }); }
  else if (m.type === 'bye'){ toast('Gospodarz zakończył grę'); leaveRoom(true); }
}
function leaveRoom(silent){
  if (net.role === 'client' && !silent && !confirm('Wyjść z pokoju? Możesz wrócić, wpisując ten sam kod.')) return;
  store.del(JOIN); setSrc(null);
  netStop();
  state = null;
  history.replaceState(null, '', location.pathname + (new URLSearchParams(location.search).get('mqtt') ? '?mqtt=' + encodeURIComponent(new URLSearchParams(location.search).get('mqtt')) : ''));
  render();
}
function renderJoin(){
  $('#topr').innerHTML = roomBadge();
  let body;
  if (net.status !== 'ok' && !net.lobby) body = `<h2>Łączenie z pokojem ${esc(net.room)}…</h2><p class="muted">Jeśli to trwa długo, sprawdź, czy gospodarz ma otwartą grę i czy oba urządzenia mają internet. Gospodarz musi mieć otwartą grę, a kod pokoju u góry jego ekranu musi świecić na zielono.</p><div class="spin" aria-hidden="true"></div>`;
  else if (!net.lobby) body = `<h2>Połączono</h2><p class="muted">Czekam na gospodarza…</p>`;
  else body = `<h2>Kim jesteś?</h2><p class="muted">Wybierz swojego gracza w pokoju ${esc(net.room)}.</p>
    <div class="whoami">${net.lobby.map(p => `<button class="btn xl" data-a="claim" data-pid="${esc(p.id)}" ${p.taken ? 'disabled' : ''}>${esc(p.name)}<small>${DIFFS[p.diff] || ''}${p.taken ? ' · zajęty' : ''}</small></button>`).join('')}</div>`;
  app.innerHTML = `<section class="panel joinwait">${body}<div class="actions"><button class="btn" data-a="leave">Anuluj</button></div></section>`;
}

/* ---------- edytor bazy utworów ---------- */
// Zmiany trzymamy w localStorage jako nakładkę na songs.js: poprawione, usunięte i dodane utwory.
const TAGS = [['l', 'Polski'], ['p', 'Pop'], ['r', 'Rock'], ['h', 'Hip-hop/rap'], ['f', 'Filmowa'], ['d', 'Disco polo']];
const ed = { open: false, q: '', only: '', limit: 60 };
const maxYear = () => new Date().getFullYear() + 1;
function edSave(){ store.set(EDK, edits); rebuildSongs(); }
function edForm(s){
  const isNew = !s;
  s = s || { id: '', a: '', t: '', y: '', tags: '' };
  const o = ORIG_BY_ID.get(s.id), changed = !!edits.mod[s.id];
  modal(`<h2>${isNew ? 'Dodaj utwór' : 'Edytuj utwór'}</h2>
    <form id="edform" data-id="${esc(s.id)}" class="edform">
      <label>Wykonawca<input type="text" id="ed-a" value="${esc(s.a)}" required maxlength="120" autocomplete="off"></label>
      <label>Tytuł<input type="text" id="ed-t" value="${esc(s.t)}" required maxlength="160" autocomplete="off"></label>
      <label>Rok pierwszego wydania<input type="number" id="ed-y" value="${esc(s.y)}" required min="1900" max="${maxYear()}" inputmode="numeric"></label>
      <div class="edtags">${TAGS.map(([k, n]) => `<label class="chk"><input type="checkbox" data-tag="${k}" ${s.tags.includes(k) ? 'checked' : ''}> ${n}</label>`).join('')}</div>
      ${changed && o ? `<p class="muted" style="font-size:14px;margin:0">Oryginał w bazie: ${esc(o.a)} – ${esc(o.t)} (${o.y})</p>` : ''}
      <p class="muted" style="font-size:13px;margin:0">Rok to rok pierwszego wydania nagrania, a nie reedycji czy remasteru.</p>
      <div class="actions">
        <button class="btn g" type="submit">Zapisz</button>
        ${!isNew ? '<button class="btn" type="button" data-ed="del">Usuń z gry</button>' : ''}
        ${changed ? '<button class="btn" type="button" data-ed="restore">Przywróć oryginał</button>' : ''}
        <button class="btn ghost" type="button" data-a="close">Anuluj</button>
      </div>
    </form>`);
  $('#ed-' + (isNew ? 'a' : 'y')).focus();
}
function edSubmit(form){
  const id = form.dataset.id;
  const a = $('#ed-a').value.replace(/[|`]/g, '').trim(), t = $('#ed-t').value.replace(/[|`]/g, '').trim(), y = parseInt($('#ed-y').value, 10);
  const tags = [...form.querySelectorAll('[data-tag]')].filter(x => x.checked).map(x => x.dataset.tag).join('');
  if (!a || !t){ toast('Wpisz wykonawcę i tytuł'); return; }
  if (!(y >= 1900 && y <= maxYear())){ toast(`Rok musi być między 1900 a ${maxYear()}`); return; }
  const dup = SONGS.find(x => x.id !== id && base(x.a) === base(a) && base(x.t) === base(t));
  if (dup){ toast(`Ten utwór już jest w bazie (${dup.y})`); return; }
  if (!id){
    edits.add.push({ id: 'u-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), a, t, y, tags });
  } else if (id.startsWith('u-')){
    const x = edits.add.find(x => x.id === id); Object.assign(x, { a, t, y, tags });
  } else {
    const o = ORIG_BY_ID.get(id);
    if (o && o.a === a && o.t === t && o.y === y && o.tags === tags) delete edits.mod[id];
    else edits.mod[id] = { a, t, y, tags };
  }
  if (id && (cache[id])){ delete cache[id]; store.set(CACHE, cache); }
  edSave(); syncCards(id);
  closeModal(); toast(id ? 'Zapisano zmiany' : 'Dodano utwór'); render();
}
// karty już leżące na osiach czasu też dostają poprawiony rok/tytuł
function syncCards(id){
  if (!state || !state.players || net.role === 'client') return;
  const x = SONGS.find(s => s.id === id); if (!x) return;
  state.players.forEach(p => p.cards.forEach(c => { if (c.id === id){ c.a = x.a; c.t = x.t; c.y = x.y; } }));
  const ts = state.turn && state.turn.song;
  if (ts && ts.id === id){ ts.a = x.a; ts.t = x.t; ts.y = x.y; }
  save();
}
function rebuildSongs(){
  const list = [];
  ORIG.forEach(o => {
    if (edits.del.includes(o.id)) return;
    const m = edits.mod[o.id];
    list.push(m ? mkSong(m.a, m.t, m.y, m.tags, o.id) : o);
  });
  edits.add.forEach(x => list.push(mkSong(x.a, x.t, x.y, x.tags, x.id)));
  SONGS.length = 0; SONGS.push(...list);
}
function songsJs(){
  return '/* Baza utworów: "Wykonawca|Tytuł|Rok pierwszego wydania|tagi"\n   Tagi: l = polski, p = pop, r = rock, h = hip-hop/rap, f = muzyka filmowa, d = disco polo */\nwindow.SONGS_RAW = `\n' +
    SONGS.map(s => `${s.a}|${s.t}|${s.y}|${s.tags}`).join('\n') + '\n`;\n';
}
function download(name, text, type){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
const nEdits = () => Object.keys(edits.mod).length + edits.del.length + edits.add.length;
function renderEditor(){
  $('#topr').innerHTML = `<button class="btn sm ghost" data-ed="back">Wróć</button>`;
  const q = base(ed.q.trim());
  let list = SONGS;
  if (ed.only === 'mod') list = list.filter(s => edits.mod[s.id] || s.id.startsWith('u-'));
  if (q) list = list.filter(s => base(`${s.a} ${s.t} ${s.y}`).includes(q));
  list = list.slice().sort((x, y) => x.a.localeCompare(y.a, 'pl') || x.y - y.y);
  const shown = list.slice(0, ed.limit);
  const deleted = ed.only === 'mod' ? edits.del.map(id => ORIG_BY_ID.get(id)).filter(Boolean) : [];
  const row = s => `<li><button class="edrow" data-ed="edit" data-id="${esc(s.id)}"><b class="yr">${s.y}</b><span><b>${esc(s.t)}</b><small>${esc(s.a)}</small></span><span class="tg">${TAGS.filter(([k]) => s.tags.includes(k)).map(([, n]) => n).join(' · ')}${s.id.startsWith('u-') ? ' <em>dodany</em>' : edits.mod[s.id] ? ' <em>zmieniony</em>' : ''}</span></button></li>`;
  app.innerHTML = `<section class="panel editor">
    <div class="edhead"><div><h1>Baza utworów</h1><p class="muted">${SONGS.length} utworów${nEdits() ? ` · ${nEdits()} twoich zmian` : ''}. Kliknij utwór, żeby poprawić rok, tytuł, wykonawcę albo kategorie.</p></div>
      <button class="btn g" data-ed="add">+ Dodaj utwór</button></div>
    <div class="row edtools">
      <input type="search" id="edq" placeholder="Szukaj: wykonawca, tytuł albo rok" value="${esc(ed.q)}" autocomplete="off" aria-label="Szukaj utworu">
      <div class="seg"><button data-ed="only" data-v="" class="${ed.only ? '' : 'on'}">Wszystkie</button><button data-ed="only" data-v="mod" class="${ed.only ? 'on' : ''}">Moje zmiany</button></div>
    </div>
    <ul class="edlist">${shown.map(row).join('') || '<li class="muted" style="padding:12px">Nic nie znaleziono.</li>'}</ul>
    ${list.length > shown.length ? `<div class="actions"><button class="btn" data-ed="more">Pokaż więcej (${list.length - shown.length})</button></div>` : ''}
    ${deleted.length ? `<h3>Usunięte z gry</h3><ul class="edlist">${deleted.map(s => `<li><button class="edrow" data-ed="undel" data-id="${esc(s.id)}"><b class="yr">${s.y}</b><span><b>${esc(s.t)}</b><small>${esc(s.a)}</small></span><span class="tg">przywróć</span></button></li>`).join('')}</ul>` : ''}
    <details class="edmore"><summary>Zapisywanie i przenoszenie zmian</summary>
      <p class="muted">Zmiany są zapisane w tej przeglądarce i działają w każdej grze prowadzonej z tego urządzenia, także w grze na kilku telefonach. Możesz je przenieść na inne urządzenie albo wgrać całą bazę na GitHub, żeby zmiany miał każdy.</p>
      <div class="row">
        <button class="btn sm" data-ed="exp">Pobierz moje zmiany</button>
        <label class="btn sm">Wczytaj zmiany z pliku<input type="file" id="edimp" accept=".json,application/json" hidden></label>
        <button class="btn sm" data-ed="js">Pobierz całą bazę (songs.js)</button>
        ${nEdits() ? '<button class="btn sm ghost" data-ed="reset">Cofnij wszystkie zmiany</button>' : ''}
      </div>
    </details>
  </section>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ed]'); if (!b) return;
  const v = b.dataset.ed, id = b.dataset.id;
  if (v === 'open'){ ed.open = true; ed.limit = 60; render(); scrollTo(0, 0); }
  else if (v === 'back'){ ed.open = false; render(); }
  else if (v === 'add') edForm(null);
  else if (v === 'edit') edForm(SONGS.find(s => s.id === id));
  else if (v === 'fix'){ const s = SONGS.find(x => x.id === id); if (s) edForm(s); }
  else if (v === 'more'){ ed.limit += 100; render(); }
  else if (v === 'only'){ ed.only = b.dataset.v; ed.limit = 60; render(); }
  else if (v === 'del'){
    const fid = $('#edform').dataset.id, s = SONGS.find(x => x.id === fid);
    if (!confirm(`Usunąć z gry: ${s.a} – ${s.t}?`)) return;
    if (fid.startsWith('u-')) edits.add = edits.add.filter(x => x.id !== fid);
    else { delete edits.mod[fid]; edits.del.push(fid); }
    edSave(); closeModal(); toast('Utwór nie będzie losowany'); render();
  }
  else if (v === 'restore'){ const fid = $('#edform').dataset.id; delete edits.mod[fid]; delete cache[fid]; store.set(CACHE, cache); edSave(); syncCards(fid); closeModal(); toast('Przywrócono oryginał'); render(); }
  else if (v === 'undel'){ edits.del = edits.del.filter(x => x !== id); edSave(); toast('Utwór wrócił do gry'); render(); }
  else if (v === 'exp') download('hitster-pl-zmiany.json', JSON.stringify(edits, null, 1), 'application/json');
  else if (v === 'js') download('songs.js', songsJs(), 'text/javascript');
  else if (v === 'reset'){ if (!confirm('Cofnąć wszystkie twoje zmiany w bazie?')) return; edits = { mod: {}, del: [], add: [] }; edSave(); toast('Przywrócono oryginalną bazę'); render(); }
});
document.addEventListener('submit', e => { if (e.target.id === 'edform'){ e.preventDefault(); edSubmit(e.target); } });
document.addEventListener('input', e => {
  if (e.target.id === 'edq'){ ed.q = e.target.value; ed.limit = 60; const pos = e.target.selectionStart; renderEditor(); const el = $('#edq'); el.focus(); try { el.setSelectionRange(pos, pos); } catch {} }
});
document.addEventListener('change', e => {
  if (e.target.id !== 'edimp' || !e.target.files[0]) return;
  e.target.files[0].text().then(txt => {
    const d = JSON.parse(txt);
    if (!d || typeof d.mod !== 'object' || !Array.isArray(d.del) || !Array.isArray(d.add)) throw 0;
    Object.assign(edits.mod, d.mod);
    d.del.forEach(x => { if (!edits.del.includes(x)) edits.del.push(x); });
    d.add.forEach(x => { if (x && x.id && !edits.add.some(y => y.id === x.id)) edits.add.push(x); });
    edSave(); toast('Wczytano zmiany'); render();
  }).catch(() => toast('To nie jest plik ze zmianami bazy'));
});

/* ---------- start ---------- */
rebuildSongs();
function boot(data){
  const q = new URLSearchParams(location.search).get('room');
  const j = store.get(JOIN);
  if (q){ joinRoom(q); return; }
  if (j && j.code && Date.now() - j.at < 6 * 3600e3){ joinRoom(j.code); return; }
  if (data && data.players && data.phase){ state = data; resumeState(); }
  else render();
}
document.addEventListener('submit', e => { if (e.target.id === 'joinform'){ e.preventDefault(); joinRoom($('#joincode').value); } });
window.HitsterPL = { audio, matchTitle, matchArtist, pickTrack, titleForms, artistForms, SONGS, get state(){ return state; } };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
}
