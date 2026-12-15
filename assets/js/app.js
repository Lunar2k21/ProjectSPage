/* =====================================================================
   Project Simracing — logika strony głównej
   Bez bibliotek zewnętrznych. Wszystkie treści bierze z config.js.
   ===================================================================== */
(function () {
'use strict';

var PS   = window.PS;
var CFG  = PS.cfg;
var $    = PS.$;
var $$   = PS.$$;
var esc  = PS.esc;
var txt  = PS.txt;
var t    = PS.t;
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Teksty tylko dla strony głównej — reszta siedzi w core.js. */
PS.addStrings({
  pl: {
    'hero.brandline': 'Project Simracing — polska liga simracingowa',
    'hero.scroll': 'Runda, odnośniki i wyniki',
    'next.kicker': 'Najbliższa runda', 'next.in': 'Start za',
    'next.soon': 'Termin wkrótce', 'next.live': 'Trwa teraz',
    'next.left': 'Do końca', 'next.after': 'Następna runda', 'next.afterIn': 'za',
    'next.ics': 'Dodaj do kalendarza',
    'hub.title': 'Gdzie toczy się liga',
    'hub.sub': 'Wszystkie odnośniki w jednym miejscu',
    'pod.title': 'Podium ostatniej rundy',
    'pod.live': 'Na żywo z arkusza',
    'pod.more': 'Pełne wyniki →',
    'pod.demo': 'Dane demonstracyjne — podpięcie arkusza Google w kolejnym kroku.',
    'pod.waiting': 'Wyniki pojawią się tu po pierwszej rundzie',
    'pod.error': 'Nie udało się pobrać wyników z arkusza — zajrzyj na podstronę wyników.',
    'art.title': 'Najnowszy artykuł', 'art.more': 'Wszystkie artykuły →',
    'art.read': 'Czytaj',
    'media.title': 'Najnowsze materiały', 'media.more': 'Kanał YouTube →',
    'media.play': 'Odtwórz najnowsze filmy',
    'media.expand': 'Powiększ odtwarzacz', 'media.close': 'Zamknij odtwarzacz',
    'slides.pause': 'Wstrzymaj automatyczną zmianę',
    'slides.play': 'Wznów automatyczną zmianę',
    'slides.goto': 'Pokaż',
    'd': 'dni', 'd1': 'dzień',
  },
  en: {
    'hero.brandline': 'Project Simracing — Polish sim racing league',
    'hero.scroll': 'Round, links and results',
    'next.kicker': 'Next round', 'next.in': 'Starts in',
    'next.soon': 'Date to be announced', 'next.live': 'Running now',
    'next.left': 'Ends in', 'next.after': 'Next round', 'next.afterIn': 'in',
    'next.ics': 'Add to calendar',
    'hub.title': 'Where the league lives',
    'hub.sub': 'Every link in one place',
    'pod.title': 'Last round podium',
    'pod.live': 'Live from the sheet',
    'pod.more': 'Full results →',
    'pod.demo': 'Sample data — the Google Sheet connection comes next.',
    'pod.waiting': 'Results will show up here after the first round',
    'pod.error': 'Could not load results from the spreadsheet — try the results page.',
    'art.title': 'Latest article', 'art.more': 'All articles →',
    'art.read': 'Read',
    'media.title': 'Latest media', 'media.more': 'YouTube channel →',
    'media.play': 'Play the latest videos',
    'media.expand': 'Expand player', 'media.close': 'Close player',
    'slides.pause': 'Pause automatic rotation',
    'slides.play': 'Resume automatic rotation',
    'slides.goto': 'Show',
    'd': 'days', 'd1': 'day'
  }
});

/* ------------------------------------------------------------------
   HERO — SLAJDY SEZONOWE
------------------------------------------------------------------ */
var slidesBox = $('.hero__slides');
var mediaBox  = $('.hero__media');
var dotsBox   = $('.dots');
var heroEl    = $('.hero');
var slides    = CFG.slides || [];
var current   = 0;
var timer     = null;
var paused    = reduceMotion;

/* Zdjęcia tła. Pierwsze jest już w HTML (wczytuje się najwcześniej),
   resztę dokładamy tutaj, żeby liczba slajdów zależała od konfiguracji. */
function buildMedia () {
  if (!mediaBox) return;
  $$('.hero__frame', mediaBox).forEach(function (fr, i) { if (i > 0) fr.remove(); });

  slides.forEach(function (s, i) {
    if (i === 0) return;
    var frame = document.createElement('div');
    frame.className = 'hero__frame';

    var im = document.createElement('img');
    im.className = 'hero__img';
    im.alt = '';
    im.loading = 'lazy';
    im.decoding = 'async';

    /* Tło kolejnych slajdów wisi w atrybutach i wczytuje się dopiero,
       gdy slajd ma się pokazać. Inaczej pierwsze wejście na stronę
       ściąga wszystkie zdjęcia naraz, choć widać tylko jedno. */
    if (s.type === 'video' && s.video) {
      im.setAttribute('data-src', 'https://i.ytimg.com/vi/' + s.video + '/maxresdefault.jpg');
      im.setAttribute('data-zapas', 'https://i.ytimg.com/vi/' + s.video + '/hqdefault.jpg');
    } else {
      im.setAttribute('data-src', 'assets/img/hero/' + s.image + '-1920.webp');
      im.setAttribute('data-srcset',
        'assets/img/hero/' + s.image + '-1280.webp 1280w, ' +
        'assets/img/hero/' + s.image + '-1920.webp 1920w, ' +
        'assets/img/hero/' + s.image + '-2560.webp 2560w');
      im.sizes = '100vw';
    }
    frame.appendChild(im);
    mediaBox.appendChild(frame);
  });
}

function renderSlides () {
  if (!slidesBox || !slides.length) return;

  slidesBox.innerHTML = slides.map(function (s, i) {
    var acts = (s.actions || []).map(function (a) {
      var ext = a.external ? ' target="_blank" rel="noopener"' : '';
      var cls = a.primary ? 'btn btn--primary' : 'btn btn--ghost';
      return '<a class="' + cls + '" href="' + esc(a.href) + '"' + ext +
             '><span class="btn__t">' + esc(txt(a.label)) + '</span></a>';
    }).join('');

    var kick = esc(txt(s.kicker));
    if (s.type === 'video') {
      kick = '<span class="slide__yt" aria-hidden="true">' +
             '<svg viewBox="0 0 24 24"><path d="M8 5l12 7-12 7z"/></svg></span>' + kick;
    }

    return '<article class="slide' + (i === current ? ' is-on' : '') + '" data-slide="' + i + '">' +
             '<p class="slide__kick mono">' + kick + '</p>' +
             '<h2 class="slide__title">' + txt(s.title) + '</h2>' +
             '<p class="slide__desc">' + esc(txt(s.desc)) + '</p>' +
             '<p class="slide__cta">' + acts + '</p>' +
           '</article>';
  }).join('');

  if (dotsBox) {
    dotsBox.style.setProperty('--slide-dur', (CFG.slideInterval || 8000) + 'ms');
    dotsBox.innerHTML = slides.map(function (s, i) {
      return '<button type="button" class="dot' + (i === current ? ' is-on' : '') + '"' +
             ' role="tab" aria-selected="' + (i === current) + '"' +
             ' aria-label="' + esc(t('slides.goto') + ' ' + txt(s.kicker)) + '"' +
             ' data-goto="' + i + '"><span><i></i></span></button>';
    }).join('');
    $$('[data-goto]', dotsBox).forEach(function (d) {
      d.addEventListener('click', function () {
        go(parseInt(d.getAttribute('data-goto'), 10));
      });
    });
  }
  syncState();
  armZoom();
  armProgress();
}

/* Wczytuje tło slajdu, jeżeli jeszcze go nie ma. */
function dociagnij (n) {
  var ramki = $$('.hero__frame', mediaBox);
  var fr = ramki[n];
  if (!fr) return;
  var im = fr.querySelector('img');
  if (!im || im.getAttribute('src')) return;

  var zrodlo = im.getAttribute('data-src');
  if (!zrodlo) return;
  var zapas = im.getAttribute('data-zapas');
  if (zapas) {
    im.addEventListener('error', function raz () {
      im.removeEventListener('error', raz);
      im.src = zapas;
    });
  }
  if (im.getAttribute('data-srcset')) im.srcset = im.getAttribute('data-srcset');
  im.src = zrodlo;
}

/* Widoczność ustawiamy tak, żeby ukryte slajdy nie łapały fokusu. */
function syncState () {
  dociagnij(current);
  dociagnij((current + 1) % Math.max(1, slides.length));   // następny w tle

  $$('.slide', slidesBox).forEach(function (el, n) {
    var on = n === current;
    el.classList.toggle('is-on', on);
    if (on) { el.removeAttribute('aria-hidden'); } else { el.setAttribute('aria-hidden', 'true'); }
    $$('a', el).forEach(function (a) { a.tabIndex = on ? 0 : -1; });
  });
  $$('.hero__frame', mediaBox).forEach(function (fr, n) { fr.classList.toggle('is-on', n === current); });
  $$('.dot', dotsBox).forEach(function (d, n) {
    d.classList.toggle('is-on', n === current);
    d.setAttribute('aria-selected', n === current ? 'true' : 'false');
  });
}

/* Pasek postępu JEST licznikiem czasu — jedna animacja steruje i
   wypełnieniem kropki, i momentem zmiany slajdu. Dzięki temu pauza
   zatrzymuje jedno i drugie w tym samym punkcie, a zdjęcie kursora
   wznawia odliczanie od miejsca, w którym stanęło. */
var progress = null;        // Animation z Web Animations API
var fallbackTimer = null;   // awaryjny licznik dla przeglądarek bez WAAPI
var held = false;           // kursor albo fokus na nagłówku

function clearProgress () {
  if (progress) { progress.onfinish = null; progress.cancel(); progress = null; }
  clearTimeout(fallbackTimer);
  fallbackTimer = null;
}

/* Najazd zdjęcia. Trwa dokładnie tyle, co jeden slajd, więc kończy się
   równo z przejściem — nie ma skoku na końcu. Zdjęcie schodzące dokręca
   swoją animację w tle przez czas przenikania, zamiast wracać do zera. */
function armZoom () {
  var fr = $('.hero__frame.is-on', mediaBox);
  if (!fr || typeof fr.animate !== 'function') return;

  if (fr._zoom) { fr._zoom.cancel(); fr._zoom = null; }

  var to  = CFG.slideZoom || 1;
  var pan = CFG.slidePan  || 0;
  var dur = CFG.slideInterval || 0;
  if (!dur || reduceMotion || (to <= 1 && !pan)) return;

  var from = 'scale(1) translate3d(' + pan + '%, ' + (pan * 0.6) + '%, 0)';
  var till = 'scale(' + to + ') translate3d(' + (-pan) + '%, ' + (-pan * 0.6) + '%, 0)';

  fr._zoom = fr.animate([{ transform: from }, { transform: till }],
    { duration: dur + 1500, easing: 'linear', fill: 'forwards' });   // +1,5 s = czas przenikania
  if (paused || held) fr._zoom.pause();
}

function eachZoom (fn) {
  $$('.hero__frame', mediaBox).forEach(function (fr) { if (fr._zoom) fn(fr._zoom); });
}

function armProgress () {
  clearProgress();
  var bar = $('.dot.is-on i', dotsBox);
  if (!bar) return;

  var dur = CFG.slideInterval || 0;
  if (!dur || slides.length < 2) { bar.style.width = '100%'; return; }

  if (typeof bar.animate !== 'function') {
    bar.style.width = '100%';
    if (!paused && !held) fallbackTimer = setTimeout(function () { go(current + 1); }, dur);
    return;
  }

  bar.style.width = '';
  progress = bar.animate([{ width: '0%' }, { width: '100%' }],
                         { duration: dur, easing: 'linear', fill: 'forwards' });
  progress.onfinish = function () { go(current + 1); };
  if (paused || held) progress.pause();
}

function go (i) {
  if (!slides.length) return;
  current = (i + slides.length) % slides.length;
  syncState();
  armZoom();
  armProgress();
}

var ppBtn = $('#playpause');

function setPaused (v) {
  paused = v;
  if (heroEl) heroEl.classList.toggle('is-paused', v);
  if (ppBtn) {
    ppBtn.classList.toggle('is-paused', v);
    ppBtn.setAttribute('aria-label', t(v ? 'slides.play' : 'slides.pause'));
  }
  /* Kliknięcie „wznów” jest wyraźną decyzją użytkownika, więc znosi też
     wstrzymanie wynikające z tego, że kursor stoi na nagłówku. */
  if (!v && held) { held = false; if (heroEl) heroEl.classList.remove('is-hold'); }

  eachZoom(function (a) { if (v) { a.pause(); } else { a.play(); } });

  if (progress) {
    if (v) { progress.pause(); } else { progress.play(); }
  } else if (!v) {
    armProgress();
  }
  if (v) { clearTimeout(fallbackTimer); fallbackTimer = null; }
}
if (ppBtn) { ppBtn.addEventListener('click', function () { setPaused(!paused); }); }

/* Wstrzymanie na czas najechania i fokusu — bez cofania paska. */
function hold () {
  held = true;
  if (heroEl) heroEl.classList.add('is-hold');
  eachZoom(function (a) { a.pause(); });
  if (progress) progress.pause();
  clearTimeout(fallbackTimer);
  fallbackTimer = null;
}

function unhold () {
  held = false;
  if (heroEl) heroEl.classList.remove('is-hold');
  if (paused) return;
  eachZoom(function (a) { a.play(); });
  if (progress) { progress.play(); } else { armProgress(); }
}

if (heroEl) {
  heroEl.addEventListener('mouseenter', hold);
  heroEl.addEventListener('mouseleave', unhold);
  heroEl.addEventListener('focusin',  hold);
  heroEl.addEventListener('focusout', unhold);
}
document.addEventListener('visibilitychange', function () {
  if (document.hidden) { hold(); } else { unhold(); }
});

/* ------------------------------------------------------------------
   NAJBLIŻSZA RUNDA + ODLICZANIE
   Terminy i plik .ics liczy core.js — tu tylko je pokazujemy.
------------------------------------------------------------------ */
function pad (n) { return (n < 10 ? '0' : '') + n; }

/* Każda seria ma swój wiersz: trwająca runda (z odliczaniem do końca
   i zapowiedzią kolejnej) albo najbliższa (z odliczaniem do startu).
   Dzięki temu dwie serie w tym samym czasie są widoczne obok siebie,
   a nie jedna zamiast drugiej. */
var serieNaPasku = [];

function renderNextRound () {
  var box = $('#nrLista');
  if (!box) return;

  /* Ogłoszenie zamiast rundy (np. przerwa świąteczna) — config.js,
     nextRoundOverride. Bez daty nie ma odliczania. */
  var ov = CFG.nextRoundOverride || {};
  if (txt(ov.name) && !ov.date) {
    serieNaPasku = [];
    box.innerHTML = '<div class="nr nr--ogloszenie" style="--kolor:var(--orange)"><div class="nr__co">' +
      '<p class="mono nr__kick"><span class="nr__stan">' + esc(txt(ov.kicker) || t('next.kicker')) + '</span></p>' +
      '<p class="nr__nazwa">' + esc(txt(ov.name)) + '</p>' +
      (txt(ov.note) ? '<p class="mono nr__potem">' + esc(txt(ov.note)) + '</p>' : '') +
      '</div></div>';
    return;
  }

  serieNaPasku = PS.stanSerii().filter(function (s) { return s.glowna; });

  if (!serieNaPasku.length) {
    box.innerHTML = '<div class="nr"><div class="nr__co"><p class="mono dim">' + esc(t('next.kicker')) +
                    '</p><p class="nr__nazwa">' + esc(t('next.soon')) + '</p></div></div>';
    return;
  }

  box.innerHTML = serieNaPasku.map(function (s, i) {
    var r = s.glowna;
    var trwa = r.live;
    var status = trwa ? t('next.live') : t('next.kicker');

    var potem = '';
    if (trwa && s.potem) {
      potem = '<p class="mono nr__potem">' + esc(t('next.after')) + ': ' + esc(s.potem.name) +
              (s.potem.start ? ' · <span data-za="' + i + '"></span>' : '') + '</p>';
    }

    var ics = r.start
      ? '<a class="btn btn--ghost btn--sm nr__ics" href="' + PS.icsUrl(r) + '" download="project-simracing.ics">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v3M17 3v3M3.5 9h17M4.5 5.5h15v15h-15z"/></svg>' +
        '<span class="btn__t">' + esc(t('next.ics')) + '</span></a>'
      : '';

    return '<div class="nr' + (trwa ? ' is-live' : '') + '" style="--kolor:' + PS.kolorSerii(s.seria) + '">' +
             '<div class="nr__co">' +
               '<p class="mono nr__kick"><span class="nr__stan">' + esc(status) + '</span>' +
                 (s.etykieta ? '<span class="nr__seria">' + esc(s.etykieta) + '</span>' : '') + '</p>' +
               '<p class="nr__nazwa">' + (r.n ? 'Runda ' + pad(r.n) + ' · ' : '') + esc(r.name) + '</p>' +
               potem +
             '</div>' +
             '<div class="nr__kiedy">' +
               '<p class="mono dim" data-etyk="' + i + '"></p>' +
               '<p class="nr__zegar" data-zegar="' + i + '" aria-live="off">—</p>' +
               '<p class="mono dim">' + esc(PS.dateRange(r.start, r.end) || '') + '</p>' +
             '</div>' +
             ics +
           '</div>';
  }).join('');

  tickCountdown();
}

function tickCountdown () {
  var teraz = Date.now();
  serieNaPasku.forEach(function (s, i) {
    var r = s.glowna;
    var zegar = $('[data-zegar="' + i + '"]');
    var etyk = $('[data-etyk="' + i + '"]');
    if (!zegar) return;

    if (!r.start) {
      etyk.textContent = '';
      zegar.textContent = t('next.soon');
      zegar.classList.add('is-soft');
    } else if (r.live && r.end) {
      etyk.textContent = t('next.left');
      zegar.textContent = PS.odliczanie(r.end.getTime() - teraz);
      zegar.classList.remove('is-soft');
    } else if (r.start.getTime() <= teraz) {
      etyk.textContent = '';
      zegar.textContent = t('next.live');
      zegar.classList.add('is-soft');
    } else {
      etyk.textContent = t('next.in');
      zegar.textContent = PS.odliczanie(r.start.getTime() - teraz);
      zegar.classList.remove('is-soft');
    }

    var za = $('[data-za="' + i + '"]');
    if (za && s.potem && s.potem.start) {
      var dni = Math.max(0, Math.ceil((s.potem.start.getTime() - teraz) / 86400000));
      za.textContent = t('next.afterIn') + ' ' + dni + ' ' + t(dni === 1 ? 'd1' : 'd');
    }

    /* Runda właśnie się skończyła albo zaczęła — przestawiamy pasek. */
    if ((r.live && r.end && r.end.getTime() <= teraz) ||
        (!r.live && r.start && r.start.getTime() <= teraz && r.end && r.end.getTime() > teraz)) {
      renderNextRound();
    }
  });
}

/* ------------------------------------------------------------------
   HUB ODNOŚNIKÓW
------------------------------------------------------------------ */
function renderHub () {
  var box = $('#hubCols');
  if (!box) return;

  box.innerHTML = (CFG.hub || []).map(function (col) {
    var rows = (col.links || []).map(function (l) {
      var label = esc(txt(l.label));
      var tag   = l.tag ? '<span class="pill">' + esc(txt(l.tag)) + '</span>' : '';
      if (l.soon || !l.href) {
        return '<span class="row row--off">' + label + '<span class="pill">' + esc(t('soon')) + '</span></span>';
      }
      return '<a class="row" href="' + esc(l.href) + '" target="_blank" rel="noopener">' +
             label + tag + '<span class="row__ar" aria-hidden="true">→</span></a>';
    }).join('');
    return '<div class="col"><h3 class="col__cat mono">' + esc(txt(col.title)) + '</h3>' + rows + '</div>';
  }).join('');
}

/* ------------------------------------------------------------------
   PODIUM
------------------------------------------------------------------ */
function renderPodium () {
  var box = $('#podium');
  if (!box) return;

  var rows   = podium.rows;
  var notice = $('#demoNotice');
  var live   = $('#liveTag');
  var runda  = $('#podRound');

  /* Zanim arkusz odpowie (albo gdy runda się nie odbyła) pokazujemy
     trzy puste kafelki — sekcja nie skacze po wczytaniu danych. */
  var empty = !rows.length;
  if (empty) rows = [{ pos: 1 }, { pos: 2 }, { pos: 3 }];

  if (runda) runda.textContent = podium.round || '';
  renderPodChamps();

  /* „Pełne wyniki →" prowadzi od razu do tej serii i tej rundy. */
  var wiecej = $('#podMore');
  if (wiecej) {
    wiecej.href = 'wyniki.html' + (podium.champ
      ? '?champ=' + encodeURIComponent(podium.champ) + (podium.round ? '&tab=' + encodeURIComponent(podium.round) : '')
      : '');
  }

  if (live) {
    var naZywo = podium.status === 'ok' && !podium.demo;
    live.hidden = !naZywo;
  }

  if (notice) {
    var msg = '';
    if (podium.status === 'error')      msg = t('pod.error');
    else if (podium.status === 'nosource' || podium.status === 'empty') msg = t('pod.waiting');
    else if (podium.demo)               msg = t('pod.demo');
    notice.hidden = !msg;
    notice.textContent = msg;
  }

  var order = [1, 0, 2];   // 2 – 1 – 3, jak na podium
  var html  = '';

  /* Zdjęcia dobieramy w kolejności miejsc (1, 2, 3) — model auta
     z arkusza, wariant po nazwisku, bez powtórek na jednym podium. */
  var zajete = [];
  var zdjecia = rows.map(function (r) {
    if (r.driver) return PS.dane.zdjecieAuta(r.driver, podium.champ, r.car, r.team, zajete);
    /* Dopóki dane jadą, kafelki są gładkie — nie ma sensu ściągać zdjęć,
       które za chwilę zastąpią auta zwycięzców. */
    return podium.status === 'loading' ? null : PS.photoFile('x' + r.pos, podium.champ, '', null);
  });

  order.forEach(function (idx) {
    var r = rows[idx];
    /* mniej niż trzy miejsca (np. jedno auto LMP2) — puste miejsce
       zostaje, więc zwycięzca stoi na środku, jak na podium */
    if (!r) { html += '<div class="pod pod--puste" aria-hidden="true"></div>'; return; }

    var media = PS.photoImg(zdjecia[idx]);
    var time  = PS.czasLadny(r.time) || (CFG.results || {}).emptyTime || '--:--.---';
    var carLbl = [r.car, r.team].filter(Boolean).map(esc).join(' · ');

    html += '<article class="pod pod--' + r.pos + (r.driver ? '' : ' pod--empty') + '">' +
              media +
              '<span class="pod__rank" aria-hidden="true">' + r.pos + '</span>' +
              '<div class="pod__body">' +
                (r.div ? '<span class="mono pod__div">' + esc(r.div) + '</span>' : '') +
                '<h3 class="pod__driver">' + esc(r.driver || '—') + '</h3>' +
                '<p class="pod__car">' + carLbl + '</p>' +
                '<p class="pod__time">' + esc(time) + '</p>' +
              '</div>' +
            '</article>';
  });

  box.innerHTML = html;
  PS.guardImages(box);

  /* Wjazd kafelków przy zmianie serii albo klasy (nie przy odświeżeniu). */
  var klucz = podium.status === 'loading' ? '' : kluczSlajdu(podium.champ, podium.klasa);
  if (klucz && klucz !== ostatnioPokazany) {
    if (ostatnioPokazany) PS.dane.wjazd(box.querySelectorAll('.pod:not(.pod--puste)'), runda);
    ostatnioPokazany = klucz;
  }
}

/* ------------------------------------------------------------------
   PODIUM — dane z arkusza
   Bierzemy ostatnią zakładkę, w której naprawdę są wyniki kierowców,
   i pokazujemy z niej trzy pierwsze miejsca. Ten sam kod czyta arkusz
   co podstrona wyników, więc obie strony nie mogą się rozjechać.
------------------------------------------------------------------ */
var podium = { rows: [], round: '', demo: false, status: 'idle', champ: '', klasa: '' };
var ostatnioPokazany = '';   // klucz slajdu z ostatniego rysowania — do animacji
var KLUCZ_PODIUM = 'ps-podium';
var podiumDane = {};        // pobrane już arkusze — przełączanie nie pyta drugi raz
var podiumZapytanie = 0;

/* Mistrzostwa, które mają skąd wziąć wyniki (arkusz albo dane przykładowe). */
function mistrzostwaZWynikami () {
  return (CFG.championships || []).filter(function (c) {
    return (c.source && c.source.url) || (c.demo && (CFG.demoSheets || {})[c.id]);
  });
}

/* Od której serii zacząć: ostatnio wybrana przez czytelnika, potem ta,
   której runda skończyła się najpóźniej, na końcu ta z config.js. */
function startowaSeria () {
  var ids = mistrzostwaZWynikami().map(function (c) { return c.id; });
  var zapis = '';
  try { zapis = localStorage.getItem(KLUCZ_PODIUM) || ''; } catch (e) {}
  if (zapis && ids.indexOf(zapis) > -1) return zapis;
  var ost = PS.ostatniaSeria(ids);
  if (ost) return ost;
  var dom = (CFG.results || {}).champ || 'wrc';
  return ids.indexOf(dom) > -1 ? dom : (ids[0] || dom);
}

/* ------------------------------------------------------------------
   PODIUM — SLAJDY
   Slajd = seria albo, gdy w ostatniej rundzie jechało kilka klas
   (LMU: LMGT3 + goście z LMP2), osobno każda klasa tej serii.
------------------------------------------------------------------ */
function krotkaKlasa (k) {
  return String(k || '').replace(/^LM(?=GT)/i, '').replace(/\s*ELMS$/i, '');
}

function slajdy () {
  var D = PS.dane, out = [];
  mistrzostwaZWynikami().forEach(function (c) {
    var data = podiumDane[c.id];
    var t2 = data && D.ostatniaRunda(data);
    var kl = t2 && D.klasy(t2);
    if (kl) {
      kl.forEach(function (k) {
        out.push({ champ: c.id, klasa: k, label: txt(c.label) + ' · ' + krotkaKlasa(k) });
      });
    } else {
      out.push({ champ: c.id, klasa: '', label: txt(c.label) });
    }
  });
  return out;
}

function kluczSlajdu (champ, klasa) { return champ + '|' + (klasa || ''); }

/* Przyciski serii nad podium; pasek pod aktywnym odlicza czas do zmiany.
   Gdy strona nie ma na nie miejsca w HTML, dokładamy je sami. */
function pudelkoSerii () {
  var box = $('#podChamps');
  if (box) return box;
  var pod = $('#podium');
  if (!pod || !pod.parentNode) return null;
  box = document.createElement('div');
  box.id = 'podChamps';
  box.setAttribute('role', 'tablist');
  pod.parentNode.insertBefore(box, pod);
  return box;
}

function renderPodChamps () {
  var box = pudelkoSerii();
  if (!box) return;
  box.classList.add('champs', 'podchamps');
  var lista = slajdy();
  box.hidden = lista.length < 2;
  if (box.hidden) return;
  var teraz = kluczSlajdu(podium.champ, podium.klasa);
  var ms = okresObrotu();
  box.innerHTML = lista.map(function (s) {
    var on = kluczSlajdu(s.champ, s.klasa) === teraz;
    var pasek = on && ms ? '<span class="champ__czas" style="--czas:' + ms + 'ms"></span>' : '';
    var kolor = PS.kolorSerii ? PS.kolorSerii(s.champ) : '';
    return '<button type="button" class="champ' + (on ? ' is-on' : '') + '" role="tab"' +
           ' aria-selected="' + on + '" data-pod="' + esc(s.champ) + '" data-klasa="' + esc(s.klasa) + '"' +
           (kolor ? ' style="--kolor:' + kolor + '"' : '') + '>' +
           '<i class="champ__kropka" aria-hidden="true"></i>' + esc(s.label) + pasek + '</button>';
  }).join('');
  box.classList.toggle('is-pauza', obrotPauza);
}

/* ------------------------------------------------------------------
   PODIUM — przełączanie co kilka sekund
   Bez ruchu, gdy czytelnik prosi o ograniczenie animacji, gdy kursor
   albo fokus jest nad podium i gdy karta przeglądarki jest w tle.
------------------------------------------------------------------ */
var obrotTimer = null, obrotPauza = false, dociagane = {};

function okresObrotu () {
  var ms = CFG.podiumRotacja;
  if (ms === 0 || reduceMotion || slajdy().length < 2) return 0;
  return ms || 9000;
}

function planujObrot () {
  clearTimeout(obrotTimer);
  var ms = okresObrotu();
  if (!ms || obrotPauza) return;
  obrotTimer = setTimeout(function () {
    if (document.hidden) { renderPodChamps(); planujObrot(); return; }
    var lista = slajdy();
    var teraz = kluczSlajdu(podium.champ, podium.klasa), i = 0;
    lista.forEach(function (s, j) { if (kluczSlajdu(s.champ, s.klasa) === teraz) i = j; });
    var s = lista[(i + 1) % lista.length];
    wczytajPodium(s.champ, s.klasa);
  }, ms);
}

/* Dane wszystkich serii pobieramy od razu w tle — wtedy wiadomo, ile
   jest slajdów (czy LMP2 jechało), a przełączenie jest natychmiastowe. */
function dociagnijWszystkie () {
  var D = PS.dane;
  mistrzostwaZWynikami().forEach(function (c) {
    if (podiumDane[c.id] && !podiumDane[c.id].zPamieci) return;
    if (!podiumDane[c.id]) { var p = D.zPamieci(c); if (p) podiumDane[c.id] = p; }
    if (dociagane[c.id] || c.id === podium.champ) return;   // bieżącą pobiera wczytajPodium
    dociagane[c.id] = true;
    D.pobierz(c).then(function (data) {
      podiumDane[c.id] = data;
      renderPodChamps();
    }).catch(function () {}).then(function () { dociagane[c.id] = false; });
  });
  renderPodChamps();
}

(function () {
  var sekcja = $('#wyniki');
  if (!sekcja) return;
  function pauza (wl) {
    if (obrotPauza === wl) return;
    obrotPauza = wl;
    renderPodChamps();                 // pasek zatrzymuje się albo rusza od nowa
    planujObrot();
  }
  sekcja.addEventListener('mouseenter', function () { pauza(true); });
  sekcja.addEventListener('mouseleave', function () { pauza(false); });
  sekcja.addEventListener('focusin', function () { pauza(true); });
  sekcja.addEventListener('focusout', function (e) { if (!sekcja.contains(e.relatedTarget)) pauza(false); });
})();

function wczytajPodium (id, klasa) {
  var D = PS.dane;
  if (!D) return;

  podium.champ = id || podium.champ || startowaSeria();
  var ch = D.champ(podium.champ);
  if (!ch) { podium.status = 'nosource'; renderPodium(); return; }

  var nr = ++podiumZapytanie;
  var id2 = podium.champ;
  /* Najpierw dane już pobrane w tej wizycie, potem pamięć przeglądarki
     z poprzedniej wizyty — podium pojawia się od razu, a świeże dane
     z arkusza podmieniają je, gdy przyjdą i coś się zmieniło. */
  var gotowe = podiumDane[id2] || D.zPamieci(ch);
  var swieze = !!(podiumDane[id2] && !podiumDane[id2].zPamieci);

  function pokaz (data) {
    if (nr !== podiumZapytanie) return;          // czytelnik zdążył przełączyć serię
    var t2 = D.ostatniaRunda(data);
    podium.demo = !!data.demo;

    if (!t2) { podium.rows = []; podium.round = ''; podium.klasa = ''; podium.status = 'empty'; renderPodium(); planujObrot(); return; }

    var m = t2.map;
    /* LMU: każda klasa ma własne podium (osobny slajd), bez mieszania */
    var kl = D.klasy(t2);
    podium.klasa = kl ? (kl.indexOf(klasa) > -1 ? klasa : kl[0]) : '';
    var wiersze = kl ? D.wierszeKlasy(t2, podium.klasa) : t2.rows;
    podium.rows = wiersze.slice(0, 3).map(function (r, i) {
      return {
        pos:    i + 1,
        driver: m.driver !== -1 ? r[m.driver] : '',
        car:    m.car    !== -1 ? r[m.car]    : '',
        team:   m.team   !== -1 ? r[m.team]   : '',
        div:    (m.div !== -1 && D.jestDywizja(r[m.div])) ? r[m.div] : '',
        time:   m.time !== -1 ? r[m.time] : (m.points !== -1 ? r[m.points] + ' pkt' : '')
      };
    });
    podium.round  = t2.name;
    podium.status = 'ok';
    renderPodium();
    renderOstatni();
    planujObrot();
    dociagnijWszystkie();
  }

  if (gotowe) {
    podiumDane[id2] = gotowe;
    pokaz(gotowe);
  } else {
    /* nowa seria: puste kafelki, zanim przyjdą dane */
    podium.rows = []; podium.round = ''; podium.klasa = klasa || ''; podium.status = 'loading';
    renderPodium();
  }
  if (swieze) return;

  D.pobierz(ch).then(function (data) {
    var stare = podiumDane[id2];
    podiumDane[id2] = data;
    if (!stare || String(stare.updated) !== String(data.updated)) pokaz(data);
  }).catch(function (err) {
    if (nr !== podiumZapytanie || gotowe) return; // z pamięci coś już jest — zostaje
    podium.status = (err && err.kod === 'nosource') ? 'nosource' : 'error';
    if (window.console && podium.status === 'error') console.warn('[podium]', err);
    renderPodium();
    planujObrot();
  });
}

document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-pod]');
  if (!b) return;
  var id = b.getAttribute('data-pod'), klasa = b.getAttribute('data-klasa') || '';
  if (id === podium.champ && klasa === (podium.klasa || '')) return;
  try { localStorage.setItem(KLUCZ_PODIUM, id); } catch (err) {}
  wczytajPodium(id, klasa);
});

/* ------------------------------------------------------------------
   NAJNOWSZY ARTYKUŁ
   Lista artykułów powstaje przy budowaniu strony (artykuly/lista.json).
   Gdy nie ma jeszcze żadnego, sekcja po prostu się nie pokazuje.
------------------------------------------------------------------ */
var ostatniArtykul = null;

function renderOstatni () {
  var sekcja = $('#ostatni');
  var box = $('#ostatniBox');
  if (!sekcja || !box) return;

  if (!ostatniArtykul) { sekcja.hidden = true; return; }
  sekcja.hidden = false;

  var d = ostatniArtykul;
  var mini = d.miniatura
    ? '<span class="dok-card__img"><img src="' + esc(d.miniatura) + '" alt="" loading="lazy" decoding="async"></span>'
    : '<span class="dok-card__img"></span>';
  var meta = [d.seria ? d.seria.toUpperCase() : '', PS.dateText(d.data ? new Date(d.data + 'T12:00:00') : null,
              { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join(' · ');

  box.innerHTML = '<a class="dok-card dok-card--szeroki" href="' + esc(d.adres) + '">' + mini +
    '<span class="dok-card__body">' +
      (meta ? '<span class="mono dim dok-card__meta">' + esc(meta) + '</span>' : '') +
      '<span class="dok-card__title">' + esc(d.tytul) + '</span>' +
      (d.opis ? '<span class="dok-card__lead">' + esc(d.opis) + '</span>' : '') +
      '<span class="dok-card__more">' + esc(t('art.read')) + ' →</span>' +
    '</span></a>';
  PS.guardImages(box);
}

function wczytajOstatniArtykul () {
  fetch('artykuly/lista.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (dane) {
      var lista = (dane && dane.dokumenty) || [];
      ostatniArtykul = lista[0] || null;
      renderOstatni();
    })
    .catch(function () { /* brak listy — sekcja zostaje ukryta */ });
}

/* ------------------------------------------------------------------
   MEDIA — fasada YouTube (odtwarzacz ładuje się dopiero po kliknięciu)
------------------------------------------------------------------ */
function ytCmd (tile, func) {
  var f = tile.querySelector('iframe');
  if (!f || !f.contentWindow) return;
  try {
    f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: [] }), '*');
  } catch (e) {}
}

/* Tryb kinowy: kafelek nie zmienia rodzica w drzewie dokumentu, tylko
   zostaje przypięty do okna. Przeglądarka przeładowuje <iframe> za
   każdym razem, gdy ten zmieni rodzica — a tak film nie traci postępu. */
var theater = null, openTile = null, lastFocus = null;

function ensureTheater () {
  if (theater) return theater;
  theater = document.createElement('div');
  theater.className = 'theater';
  theater.hidden = true;
  theater.innerHTML = '<button type="button" class="theater__close">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  document.body.appendChild(theater);
  theater.addEventListener('click', function (e) {
    if (e.target === theater || e.target.closest('.theater__close')) closeTheater();
  });
  return theater;
}

function openTheater (tile) {
  var box = ensureTheater();
  box.hidden = false;
  $('.theater__close', box).setAttribute('aria-label', t('media.close'));
  document.body.classList.add('is-theater-open');
  tile.classList.add('is-theater');
  openTile = tile;
  ytCmd(tile, 'playVideo');
  lastFocus = document.activeElement;
  $('.theater__close', box).focus();
}

function closeTheater () {
  if (!openTile) return;
  ytCmd(openTile, 'pauseVideo');          // wraca do kafelka zapauzowany
  openTile.classList.remove('is-theater');
  var back = $('.vid__expand', openTile);
  openTile = null;
  if (theater) theater.hidden = true;
  document.body.classList.remove('is-theater-open');
  if (back) { back.focus(); } else if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' || e.key === 'Esc') closeTheater();
});

function renderVideos () {
  var box = $('#videos');
  if (!box) return;
  var m = CFG.media || {};

  function facade (poster, title, src, big) {
    return '<div class="vidwrap' + (big ? ' vidwrap--big' : '') + '">' +
             '<button type="button" class="vid" data-src="' + esc(src) + '">' +
               '<img class="vid__img" src="' + esc(poster) + '" alt="" loading="lazy" decoding="async">' +
               '<span class="vid__play" aria-hidden="true">' +
                 '<svg viewBox="0 0 24 24"><path d="M8 5l12 7-12 7z"/></svg></span>' +
               '<span class="vid__title">' + esc(title) + '</span>' +
             '</button>' +
           '</div>';
  }

  if (m.videos && m.videos.length) {
    box.className = 'videos';
    box.innerHTML = m.videos.slice(0, 3).map(function (v) {
      return facade('https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg', txt(v.title),
                    'https://www.youtube-nocookie.com/embed/' + v.id +
                    '?autoplay=1&enablejsapi=1&rel=0&modestbranding=1');
    }).join('');
  } else {
    box.className = 'videos videos--single';
    box.innerHTML = facade(m.poster || '', t('media.play'),
      'https://www.youtube-nocookie.com/embed/videoseries?list=' + m.playlist +
      '&autoplay=1&enablejsapi=1&rel=0', true);
  }

  $$('.vid', box).forEach(function (b) {
    b.addEventListener('click', function () { activate(b); });
  });
}

/* Pierwsze kliknięcie tworzy odtwarzacz i od razu otwiera tryb kinowy. */
function activate (btn) {
  var wrap = btn.parentNode;

  var frame = document.createElement('iframe');
  frame.src = btn.getAttribute('data-src');
  frame.title = 'Project Simracing — YouTube';
  frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
  frame.setAttribute('allowfullscreen', '');

  var live = document.createElement('div');
  live.className = 'vid vid--live';
  live.appendChild(frame);

  var expand = document.createElement('button');
  expand.type = 'button';
  expand.className = 'vid__expand';
  expand.setAttribute('aria-label', t('media.expand'));
  expand.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M9 4H4v5M15 4h5v5M15 20h5v-5M9 20H4v-5"/></svg>';
  expand.addEventListener('click', function () { openTheater(live); });
  live.appendChild(expand);

  wrap.replaceChild(live, btn);
  openTheater(live);
}

/* ------------------------------------------------------------------
   WSKAŹNIK PRZEWIJANIA
------------------------------------------------------------------ */
var hint = $('#scrollhint');
if (hint) {
  window.addEventListener('scroll', function () {
    hint.classList.toggle('is-gone', window.scrollY > 80);
  }, { passive: true });
}

/* ------------------------------------------------------------------
   START
------------------------------------------------------------------ */
buildMedia();

/* Przy zmianie języka przerysowujemy wszystko, co bierze treść z konfiguracji. */
PS.onLang(function () {
  renderSlides();
  renderHub();
  renderPodium();
  renderVideos();
  renderNextRound();
});

wczytajPodium();
wczytajOstatniArtykul();
PS.boot();
go(0);
setPaused(reduceMotion);
setInterval(tickCountdown, 1000);

})();
