/* =====================================================================
   Project Simracing — konfiguracja strony
   ---------------------------------------------------------------------
   To jedyny plik, który trzeba edytować przy zmianie sezonu, linków,
   terminów czy dodaniu nowego auta. Reszta kodu go tylko czyta.
   ===================================================================== */

window.PS_CONFIG = {

  /* ---------------------------------------------------------------
     1. NAWIGACJA
     soon: true  => pozycja widoczna, ale wyszarzona i nieklikalna.
     Gdy podstrona powstanie, wystarczy usunąć „soon” i wpisać href.
  --------------------------------------------------------------- */
  nav: [
    { label: { pl: 'Odnośniki',  en: 'Links'    }, href: 'index.html#hub' },
    { label: { pl: 'Wyniki',     en: 'Results'  }, href: 'wyniki.html' },
    { label: { pl: 'Kalendarz',  en: 'Calendar' }, href: 'kalendarz.html' },
    { label: { pl: 'Artykuły',   en: 'Articles' }, href: 'artykuly/' },
    { label: { pl: 'Regulamin',  en: 'Rules'    }, href: 'regulamin/' },
    { label: { pl: 'Media',      en: 'Media'    }, href: 'index.html#media' }
  ],

  /* ---------------------------------------------------------------
     2. SLAJDY W NAGŁÓWKU
     Każdy slajd = jedno mistrzostwo: własne tło, tekst i przyciski.
     type: 'video' bierze tło prosto z miniatury YouTube.
     Maksymalnie 4–5 slajdów, inaczej nikt nie doczeka do ostatniego.
  --------------------------------------------------------------- */
  slides: [
    {
      id: 'wrc',
      image: 'wrc',                        // assets/img/hero/wrc-{1280,1920,2560}.webp
      kicker: { pl: 'EA Sports WRC · Sezon 15', en: 'EA Sports WRC · Season 15' },
      title:  { pl: 'Sezon 15<br>zakończony', en: 'Season 15<br>is a wrap' },
      desc:   { pl: 'Siedem rund i 182 kierowców. Klasyfikacja końcowa i wyniki każdego rajdu czekają w wynikach.',
                en: 'Seven rounds, 182 drivers. Final standings and every rally are on the results page.' },
      actions: [
        { label: { pl: 'Klasyfikacja końcowa', en: 'Final standings' }, href: 'wyniki.html?champ=wrc', primary: true },
        { label: { pl: 'Archiwum sezonów', en: 'Season archive' },
          href: 'https://docs.google.com/spreadsheets/d/1fLWQQbc7HStSIGq3NQbhQQgR-bZWzC19oCcl4MD0iA8/edit', external: true }
      ]
    },
    {
      /* Podziękowania po sezonie + przerwa świąteczna */
      id: 'wrc-dzieki',
      image: 'wrc-dzieki',
      kicker: { pl: 'EA Sports WRC · Przerwa świąteczna', en: 'EA Sports WRC · Holiday break' },
      title:  { pl: 'Dziękujemy<br>za ten sezon!', en: 'Thank you<br>for this season!' },
      desc:   { pl: 'Za każdy odcinek, każdą rundę i wspólne wieczory. Robimy przerwę na święta — o kolejnym sezonie dowiesz się na Discordzie.',
                en: 'For every stage, every round and every evening together. We are taking a holiday break — news about the next season will land on Discord.' },
      actions: [
        { label: { pl: 'Dołącz na Discordzie', en: 'Join on Discord' }, href: 'https://discord.gg/R3Tu68jWwK', primary: true, external: true }
      ]
    },
    {
      /* Le Mans Ultimate między sezonami — społeczność i otwarte lobby */
      id: 'lmu',
      image: 'lmu-hypercar',
      kicker: { pl: 'Le Mans Ultimate · Społeczność', en: 'Le Mans Ultimate · Community' },
      title:  { pl: 'Hypercary, GT3<br>i otwarte lobby', en: 'Hypercars, GT3<br>and open lobbies' },
      desc:   { pl: 'Seasonal Cup za nami. Między sezonami jeździmy razem w otwartych lobby — terminy i zaproszenia na Discordzie.',
                en: 'The Seasonal Cup is done. Between seasons we race together in open lobbies — dates and invites on Discord.' },
      actions: [
        { label: { pl: 'Dołącz na Discordzie', en: 'Join on Discord' }, href: 'https://discord.gg/R3Tu68jWwK', primary: true, external: true },
        { label: { pl: 'Klasyfikacja Seasonal Cup', en: 'Seasonal Cup standings' }, href: 'wyniki.html?champ=lmu' }
      ]
    },
    {
      id: 'fh6',
      image: 'fh6',
      kicker: { pl: 'Forza Horizon 6 · Sezon 0', en: 'Forza Horizon 6 · Season 0' },
      title:  { pl: 'Pięć rund,<br>klasy B–S1', en: 'Five rounds,<br>classes B–S1' },
      desc:   { pl: 'Asfalt i rally, trasy społecznościowe. Szczegóły na Discordzie.',
                en: 'Tarmac and rally, community-built routes. Details on Discord.' },
      actions: [
        { label: { pl: 'Dołącz na Discordzie', en: 'Join on Discord' }, href: 'https://discord.gg/R3Tu68jWwK', primary: true, external: true }
      ]
    },
    {
      /* Slajd filmowy — tłem jest miniatura z YouTube. Identyfikator
         i opis podmieniają się same na najnowszy film z kanału
         (assets/js/filmy.js, pobierany przy budowaniu strony). */
      id: 'video',
      type: 'video',
      video: 'udDeI9KIbv8',
      kicker: { pl: 'YouTube · Project Simracing', en: 'YouTube · Project Simracing' },
      title:  { pl: 'Najnowszy<br>film', en: 'Latest<br>video' },
      /* Opis podmienia się sam na tytuł najnowszego filmu wpisanego
         w zrodla.js — dlatego tytuł slajdu jest stały. */
      desc:   { pl: 'Relacje z rund, zapowiedzi i materiały z sezonu.',
                en: 'Round recaps, previews and season features.' },
      actions: [
        { label: { pl: 'Obejrzyj film', en: 'Watch video' }, href: 'https://www.youtube.com/watch?v=udDeI9KIbv8', primary: true, external: true },
        { label: { pl: 'Wszystkie materiały', en: 'All media' }, href: '#media' }
      ]
    }
  ],

  /* Czas jednego slajdu (ms). Pasek pod slajdem odlicza dokładnie tyle.
     0 = brak automatycznej zmiany. */
  slideInterval: 8000,

  /* Ruch zdjęcia w tle na przestrzeni jednego slajdu.
     slideZoom — docelowe powiększenie ramki (1 = brak najazdu).
     slidePan  — dryf w bok w procentach kadru (0 = brak).
     Uwaga: zbyt mały najazd wygląda gorzej niż większy, bo przy ruchu
     poniżej ok. 0,1 px na klatkę przeglądarka zaokrągla go do pikseli
     i widać skoki. Najgładszy wariant to slideZoom: 1 i slidePan: 2.5
     — sam przesuw, bez skalowania. */
  slideZoom: 1.09,
  slidePan:  0.8,

  /* ---------------------------------------------------------------
     3. KALENDARZ — jedno źródło terminów
     Pasek „najbliższa runda”, odliczanie, przycisk „dodaj do
     kalendarza” i przyszła podstrona /kalendarz biorą dane stąd.
     date: ISO 8601 ze strefą, np. '2026-09-17T20:00:00+02:00'.
     Puste date => runda bez terminu, pasek pokazuje „termin wkrótce”.
  --------------------------------------------------------------- */
  calendar: [
    { round: 1, series: 'wrc', name: { pl: 'Rajd Łotwy',            en: 'Rally Latvia' },          date: '', durationMin: 90 },
    { round: 2, series: 'wrc', name: { pl: 'Rajd Grecji',           en: 'Acropolis Rally' },       date: '', durationMin: 90 },
    { round: 3, series: 'wrc', name: { pl: 'Rajd Finlandii',        en: 'Rally Finland' },         date: '', durationMin: 90 },
    { round: 4, series: 'wrc', name: { pl: 'Rajd Hiszpanii',        en: 'Rally Spain' },           date: '', durationMin: 90 },
    { round: 5, series: 'wrc', name: { pl: 'Rajd Europy Środkowej', en: 'Central European Rally' },date: '', durationMin: 90 },
    { round: 6, series: 'wrc', name: { pl: 'Rajd Estonii',          en: 'Rally Estonia' },         date: '', durationMin: 90 },
    { round: 7, series: 'wrc', name: { pl: 'Rajd Polski',           en: 'Rally Poland' },          date: '', durationMin: 90 }
  ],

  /* Etykieta serii pokazywana przy najbliższej rundzie. */
  seriesLabel: {
    wrc: { pl: 'EA Sports WRC · Sezon 15', en: 'EA Sports WRC · Season 15' },
    lmu: { pl: 'Le Mans Ultimate · Seasonal Cup · Sezon 1', en: 'Le Mans Ultimate · Seasonal Cup · Season 1' },
    fh6: { pl: 'Forza Horizon 6 · Sezon 0', en: 'Forza Horizon 6 · Season 0' }
  },

  /* Ręczne nadpisanie paska rundy. Zostaw puste name, żeby strona
     sama wybrała najbliższą rundę z kalendarza powyżej. */
  /* Przerwa świąteczna: zamiast rundy pasek pokazuje ogłoszenie.
     Po przerwie wystarczy wyczyścić name (name: ''). */
  nextRoundOverride: {
    kicker: { pl: 'Przerwa świąteczna', en: 'Holiday break' },
    name:   { pl: 'Wesołych Świąt — do zobaczenia w 2027!', en: 'Merry Christmas — see you in 2027!' },
    note:   { pl: 'Nowe sezony rajdowe i LMU ogłosimy na Discordzie', en: 'New rally and LMU seasons will be announced on Discord' },
    date:   ''
  },

  /* ---------------------------------------------------------------
     4. HUB ODNOŚNIKÓW
  --------------------------------------------------------------- */
  hub: [
    {
      title: { pl: 'Społeczność', en: 'Community' },
      links: [
        { label: 'Discord',   href: 'https://discord.gg/R3Tu68jWwK' },
        { label: 'Facebook',  href: 'https://www.facebook.com/ProjectSimracing/' },
        { label: 'YouTube',   href: 'https://www.youtube.com/@ProjectSimracingpl' },
        { label: 'Patronite', href: 'https://patronite.pl/projectsimracing', tag: { pl: 'wsparcie', en: 'support' } }
      ]
    },
    {
      title: { pl: 'EA Sports WRC', en: 'EA Sports WRC' },
      links: [
        { label: { pl: 'Arkusz wyników — Sezon 15', en: 'Results sheet — Season 15' },
          href: 'https://docs.google.com/spreadsheets/d/1J8lfQ3qvBeook9-UVQQSu8xf7pYBDv7FcCve7VJEmNw/edit' },
        { label: { pl: 'Archiwum sezonów', en: 'Season archive' },
          href: 'https://docs.google.com/spreadsheets/d/1fLWQQbc7HStSIGq3NQbhQQgR-bZWzC19oCcl4MD0iA8/edit' }
      ]
    },
    {
      title: { pl: 'Le Mans Ultimate', en: 'Le Mans Ultimate' },
      links: [
        { label: { pl: 'Profil społeczności', en: 'Community profile' }, href: 'https://www.thesimgrid.com/communities/project-simracing' },
        { label: { pl: 'Klasyfikacja Seasonal Cup', en: 'Seasonal Cup standings' }, href: 'https://www.thesimgrid.com/championships/27647/standings' },
        { label: { pl: 'Archiwum — Sezon 0', en: 'Archive — Season 0' }, href: 'https://www.thesimgrid.com/championships/22373' }
      ]
    },
    {
      title: { pl: 'Pozostałe serie', en: 'Other series' },
      links: [
        { label: 'Assetto Corsa Rally', href: 'https://www.facebook.com/groups/1885078062424849/', tag: 'FB' },
        { label: 'Forza Horizon 6', soon: true },
        { label: { pl: 'Community Cup', en: 'Community Cup' }, soon: true }
      ]
    }
  ],

  /* ---------------------------------------------------------------
     5. MEDIA
     Najnowsze filmy pobierają się same przy budowaniu strony
     (assets/js/filmy.js). Lista poniżej to tylko zapas na wypadek,
     gdyby YouTube nie odpowiedział przy pierwszym budowaniu.
  --------------------------------------------------------------- */
  media: {
    channel:  'https://www.youtube.com/@ProjectSimracingpl',
    channelId:'UCpjDcxwIfcoN5exRmAd6SYw',
    playlist: 'UUpjDcxwIfcoN5exRmAd6SYw',
    poster:   'assets/img/hero/lmu-1280.webp',
    videos: [
      { id: 'udDeI9KIbv8', title: 'S0 · Wyścig 5. Bahrajn — podsumowanie Le Mans Ultimate' },
      { id: 'Vs5rvrvONnE', title: 'S0 · Wyścig 4. Katar — podsumowanie Le Mans Ultimate' },
      { id: 'WsJ_ocLVQHw', title: 'S14 · 5. Rajd Francji — podsumowanie EA Sports WRC' }
    ]
  },

  /* ---------------------------------------------------------------
     6. PODIUM NA STRONIE GŁÓWNEJ
     Skrót bierze trzy pierwsze miejsca z ostatniej zakładki arkusza,
     w której są już wyniki. Nie ma tu żadnych nazwisk na sztywno —
     wystarczy podać, z których mistrzostw czytać.
  --------------------------------------------------------------- */
  results: {
    champ: 'wrc',                   // identyfikator z listy championships
    emptyTime: '--:--.---'          // gdy runda się jeszcze nie odbyła
  },

  /* ---------------------------------------------------------------
     7. MISTRZOSTWA — źródła wyników dla podstrony wyniki.html
     ---------------------------------------------------------------
     source.type:
       'apps'   – adres aplikacji internetowej Apps Script (/exec).
                  Zalecane: jeden adres podaje wszystkie zakładki
                  arkusza naraz i pozwala wykryć zmianę bez pobierania
                  całości. Skrypt i instrukcja: folder apps-script/.
       'pubcsv' – arkusz opublikowany przez Plik → Udostępnij →
                  Opublikuj w internecie → CSV. Wtedy każdą zakładkę
                  podaje się osobno w tabs[].
       ''       – brak źródła: mistrzostwa są wyszarzone, chyba że mają
                  dane demonstracyjne (demo).

     UWAGA: adresów NIE wpisuj tutaj. Wpisz je w assets/js/zrodla.js —
     tamten plik nie jest nadpisywany przy aktualizacjach strony,
     a ten owszem.
  --------------------------------------------------------------- */
  championships: [
    {
      id: 'wrc',
      label:  'EA Sports WRC',
      season: { pl: 'Sezon 15', en: 'Season 15' },
      sheetUrl: 'https://docs.google.com/spreadsheets/d/1J8lfQ3qvBeook9-UVQQSu8xf7pYBDv7FcCve7VJEmNw/edit',
      source: { type: '', url: '' },
      demo: true                       // do czasu podania adresu pokazujemy przykład
    },
    {
      id: 'lmu',
      label:  'Le Mans Ultimate',
      season: { pl: 'Seasonal Cup · Sezon 1', en: 'Seasonal Cup · Season 1' },
      sheetUrl: '',
      source: { type: '', url: '' }
    },
    {
      id: 'fh6',
      label:  'Forza Horizon 6',
      season: { pl: 'Sezon 0', en: 'Season 0' },
      sheetUrl: '',
      source: { type: '', url: '' }
    },
    {
      id: 'acr',
      label:  'Assetto Corsa Rally',
      season: { pl: 'Wkrótce', en: 'Soon' },
      sheetUrl: '',
      source: { type: '', url: '' }
    }
  ],

  /* Co ile milisekund pytać źródło o zmianę. Zapytanie kontrolne waży
     kilkaset bajtów — pełne dane lecą tylko wtedy, gdy coś się zmieniło. */
  refreshMs: 60000,

  /* ---------------------------------------------------------------
     8. DANE DEMONSTRACYJNE
     Prawdziwe wyniki z poprzedniego sezonu. Znikają w chwili podania
     adresu źródła — służą tylko do tego, żeby strona nie była pusta.
  --------------------------------------------------------------- */
  demoSheets: {
    wrc: {
      title: 'Sezon 14 (przykład)',
      sheets: [
        {
          name: 'Klasyfikacja generalna',
          headers: ['L.p.', 'Driver', '1. CRO', '2. NZ', '3. KEN', '4. SWE', 'Points', 'Team', 'Division'],
          rows: [
            ['1', 'Tomasz Ciborek',   '42', '55', '48', '54', '199', 'EXR Rally Team', 'PSR1'],
            ['2', 'SRT_AdamRacerPL',  '46', '43', '46', '51', '186', 'SRT_RacersPL',   'PSR1'],
            ['3', 'Norbert',          '51', '43', '42', '45', '181', 'SRC',            'PSR1'],
            ['4', 'Zibiman96',        '52', '19', '37', '39', '147', '',               'PSR1'],
            ['5', 'Gosciu185',        '29', '33', '25', '29', '116', 'SRC',            'PSR1'],
            ['6', 'krystyniaczek',    '38', '21', '27', '24', '110', '',               'Rookie'],
            ['7', 'Jarkus233',        '35', '26', '22', '20', '103', 'Adblue Rally Team', 'PSR2']
          ]
        },
        {
          name: '1. Rajd Chorwacji',
          headers: ['L.p', 'Kierowca', 'Czas', 'Punkty', 'Zespół', 'Samochód', 'Pkt.', 'PS', ''],
          rows: [
            ['1', 'Zibiman96',       '00:28:58.684', '52', '',                  'Skoda Fabia RS Rally2', '50', '2', 'PSR1'],
            ['2', 'Norbert',         '00:29:07.457', '51', 'SRC',               'Ford Fiesta Rally2',    '46', '5', 'PSR1'],
            ['3', 'SRT_AdamRacerPL', '00:29:11.631', '46', 'SRT_RacersPL',      'Hyundai i20 N Rally2',  '42', '4', 'PSR1'],
            ['4', 'Tomasz Ciborek',  '00:29:11.942', '42', 'EXR Rally Team',    'Citroen C3 Rally2',     '39', '3', 'PSR1'],
            ['5', 'krystyniaczek',   '00:29:26.807', '38', '',                  'Volkswagen Polo GTI R5','37', '1', 'Rookie'],
            ['6', 'Jarkus233',       '00:29:31.541', '35', 'Adblue Rally Team', 'Skoda Fabia Rally2',    '35', '',  'PSR1'],
            ['7', 'Gosciu185',       '00:29:48.220', '29', 'SRC',               'Ford Fiesta Rally2',    '29', '',  'PSR2'],
            ['8', 'Kuba',            '00:30:02.910', '26', '',                  '',                      '26', '',  'PSR3'],
            ['9', 'Olex',            '00:30:19.104', '24', '',                  'Hyundai i20 N Rally2',  '24', '',  'PSR2'],
            ['10','Pabcio',          '00:30:41.663', '22', '',                  'Citroen C3 Rally2',     '22', '',  'Rookie']
          ]
        },
        {
          name: '2. Rajd Nowej Zelandii',
          headers: ['L.p', 'Kierowca', 'Czas', 'Punkty', 'Zespół', 'Samochód', 'Pkt.', 'PS', ''],
          rows: []
        }
      ]
    }
  },

  /* ---------------------------------------------------------------
     9. ZDJĘCIA NA KAFELKACH PODIUM
     Osobno dla każdej serii, a w niej według auta z kolumn „Samochód”
     i „Zespół” w arkuszu. Klucz to słowa, które wszystkie muszą wystąpić
     w nazwie auta lub zespołu (wielkość liter i polskie znaki bez
     znaczenia); dokładniejszy klucz wygrywa, więc „bmw wrt” trafia przed
     „bmw m4”, a „skoda fabia rs” przed „skoda fabia”. Kilka zdjęć jednego
     modelu = warianty: kierowca dostaje zawsze ten sam (po nazwisku),
     a dwa kafelki jednego podium nie dostaną tego samego obrazka.
     Auto spoza listy dostaje któreś zdjęcie swojej serii — nigdy
     z innej.

     Pliki leżą w assets/img/podium/ w dwóch szerokościach:
     <nazwa>-800.webp i <nazwa>-1400.webp. Zdjęcia LMU składa
     narzedzia/lmu-podium.py z renderów aut i panoram torów z gry,
     zdjęcia WRC — narzedzia/wrc-podium.py z aut z folderu „WRC2 Obrazy”.
  --------------------------------------------------------------- */
  podiumPhotos: {
    wrc: {
      auta: {
        /* auta z gry (folder „WRC2 Obrazy”) na tle odcinka — narzedzia/wrc-podium.py */
        'skoda':      ['wrc-skoda-1', 'wrc-skoda-2', 'wrc-skoda-3'],
        'hyundai':    ['wrc-hyundai-1', 'wrc-hyundai-2', 'wrc-hyundai-3'],
        'citroen':    ['wrc-citroen-1', 'wrc-citroen-2', 'wrc-citroen-3'],
        'ford':       ['wrc-ford-1', 'wrc-ford-2', 'wrc-ford-3'],
        'toyota':     ['wrc-toyota-1', 'wrc-toyota-2', 'wrc-toyota-3'],
        'volkswagen': ['wrc-volkswagen-1', 'wrc-volkswagen-2', 'wrc-volkswagen-3'],
        'polo':       ['wrc-volkswagen-1', 'wrc-volkswagen-2', 'wrc-volkswagen-3']
      }
    },
    lmu: {
      auta: {
        /* sam model — gdy zespół nie ma własnego zdjęcia */
        'corvette':     ['lmu-corvette-1', 'lmu-corvette-2'],
        'bmw m4':       ['lmu-bmw-1', 'lmu-bmw-2', 'lmu-bmw-3'],
        'porsche 911':  ['lmu-porsche-1', 'lmu-porsche-2'],
        'mercedes':     ['lmu-mercedes-1', 'lmu-mercedes-2'],
        'ferrari 296':  ['lmu-ferrari-1', 'lmu-ferrari-2'],
        'aston martin': ['lmu-aston-1', 'lmu-aston-2'],
        'mclaren':      ['lmu-mclaren-1', 'lmu-mclaren-2'],
        'mustang':      ['lmu-mustang-1', 'lmu-mustang-2'],
        'lexus':        ['lmu-lexus-1', 'lmu-lexus-2'],
        'lamborghini':  ['lmu-lamborghini-1', 'lmu-lamborghini-2'],
        'oreca':        ['lmu-oreca-1', 'lmu-oreca-2'],          // LMP2 (Oreca 07)

        /* model + zespół (słowa z kolumny „Zespół”) — prawdziwe malowanie */
        'corvette tf sport':        ['lmu-corvette-1', 'lmu-corvette-2'],
        'bmw wrt':                  ['lmu-bmw-1', 'lmu-bmw-2', 'lmu-bmw-3'],
        'porsche iron dames':       ['lmu-porsche-1'],
        'porsche manthey':          ['lmu-porsche-2'],
        'mercedes iron lynx':       ['lmu-mercedes-1', 'lmu-mercedes-2'],
        'ferrari af corse':         ['lmu-ferrari-1', 'lmu-ferrari-2'],
        'aston heart racing':       ['lmu-aston-1'],
        'aston racing spirit':      ['lmu-aston-2'],
        'mclaren united':           ['lmu-mclaren-1', 'lmu-mclaren-2'],
        'mustang proton':           ['lmu-mustang-1', 'lmu-mustang-2'],
        'lexus akkodis':            ['lmu-lexus-1', 'lmu-lexus-2'],
        'lamborghini iron lynx':    ['lmu-lamborghini-1'],
        'lamborghini iron dames':   ['lmu-lamborghini-2'],
        'oreca idec':               ['lmu-oreca-1'],             // IDEC Sport #28

        /* „Custom Team” — własny zespół z gry, czarne malowanie z numerem 397 */
        'corvette custom team':     ['lmu-corvette-custom'],
        'bmw m4 custom team':       ['lmu-bmw-custom'],
        'porsche 911 custom team':  ['lmu-porsche-custom'],
        'mercedes custom team':     ['lmu-mercedes-custom'],
        'ferrari 296 custom team':  ['lmu-ferrari-custom'],
        'aston martin custom team': ['lmu-aston-custom'],
        'mclaren custom team':      ['lmu-mclaren-custom'],
        'mustang custom team':      ['lmu-mustang-custom'],
        'lexus custom team':        ['lmu-lexus-custom'],
        'lamborghini custom team':  ['lmu-lamborghini-custom'],
        'oreca custom team':        ['lmu-oreca-custom']
      }
    }
  },

  /* ---------------------------------------------------------------
     10. AUTA W TABELI WYNIKÓW
     Małe zdjęcie auta przy kierowcy — według modelu z kolumny
     „Samochód” (klucze jak wyżej). W klasyfikacjach, które nie mają
     tej kolumny, kierowca dostaje auto z ostatniego rajdu, w którym
     jechał. Ścieżka względem assets/img/, bez .webp.
  --------------------------------------------------------------- */
  autaMini: {
    wrc: {
      'skoda':      'wrc/auta/skoda',
      'hyundai':    'wrc/auta/hyundai',
      'citroen':    'wrc/auta/citroen',
      'ford':       'wrc/auta/ford',
      'toyota':     'wrc/auta/toyota',
      'volkswagen': 'wrc/auta/volkswagen',
      'polo':       'wrc/auta/volkswagen'
    }
  },

  /* Co ile milisekund podium na stronie głównej przełącza się między
     seriami (0 = bez przełączania). Kliknięcie serii zaczyna odliczanie
     od nowa, najechanie myszą je wstrzymuje. */
  podiumRotacja: 9000
};
