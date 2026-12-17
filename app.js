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
    eric: "d75ac35de82fff8ab3c564dea0f8d53792365e4120347dd8226daccd954c8543",
  };

  const copy = {
    ru: {
      header: "ЗИМНИЕ ПИСЬМА",
      back: "К ВЫБОРУ",
      private: "ЛИЧНОЕ ПОЗДРАВЛЕНИЕ",
      pinCopy: "Введи свой четырёхзначный код, чтобы открыть поздравление.",
      pinLabel: "Код доступа",
      submit: "ОТКРЫТЬ ПОЗДРАВЛЕНИЕ",
      pinFoot: "Код состоит из четырёх цифр.",
      wrong: "Код не подошёл. Попробуй ещё раз.",
      title: "С Новым<br>годом!",
      subtitle: "Это маленькое поздравление отправлено специально тебе.",
      location: "ДО ПОЛУНОЧИ У ТЕБЯ",
      caption: "НАЧИНАЕТСЯ НОВЫЙ ЦИКЛ",
      scroll: "ПРОКРУТИ ВНИЗ",
      letterIndex: "01 / ТВОЁ ПИСЬМО",
      letterEyebrow: "ЛИЧНОЕ СООБЩЕНИЕ",
      letterFront: "ОДНО НЕБОЛЬШОЕ ПИСЬМО",
      letterTitle: "Для тебя.",
      letterCopy: "Внутри кое-что хорошее.",
      open: "ОТКРЫТЬ ПИСЬМО",
      close: "СЛОЖИТЬ ПИСЬМО",
      wishCopy: "Загадай желание. Оно останется только твоим.",
      wish: "ЗАГАДАТЬ ЖЕЛАНИЕ",
      wishDone: "ЖЕЛАНИЕ ОТПРАВЛЕНО",
      timerIndex: "03 / ОБЩИЙ МОМЕНТ",
      timerEyebrow: "ТВОЙ НОВЫЙ ГОД",
      timerTitle: "Мы почти у цели.",
      zone: "ЧАСОВОЙ ПОЯС",
      days: "ДНЕЙ",
      hours: "ЧАСОВ",
      minutes: "МИНУТ",
      seconds: "СЕКУНД",
      locked: "ДОСТУП К ВИДЕО ЗАКРЫТ",
      ready: "ДОСТУП К ВИДЕО ОТКРЫТ",
      release: "ОТКРЫТИЕ",
      videoLocked: "ВИДЕО ПОКА ЗАКРЫТО",
      videoReady: "ВОЙТИ В НОВОГОДНЮЮ ТРАНСЛЯЦИЮ",
      videoMissing: "ССЫЛКА НА ВИДЕО НЕ ДОБАВЛЕНА",
      videoNote:
        "Доступ к видео откроется за пять минут до полуночи по твоему местному времени.",
      videoMissingNote:
        "Ссылка на YouTube ещё не добавлена. Видео станет доступно после настройки ссылки.",
      footer: "СДЕЛАНО НА РАССТОЯНИИ",
      change: "СМЕНИТЬ ПОЛУЧАТЕЛЯ",
      countdownBefore: "Мы почти у цели.",
      countdownOpen: "Пора встречать Новый год.",
      countdownAfter: "С Новым годом! Пусть он будет хорошим.",
      local: "МЕСТНОЕ ВРЕМЯ",
      publicTitle: "С Новым<br>годом!",
      publicSubtitle: "Открытое поздравление для всех, кто оказался здесь.",
      publicMessageTitle: "С Новым 2027 годом!",
      questIndex: "02 / ТВОЙ МАЛЕНЬКИЙ КВЕСТ",
      questEyebrow: "ПЕРСОНАЛЬНОЕ ЗАДАНИЕ",
      questHintLabel: "ПОДСКАЗКА",
      questHideHintLabel: "СКРЫТЬ ПОДСКАЗКУ",
      questResetLabel: "НАЧАТЬ ЗАНОВО",
      questCheckLabel: "ПРОВЕРИТЬ",
      questRewardLabel: "ТВОЙ ЗНАК 2027",
      questWrong: "Пока не совпало. Попробуй ещё раз.",
      questProgress: "ПРОГРЕСС",
      questInstruction: "Открой все предметы, затем нажми «Проверить».",
      questNeedMore: "Исследуй все предметы, прежде чем завершить сцену.",
      questChooseMode: "Выбери, как коллаж встретится со зрителем.",
      questModeChosen: "Режим выбран. Теперь можно завершить сцену.",
      questQuietMode: "ТИХАЯ ВЫСТАВКА",
      questAftermathMode: "МЕДИА-ОТКЛИК",
      questPointLabel: "Точка",
      questCardBackLabel: "Закрытая карточка",
      questFrequencyLabel: "Частота",
      questLanternLabel: "Фонарь",
      questGearLabel: "Шестерёнка",
      questStageLabel: "Игровое поле",
      questPlaySignalLabel: "ПРОИГРАТЬ СИГНАЛ",
      questInstructions: {
        path: "Нажимай точки по очереди, не перескакивая через шаги.",
        memory:
          "Открывай по две карточки и запоминай, где спрятаны одинаковые символы.",
        order:
          "Выбирай символы в правильном порядке. Ошибка сбросит текущую последовательность.",
        pattern: "Отметь нужные точки на сетке, затем нажми «Проверить».",
        dial: "Меняй значения регуляторов кнопками − и +, затем проверь результат.",
        cipher:
          "Сопоставь символы с числами в ключе и выбери четыре цифры по порядку.",
        gears:
          "Нажимай на шестерёнки, чтобы поворачивать их на четверть оборота.",
        balance:
          "Распредели искры между тремя фонарями кнопками − и +, затем проверь сумму.",
        rhythm:
          "Повтори последовательность, нажимая четыре пронумерованные площадки.",
      },
    },
    uk: {
      header: "ЗИМОВІ ЛИСТИ",
      back: "ДО ВИБОРУ",
      private: "ОСОБИСТЕ ПРИВІТАННЯ",
      pinCopy: "Введи свій чотиризначний код, щоб відкрити привітання.",
      pinLabel: "Код доступу",
      submit: "ВІДКРИТИ ПРИВІТАННЯ",
      pinFoot: "Код складається з чотирьох цифр.",
      wrong: "Код не підійшов. Спробуй ще раз.",
      title: "З Новим<br>роком!",
      subtitle: "Це маленьке привітання створене спеціально для тебе.",
      location: "ДО ПІВНОЧІ У ТЕБЕ",
      caption: "ПОЧИНАЄТЬСЯ НОВИЙ ЦИКЛ",
      scroll: "ПРОКРУТИ ВНИЗ",
      letterIndex: "01 / ТВІЙ ЛИСТ",
      letterEyebrow: "ОСОБИСТЕ ПОВІДОМЛЕННЯ",
      letterFront: "ОДИН НЕВЕЛИКИЙ ЛИСТ",
      letterTitle: "Для тебе.",
      letterCopy: "Усередині є дещо хороше.",
      open: "ВІДКРИТИ ЛИСТ",
      close: "СКЛАСТИ ЛИСТ",
      wishCopy: "Загадай бажання. Воно залишиться тільки твоїм.",
      wish: "ЗАГАДАТИ БАЖАННЯ",
      wishDone: "БАЖАННЯ ВІДПРАВЛЕНО",
      timerIndex: "03 / СПІЛЬНА МИТЬ",
      timerEyebrow: "ТВІЙ НОВИЙ РІК",
      timerTitle: "Ми вже майже там.",
      zone: "ЧАСОВИЙ ПОЯС",
      days: "ДНІВ",
      hours: "ГОДИН",
      minutes: "ХВИЛИН",
      seconds: "СЕКУНД",
      locked: "ДОСТУП ДО ВІДЕО ЗАКРИТО",
      ready: "ДОСТУП ДО ВІДЕО ВІДКРИТО",
      release: "ВІДКРИТТЯ",
      videoLocked: "ВІДЕО ПОКИ ЗАКРИТЕ",
      videoReady: "УВІЙТИ В НОВОРІЧНУ ТРАНСЛЯЦІЮ",
      videoMissing: "ПОСИЛАННЯ НА ВІДЕО НЕ ДОДАНО",
      videoNote:
        "Доступ до відео відкриється за п'ять хвилин до півночі за твоїм місцевим часом.",
      videoMissingNote:
        "Посилання на YouTube ще не додано. Відео стане доступним після налаштування посилання.",
      footer: "СТВОРЕНО НА ВІДСТАНІ",
      change: "ЗМІНИТИ ОТРИМУВАЧА",
      countdownBefore: "Ми вже майже там.",
      countdownOpen: "Час зустрічати Новий рік.",
      countdownAfter: "З Новим роком! Нехай він буде добрим.",
      local: "МІСЦЕВИЙ ЧАС",
      publicTitle: "З Новим<br>роком!",
      publicSubtitle: "Відкрите привітання для всіх, хто опинився тут.",
      publicMessageTitle: "З Новим 2027 роком!",
      questIndex: "02 / ТВІЙ НЕВЕЛИКИЙ КВЕСТ",
      questEyebrow: "ОСОБИСТЕ ЗАВДАННЯ",
      questHintLabel: "ПІДКАЗКА",
      questHideHintLabel: "СХОВАТИ ПІДКАЗКУ",
      questResetLabel: "ПОЧАТИ ЗНОВУ",
      questCheckLabel: "ПЕРЕВІРИТИ",
      questRewardLabel: "ТВІЙ ЗНАК 2027",
      questWrong: "Поки не збіглося. Спробуй ще раз.",
      questProgress: "ПРОГРЕС",
      questInstruction: "Відкрий усі предмети, потім натисни «Перевірити».",
      questNeedMore: "Досліди всі предмети, перш ніж завершити сцену.",
      questChooseMode: "Обери, як колаж взаємодіє з глядачем.",
      questModeChosen: "Режим обрано. Тепер можна завершити сцену.",
      questQuietMode: "ТИХА ВИСТАВКА",
      questAftermathMode: "МЕДІАВІДГУК",
      questPointLabel: "Точка",
      questCardBackLabel: "Закрита картка",
      questFrequencyLabel: "Частота",
      questLanternLabel: "Ліхтар",
      questGearLabel: "Шестерня",
      questStageLabel: "Ігрове поле",
      questPlaySignalLabel: "ПРОГРАТИ СИГНАЛ",
      questInstructions: {
        path: "Натискай точки по черзі, не пропускаючи кроків.",
        memory:
          "Відкривай по дві картки й запам'ятовуй, де сховані однакові символи.",
        order:
          "Обирай символи в правильному порядку. Помилка скине поточну послідовність.",
        pattern: "Познач потрібні точки на сітці, потім натисни «Перевірити».",
        dial: "Змінюй значення регуляторів кнопками − і +, потім перевір результат.",
        cipher:
          "Зістав символи з числами в ключі та обери чотири цифри по черзі.",
        gears: "Натискай на шестерні, щоб повертати їх на чверть оберту.",
        balance:
          "Розподіли іскри між трьома ліхтарями кнопками − і +, потім перевір суму.",
        rhythm:
          "Повтори послідовність, натискаючи чотири пронумеровані майданчики.",
      },
    },
    en: {
      header: "WINTER LETTERS",
      back: "BACK TO SELECTION",
      private: "PRIVATE GREETING",
      pinCopy: "Enter your four-digit code to open your greeting.",
      pinLabel: "Access code",
      submit: "OPEN YOUR GREETING",
      pinFoot: "Your code contains four digits.",
      wrong: "That code didn't work. Please try again.",
      title: "A happy<br>new year!",
      subtitle: "A little greeting made especially for you.",
      location: "UNTIL MIDNIGHT WHERE YOU ARE",
      caption: "A NEW CYCLE BEGINS",
      scroll: "SCROLL TO EXPLORE",
      letterIndex: "01 / YOUR LETTER",
      letterEyebrow: "A PERSONAL MESSAGE",
      letterFront: "A LITTLE LETTER FOR YOU",
      letterTitle: "Just for you.",
      letterCopy: "There's something good inside.",
      open: "OPEN THE LETTER",
      close: "FOLD THE LETTER",
      wishCopy: "Make a wish. Keep it close.",
      wish: "MAKE A WISH",
      wishDone: "WISH SENT",
      timerIndex: "03 / ONE SHARED MOMENT",
      timerEyebrow: "YOUR LOCAL NEW YEAR",
      timerTitle: "We're almost there.",
      zone: "TIME ZONE",
      days: "DAYS",
      hours: "HOURS",
      minutes: "MINUTES",
      seconds: "SECONDS",
      locked: "VIDEO ACCESS LOCKED",
      ready: "VIDEO ACCESS OPEN",
      release: "RELEASE",
      videoLocked: "THE VIDEO IS NOT OPEN YET",
      videoReady: "ENTER THE NEW YEAR BROADCAST",
      videoMissing: "VIDEO LINK NOT ADDED",
      videoNote:
        "The video opens five minutes before midnight in your local time zone.",
      videoMissingNote:
        "The YouTube link has not been added yet. Video access will be available once configured.",
      footer: "MADE ACROSS TIME ZONES",
      change: "CHANGE RECIPIENT",
      countdownBefore: "We're almost there.",
      countdownOpen: "It's almost time to celebrate.",
      countdownAfter: "Happy New Year. May it be a good one.",
      local: "LOCAL TIME",
      publicTitle: "A happy<br>new year!",
      publicSubtitle: "An open greeting for everyone who found their way here.",
      publicMessageTitle: "Happy New Year 2027!",
      questIndex: "02 / YOUR LITTLE QUEST",
      questEyebrow: "A PERSONAL CHALLENGE",
      questHintLabel: "SHOW A HINT",
      questHideHintLabel: "HIDE THE HINT",
      questResetLabel: "START AGAIN",
      questCheckLabel: "CHECK",
      questRewardLabel: "YOUR 2027 MARK",
      questWrong: "Not quite. Give it another try.",
      questProgress: "PROGRESS",
      questInstruction: "Reveal every object, then press Check.",
      questNeedMore: "Explore every object before finishing the scene.",
      questChooseMode: "Choose how the collage meets its audience.",
      questModeChosen: "Mode selected. You can finish the scene now.",
      questQuietMode: "QUIET EXHIBITION",
      questAftermathMode: "MEDIA AFTERMATH",
      questPointLabel: "Point",
      questCardBackLabel: "Face-down card",
      questFrequencyLabel: "Frequency",
      questLanternLabel: "Lantern",
      questGearLabel: "Gear",
      questStageLabel: "Game board",
      questPlaySignalLabel: "PLAY THE SIGNAL",
      questInstructions: {
        path: "Select the points in order without skipping a step.",
        memory:
          "Turn over two cards at a time and remember where each symbol appears.",
        order:
          "Choose the symbols in the correct order. A wrong choice resets the sequence.",
        pattern:
          "Select the required points on the grid, then check your answer.",
        dial: "Adjust each dial with − and +, then check the result.",
        cipher:
          "Match the symbols to the numbers in the key and enter the four digits in order.",
        gears: "Tap the gears to rotate them by a quarter turn.",
        balance:
          "Distribute the sparks among the three lanterns with − and +, then check the total.",
        rhythm: "Repeat the pattern by tapping the four numbered pads.",
      },
    },
    krl: {
      header: "TALVIKIRJUT",
      back: "TAKAZ VALINTAH",
      private: "OMA TERVEHYS",
      pinCopy: "Kirjuta sinun neljä numerua, jotta avuat omua tervehysty.",
      pinLabel: "PÄÄSYKOODI",
      submit: "AVA TERVEHYS",
      pinFoot: "Koodis on neljä numerua.",
      wrong: "Koodi ei ole oigei. Koeta uvvessah.",
      title: "Hyviä<br>Uuttu Vuottu!",
      subtitle: "Tämä on pieni tervehys, kirjutettu erikse sinule.",
      location: "POLNOČU SINUN PAIKAS",
      caption: "UUZI VUOSI ALGAU",
      scroll: "MÄNE ALASPÄI",
      letterIndex: "01 / SINUN KIRJU",
      letterEyebrow: "OMA VIESTI",
      letterFront: "YKS PIENI KIRJU",
      letterTitle: "Sinule.",
      letterCopy: "Kirjus on jotai hyvyy.",
      open: "AVA KIRJU",
      close: "SULJE KIRJU",
      wishCopy: "Toivo ykši toivomus. Pidä se iččelläs.",
      wish: "TOIVO",
      wishDone: "TOIVOMUS ON LÄHETETTY",
      timerIndex: "03 / YHTEINE HETKI",
      timerEyebrow: "SINUN UUZ VUOSI",
      timerTitle: "Myö ollah jo likel.",
      zone: "AIKAVYÖHYKE",
      days: "PÄIVÄÄ",
      hours: "TUNNIT",
      minutes: "MINUUTIT",
      seconds: "SEKUNDAT",
      locked: "VIDEO EI OLE VIE AUKI",
      ready: "VIDEO ON AUKI",
      release: "AVAUTUMINEN",
      videoLocked: "VIDEO ON VIELÄ SULJETTU",
      videoReady: "MÄNE UUVVEN VUODEN LÄHETYKSEH",
      videoMissing: "VIDEO-LINKKU PUUTTUU",
      videoNote:
        "Video-linkku avautuu viisi minuttu enne puoliyötä sinun aikavyöhykkehes.",
      videoMissingNote: "YouTube-linkku ei ole vie lisätty.",
      footer: "TEHTY LOITTONA",
      change: "VAIHDA KIRJUN SAAJUA",
      countdownBefore: "Uuz vuosi on jo likel.",
      countdownOpen: "Nyt on aigu pruazniekah!",
      countdownAfter: "Hyviä Uuttu Vuottu! Olgah se hyvä.",
      local: "PAIKALLINE AIKU",
      publicTitle: "Hyviä<br>Uuttu Vuottu!",
      publicSubtitle: "Avoin tervehys kaikile, kudai löysi tie tänne.",
      publicMessageTitle: "Hyviä Uuttu Vuottu 2027!",
      questIndex: "02 / SINUN PIENI TEHTÄVY",
      questEyebrow: "OMA TEHTÄVY",
      questHintLabel: "VIHJE",
      questHideHintLabel: "PEITÄ VIHJE",
      questResetLabel: "ALOITA UUDESTAH",
      questCheckLabel: "TARKISTA",
      questRewardLabel: "SINUN VUODEN 2027 MERKKI",
      questWrong: "Ei vie oigein. Koeta uvvessah.",
      questProgress: "EDISTYS",
      questInstruction: "Avaa kaikki esinehet, sit paina Tarkista.",
      questNeedMore: "Löyä kaikki esinehet enne scene valmistelemist.",
      questChooseMode: "Väljii, miten kollaasi kohtuu katsojan.",
      questModeChosen: "Tapa on valittu. Nyt voit valmistaa scenen.",
      questQuietMode: "HILJANE NÄYTTELY",
      questAftermathMode: "MEDIA-VASTAKAIKU",
      questPointLabel: "Kohtu",
      questCardBackLabel: "Suljettu kortti",
      questFrequencyLabel: "Taajuus",
      questLanternLabel: "Lyhty",
      questGearLabel: "Ratas",
      questStageLabel: "Pelukenttä",
      questPlaySignalLabel: "SOITA SIGUALI",
      questInstructions: {
        path: "Paina kohtii järjestykses, älä jätä askelta väliin.",
        memory:
          "Ava kaksi korttii kerral da muista, missä samanlaiset merkit ollah.",
        order:
          "Valiče merkit oigehas järjestykses. Väärä valinta alottaa järjestyksen uvvessah.",
        pattern: "Merkitse tarpelliset kohat ruudos da tarkista vastaus.",
        dial: "Säädä nupit − da + painikkeil, sit tarkista tulos.",
        cipher:
          "Yhdistä merkit numeroloih taulukos da valiče neljä numerua järjestykses.",
        gears: "Paina rattahia, jotta pyörität niit neljänneksen.",
        balance:
          "Jua kipunat kolmen lyhtyn kesken − da + painikkeil, sit tarkista yhtehmäärä.",
        rhythm: "Toista järjestys painamal neljä numeruallista painiketta.",
      },
    },
  };

  let selectedKey = null;
  let currentLanguage = "ru";
  let currentCopy = copy.ru;
  let tickTimer = null;
  let wishSent = false;
  let questState = null;

  const gate = $("gate-screen");
  const pinScreen = $("pin-screen");
  const experience = $("experience");
  const pinInput = $("pin-input");
  const pinForm = $("pin-form");

  function showScreen(screen) {
    gate.hidden = screen !== "gate";
    pinScreen.hidden = screen !== "pin";
    experience.hidden = screen !== "experience";
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function getLanguage(key) {
    return key === "eric"
      ? "en"
      : key === "danilo"
        ? "uk"
        : key === "german"
          ? "krl"
          : "ru";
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
    const input = new TextEncoder().encode(
      "eli-new-year-2027:" + key + ":" + pin,
    );
    const digest = await crypto.subtle.digest("SHA-256", input);
    return Array.from(new Uint8Array(digest), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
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
    $("recipient-label").textContent = person
      ? (currentLanguage === "en"
          ? "A LETTER FOR "
          : currentLanguage === "uk"
            ? "ЛИСТ ДЛЯ "
            : currentLanguage === "krl"
              ? "KIRJU / "
              : "ПИСЬМО ДЛЯ ") + person.name.toUpperCase()
      : "ОБЩЕЕ ПОЗДРАВЛЕНИЕ / 2027";
    $("welcome-eyebrow").textContent = person
      ? person.eyebrow.toUpperCase()
      : config.publicGreeting.eyebrow.toUpperCase();
    $("welcome-title").innerHTML = currentCopy.title;
    $("welcome-subtitle").textContent = person
      ? currentCopy.subtitle
      : currentCopy.publicSubtitle;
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
    $("message-eyebrow").textContent = person
      ? person.eyebrow.toUpperCase()
      : config.publicGreeting.eyebrow.toUpperCase();
    $("message-title").textContent = person
      ? person.title
      : currentCopy.publicMessageTitle;
    $("message-body").textContent = person
      ? person.message
      : config.publicGreeting.message;
    $("message-signoff").textContent =
      "— " + (person ? person.signoff : config.publicGreeting.signoff);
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
    const place = person
      ? person.location
      : currentLanguage === "en"
        ? "EVERYWHERE"
        : currentLanguage === "uk"
          ? "УСЮДИ"
          : "ДЛЯ ВСЕХ";
    setupQuest(key);
    setupClock(zone, place);
    showScreen("experience");
    $("header-state").textContent = currentCopy.header;
  }

  const QUEST_ITEMS = {
    ru: {
      signal: [
        ["✉", "Открытка", "Письмо без адреса"],
        ["⌁", "Тропа", "След на снегу"],
        ["✳", "Фонарь", "Тёплая точка"],
      ],
      table: [
        ["🍊", "Мандарины", "Праздничный стол"],
        ["⌂", "Дом", "Место встречи"],
        ["✧", "Свеча", "Мягкий свет"],
        ["❄", "Снег", "Зимнее окно"],
      ],
      north: [
        ["❄", "Снежинка", "Первый знак"],
        ["✧", "Звезда", "Ночной свет"],
        ["◇", "Кристалл", "Ледяная грань"],
        ["✳", "Искра", "Последний знак"],
      ],
      archive: [
        ["山", "Место", "Где это было"],
        ["▧", "Изображение", "Что осталось в кадре"],
        ["♫", "Звук", "Что удалось услышать"],
        ["⌑", "Заметка", "Что сохранила память"],
      ],
      voice: [
        ["低", "Низкий тон", "Основа фразы"],
        ["中", "Средний тон", "Связующая нота"],
        ["高", "Высокий тон", "Верхняя нота"],
        ["♫", "Фраза", "Собранный голос"],
      ],
      clock: [
        ["01", "Ранний сигнал", "Первый часовой пояс"],
        ["02", "Полдень", "Вторая отметка"],
        ["03", "Сумерки", "Третья отметка"],
        ["04", "Полночь", "Финальный сигнал"],
      ],
      playroom: [
        ["◒", "Глина", "Мягкая масса"],
        ["▤", "Отпечаток", "След поверхности"],
        ["↗", "Жест", "Движение руки"],
        ["✧", "Объект", "Новая форма"],
      ],
      collage: [
        ["▦", "Сетка", "Структура изображения"],
        ["◐", "Фрагмент", "Найденный образ"],
        ["▧", "Печатный слой", "След материала"],
        ["◉", "Отклик", "Что ответит зритель"],
      ],
      rhythm: [
        ["●", "Удар 1", "Начало"],
        ["◌", "Удар 2", "Пауза"],
        ["●", "Удар 3", "Ответ"],
        ["◍", "Удар 4", "Смещение"],
        ["●", "Удар 5", "Возвращение"],
      ],
      shared: [
        ["❄", "Снег", "Зимний знак"],
        ["✳", "Искра", "Тёплый знак"],
        ["⌂", "Дом", "Общий знак"],
      ],
    },
    uk: {
      signal: [
        ["✉", "Листівка", "Лист без адреси"],
        ["⌁", "Стежка", "Слід на снігу"],
        ["✳", "Ліхтар", "Тепла точка"],
      ],
      table: [
        ["🍊", "Мандарини", "Святковий стіл"],
        ["⌂", "Дім", "Місце зустрічі"],
        ["✧", "Свічка", "М'яке світло"],
        ["❄", "Сніг", "Зимове вікно"],
      ],
      north: [
        ["❄", "Сніжинка", "Перший знак"],
        ["✧", "Зірка", "Нічне світло"],
        ["◇", "Кристал", "Крижана грань"],
        ["✳", "Іскра", "Останній знак"],
      ],
      archive: [
        ["山", "Місце", "Де це було"],
        ["▧", "Зображення", "Що лишилося в кадрі"],
        ["♫", "Звук", "Що вдалося почути"],
        ["⌑", "Нотатка", "Що зберегла пам'ять"],
      ],
      voice: [
        ["低", "Низький тон", "Основа фрази"],
        ["中", "Середній тон", "Зв'язкова нота"],
        ["高", "Високий тон", "Верхня нота"],
        ["♫", "Фраза", "Зібраний голос"],
      ],
      clock: [
        ["01", "Ранній сигнал", "Перший часовий пояс"],
        ["02", "Полудень", "Друга позначка"],
        ["03", "Сутінки", "Третя позначка"],
        ["04", "Північ", "Фінальний сигнал"],
      ],
      playroom: [
        ["◒", "Глина", "М'яка маса"],
        ["▤", "Відбиток", "Слід поверхні"],
        ["↗", "Жест", "Рух руки"],
        ["✧", "Об'єкт", "Нова форма"],
      ],
      collage: [
        ["▦", "Сітка", "Структура зображення"],
        ["◐", "Фрагмент", "Знайдений образ"],
        ["▧", "Друкований шар", "Слід матеріалу"],
        ["◉", "Відгук", "Відповідь глядача"],
      ],
      rhythm: [
        ["●", "Удар 1", "Початок"],
        ["◌", "Удар 2", "Пауза"],
        ["●", "Удар 3", "Відповідь"],
        ["◍", "Удар 4", "Зсув"],
        ["●", "Удар 5", "Повернення"],
      ],
      shared: [
        ["❄", "Сніг", "Зимовий знак"],
        ["✳", "Іскра", "Теплий знак"],
        ["⌂", "Дім", "Спільний знак"],
      ],
    },
    en: {
      signal: [
        ["✉", "Postcard", "A letter without an address"],
        ["⌁", "Trail", "A trace in snow"],
        ["✳", "Lantern", "A warm point of light"],
      ],
      table: [
        ["🍊", "Tangerines", "A festive table"],
        ["⌂", "Home", "A place to meet"],
        ["✧", "Candle", "Soft light"],
        ["❄", "Snow", "A winter window"],
      ],
      north: [
        ["❄", "Snowflake", "First mark"],
        ["✧", "Star", "Night light"],
        ["◇", "Crystal", "An icy edge"],
        ["✳", "Spark", "Final mark"],
      ],
      archive: [
        ["山", "Place", "Where it happened"],
        ["▧", "Image", "What remained in frame"],
        ["♫", "Sound", "What could be heard"],
        ["⌑", "Note", "What memory kept"],
      ],
      voice: [
        ["低", "Low tone", "Phrase foundation"],
        ["中", "Mid tone", "Connecting note"],
        ["高", "High tone", "Upper note"],
        ["♫", "Phrase", "A restored voice"],
      ],
      clock: [
        ["01", "Early signal", "First time zone"],
        ["02", "Noon", "Second mark"],
        ["03", "Dusk", "Third mark"],
        ["04", "Midnight", "Final signal"],
      ],
      playroom: [
        ["◒", "Clay", "A soft mass"],
        ["▤", "Impression", "A surface trace"],
        ["↗", "Gesture", "A movement of the hand"],
        ["✧", "Object", "A new form"],
      ],
      collage: [
        ["▦", "Grid", "Image structure"],
        ["◐", "Fragment", "A found image"],
        ["▧", "Print layer", "A material trace"],
        ["◉", "Aftermath", "The viewer's response"],
      ],
      rhythm: [
        ["●", "Hit 1", "Beginning"],
        ["◌", "Hit 2", "Pause"],
        ["●", "Hit 3", "Reply"],
        ["◍", "Hit 4", "Shift"],
        ["●", "Hit 5", "Return"],
      ],
      shared: [
        ["❄", "Snow", "A winter mark"],
        ["✳", "Spark", "A warm mark"],
        ["⌂", "Home", "A shared mark"],
      ],
    },
    krl: {
      signal: [
        ["✉", "Kortti", "Kirju ilman osoitetta"],
        ["⌁", "Tie", "Jälki lumes"],
        ["✳", "Lyhty", "Lämmin valuo"],
      ],
      table: [
        ["🍊", "Mandariinit", "Juhlapöytä"],
        ["⌂", "Koti", "Kohtauspaikka"],
        ["✧", "Kynttilä", "Pehmeä valuo"],
        ["❄", "Lumi", "Talvine ikkuna"],
      ],
      north: [
        ["❄", "Lumihiutale", "Ensimmäine merkki"],
        ["✧", "Tähti", "Yövalo"],
        ["◇", "Kristalli", "Jään reuna"],
        ["✳", "Kipuna", "Viimeine merkki"],
      ],
      archive: [
        ["山", "Paikka", "Missä se oli"],
        ["▧", "Kuva", "Mitä jäi kuvaan"],
        ["♫", "Ääni", "Mitä kuultiin"],
        ["⌑", "Muistiinpano", "Mitä muisto säilytti"],
      ],
      voice: [
        ["低", "Matala sävel", "Lausehen pohja"],
        ["中", "Keski sävel", "Yhistysnuotti"],
        ["高", "Korkea sävel", "Ylä nuotti"],
        ["♫", "Lause", "Palautettu ääni"],
      ],
      clock: [
        ["01", "Varhane signaali", "Ensimmäine aikavyöhyke"],
        ["02", "Keskipäivä", "Toine merkki"],
        ["03", "Hämärä", "Kolmas merkki"],
        ["04", "Puoliyö", "Viimeine signaali"],
      ],
      playroom: [
        ["◒", "Savi", "Pehmeä massa"],
        ["▤", "Painojälki", "Pinnan jälki"],
        ["↗", "Ele", "Käden liike"],
        ["✧", "Esine", "Uuz muoto"],
      ],
      collage: [
        ["▦", "Ruudukko", "Kuvan rakenne"],
        ["◐", "Pala", "Löydetty kuva"],
        ["▧", "Painokerros", "Materiaalin jälki"],
        ["◉", "Vastakaiku", "Katsojan vastaus"],
      ],
      rhythm: [
        ["●", "Isku 1", "Alku"],
        ["◌", "Isku 2", "Tauko"],
        ["●", "Isku 3", "Vastaus"],
        ["◍", "Isku 4", "Siirtymä"],
        ["●", "Isku 5", "Paluu"],
      ],
      shared: [
        ["❄", "Lumi", "Talvimerkki"],
        ["✳", "Kipuna", "Lämmin merkki"],
        ["⌂", "Koti", "Yhteine merkki"],
      ],
    },
  };

  function questText(value) {
    return (value && (value[currentLanguage] || value.ru || value.en)) || "";
  }

  function questItemsFor(quest) {
    const locale = QUEST_ITEMS[currentLanguage] || QUEST_ITEMS.ru;
    const themeMap = {
      "signal-route": "signal",
      "shared-table": "table",
      "winter-sign": "north",
      "archive-memory": "archive",
      "voicebank-studio": "voice",
      "time-zone-transmission": "clock",
      "playroom-object": "playroom",
      "collage-afterimage": "collage",
      "breakbeat-signal": "rhythm",
      "shared-winter-postcard": "shared",
    };
    return locale[themeMap[quest.theme] || "shared"];
  }

  function questNode(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function questButton(label, action, value, className) {
    const button = questNode("button", className || "", label);
    button.type = "button";
    button.dataset.questAction = action;
    if (value !== undefined && value !== null)
      button.dataset.questValue = String(value);
    return button;
  }

  function setupQuest(key) {
    const quest = config.quests[key] || config.quests.public;
    const items = questItemsFor(quest);
    const required = items.length;
    questState = {
      key,
      quest,
      items,
      required,
      selected: [],
      hintVisible: false,
      completed: false,
      modeChosen: false,
    };
    $("quest-index").textContent = currentCopy.questIndex;
    $("quest-eyebrow").textContent = currentCopy.questEyebrow;
    $("quest-title").textContent = questText(quest.story.title);
    $("quest-intro").textContent = questText(quest.story.intro);
    $("quest-instruction").textContent = currentCopy.questInstruction;
    $("quest-hint-text").textContent = questText(quest.story.hint);
    $("quest-hint-text").hidden = true;
    $("quest-hint-button").textContent = currentCopy.questHintLabel;
    $("quest-reset-button").textContent = currentCopy.questResetLabel;
    $("quest-check-button").textContent = currentCopy.questCheckLabel + " ↗";
    $("quest-check-button").hidden = false;
    $("quest-feedback").textContent = "";
    $("quest-reward").hidden = true;
    $("quest-reward-icon").textContent = quest.story.reward;
    $("quest-reward-label").textContent = currentCopy.questRewardLabel;
    $("quest-reward-title").textContent = questText(quest.story.rewardTitle);
    $("quest-stage").setAttribute("aria-label", currentCopy.questStageLabel);
    $("quest-stage").className = "quest-stage quest-object-scene";
    renderQuestStage();
  }

  function renderQuestStage() {
    if (!questState) return;
    const state = questState,
      stage = $("quest-stage");
    stage.replaceChildren();
    const grid = questNode("div", "quest-object-grid quest-object-grid-" + state.items.length);
    state.items.forEach((item, index) => {
      const selected = state.selected.includes(index);
      const button = questButton(
        "",
        "collect",
        index,
        "quest-object" + (selected ? " is-done" : ""),
      );
      button.append(
        questNode("span", "quest-object-glyph", item[0]),
        questNode("span", "quest-object-name", item[1]),
        questNode(
          "small",
          "quest-object-note",
          selected
            ? currentLanguage === "en"
              ? "Collected"
              : currentLanguage === "uk"
                ? "Зібрано"
                : currentLanguage === "krl"
                  ? "Kerätty"
                  : "Собрано"
            : item[2],
        ),
      );
      button.disabled = state.completed || selected;
      button.setAttribute("aria-pressed", String(selected));
      grid.append(button);
    });
    stage.append(grid);
    const meter = questNode("div", "quest-meter");
    const labels =
      currentLanguage === "en"
        ? ["COLLECTED", "REMAINING", "GOAL"]
        : currentLanguage === "uk"
          ? ["ЗІБРАНО", "ЗАЛИШИЛОСЯ", "ЦІЛЬ"]
          : currentLanguage === "krl"
            ? ["KERÄTTY", "JÄLELLÄ", "TAVOITE"]
            : ["СОБРАНО", "ОСТАЛОСЬ", "ЦЕЛЬ"];
    [
      [labels[0], state.selected.length],
      [labels[1], state.items.length - state.selected.length],
      [labels[2], state.required],
    ].forEach(([label, num]) => {
      const block = questNode("span", "", label);
      block.append(questNode("strong", "", num));
      meter.append(block);
    });
    stage.append(meter);
    if (state.quest.theme === "breakbeat-signal") {
      const demo = questButton(
        currentCopy.questPlaySignalLabel,
        "demo",
        "play",
        "quest-demo",
      );
      demo.disabled = state.completed;
      stage.append(demo);
    }
    if (
      state.quest.theme === "collage-afterimage" &&
      state.selected.length === state.required &&
      !state.completed
    ) {
      const choices = questNode("div", "quest-actions");
      const quiet = questButton(
        currentCopy.questQuietMode,
        "mode",
        "quiet",
        "quest-action" + (state.mode === "quiet" ? " is-active" : ""),
      );
      const aftermath = questButton(
        currentCopy.questAftermathMode,
        "mode",
        "aftermath",
        "quest-action" + (state.mode === "aftermath" ? " is-active" : ""),
      );
      choices.append(quiet, aftermath);
      stage.append(choices);
    }
  }

  function completeQuest() {
    if (!questState || questState.completed) return;
    const state = questState;
    state.completed = true;
    $("quest-feedback").textContent = questText(state.quest.story.success);
    $("quest-reward-icon").textContent = state.quest.story.reward;
    $("quest-reward-title").textContent = questText(
      state.quest.story.rewardTitle,
    );
    $("quest-reward").hidden = false;
    $("quest-check-button").hidden = true;
    renderQuestStage();
    playChime();
  }

  function checkQuestAnswer() {
    if (!questState || questState.completed) return;
    const state = questState;
    if (state.selected.length < state.required) {
      $("quest-feedback").textContent = currentCopy.questNeedMore;
      return;
    }
    if (state.quest.theme === "collage-afterimage" && !state.mode) {
      $("quest-feedback").textContent = currentCopy.questChooseMode;
      return;
    }
    completeQuest();
  }

  function playQuestSignal() {
    const state = questState;
    if (!state || state.completed || state.demoPlaying) return;
    state.demoPlaying = true;
    renderQuestStage();
    const pads = $("quest-stage").querySelectorAll(".quest-object");
    const sequence = [0, 2, 1, 3, 0];
    let index = 0;
    const pulse = () => {
      if (questState !== state) return;
      if (index >= sequence.length) {
        state.demoPlaying = false;
        renderQuestStage();
        return;
      }
      const step = sequence[index];
      pads[step]?.classList.add("is-active");
      playQuestTone(step);
      window.setTimeout(() => {
        if (questState !== state) return;
        pads[step]?.classList.remove("is-active");
        index++;
        window.setTimeout(pulse, 140);
      }, 260);
    };
    pulse();
  }

  function handleQuestAction(event) {
    const button = event.target.closest("[data-quest-action]");
    if (!button || !questState || questState.completed || button.disabled)
      return;
    const state = questState,
      action = button.dataset.questAction;
    if (action === "collect") {
      const index = Number(button.dataset.questValue);
      if (!state.selected.includes(index)) state.selected.push(index);
      $("quest-feedback").textContent = "";
      questProgress(state.selected.length, state.required);
      renderQuestStage();
      return;
    }
    if (action === "mode") {
      state.mode = button.dataset.questValue;
      renderQuestStage();
      $("quest-feedback").textContent = currentCopy.questModeChosen;
      return;
    }
    if (action === "demo") {
      playQuestSignal();
      return;
    }
  }

  function questProgress(current, total) {
    $("quest-feedback").textContent =
      currentCopy.questProgress + " / " + current + " — " + total;
  }

  $("quest-stage").addEventListener("click", handleQuestAction);
  $("quest-hint-button").addEventListener("click", () => {
    if (!questState || questState.completed) return;
    questState.hintVisible = !questState.hintVisible;
    $("quest-hint-text").hidden = !questState.hintVisible;
    $("quest-hint-button").textContent = questState.hintVisible
      ? currentCopy.questHideHintLabel
      : currentCopy.questHintLabel;
  });
  $("quest-reset-button").addEventListener("click", () => {
    if (questState && !questState.completed) setupQuest(questState.key);
  });
  $("quest-check-button").addEventListener("click", checkQuestAnswer);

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
  document.querySelectorAll("[data-recipient]").forEach((button) => {
    button.addEventListener("click", () => openPin(button.dataset.recipient));
  });
  $("public-entry").addEventListener("click", () => enterExperience("public"));

  function localMidnightUtc(year, timeZone) {
    const desired = Date.UTC(year, 0, 1, 0, 0, 0);
    let guess = desired;
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    for (let i = 0; i < 5; i++) {
      const p = Object.fromEntries(
        parts
          .formatToParts(new Date(guess))
          .filter((x) => x.type !== "literal")
          .map((x) => [x.type, Number(x.value)]),
      );
      const represented = Date.UTC(
        p.year,
        p.month - 1,
        p.day,
        p.hour,
        p.minute,
        p.second,
      );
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
    const releaseAt =
      target - config.releaseAtLocalMidnightMinusMinutes * 60000;
    const dateFmt = new Intl.DateTimeFormat(intlLanguage, {
      timeZone: zone,
      year: "numeric",
      month: currentLanguage === "krl" ? "2-digit" : "long",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const timeFmt = new Intl.DateTimeFormat(intlLanguage, {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    $("timezone-note").textContent =
      currentCopy.zone +
      " / " +
      place +
      " · " +
      dateFmt.format(new Date(target));
    $("release-time").textContent =
      currentCopy.release +
      " / " +
      new Intl.DateTimeFormat(intlLanguage, {
        timeZone: zone,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).format(new Date(releaseAt)) +
      " · " +
      place;

    const link = $("video-link");
    const note = $("video-note");
    const url = config.youtubeUrl || "";
    const validUrl = /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(url);
    if (validUrl) link.href = url;
    else link.removeAttribute("href");

    const pad = (n) => String(n).padStart(2, "0");
    function tick() {
      const now = Date.now();
      const until = Math.max(0, target - now);
      const d = Math.floor(until / 86400000);
      const h = Math.floor((until % 86400000) / 3600000);
      const m = Math.floor((until % 3600000) / 60000);
      const s = Math.floor((until % 60000) / 1000);
      $("days").textContent = pad(d);
      $("hours").textContent = pad(h);
      $("minutes").textContent = pad(m);
      $("seconds").textContent = pad(s);
      $("local-label").textContent =
        currentCopy.local + " / " + timeFmt.format(new Date(now));
      const unlocked = now >= releaseAt;
      if (!unlocked) {
        $("countdown-heading").textContent = currentCopy.countdownBefore;
        $("release-status").textContent = currentCopy.locked;
        $("video-label").textContent = currentCopy.videoLocked;
        link.classList.add("is-locked");
        link.setAttribute("aria-disabled", "true");
        link.setAttribute("tabindex", "-1");
      } else if (!validUrl) {
        $("countdown-heading").textContent =
          now < target ? currentCopy.countdownOpen : currentCopy.countdownAfter;
        $("release-status").textContent = currentCopy.ready;
        $("video-label").textContent = currentCopy.videoMissing;
        link.classList.add("is-locked");
        link.setAttribute("aria-disabled", "true");
        link.setAttribute("tabindex", "-1");
      } else {
        $("countdown-heading").textContent =
          now < target ? currentCopy.countdownOpen : currentCopy.countdownAfter;
        $("release-status").textContent = currentCopy.ready;
        $("video-label").textContent = currentCopy.videoReady;
        link.classList.remove("is-locked");
        link.removeAttribute("aria-disabled");
        link.removeAttribute("tabindex");
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      note.textContent = validUrl
        ? currentCopy.videoNote
        : currentCopy.videoMissingNote;
    }
    tick();
    tickTimer = setInterval(tick, 250);
  }

  // Lightweight, original chime generated only after a user gesture.
  let audioContext = null;

  function playQuestTone(index) {
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime;
      oscillator.type = "sine";
      oscillator.frequency.value = [330, 392, 494, 587][index] || 440;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.065, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.23);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.25);
    } catch (_) {
      /* visual playback remains available without audio */
    }
  }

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
    } catch (_) {
      /* audio is optional */
    }
  }

  // Snowfall and wish sparkles.
  const canvas = $("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = 0,
    height = 0,
    flakes = [],
    sparks = [];
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: reducedMotion ? 18 : 72 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.7 + 0.35,
      speed: Math.random() * 0.55 + 0.15,
      drift: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.55 + 0.15,
    }));
  }
  function burst(x, y) {
    for (let i = 0; i < 70; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3.8 + 1;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        size: Math.random() * 3 + 1,
      });
    }
  }
  function drawCanvas() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.y += f.speed;
      f.x += f.drift;
      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x < -5) f.x = width + 5;
      if (f.x > width + 5) f.x = -5;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(240,244,230," + f.alpha + ")";
      ctx.fill();
    }
    sparks = sparks.filter((p) => p.life > 0);
    for (const p of sparks) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035;
      p.vx *= 0.985;
      p.life -= 0.014;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(213,255,72," + p.life + ")";
      ctx.fill();
    }
    if (!reducedMotion) requestAnimationFrame(drawCanvas);
  }
  resizeCanvas();
  drawCanvas();
  window.addEventListener("resize", resizeCanvas);

  showScreen("gate");
})();
