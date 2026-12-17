(() => {
  "use strict";
  const config = window.NEW_YEAR_CONFIG;
  const $ = (id) => document.getElementById(id);
  const HASHES = {
    danilo: "ca1c59220b576e93586f29184b64fd479e0ff7a257c9d60ed31fd510ae7a7131",
    family: "5399026ca97a3c45dd4a7d4992510e60f0313f3c6b8ab815d296d3f819531378",
    german: "2da04ae793a362e73f98c5fa60f315a58a7c3745596d1a2109071118269acfa4",
    yulia: "bda823a8de46041830608acdc1bbe59965e41b2265d65702e9103ad8c484ab7e",
    eugene: "967ed375d05a1a7844fcb08ec94a634fb72a76dfd10874c6dc3d45bc900754ad",
    vasily: "877321bd5f46096657a0ee03d3c160dc60e059eab3a729982b7990444114fc0b",
    oleg: "4c653e00a17f59e4522c9407256e834e0195f5ef3bc51fb41e73016aec882f4a",
    max: "99337e768aba3cc354da63a2c43e6bd1682b08ec95da4f531fe2647c15b8ddce",
    eric: "d75ac35de82fff8ab3c564dea0f8d53792365e4120347dd8226daccd954c8543"
  };

  const copy = {
    ru: {
      header:"ЗИМНИЕ ПИСЬМА", back:"К ВЫБОРУ", private:"ЛИЧНОЕ ПОЗДРАВЛЕНИЕ",
      pinCopy:"Введи свой четырёхзначный код, чтобы открыть поздравление.",
      pinLabel:"Код доступа", submit:"ОТКРЫТЬ ПОЗДРАВЛЕНИЕ", pinFoot:"Код состоит из четырёх цифр.",
      wrong:"Код не подошёл. Попробуй ещё раз.", title:"С Новым<br>годом!", subtitle:"Это маленькое поздравление отправлено специально тебе.",
      location:"ДО ПОЛУНОЧИ У ТЕБЯ", caption:"НАЧИНАЕТСЯ НОВЫЙ ЦИКЛ", scroll:"ПРОКРУТИ ВНИЗ",
      letterIndex:"01 / ТВОЁ ПИСЬМО", letterEyebrow:"ЛИЧНОЕ СООБЩЕНИЕ", letterFront:"ОДНО НЕБОЛЬШОЕ ПИСЬМО",
      letterTitle:"Для тебя.", letterCopy:"Внутри кое-что хорошее.", open:"ОТКРЫТЬ ПИСЬМО",
      close:"СЛОЖИТЬ ПИСЬМО", wishCopy:"Загадай желание. Оно останется только твоим.", wish:"ЗАГАДАТЬ ЖЕЛАНИЕ",
      wishDone:"ЖЕЛАНИЕ ОТПРАВЛЕНО", timerIndex:"02 / ОБЩИЙ МОМЕНТ", timerEyebrow:"ТВОЙ НОВЫЙ ГОД",
      timerTitle:"Мы почти у цели.", zone:"ЧАСОВОЙ ПОЯС", days:"ДНЕЙ", hours:"ЧАСОВ", minutes:"МИНУТ", seconds:"СЕКУНД",
      locked:"ДОСТУП К ВИДЕО ЗАКРЫТ", ready:"ДОСТУП К ВИДЕО ОТКРЫТ", release:"ОТКРЫТИЕ",
      videoLocked:"ВИДЕО ПОКА ЗАКРЫТО", videoReady:"ВОЙТИ В НОВОГОДНЮЮ ТРАНСЛЯЦИЮ",
      videoMissing:"ССЫЛКА НА ВИДЕО НЕ ДОБАВЛЕНА",
      videoNote:"Доступ к видео откроется за пять минут до полуночи по твоему местному времени.",
      videoMissingNote:"Ссылка на YouTube ещё не добавлена. Видео станет доступно после настройки ссылки.",
      footer:"СДЕЛАНО НА РАССТОЯНИИ", change:"СМЕНИТЬ ПОЛУЧАТЕЛЯ",
      countdownBefore:"Мы почти у цели.", countdownOpen:"Пора встречать Новый год.", countdownAfter:"С Новым годом! Пусть он будет хорошим.",
      local:"МЕСТНОЕ ВРЕМЯ", publicTitle:"С Новым<br>годом!", publicSubtitle:"Открытое поздравление для всех, кто оказался здесь.",
      publicMessageTitle:"С Новым 2027 годом!"
    },
    uk: {
      header:"ЗИМОВІ ЛИСТИ", back:"ДО ВИБОРУ", private:"ОСОБИСТЕ ПРИВІТАННЯ",
      pinCopy:"Введи свій чотиризначний код, щоб відкрити привітання.",
      pinLabel:"Код доступу", submit:"ВІДКРИТИ ПРИВІТАННЯ", pinFoot:"Код складається з чотирьох цифр.",
      wrong:"Код не підійшов. Спробуй ще раз.", title:"З Новим<br>роком!", subtitle:"Це маленьке привітання створене спеціально для тебе.",
      location:"ДО ПІВНОЧІ У ТЕБЕ", caption:"ПОЧИНАЄТЬСЯ НОВИЙ ЦИКЛ", scroll:"ПРОКРУТИ ВНИЗ",
      letterIndex:"01 / ТВІЙ ЛИСТ", letterEyebrow:"ОСОБИСТЕ ПОВІДОМЛЕННЯ", letterFront:"ОДИН НЕВЕЛИКИЙ ЛИСТ",
      letterTitle:"Для тебе.", letterCopy:"Усередині є дещо хороше.", open:"ВІДКРИТИ ЛИСТ",
      close:"СКЛАСТИ ЛИСТ", wishCopy:"Загадай бажання. Воно залишиться тільки твоїм.", wish:"ЗАГАДАТИ БАЖАННЯ",
      wishDone:"БАЖАННЯ ВІДПРАВЛЕНО", timerIndex:"02 / СПІЛЬНА МИТЬ", timerEyebrow:"ТВІЙ НОВИЙ РІК",
      timerTitle:"Ми вже майже там.", zone:"ЧАСОВИЙ ПОЯС", days:"ДНІВ", hours:"ГОДИН", minutes:"ХВИЛИН", seconds:"СЕКУНД",
      locked:"ДОСТУП ДО ВІДЕО ЗАКРИТО", ready:"ДОСТУП ДО ВІДЕО ВІДКРИТО", release:"ВІДКРИТТЯ",
      videoLocked:"ВІДЕО ПОКИ ЗАКРИТЕ", videoReady:"УВІЙТИ В НОВОРІЧНУ ТРАНСЛЯЦІЮ",
      videoMissing:"ПОСИЛАННЯ НА ВІДЕО НЕ ДОДАНО",
      videoNote:"Доступ до відео відкриється за п'ять хвилин до півночі за твоїм місцевим часом.",
      videoMissingNote:"Посилання на YouTube ще не додано. Відео стане доступним після налаштування посилання.",
      footer:"СТВОРЕНО НА ВІДСТАНІ", change:"ЗМІНИТИ ОТРИМУВАЧА",
      countdownBefore:"Ми вже майже там.", countdownOpen:"Час зустрічати Новий рік.", countdownAfter:"З Новим роком! Нехай він буде добрим.",
      local:"МІСЦЕВИЙ ЧАС", publicTitle:"З Новим<br>роком!", publicSubtitle:"Відкрите привітання для всіх, хто опинився тут.",
      publicMessageTitle:"З Новим 2027 роком!"
    },
    en: {
      header:"WINTER LETTERS", back:"BACK TO SELECTION", private:"PRIVATE GREETING",
      pinCopy:"Enter your four-digit code to open your greeting.",
      pinLabel:"Access code", submit:"OPEN YOUR GREETING", pinFoot:"Your code contains four digits.",
      wrong:"That code didn't work. Please try again.", title:"A happy<br>new year!", subtitle:"A little greeting made especially for you.",
      location:"UNTIL MIDNIGHT WHERE YOU ARE", caption:"A NEW CYCLE BEGINS", scroll:"SCROLL TO EXPLORE",
      letterIndex:"01 / YOUR LETTER", letterEyebrow:"A PERSONAL MESSAGE", letterFront:"A LITTLE LETTER FOR YOU",
      letterTitle:"Just for you.", letterCopy:"There's something good inside.", open:"OPEN THE LETTER",
      close:"FOLD THE LETTER", wishCopy:"Make a wish. Keep it close.", wish:"MAKE A WISH",
      wishDone:"WISH SENT", timerIndex:"02 / ONE SHARED MOMENT", timerEyebrow:"YOUR LOCAL NEW YEAR",
      timerTitle:"We're almost there.", zone:"TIME ZONE", days:"DAYS", hours:"HOURS", minutes:"MINUTES", seconds:"SECONDS",
      locked:"VIDEO ACCESS LOCKED", ready:"VIDEO ACCESS OPEN", release:"RELEASE",
      videoLocked:"THE VIDEO IS NOT OPEN YET", videoReady:"ENTER THE NEW YEAR BROADCAST",
      videoMissing:"VIDEO LINK NOT ADDED",
      videoNote:"The video opens five minutes before midnight in your local time zone.",
      videoMissingNote:"The YouTube link has not been added yet. Video access will be available once configured.",
      footer:"MADE ACROSS TIME ZONES", change:"CHANGE RECIPIENT",
      countdownBefore:"We're almost there.", countdownOpen:"It's almost time to celebrate.", countdownAfter:"Happy New Year. May it be a good one.",
      local:"LOCAL TIME", publicTitle:"A happy<br>new year!", publicSubtitle:"An open greeting for everyone who found their way here.",
      publicMessageTitle:"Happy New Year 2027!"
    },
    krl: {
      header:"TALVIKIRJUT", back:"TAKAZ VALINTAH", private:"OMA TERVEHYS",
      pinCopy:"Kirjuta sinun neljä numerua, jotta avuat omua tervehysty.",
      pinLabel:"PÄÄSYKOODI", submit:"AVA TERVEHYS", pinFoot:"Koodis on neljä numerua.",
      wrong:"Koodi ei ole oigei. Koeta uvvessah.", title:"Hyviä<br>Uuttu Vuottu!", subtitle:"Tämä on pieni tervehys, kirjutettu erikse sinule.",
      location:"POLNOČU SINUN PAIKAS", caption:"UUZI VUOSI ALGAU", scroll:"MÄNE ALASPÄI",
      letterIndex:"01 / SINUN KIRJU", letterEyebrow:"OMA VIESTI", letterFront:"YKS PIENI KIRJU",
      letterTitle:"Sinule.", letterCopy:"Kirjus on jotai hyvyy.", open:"AVA KIRJU",
      close:"SULJE KIRJU", wishCopy:"Toivo ykši toivomus. Pidä se iččelläs.", wish:"TOIVO",
      wishDone:"TOIVOMUS ON LÄHETETTY", timerIndex:"02 / YHTEINE HETKI", timerEyebrow:"SINUN UUZ VUOSI",
      timerTitle:"Myö ollah jo likel.", zone:"AIKAVYÖHYKE", days:"PÄIVÄÄ", hours:"TUNNIT", minutes:"MINUUTIT", seconds:"SEKUNDAT",
      locked:"VIDEO EI OLE VIE AUKI", ready:"VIDEO ON AUKI", release:"AVAUTUMINEN",
      videoLocked:"VIDEO ON VIELÄ SULJETTU", videoReady:"MÄNE UUVVEN VUODEN LÄHETYKSEH",
      videoMissing:"VIDEO-LINKKU PUUTTUU",
      videoNote:"Video-linkku avautuu viisi minuttu enne puoliyötä sinun aikavyöhykkehes.",
      videoMissingNote:"YouTube-linkku ei ole vie lisätty.",
      footer:"TEHTY LOITTONA", change:"VAIHDA KIRJUN SAAJUA",
      countdownBefore:"Uuz vuosi on jo likel.", countdownOpen:"Nyt on aigu pruazniekah!", countdownAfter:"Hyviä Uuttu Vuottu! Olgah se hyvä.",
      local:"PAIKALLINE AIKU", publicTitle:"Hyviä<br>Uuttu Vuottu!", publicSubtitle:"Avoin tervehys kaikile, kudai löysi tie tänne.",
      publicMessageTitle:"Hyviä Uuttu Vuottu 2027!"
    }
  };

  let selectedKey = null;
  let currentLanguage = "ru";
  let currentCopy = copy.ru;
  let tickTimer = null;
  let wishSent = false;

  const gate = $("gate-screen");
  const pinScreen = $("pin-screen");
  const experience = $("experience");
  const pinInput = $("pin-input");
  const pinForm = $("pin-form");

  function showScreen(screen) {
    gate.hidden = screen !== "gate";
    pinScreen.hidden = screen !== "pin";
    experience.hidden = screen !== "experience";
    window.scrollTo({top:0,behavior:"instant"});
  }

  function getLanguage(key) {
    return key === "eric" ? "en" : key === "danilo" ? "uk" : key === "german" ? "krl" : "ru";
  }

  function openPin(key) {
    selectedKey = key;
    currentLanguage = getLanguage(key);
    currentCopy = copy[currentLanguage];
    const person = config.recipients[key];
    document.documentElement.lang = currentLanguage;
    $("pin-eyebrow").textContent = currentCopy.private;
    $("pin-title").textContent = person.name;
    $("pin-copy").textContent = currentCopy.pinCopy;
    $("pin-label").textContent = currentCopy.pinLabel;
    $("pin-submit").innerHTML = currentCopy.submit + " <span>↗</span>";
    $("pin-footnote").textContent = currentCopy.pinFoot;
    $("back-to-chooser").innerHTML = "← <span>" + currentCopy.back + "</span>";
    $("pin-error").textContent = "";
    pinInput.value = "";
    showScreen("pin");
    setTimeout(() => pinInput.focus(), 80);
  }

  async function hashPin(key, pin) {
    const input = new TextEncoder().encode("eli-new-year-2027:" + key + ":" + pin);
    const digest = await crypto.subtle.digest("SHA-256", input);
    return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,"0")).join("");
  }

  pinForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const pin = pinInput.value.trim();
    if (!/^\d{4}$/.test(pin)) {
      $("pin-error").textContent = currentCopy.wrong;
      pinInput.focus();
      return;
    }
    const submit = $("pin-submit");
    submit.disabled = true;
    try {
      const digest = await hashPin(selectedKey, pin);
      if (digest === HASHES[selectedKey]) {
        enterExperience(selectedKey);
      } else {
        $("pin-error").textContent = currentCopy.wrong;
        pinInput.value = "";
        pinInput.focus();
        pinScreen.querySelector(".pin-panel").classList.remove("shake");
        void pinScreen.querySelector(".pin-panel").offsetWidth;
        pinScreen.querySelector(".pin-panel").classList.add("shake");
      }
    } catch (error) {
      $("pin-error").textContent = currentCopy.wrong;
    } finally {
      submit.disabled = false;
    }
  });

  function enterExperience(key) {
    const person = key === "public" ? null : config.recipients[key];
    currentLanguage = person ? person.language : "ru";
    currentCopy = copy[currentLanguage] || copy.ru;
    document.documentElement.lang = currentLanguage;
    $("header-state").textContent = currentCopy.header;
    $("recipient-label").textContent = person ? (currentLanguage === "en" ? "A LETTER FOR " : currentLanguage === "uk" ? "ЛИСТ ДЛЯ " : currentLanguage === "krl" ? "KIRJU / " : "ПИСЬМО ДЛЯ ") + person.name.toUpperCase() : "ОБЩЕЕ ПОЗДРАВЛЕНИЕ / 2027";
    $("welcome-eyebrow").textContent = person ? person.eyebrow.toUpperCase() : config.publicGreeting.eyebrow.toUpperCase();
    $("welcome-title").innerHTML = currentCopy.title;
    $("welcome-subtitle").textContent = person ? currentCopy.subtitle : currentCopy.publicSubtitle;
    $("location-label").textContent = currentCopy.location;
    $("object-caption").textContent = currentCopy.caption;
    $("scroll-label").textContent = currentCopy.scroll;
    $("letter-index").textContent = currentCopy.letterIndex;
    $("letter-eyebrow").textContent = currentCopy.letterEyebrow;
    $("letter-front-label").textContent = currentCopy.letterFront;
    $("letter-front-title").textContent = currentCopy.letterTitle;
    $("letter-front-copy").textContent = currentCopy.letterCopy;
    $("open-letter").innerHTML = currentCopy.open + " <span>↗</span>";
    $("close-letter").innerHTML = "← <span>" + currentCopy.close + "</span>";
    $("message-eyebrow").textContent = person ? person.eyebrow.toUpperCase() : config.publicGreeting.eyebrow.toUpperCase();
    $("message-title").textContent = person ? person.title : currentCopy.publicMessageTitle;
    $("message-body").textContent = person ? person.message : config.publicGreeting.message;
    $("message-signoff").textContent = "— " + (person ? person.signoff : config.publicGreeting.signoff);
    $("wish-copy").textContent = currentCopy.wishCopy;
    $("wish-label").textContent = currentCopy.wish;
    $("timer-index").textContent = currentCopy.timerIndex;
    $("timer-eyebrow").textContent = currentCopy.timerEyebrow;
    $("countdown-heading").textContent = currentCopy.timerTitle;
    $("footer-note").textContent = currentCopy.footer;
    $("change-label").textContent = currentCopy.change;
    $("change-recipient").hidden = false;

    wishSent = false;
    $("wish-button").disabled = false;
    $("letter-card").classList.remove("is-open");
    $("letter-front").hidden = false;
    $("letter-inside").hidden = true;
    const zone = person ? person.timeZone : config.publicTimeZone;
    const place = person ? person.location : (currentLanguage === "en" ? "EVERYWHERE" : currentLanguage === "uk" ? "УСЮДИ" : "ДЛЯ ВСЕХ");
    setupClock(zone, place);
    showScreen("experience");
    $("header-state").textContent = currentCopy.header;
  }

  $("open-letter").addEventListener("click", () => {
    $("letter-card").classList.add("is-open");
    $("letter-front").hidden = true;
    $("letter-inside").hidden = false;
    playChime();
  });
  $("close-letter").addEventListener("click", () => {
    $("letter-card").classList.remove("is-open");
    $("letter-inside").hidden = true;
    $("letter-front").hidden = false;
  });

  $("wish-button").addEventListener("click", () => {
    if (wishSent) return;
    wishSent = true;
    $("wish-label").textContent = currentCopy.wishDone;
    $("wish-button").classList.add("wish-sent");
    $("wish-button").disabled = true;
    const rect = $("wish-button").getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    playChime();
  });

  $("back-to-chooser").addEventListener("click", () => showScreen("gate"));
  $("change-recipient").addEventListener("click", () => {
    selectedKey = null;
    clearInterval(tickTimer);
    showScreen("gate");
  });
  document.querySelectorAll("[data-recipient]").forEach(button => {
    button.addEventListener("click", () => openPin(button.dataset.recipient));
  });
  $("public-entry").addEventListener("click", () => enterExperience("public"));

  function localMidnightUtc(year, timeZone) {
    const desired = Date.UTC(year, 0, 1, 0, 0, 0);
    let guess = desired;
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone, year:"numeric", month:"2-digit", day:"2-digit",
      hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"
    });
    for (let i = 0; i < 5; i++) {
      const p = Object.fromEntries(parts.formatToParts(new Date(guess))
        .filter(x => x.type !== "literal").map(x => [x.type, Number(x.value)]));
      const represented = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
      const delta = desired - represented;
      guess += delta;
      if (delta === 0) break;
    }
    return guess;
  }

  function setupClock(zone, place) {
    clearInterval(tickTimer);
    const intlLanguage = currentLanguage === "krl" ? "en-GB" : currentLanguage;
    const target = localMidnightUtc(config.year, zone);
    const releaseAt = target - config.releaseAtLocalMidnightMinusMinutes * 60000;
    const dateFmt = new Intl.DateTimeFormat(intlLanguage, {
      timeZone: zone, year:"numeric", month: currentLanguage === "krl" ? "2-digit" : "long", day:"2-digit", hour:"2-digit", minute:"2-digit", hourCycle:"h23"
    });
    const timeFmt = new Intl.DateTimeFormat(intlLanguage, {
      timeZone: zone, hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"
    });
    $("timezone-note").textContent = currentCopy.zone + " / " + place + " · " + dateFmt.format(new Date(target));
    $("release-time").textContent = currentCopy.release + " / " + new Intl.DateTimeFormat(currentLanguage, {
      timeZone:zone, hour:"2-digit", minute:"2-digit", hourCycle:"h23"
    }).format(new Date(releaseAt)) + " · " + place;

    const link = $("video-link");
    const note = $("video-note");
    const url = config.youtubeUrl || "";
    const validUrl = /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(url);
    if (validUrl) link.href = url;
    else link.removeAttribute("href");

    const pad = n => String(n).padStart(2,"0");
    function tick() {
      const now = Date.now();
      const until = Math.max(0, target - now);
      const d = Math.floor(until / 86400000);
      const h = Math.floor(until % 86400000 / 3600000);
      const m = Math.floor(until % 3600000 / 60000);
      const s = Math.floor(until % 60000 / 1000);
      $("days").textContent = pad(d);
      $("hours").textContent = pad(h);
      $("minutes").textContent = pad(m);
      $("seconds").textContent = pad(s);
      $("local-label").textContent = currentCopy.local + " / " + timeFmt.format(new Date(now));
      const unlocked = now >= releaseAt;
      if (!unlocked) {
        $("countdown-heading").textContent = currentCopy.countdownBefore;
        $("release-status").textContent = currentCopy.locked;
        $("video-label").textContent = currentCopy.videoLocked;
        link.classList.add("is-locked");
        link.setAttribute("aria-disabled","true");
        link.setAttribute("tabindex","-1");
      } else if (!validUrl) {
        $("countdown-heading").textContent = now < target ? currentCopy.countdownOpen : currentCopy.countdownAfter;
        $("release-status").textContent = currentCopy.ready;
        $("video-label").textContent = currentCopy.videoMissing;
        link.classList.add("is-locked");
        link.setAttribute("aria-disabled","true");
        link.setAttribute("tabindex","-1");
      } else {
        $("countdown-heading").textContent = now < target ? currentCopy.countdownOpen : currentCopy.countdownAfter;
        $("release-status").textContent = currentCopy.ready;
        $("video-label").textContent = currentCopy.videoReady;
        link.classList.remove("is-locked");
        link.removeAttribute("aria-disabled");
        link.removeAttribute("tabindex");
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      note.textContent = validUrl ? currentCopy.videoNote : currentCopy.videoMissingNote;
    }
    tick();
    tickTimer = setInterval(tick, 250);
  }

  // Lightweight, original chime generated only after a user gesture.
  let audioContext = null;
  function playChime() {
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") audioContext.resume();
      [0, 1, 2].forEach((i) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const start = audioContext.currentTime + i * 0.16;
        oscillator.type = "sine";
        oscillator.frequency.value = [880, 1174.66, 1568][i];
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.08, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.7);
      });
    } catch (_) { /* audio is optional */ }
  }

  // Snowfall and wish sparkles.
  const canvas = $("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, flakes = [], sparks = [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = width + "px"; canvas.style.height = height + "px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    flakes = Array.from({length: reducedMotion ? 18 : 72}, () => ({
      x:Math.random()*width, y:Math.random()*height, r:Math.random()*1.7+.35,
      speed:Math.random()*.55+.15, drift:(Math.random()-.5)*.35, alpha:Math.random()*.55+.15
    }));
  }
  function burst(x,y) {
    for (let i=0;i<70;i++) {
      const angle = Math.random()*Math.PI*2;
      const speed = Math.random()*3.8+1;
      sparks.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,size:Math.random()*3+1});
    }
  }
  function drawCanvas() {
    ctx.clearRect(0,0,width,height);
    for (const f of flakes) {
      f.y += f.speed; f.x += f.drift;
      if (f.y > height+5) {f.y=-5;f.x=Math.random()*width;}
      if (f.x < -5) f.x=width+5;
      if (f.x > width+5) f.x=-5;
      ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
      ctx.fillStyle="rgba(240,244,230,"+f.alpha+")";ctx.fill();
    }
    sparks = sparks.filter(p=>p.life>0);
    for (const p of sparks) {
      p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.985;p.life-=.014;
      ctx.beginPath();ctx.arc(p.x,p.y,p.size*p.life,0,Math.PI*2);
      ctx.fillStyle="rgba(213,255,72,"+p.life+")";ctx.fill();
    }
    if (!reducedMotion) requestAnimationFrame(drawCanvas);
  }
  resizeCanvas();
  drawCanvas();
  window.addEventListener("resize", resizeCanvas);

  showScreen("gate");
})();