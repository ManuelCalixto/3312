(() => {
  "use strict";

  // === DATOS DE KARAOKE SINCRONIZADOS CON assets/audio/chica-paranormal.mp3 (4:11) ===
  const KARAOKE_LINES = [
    { time: 0.0, text: "🎵 Dedicada a Sarabi Elizabeth · Mi 33 12 💜" },
    { time: 2.0, text: "«Ah, ¿estás grabando ahí?»" },
    { time: 6.0, text: "🌙 Hoy cumples 23 años iluminando mi universo ✨" },
    { time: 16.0, text: "👨‍🚀 Como Jin en The Astronaut, siempre orbitando tu luz..." },
    { time: 26.0, text: "🎶 Desliza hacia abajo y canta conmigo, 33 12 💜" },
    { time: 38.0, text: "O-O-Ovy On The Drums..." },
    { time: 41.0, text: "Tengo mil problemas que atormentan" },
    { time: 44.0, text: "y no me dejan tranquilo y solo" },
    { time: 47.0, text: "Cada vez me vuelvo un poco más loco" },
    { time: 49.5, text: "y esto está a punto de consumirme" },
    { time: 52.5, text: "Pero cuando ella me llama" },
    { time: 55.5, text: "olvidamos todo allá en la cama" },
    { time: 58.5, text: "No queremos ni mirar el tiempo" },
    { time: 62.0, text: "solo congelar nuestro momento" },
    { time: 66.0, text: "Pe-pero cuando ella me llama" },
    { time: 69.0, text: "olvidamos todo allá en la cama" },
    { time: 72.5, text: "No queremos ni mirar el tiempo" },
    { time: 76.0, text: "solo congelar nuestro momento" },
    { time: 80.0, text: "Ey, olvidemos de todo, nena, sin pensar en nada más" },
    { time: 84.0, text: "Cada vez que ella me mira tiene algo que me hace olvidar" },
    { time: 86.2, text: "de todo lo que me molesta" },
    { time: 88.2, text: "Una chica paranormal, no la puedo dejar jamás" },
    { time: 92.0, text: "Tiene algo que me lleva a que la vea cada vez más" },
    { time: 95.2, text: "Y yo sé bien cómo tú eres, pero no entiendo tus poderes" },
    { time: 98.8, text: "de hacer que me caiga en un limbo dentro de esas cuatro paredes" },
    { time: 102.0, text: "Siento que la vida y el estrés se juntan para atormentarme" },
    { time: 105.5, text: "y siguen mis pasos pa' ver cuándo falle" },
    { time: 108.0, text: "Pero cuando llama" },
    { time: 110.2, text: "olvidamos todo allá en la cama" },
    { time: 113.5, text: "No queremos ni mirar el tiempo" },
    { time: 117.0, text: "solo congelar nuestro momento" },
    { time: 121.0, text: "Pe-pero cuando ella me llama" },
    { time: 124.0, text: "olvidamos todo allá en la cama" },
    { time: 127.5, text: "No queremos ni mirar el tiempo" },
    { time: 131.0, text: "solo congelar nuestro momento" },
    { time: 135.5, text: "Yo, si te vería, yo te diría que seas mía de nuevo" },
    { time: 139.5, text: "La noche es fría y tu compañía me sacaría del miedo" },
    { time: 143.0, text: "que me generan todas estas complicaciones tan molestas" },
    { time: 146.5, text: "que solo quieren que termine la novela y..." },
    { time: 150.0, text: "Yo no te puedo olvidar y no me puedo escapar" },
    { time: 153.5, text: "Me tienes acorralado, estoy a tu voluntad" },
    { time: 157.0, text: "Ya no lo pensemos más y larguémonos de acá" },
    { time: 160.2, text: "que solo nos causa mal, yeah" },
    { time: 164.0, text: "Yo, querida mía, olvidémonos todo" },
    { time: 168.0, text: "y hagamos el mundo solo para nosotros" },
    { time: 171.5, text: "Empecemos a escaparnos de los monstruos del pasado" },
    { time: 175.0, text: "que nos tienen acechando, yeah" },
    { time: 178.0, text: "Tengo mil problemas que atormentan" },
    { time: 181.2, text: "y no me dejan tranquilo y solo (solo)" },
    { time: 184.5, text: "Cada vez me vuelvo un poco más loco" },
    { time: 187.2, text: "y esto está a punto de consumirme" },
    { time: 190.2, text: "Pero cuando ella me llama" },
    { time: 193.2, text: "olvidamos todo allá en la cama" },
    { time: 196.5, text: "No queremos ni mirar el tiempo" },
    { time: 200.0, text: "solo congelar nuestro momento" },
    { time: 203.5, text: "Pe-pero cuando ella me llama" },
    { time: 206.5, text: "olvidamos todo allá en la cama" },
    { time: 210.0, text: "No queremos ni mirar el tiempo" },
    { time: 213.5, text: "solo congelar nuestro momento" },
    { time: 218.0, text: "Shh... Ovy On The Drums, on the drums, on the drums" },
    { time: 224.0, text: "Paulo Londra, yeah — Big Ligas" },
    { time: 229.0, text: "Leones con Flow, baby, Los Mayores" },
    { time: 234.0, text: "The KristoMan... ¡Skere!" },
    { time: 240.0, text: "💜 ¡Feliz cumpleaños #23, Sarabi (mi 33 12)! 🎂✨" }
  ];

  // === SLIDES DINÁMICOS DEL ESCENARIO BTS & JIN ===
  const BTS_STAGE_SLIDES = [
    {
      src: "assets/bts/bts-purple-ocean.jpg",
      pos: "50% 50%",
      tag: "💜 ARMY PURPLE OCEAN",
      title: "Todo un universo morado iluminado por tus 23 años",
      desc: "Cada lucecita en este estadio representa un deseo bonito para ti hoy, Sarabi."
    },
    {
      src: "assets/bts/jin-concierto.jpg",
      pos: "50% 22%",
      tag: "🎤 JIN EN CONCIERTO",
      title: "Kim Seokjin cantando bajo las luces para mi 33 12",
      desc: "Como en Epiphany y Moon, hoy celebramos tu voz, tu risa y tu luz única."
    },
    {
      src: "assets/bts/bts-butter.jpg",
      pos: "50% 26%",
      tag: "✨ BTS · GOLDEN STAGE",
      title: "Brillas más que todo el oro en tu cumpleaños #23",
      desc: "Un escenario especial de BTS para acompañar cada paso que des este nuevo año."
    },
    {
      src: "assets/bts/jin-saludo.jpg",
      pos: "50% 18%",
      tag: "👋 SALUDO DE JIN",
      title: "«¡Feliz cumpleaños #23, Sarabi Elizabeth!»",
      desc: "Jin saludando con cariño a la cumpleañera más especial del planeta: mi 33 12."
    },
    {
      src: "assets/bts/bts-grupo.jpg",
      pos: "50% 22%",
      tag: "🌙 LOS 7 DE BTS",
      title: "Borahae hoy y siempre en tu vuelta al sol #23",
      desc: "Música, alegría y pura buena vibra para celebrar tu día al máximo."
    }
  ];

  // === 23 DESEOS PARA SUS 23 AÑOS ===
  const WISHES_23 = [
    "Que a tus 23 años nunca te falte esa risa contagiosa que ilumina todo a tu alrededor.",
    "Que cada día te sientas tan especial como Jin cantándote Moon bajo las estrellas.",
    "Que la vida te regale salud, calma y abrazos sinceros cada mañana.",
    "Que todos tus proyectos y metas de este año salgan aún mejor de lo que imaginas.",
    "Que nunca pierdas ese brillo único en tus ojos cuando hablas de lo que amas.",
    "Que la música que te hace feliz suene siempre en los momentos perfectos.",
    "Que tengas días ligeros donde lo único que sobre sean motivos para sonreír.",
    "Que jamás olvides lo increíble, valiosa y hermosa que eres, Sarabi.",
    "Que cada foto que te tomes guarde un recuerdo bonito que quieras volver a vivir.",
    "Que nunca te falten noches tranquilas, risas tontas y momentos para congelar el tiempo.",
    "Que la magia Borahae te abrace en los días grises y te recuerde cuánto vales.",
    "Que este año 23 esté lleno de sorpresas bonitas y noticias que te alegren el alma.",
    "Que la suerte te acompañe en cada paso que des y en cada decisión nueva.",
    "Que sigamos compartiendo canciones, bromas y recuerdos como el de nuestra foto favorita.",
    "Que el amor bonito te rodee siempre y nunca te falte quién te cuide y te admire.",
    "Que cada cumpleaños te encuentres más fuerte, más plena y más feliz que el anterior.",
    "Que tengas tardes llenas de tu comida favorita, buena música y cero estrés.",
    "Que el universo te devuelva multiplicado todo el cariño que entregas.",
    "Que nunca dejes de brillar con esa vibra tan tuya que hace especial a mi 33 12.",
    "Que tus 23 sean el inicio de una etapa llena de viajes, logros y alegría.",
    "Que la paz en tu corazón sea más grande que cualquier preocupación pasajera.",
    "Que siempre tengas a alguien que te recuerde: «Cuando estás conmigo, todo está bien».",
    "¡Feliz cumpleaños #23, Sarabi Elizabeth Vázquez Alquisiras! Hoy y siempre, Borahae mi 33 12 💜🌙"
  ];

  // === ELEMENTOS DEL DOM ===
  const body = document.body;
  const giftGate = document.getElementById("gift-gate");
  const btnEnterMusic = document.getElementById("btn-enter-music");
  const btnEnterSilent = document.getElementById("btn-enter-silent");
  const scrollProgressFill = document.getElementById("scroll-progress-fill");

  const bgAudio = document.getElementById("bg-audio");
  const btnPlayPause = document.getElementById("btn-play-pause");
  const btnSyncMode = document.getElementById("btn-sync-mode");
  const btnExpandKaraoke = document.getElementById("btn-expand-karaoke");
  const karaokeDrawer = document.getElementById("karaoke-drawer");
  const karaokeFullList = document.getElementById("karaoke-full-list");
  const vinylDisc = document.getElementById("vinyl-disc");
  const eqBars = document.getElementById("eq-bars");
  const lyricPrev = document.getElementById("lyric-prev");
  const lyricActive = document.getElementById("lyric-active");
  const lyricNext = document.getElementById("lyric-next");
  const lyricSweepFill = document.getElementById("lyric-sweep-fill");
  const audioSeek = document.getElementById("audio-seek");
  const timeCurrent = document.getElementById("time-current");
  const timeDuration = document.getElementById("time-duration");

  const btnBorahaeBurst = document.getElementById("btn-borahae-burst");
  const btnHeroCelebrate = document.getElementById("btn-hero-celebrate");
  const btnBlowCandle = document.getElementById("btn-blow-candle");
  const candleFlame = document.getElementById("candle-flame");
  const candleSmoke = document.getElementById("candle-smoke");
  const wishResult = document.getElementById("wish-result");

  const btsStageShell = document.getElementById("bts-stage-shell");
  const btsStageViewport = document.getElementById("bts-stage-viewport");
  const btsStageImg = document.getElementById("bts-stage-img");
  const btsStageTag = document.getElementById("bts-stage-tag");
  const btsStageTitle = document.getElementById("bts-stage-title");
  const btsStageDesc = document.getElementById("bts-stage-desc");
  const btsStageThumbs = document.getElementById("bts-stage-thumbs");
  const btnStagePrev = document.getElementById("btn-stage-prev");
  const btnStageNext = document.getElementById("btn-stage-next");

  const envelopeCard = document.getElementById("envelope-card");
  const btnOpenLetter = document.getElementById("btn-open-letter");
  const letterPaper = document.getElementById("letter-paper");
  const btnLetterHearts = document.getElementById("btn-letter-hearts");

  const oracleCounter = document.getElementById("oracle-counter");
  const oracleText = document.getElementById("oracle-text");
  const oracleStars = document.getElementById("oracle-stars");
  const btnPrevWish = document.getElementById("btn-prev-wish");
  const btnRandomWish = document.getElementById("btn-random-wish");
  const btnNextWish = document.getElementById("btn-next-wish");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  // === FONDO DE ESTRELLAS CÓSMICO ===
  function initCosmosCanvas() {
    const canvas = document.getElementById("cosmos-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = ["#ffffff", "#e0aaff", "#ffd166", "#ffafcc"];
    let stars = [];
    let width = 0;
    let height = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(130, Math.max(55, Math.floor((width * height) / 11500)));
      stars = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.7 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.025 + 0.008,
        color: palette[Math.floor(Math.random() * palette.length)]
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        star.phase += star.speed;
        const alpha = 0.25 + 0.7 * (0.5 + 0.5 * Math.sin(star.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
  }

  // === PARTÍCULAS BORAHAE ===
  function launchCelebration(originX, originY, count = 22) {
    const icons = ["💜", "✨", "🌙", "🎂", "⭐", "🩷"];
    const startX = typeof originX === "number" ? originX : window.innerWidth * 0.5;
    const startY = typeof originY === "number" ? originY : window.innerHeight * 0.45;

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "floating-particle";
      el.textContent = icons[i % icons.length];
      el.style.left = `${startX}px`;
      el.style.top = `${startY}px`;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 70 + Math.random() * 165;
      el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--dy", `${Math.sin(angle) * dist - 40}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 140}deg`);
      document.body.appendChild(el);
      el.addEventListener("animationend", () => el.remove(), { once: true });
    }
  }

  function burstFromElement(el, count = 20) {
    if (!el) {
      launchCelebration(undefined, undefined, count);
      return;
    }
    const rect = el.getBoundingClientRect();
    launchCelebration(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, count);
  }

  // === PUERTA DE ENTRADA ===
  body.classList.add("gate-locked");

  function closeGate(playMusic) {
    giftGate.classList.add("is-hidden");
    body.classList.remove("gate-locked");
    launchCelebration(window.innerWidth * 0.5, window.innerHeight * 0.5, 28);

    if (playMusic) {
      startAudioPlayback();
    } else {
      syncMode = "scroll";
      updateSyncButtonUI();
      updateKaraokeFromScroll();
    }
  }

  btnEnterMusic.addEventListener("click", () => closeGate(true));
  btnEnterSilent.addEventListener("click", () => closeGate(false));

  // === PROGRESO DE SCROLL Y REVELADO ===
  const revealItems = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  function getScrollRatio() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return Math.min(1, Math.max(0, window.scrollY / maxScroll));
  }

  // === MOTOR DE KARAOKE (AUDIO + SCROLL TÁCTIL) ===
  let syncMode = "audio";
  let isSeeking = false;
  let lastRenderedIdx = -1;
  const drawerButtons = [];

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  function buildFullLyricDrawer() {
    const frag = document.createDocumentFragment();
    KARAOKE_LINES.forEach((line) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = `${formatTime(line.time)}  ${line.text}`;
      btn.addEventListener("click", () => {
        bgAudio.currentTime = line.time;
        syncMode = "audio";
        updateSyncButtonUI();
        startAudioPlayback();
        renderKaraokeAtTime(line.time);
      });
      li.appendChild(btn);
      frag.appendChild(li);
      drawerButtons.push(btn);
    });
    karaokeFullList.appendChild(frag);
  }

  function findLineIndexByTime(t) {
    let idx = 0;
    for (let i = 0; i < KARAOKE_LINES.length; i++) {
      if (t >= KARAOKE_LINES[i].time) {
        idx = i;
      } else {
        break;
      }
    }
    return idx;
  }

  function renderKaraokeAtIndex(idx, lineProgress) {
    const total = KARAOKE_LINES.length;
    const safeIdx = Math.max(0, Math.min(total - 1, idx));
    const prevLine = safeIdx > 0 ? KARAOKE_LINES[safeIdx - 1].text : "♪ ...";
    const activeLine = KARAOKE_LINES[safeIdx].text;
    const nextLine = safeIdx + 1 < total ? KARAOKE_LINES[safeIdx + 1].text : "✨ Feliz Cumpleaños #23, 33 12 💜";

    if (lastRenderedIdx !== safeIdx) {
      lyricPrev.textContent = prevLine;
      lyricActive.textContent = activeLine;
      lyricNext.textContent = nextLine;

      if (lastRenderedIdx >= 0 && drawerButtons[lastRenderedIdx]) {
        drawerButtons[lastRenderedIdx].classList.remove("is-current");
      }
      if (drawerButtons[safeIdx]) {
        drawerButtons[safeIdx].classList.add("is-current");
        if (!karaokeDrawer.hidden) {
          const top = drawerButtons[safeIdx].offsetTop - karaokeDrawer.clientHeight * 0.4;
          karaokeDrawer.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      }
      lastRenderedIdx = safeIdx;
    }

    const clampedPct = Math.max(0, Math.min(100, lineProgress * 100));
    lyricSweepFill.style.width = `${clampedPct.toFixed(1)}%`;
  }

  function renderKaraokeAtTime(t) {
    const idx = findLineIndexByTime(t);
    const start = KARAOKE_LINES[idx].time;
    const duration = Number.isFinite(bgAudio.duration) && bgAudio.duration > 0 ? bgAudio.duration : 251;
    const end = idx + 1 < KARAOKE_LINES.length ? KARAOKE_LINES[idx + 1].time : duration;
    const span = Math.max(0.5, end - start);
    renderKaraokeAtIndex(idx, (t - start) / span);
  }

  function updateKaraokeFromScroll() {
    const ratio = getScrollRatio();
    const total = KARAOKE_LINES.length;
    const scaled = ratio * (total - 1);
    const idx = Math.floor(scaled);
    const progress = scaled - idx;
    renderKaraokeAtIndex(idx, progress);
  }

  function updateSyncButtonUI() {
    if (syncMode === "scroll") {
      btnSyncMode.textContent = "📜 Scroll";
      btnSyncMode.classList.add("is-scroll-mode");
    } else {
      btnSyncMode.textContent = "🎵 Audio";
      btnSyncMode.classList.remove("is-scroll-mode");
    }
  }

  function updatePlayingUI(isPlaying) {
    btnPlayPause.textContent = isPlaying ? "⏸" : "▶";
    vinylDisc.classList.toggle("is-spinning", isPlaying);
    eqBars.classList.toggle("is-active", isPlaying);
    if (btsStageShell) {
      btsStageShell.classList.toggle("is-pulsing", isPlaying);
    }
  }

  function startAudioPlayback() {
    const playPromise = bgAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          updatePlayingUI(true);
          syncMode = "audio";
          updateSyncButtonUI();
        })
        .catch(() => {
          updatePlayingUI(false);
        });
    } else {
      updatePlayingUI(!bgAudio.paused);
    }
  }

  btnPlayPause.addEventListener("click", () => {
    if (bgAudio.paused) {
      startAudioPlayback();
    } else {
      bgAudio.pause();
      updatePlayingUI(false);
    }
  });

  btnSyncMode.addEventListener("click", () => {
    syncMode = syncMode === "audio" ? "scroll" : "audio";
    updateSyncButtonUI();
    if (syncMode === "scroll") {
      updateKaraokeFromScroll();
    } else {
      renderKaraokeAtTime(bgAudio.currentTime || 0);
    }
  });

  btnExpandKaraoke.addEventListener("click", () => {
    const willOpen = karaokeDrawer.hidden;
    karaokeDrawer.hidden = !willOpen;
    btnExpandKaraoke.setAttribute("aria-expanded", String(willOpen));
    btnExpandKaraoke.textContent = willOpen ? "▼" : "▲";
    if (willOpen && drawerButtons[lastRenderedIdx]) {
      const top = drawerButtons[lastRenderedIdx].offsetTop - karaokeDrawer.clientHeight * 0.4;
      karaokeDrawer.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  });

  bgAudio.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(bgAudio.duration) && bgAudio.duration > 0) {
      timeDuration.textContent = formatTime(bgAudio.duration);
      audioSeek.max = String(bgAudio.duration);
    }
  });

  bgAudio.addEventListener("timeupdate", () => {
    const current = bgAudio.currentTime || 0;
    timeCurrent.textContent = formatTime(current);
    if (!isSeeking) {
      audioSeek.value = String(current);
    }
    if (syncMode === "audio" && !bgAudio.paused) {
      renderKaraokeAtTime(current);
    }
  });

  bgAudio.addEventListener("play", () => updatePlayingUI(true));
  bgAudio.addEventListener("pause", () => updatePlayingUI(false));
  bgAudio.addEventListener("ended", () => {
    updatePlayingUI(false);
    bgAudio.currentTime = 0;
    startAudioPlayback();
  });

  audioSeek.addEventListener("input", () => {
    isSeeking = true;
    const targetTime = Number(audioSeek.value);
    timeCurrent.textContent = formatTime(targetTime);
    if (syncMode === "audio") {
      renderKaraokeAtTime(targetTime);
    }
  });

  audioSeek.addEventListener("change", () => {
    bgAudio.currentTime = Number(audioSeek.value);
    isSeeking = false;
  });

  window.addEventListener(
    "scroll",
    () => {
      const ratio = getScrollRatio();
      scrollProgressFill.style.width = `${(ratio * 100).toFixed(1)}%`;

      if (syncMode === "scroll" || bgAudio.paused) {
        updateKaraokeFromScroll();
      }
    },
    { passive: true }
  );

  // === CELEBRACIÓN Y VELITA DE 23 AÑOS ===
  btnBorahaeBurst.addEventListener("click", () => burstFromElement(btnBorahaeBurst, 26));
  btnHeroCelebrate.addEventListener("click", () => burstFromElement(btnHeroCelebrate, 30));

  let candleLit = true;
  btnBlowCandle.addEventListener("click", () => {
    candleLit = !candleLit;
    if (!candleLit) {
      candleFlame.classList.add("is-out");
      candleSmoke.classList.remove("is-rising");
      void candleSmoke.offsetWidth;
      candleSmoke.classList.add("is-rising");
      btnBlowCandle.textContent = "🔥 Volver a encender la velita";
      wishResult.textContent =
        "✨ ¡Deseo pedido! Feliz #23 Sarabi, que todos tus sueños se cumplan, mi 33 12 💜";
      burstFromElement(btnBlowCandle, 32);
    } else {
      candleFlame.classList.remove("is-out");
      candleSmoke.classList.remove("is-rising");
      btnBlowCandle.textContent = "🕯️ Toca para pedir un deseo y soplar la vela";
      wishResult.textContent = "";
    }
  });

  // === PHOTOCARDS DE JIN 3D (CON INCLINACIÓN DINÁMICA + FLIP) ===
  document.querySelectorAll(".photocard").forEach((card) => {
    const inner = card.querySelector(".photocard-inner");
    const toggleCard = () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
      if (flipped) {
        burstFromElement(card, 10);
      }
    };

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch" || card.classList.contains("is-flipped")) return;
      const rect = card.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      inner.style.transform = `rotateY(${(nx * 14).toFixed(1)}deg) rotateX(${(-ny * 10).toFixed(1)}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      inner.style.transform = "";
    });

    card.addEventListener("click", () => {
      inner.style.transform = "";
      toggleCard();
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        inner.style.transform = "";
        toggleCard();
      }
    });
  });

  // === ESCENARIO DINÁMICO BTS & JIN ===
  let stageIdx = 0;
  let stageTimer = null;
  const stageThumbButtons = [];

  function showStageSlide(index) {
    stageIdx = (index + BTS_STAGE_SLIDES.length) % BTS_STAGE_SLIDES.length;
    const slide = BTS_STAGE_SLIDES[stageIdx];
    btsStageImg.classList.add("is-fading");

    setTimeout(() => {
      btsStageImg.src = slide.src;
      btsStageImg.style.objectPosition = slide.pos;
      btsStageImg.alt = slide.title;
      btsStageTag.textContent = slide.tag;
      btsStageTitle.textContent = slide.title;
      btsStageDesc.textContent = slide.desc;
      btsStageImg.classList.remove("is-fading");
    }, 160);

    stageThumbButtons.forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === stageIdx);
    });
  }

  function resetStageAutoplay() {
    if (stageTimer) clearInterval(stageTimer);
    stageTimer = setInterval(() => showStageSlide(stageIdx + 1), 4600);
  }

  function initBtsStage() {
    const frag = document.createDocumentFragment();
    BTS_STAGE_SLIDES.forEach((slide, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stage-thumb-btn" + (idx === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", slide.tag);
      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = slide.tag;
      img.style.objectPosition = slide.pos;
      btn.appendChild(img);
      btn.addEventListener("click", () => {
        showStageSlide(idx);
        resetStageAutoplay();
      });
      frag.appendChild(btn);
      stageThumbButtons.push(btn);
    });
    btsStageThumbs.appendChild(frag);

    btnStagePrev.addEventListener("click", () => {
      showStageSlide(stageIdx - 1);
      resetStageAutoplay();
    });

    btnStageNext.addEventListener("click", () => {
      showStageSlide(stageIdx + 1);
      resetStageAutoplay();
    });

    let stageTouchX = 0;
    btsStageViewport.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length === 1) stageTouchX = event.touches[0].clientX;
      },
      { passive: true }
    );
    btsStageViewport.addEventListener(
      "touchend",
      (event) => {
        if (event.changedTouches.length === 1) {
          const dx = event.changedTouches[0].clientX - stageTouchX;
          if (Math.abs(dx) > 40) {
            showStageSlide(dx > 0 ? stageIdx - 1 : stageIdx + 1);
            resetStageAutoplay();
          }
        }
      },
      { passive: true }
    );

    resetStageAutoplay();
  }

  // === CARTA INTERACTIVA ===
  btnOpenLetter.addEventListener("click", () => {
    envelopeCard.classList.add("is-open");
    btnOpenLetter.setAttribute("aria-expanded", "true");
    letterPaper.hidden = false;
    burstFromElement(envelopeCard, 26);
  });

  btnLetterHearts.addEventListener("click", () => burstFromElement(btnLetterHearts, 24));

  // === CONSTELACIÓN DE LOS 23 DESEOS ===
  let currentWishIndex = 0;
  const starDotButtons = [];

  function buildWishStars() {
    const frag = document.createDocumentFragment();
    WISHES_23.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "star-dot-btn" + (idx === 0 ? " is-active" : "");
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-label", `Ver deseo ${idx + 1}`);
      btn.addEventListener("click", () => {
        currentWishIndex = idx;
        renderWish();
        burstFromElement(btn, 8);
      });
      frag.appendChild(btn);
      starDotButtons.push(btn);
    });
    oracleStars.appendChild(frag);
  }

  function renderWish() {
    oracleCounter.textContent = `Deseo ${currentWishIndex + 1} de ${WISHES_23.length}`;
    oracleText.textContent = WISHES_23[currentWishIndex];
    starDotButtons.forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === currentWishIndex);
    });
  }

  btnNextWish.addEventListener("click", () => {
    currentWishIndex = (currentWishIndex + 1) % WISHES_23.length;
    renderWish();
    burstFromElement(btnNextWish, 10);
  });

  btnPrevWish.addEventListener("click", () => {
    currentWishIndex = (currentWishIndex - 1 + WISHES_23.length) % WISHES_23.length;
    renderWish();
  });

  btnRandomWish.addEventListener("click", () => {
    let nextIdx = Math.floor(Math.random() * WISHES_23.length);
    if (nextIdx === currentWishIndex) {
      nextIdx = (currentWishIndex + 1) % WISHES_23.length;
    }
    currentWishIndex = nextIdx;
    renderWish();
    burstFromElement(btnRandomWish, 14);
  });

  // === LIGHTBOX CON GESTOS TÁCTILES ===
  const polaroids = Array.from(document.querySelectorAll(".polaroid-card"));
  const galleryItems = polaroids.map((card) => {
    const img = card.querySelector("img");
    const caption = card.querySelector("figcaption");
    return {
      src: img ? img.getAttribute("src") : "",
      alt: img ? img.getAttribute("alt") : "",
      caption: caption ? caption.textContent.trim() : ""
    };
  });

  let activeLightboxIdx = 0;

  function showLightboxAt(index) {
    if (galleryItems.length === 0) return;
    activeLightboxIdx = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeLightboxIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightbox.hidden = false;
  }

  polaroids.forEach((card, idx) => {
    card.addEventListener("click", () => showLightboxAt(idx));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showLightboxAt(idx);
      }
    });
  });

  lightboxClose.addEventListener("click", () => {
    lightbox.hidden = true;
  });
  lightboxPrev.addEventListener("click", () => showLightboxAt(activeLightboxIdx - 1));
  lightboxNext.addEventListener("click", () => showLightboxAt(activeLightboxIdx + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.hidden = true;
    }
  });

  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length === 1) {
        touchStartX = event.touches[0].clientX;
      }
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (event) => {
      if (event.changedTouches.length === 1) {
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 45) {
          showLightboxAt(deltaX > 0 ? activeLightboxIdx - 1 : activeLightboxIdx + 1);
        }
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") lightbox.hidden = true;
    if (event.key === "ArrowLeft") showLightboxAt(activeLightboxIdx - 1);
    if (event.key === "ArrowRight") showLightboxAt(activeLightboxIdx + 1);
  });

  // === INICIALIZACIÓN ===
  initCosmosCanvas();
  buildFullLyricDrawer();
  initBtsStage();
  buildWishStars();
  renderWish();
  renderKaraokeAtTime(0);
})();
