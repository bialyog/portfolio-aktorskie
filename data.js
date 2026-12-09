const SITE_DATA = {
  contact: {
    email: "lyricalredemption@gmail.com",
    tiktok: "https://www.tiktok.com/@johnny.va6",
    tiktokHandle: "@johnny.va6",
    youtube: "" // Wklej link do YouTube, gdy będzie gotowy (jeśli pusty, kafelek się ukryje)
  },

  // Główne demo głosowe z rozdziałami (znacznikami czasu w sekundach)
  mainDemo: {
    audioUrl: "assets/demo-glowne.mp3",
    downloadName: "Johnny_VoiceActing_Demo.mp3",
    chapters: [
      { time: 0, label: { pl: "0:00 Postać dramatyczna", en: "0:00 Dramatic Character" } },
      { time: 18, label: { pl: "0:18 Komedia / Energia", en: "0:18 Comedy / High Energy" } },
      { time: 36, label: { pl: "0:36 Nastolatek / Młody dorosły", en: "0:36 Teen / Young Adult" } },
      { time: 52, label: { pl: "0:52 Lektor / Narracja", en: "0:52 Narration / Voiceover" } }
    ]
  },

  // Próbki śpiewu (2-3 krótkie utwory/fragmenty)
  singingSamples: [
    {
      id: "sing-1",
      title: { pl: "Próbka wokalna #1 (Ballada / Emocje)", en: "Vocal Sample #1 (Ballad / Emotional)" },
      duration: "0:45",
      audioUrl: "assets/spiew-1.mp3"
    },
    {
      id: "sing-2",
      title: { pl: "Próbka wokalna #2 (Musical / Charakter)", en: "Vocal Sample #2 (Musical / Character)" },
      duration: "0:38",
      audioUrl: "assets/spiew-2.mp3"
    }
  ],

  // Wybrane scenki fandubbowe (własne pliki MP4 lub linki YouTube)
  // type: "local" (plik z folderu assets) lub "youtube" (ID filmu z YouTube, np. "dQw4w9WgXcQ")
  fandubs: [
    {
      id: "fd-1",
      category: "drama",
      title: { pl: "Scenka dramatyczna (Przykład 1)", en: "Dramatic Scene (Sample 1)" },
      role: { pl: "Rola główna", en: "Lead Role" },
      type: "local",
      source: "assets/scenka-1.mp4"
    },
    {
      id: "fd-2",
      category: "comedy",
      title: { pl: "Scenka komediowa (Przykład 2)", en: "Comedy Scene (Sample 2)" },
      role: { pl: "Postać drugoplanowa", en: "Supporting Character" },
      type: "youtube",
      source: "VIDEO_ID_TUTAJ"
    },
    {
      id: "fd-3",
      category: "singing",
      title: { pl: "Piosenka z animacji (Przykład 3)", en: "Animated Song Cover (Sample 3)" },
      role: { pl: "Wokal", en: "Vocals" },
      type: "local",
      source: "assets/scenka-3.mp4"
    }
  ],

  // Oficjalne projekty (obszar roboczy - gdy tablica jest pusta, wyświetla się estetyczny komunikat)
  officialProjects: [
    /* Przykład jak dodać projekt w przyszłości:
    {
      title: "Tytuł Produkcji",
      role: { pl: "Postać: Janek", en: "Character: Janek" },
      studio: "Nazwa Studia / Wydawca",
      year: "2026"
    }
    */
  ],

  // Tłumaczenia interfejsu (PL / EN)
  i18n: {
    pl: {
      navAbout: "O mnie",
      navDemo: "Demo",
      navFandubs: "Fandub",
      navGear: "Studio",
      navContact: "Kontakt",
      heroBadge: "Voice Actor • Dubbing • Wokal",
      heroTitle: "Cześć, tu Johnny!",
      heroSubtitle: "Plastyczny głos, szeroka skala i pełne zaangażowanie w każdą rolę. Tworzę dubbing, podkładam głosy pod animacje, gry oraz partie wokalne.",
      heroAvailability: "Otwarty na współpracę z reżyserami i studiami - również projekty non-profit / pro bono.",
      aboutTitle: "🎭 O moim głosie",
      aboutText1: "Dysponuję plastycznym, wyrazistym głosem o szerokiej skali - od nastolatków i młodych dorosłych po bardziej dojrzałe, charakterne role (z wyłączeniem głosów małych dzieci oraz ekstremalnie niskich basów).",
      aboutText2: "Mieszkam pod Warszawą, co pozwala mi na szybki i bezproblemowy dojazd do studiów nagraniowych w stolicy, a jednocześnie dysponuję własnym, w pełni zaadaptowanym zapleczem do nagrań zdalnych.",
      demoTitle: "Główne Demo Głosowe",
      demoDesc: "Przekrój moich możliwości aktorskich w jednym miejscu. Kliknij znacznik poniżej, aby przeskoczyć do wybranej barwy.",
      downloadBtn: "Pobierz MP3",
      singingTitle: "🎤 Próbki wokalne (Śpiew)",
      socialsTitle: "Znajdź mnie w sieci",
      fandubsTitle: "Wybrane scenki fandubbowe",
      fandubsSub: "Nieoficjalne realizacje i trening warsztatowy z obrazem.",
      filterAll: "Wszystkie",
      filterDrama: "Dramat",
      filterComedy: "Komedia",
      filterSinging: "Śpiew",
      watchBtn: "Obejrzyj scenkę",
      officialTitle: "Oficjalne projekty",
      officialEmptyTitle: "Sekcja gotowa na nowe wyzwania",
      officialEmptyDesc: "Obecnie buduję portfolio oficjalnych realizacji dubbingowych. Szukasz głosu do swojego projektu? Odezwij się - chętnie wezmę udział w castingu lub nagraniach próbnych.",
      gearTitle: "Zaplecze sprzętowe i warunki",
      gearMic: "Mikrofon pojemnościowy Audio-Technica AT2020",
      gearInterface: "Interfejs audio Focusrite Scarlett Solo 3rd Gen",
      gearHeadphones: "Słuchawki studyjne Beyerdynamic DT 770",
      gearRoom: "Wygłuszone pomieszczenie bez echa (czysty sygnał RAW)",
      gearLocation: "Lokalizacja blisko Warszawy (szybki dojazd do studiów)",
      contactTitle: "Skontaktuj się",
      contactDesc: "Wycena zawsze indywidualna - z dużym naciskiem na projekty pro bono i non-profit. Napisz bezpośrednio lub złap mnie na TikToku.",
      copyEmailBtn: "Kopiuj e-mail",
      copiedMsg: "Skopiowano!"
    },
    en: {
      navAbout: "About",
      navDemo: "Demo",
      navFandubs: "Fandubs",
      navGear: "Studio",
      navContact: "Contact",
      heroBadge: "Voice Actor • Dubbing • Vocals",
      heroTitle: "Hi, I'm Johnny!",
      heroSubtitle: "Versatile voice, wide vocal range, and full dedication to every role. I specialize in character dubbing, animation, games, and vocal tracks.",
      heroAvailability: "Open to working with casting directors and studios - including non-profit / pro bono projects.",
      aboutTitle: "🎭 About My Voice",
      aboutText1: "I have a flexible, expressive voice with a wide range - covering teens, young adults, and distinct character roles (excluding small children and ultra-deep bass voices).",
      aboutText2: "Located right next to Warsaw, I can easily commute to local recording studios while also offering broadcast-quality remote recordings from my treated home booth.",
      demoTitle: "Main Voice Demo",
      demoDesc: "A showcase of my acting range in one track. Click a timestamp below to jump directly to a specific character style.",
      downloadBtn: "Download MP3",
      singingTitle: "🎤 Vocal / Singing Samples",
      socialsTitle: "Social Media",
      fandubsTitle: "Selected Fandub Scenes",
      fandubsSub: "Unofficial dubbing scenes and vocal acting practice.",
      filterAll: "All",
      filterDrama: "Drama",
      filterComedy: "Comedy",
      filterSinging: "Singing",
      watchBtn: "Watch Scene",
      officialTitle: "Official Credits",
      officialEmptyTitle: "Ready for Official Productions",
      officialEmptyDesc: "Currently expanding my official dubbing credits. Looking for a fresh voice for your project? Reach out for auditions or custom test reads.",
      gearTitle: "Home Studio & Setup",
      gearMic: "Audio-Technica AT2020 Condenser Microphone",
      gearInterface: "Focusrite Scarlett Solo 3rd Gen Audio Interface",
      gearHeadphones: "Beyerdynamic DT 770 Studio Headphones",
      gearRoom: "Acoustically treated, echo-free recording space",
      gearLocation: "Located near Warsaw (fast commute to studios)",
      contactTitle: "Get in Touch",
      contactDesc: "Custom rates tailored to your project - with a strong focus on pro bono and non-profit collaborations. Email me directly or message me on TikTok.",
      copyEmailBtn: "Copy Email",
      copiedMsg: "Copied!"
    }
  }
};
