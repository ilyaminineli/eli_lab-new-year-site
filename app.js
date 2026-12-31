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
    artem: "4ead1b40dcdf7c7eefd5a7af801a58962fb7f31460eb5338ffa3cbb06c4ebc76",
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
      publicLocation: "ДО ПОЛУНОЧИ В МОСКВЕ",
      publicTimerEyebrow: "ОБЩИЙ ОТСЧЁТ / МОСКВА",
      publicChange: "ВЕРНУТЬСЯ К ВЫБОРУ",
      publicVideoLocked: "ПРЕМЬЕРА ЕЩЁ НЕ НАЧАЛАСЬ",
      publicVideoReady: "ОТКРЫТЬ РУССКУЮ ПРЕМЬЕРУ",
      publicVideoNote: "Кнопка откроет страницу русской премьеры на YouTube. Оставайся на этой странице и нажми её, когда она появится.",
      caption: "НАЧИНАЕТСЯ НОВЫЙ ЦИКЛ",
      scroll: "ПРОКРУТИ ВНИЗ",
      letterIndex: "ТВОЁ ПИСЬМО",
      letterEyebrow: "ЛИЧНОЕ СООБЩЕНИЕ",
      letterFront: "ОДНО НЕБОЛЬШОЕ ПИСЬМО",
      letterTitle: "Для тебя.",
      letterCopy: "Внутри кое-что хорошее.",
      open: "ОТКРЫТЬ ПИСЬМО",
      close: "СЛОЖИТЬ ПИСЬМО",
      wishCopy: "Загадай желание. Оно останется только твоим.",
      wish: "ЗАГАДАТЬ ЖЕЛАНИЕ",
      wishDone: "ЖЕЛАНИЕ ОТПРАВЛЕНО",
      timerIndex: "",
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
      videoReady: "ОТКРЫТЬ ЛИЧНОЕ ВИДЕО",
      videoMissing: "ССЫЛКА НА ВИДЕО НЕ ДОБАВЛЕНА",
      videoNote:
        "Кнопка появится в указанное время. Останься на этой странице и нажми её, чтобы открыть видео.",
      videoMissingNote:
        "Ссылка на YouTube ещё не добавлена. Видео станет доступно после настройки ссылки.",
      footer: "",
      change: "СМЕНИТЬ ПОЛУЧАТЕЛЯ",
      countdownBefore: "Мы почти у цели.",
      countdownOpen: "Пора встречать Новый год.",
      countdownAfter: "С Новым годом! Пусть он будет хорошим.",
      local: "МЕСТНОЕ ВРЕМЯ",
      publicTitle: "С Новым<br>годом!",
      publicSubtitle: " для всех, кто оказался здесь.",
      publicMessageTitle: "С Новым 2027 годом!",
      questIndex: "ТВОЙ МАЛЕНЬКИЙ КВЕСТ",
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
      questPlaySequenceLabel: "ПОКАЗАТЬ ПОСЛЕДОВАТЕЛЬНОСТЬ",
      questPlayReferenceLabel: "ПРОСЛУШАТЬ ЭТАЛОН",
      questReferenceLabel: "ЭТАЛОН",
      questMoveUpLabel: "ВЫШЕ",
      questMoveDownLabel: "НИЖЕ",
      questBlockedLabel: "ЗАКРЫТЫЙ УЗЕЛ",
      questRotateLabel: "ПОВЕРНУТЬ",
      questDecreaseLabel: "УМЕНЬШИТЬ",
      questIncreaseLabel: "УВЕЛИЧИТЬ",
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
      letterIndex: "ТВІЙ ЛИСТ",
      letterEyebrow: "ОСОБИСТЕ ПОВІДОМЛЕННЯ",
      letterFront: "ОДИН НЕВЕЛИКИЙ ЛИСТ",
      letterTitle: "Для тебе.",
      letterCopy: "Усередині є дещо хороше.",
      open: "ВІДКРИТИ ЛИСТ",
      close: "СКЛАСТИ ЛИСТ",
      wishCopy: "Загадай бажання. Воно залишиться тільки твоїм.",
      wish: "ЗАГАДАТИ БАЖАННЯ",
      wishDone: "БАЖАННЯ ВІДПРАВЛЕНО",
      timerIndex: "СПІЛЬНА МИТЬ",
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
      videoReady: "ВІДКРИТИ ОСОБИСТЕ ВІДЕО",
      videoMissing: "ПОСИЛАННЯ НА ВІДЕО НЕ ДОДАНО",
      videoNote:
        "Кнопка з'явиться у вказаний час. Залишайся на цій сторінці й натисни її, щоб відкрити відео.",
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
      questIndex: "ТВІЙ НЕВЕЛИКИЙ КВЕСТ",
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
      questPlaySequenceLabel: "ПОКАЗАТИ ПОСЛІДОВНІСТЬ",
      questPlayReferenceLabel: "ПРОСЛУХАТИ ЕТАЛОН",
      questReferenceLabel: "ЕТАЛОН",
      questMoveUpLabel: "ВИЩЕ",
      questMoveDownLabel: "НИЖЧЕ",
      questBlockedLabel: "ЗАКРИТИЙ ВУЗОЛ",
      questRotateLabel: "ПОВЕРНУТИ",
      questDecreaseLabel: "ЗМЕНШИТИ",
      questIncreaseLabel: "ЗБІЛЬШИТИ",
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
      publicLocation: "UNTIL MIDNIGHT IN NEW YORK",
      publicTimerEyebrow: "PUBLIC PREMIERE / NEW YORK",
      publicChange: "BACK TO GREETINGS",
      publicVideoLocked: "THE PREMIERE HAS NOT STARTED YET",
      publicVideoReady: "OPEN THE ENGLISH PREMIERE",
      publicVideoNote: "This button opens the English YouTube Premiere. Stay on this page and click it when it appears.",
      caption: "A NEW CYCLE BEGINS",
      scroll: "SCROLL TO EXPLORE",
      letterIndex: "YOUR LETTER",
      letterEyebrow: "A PERSONAL MESSAGE",
      letterFront: "A LITTLE LETTER FOR YOU",
      letterTitle: "Just for you.",
      letterCopy: "There's something good inside.",
      open: "OPEN THE LETTER",
      close: "FOLD THE LETTER",
      wishCopy: "Make a wish. Keep it close.",
      wish: "MAKE A WISH",
      wishDone: "WISH SENT",
      timerIndex: "ONE SHARED MOMENT",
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
      videoReady: "OPEN YOUR PERSONAL VIDEO",
      videoMissing: "VIDEO LINK NOT ADDED",
      videoNote:
        "The button appears at the scheduled local time. Stay on this page and click it to open your video.",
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
      questIndex: "YOUR LITTLE QUEST",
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
      questPlaySequenceLabel: "SHOW SEQUENCE",
      questPlayReferenceLabel: "PLAY REFERENCE",
      questReferenceLabel: "REFERENCE",
      questMoveUpLabel: "MOVE UP",
      questMoveDownLabel: "MOVE DOWN",
      questBlockedLabel: "BLOCKED NODE",
      questRotateLabel: "ROTATE",
      questDecreaseLabel: "DECREASE",
      questIncreaseLabel: "INCREASE",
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
      letterIndex: "SINUN KIRJU",
      letterEyebrow: "OMA VIESTI",
      letterFront: "YKS PIENI KIRJU",
      letterTitle: "Sinule.",
      letterCopy: "Kirjus on jotai hyvyy.",
      open: "AVA KIRJU",
      close: "SULJE KIRJU",
      wishCopy: "Toivo ykši toivomus. Pidä se iččelläs.",
      wish: "TOIVO",
      wishDone: "TOIVOMUS ON LÄHETETTY",
      timerIndex: "YHTEINE HETKI",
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
      videoReady: "AVAA SINUN VIDEO",
      videoMissing: "VIDEO-LINKKU PUUTTUU",
      videoNote:
        "Video-linkku avautuu määrätyl aigu. Pysy sivul da paina painiketta, jotta video avautuu.",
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
      questIndex: "SINUN PIENI TEHTÄVY",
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
      questPlaySequenceLabel: "NÄYTÄ JÄRJESTYS",
      questPlayReferenceLabel: "KUUNTELE MALLI",
      questReferenceLabel: "MALLI",
      questMoveUpLabel: "YLÄSH",
      questMoveDownLabel: "ALASH",
      questBlockedLabel: "SULJETTU KOHTU",
      questRotateLabel: "PYÖRITÄ",
      questDecreaseLabel: "PIENENNÄ",
      questIncreaseLabel: "SUURENNA",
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
  let stageTimer = null;
  let wishSent = false;
  let questState = null;

  const gate = $("gate-screen");
  const publicLanguageScreen = $("public-language-screen");
  const pinScreen = $("pin-screen");
  const experience = $("experience");
  const pinInput = $("pin-input");
  const pinForm = $("pin-form");

  function showScreen(screen) {
    if (screen === "gate") clearInterval(stageTimer);
    if (screen !== "experience") stopAmbient();
    gate.hidden = screen !== "gate";
    publicLanguageScreen.hidden = screen !== "public-language";
    pinScreen.hidden = screen !== "pin";
    experience.hidden = screen !== "experience";
    if (screen === "experience" && soundEnabled) startAmbient();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function getLanguage(key) {
    const person = config.recipients[key];
    return (person && person.language) || "ru";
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
    $("pin-submit").innerHTML = currentCopy.submit + " <span>↗︎</span>";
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

  const stageScenes = {
    danilo: { scene:"kyiv", number:"01", caption:"EWP / DALY SYNDROME / PLEIIR", title:{ru:"Мастерская общих идей",en:"A workshop of shared ideas"}, copy:{ru:"Место для экспериментов, совместных решений и проектов, которые продолжают расти.",en:"A place for experiments, shared decisions and projects that keep growing."} },
    family: { scene:"moscow", number:"02", caption:"HOME / WINDOWS / WINTER LIGHT", title:{ru:"Дом, где горит свет",en:"A home with the lights on"}, copy:{ru:"Тихий зимний вечер, тёплые окна и время, которое можно провести вместе.",en:"A quiet winter evening, warm windows and time to spend together."} },
    german: { scene:"karjala", number:"03", caption:"KARJALA / KOTELNAYA №6", title:{ru:"Тёплый свет на севере",en:"A warm light in the north"}, copy:{ru:"Северный лес, пар над котельной и немного места для мифологических катастроф — только в виде мемов.",en:"A northern forest, a little steam from the boiler house and room for mythological disasters — memes only."} },
    yulia: { scene:"archive", number:"04", caption:"JAPAN / PLACE / MEMORY", title:{ru:"Место, которое помнит",en:"A place that remembers"}, copy:{ru:"Пейзаж из маршрутов, фотографий, звуков и историй, которые постепенно становятся архивом.",en:"A landscape of routes, photographs, sounds and stories slowly becoming an archive."} },
    eugene: { scene:"signal", number:"05", caption:"友人 / EUGENE:RE / VOICE", title:{ru:"Студия голосового сигнала",en:"A voice signal studio"}, copy:{ru:"Маленькая студия, где звук, записи и общая работа сохраняют след человека.",en:"A small studio where sound, recordings and shared work keep a trace of a person."} },
    eric: { scene:"new-york", number:"06", caption:"NEW YORK / CROSS-TIME-ZONE SIGNAL", title:{ru:"Огни через океан",en:"Lights across the ocean"}, copy:{ru:"Городской горизонт и маленький сигнал через несколько часовых поясов.",en:"A distant skyline and a small signal travelling across several time zones."} },
    vasily: { scene:"playroom", number:"07", caption:"PLAYROOM COLLECTIVE / MATERIAL STUDY", title:{ru:"Мастерская разных материалов",en:"A studio of different materials"}, copy:{ru:"Керамика, печать, фотография и другие формы, которые встречаются в одном пространстве.",en:"Ceramics, print, photography and other forms meeting in one shared space."} },
    oleg: { scene:"vienna", number:"08", caption:"ALEXANDER ZALOOPIN / 5 YEARS", title:{ru:"Пять лет одной истории",en:"Five years of one story"}, copy:{ru:"Городской квартал, собранный из музыки, коллажей, перемен и совместных превращений.",en:"A city quarter assembled from music, collage, changes and shared transformations."} },
    max: { scene:"odesa", number:"09", caption:"ODESA / BLACK SEA HORIZON", title:{ru:"Горизонт без границ",en:"A horizon without borders"}, copy:{ru:"Море хранит собственное время под зимним небом. Пусть впереди будет больше маршрутов и открытий.",en:"The sea keeps its own time beneath the winter sky. May the year bring more routes and discoveries."} },
    artem: { scene:"moscow", number:"10", caption:"A QUIET WINTER STREET", title:{ru:"Место для нового",en:"Room for what comes next"}, copy:{ru:"Спокойная улица в начале нового года — с пространством для собственных планов и хороших новостей.",en:"A quiet street at the start of a new year, with room for personal plans and good news."} },
    public: { scene:"shared", number:"00", caption:"ONE SKY / MANY PLACES", title:{ru:"Где-то, но вместе",en:"Somewhere, together"}, copy:{ru:"Разные места, разные часы — один общий Новый год.",en:"Different places, different clocks — one shared New Year."} },
  };

  function setupStage(key, person, zone, place) {
    clearInterval(stageTimer);
    const scene = stageScenes[key] || stageScenes.public;
    const stage = $("location-stage");
    stage.dataset.scene = scene.scene;
    $("stage-scene-number").textContent = "SCENE " + scene.number;
    $("stage-scene-caption").textContent = scene.caption;
    const stageText = value => typeof value === "string" ? value : (value[currentLanguage] || value.ru || value.en || "");
    $("stage-location-title").textContent = stageText(scene.title);
    $("stage-location-copy").textContent = stageText(scene.copy);
    $("stage-coordinate").textContent = "2027 / " + scene.number;
    $("stage-location-kicker").textContent = (place || "EVERYWHERE").toUpperCase();
    $("stage-index").textContent = "PERSONAL SCENE / " + (place || "EVERYWHERE").toUpperCase();
    $("stage-kicker").textContent = person ? person.name.toUpperCase() + " / A PLACE IN THE NEW YEAR" : "A SHARED NEW YEAR SCENE";
    const locale = currentLanguage === "krl" ? "en-GB" : currentLanguage;
    const timeFormat = new Intl.DateTimeFormat(locale, {
      timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
    });
    const dateFormat = new Intl.DateTimeFormat(locale, {
      timeZone: zone, year: "numeric", month: "long", day: "numeric"
    });
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
    });
    function tickStage() {
      const now = new Date();
      const values = Object.fromEntries(parts.formatToParts(now).map(part => [part.type, Number(part.value)]));
      const hour = (values.hour % 12) * 30 + values.minute * .5;
      const minute = values.minute * 6 + values.second * .1;
      const second = values.second * 6;
      $("stage-hour-hand").style.transform = "rotate(" + hour + "deg)";
      $("stage-minute-hand").style.transform = "rotate(" + minute + "deg)";
      $("stage-second-hand").style.transform = "rotate(" + second + "deg)";
      $("stage-clock-time").textContent = timeFormat.format(now);
      $("stage-clock-date").textContent = dateFormat.format(now).toUpperCase() + " / " + zone;
    }
    tickStage();
    stageTimer = setInterval(tickStage, 1000);
  }

  function enterExperience(key, language) {
    const person = key === "public" ? null : config.recipients[key];
    currentLanguage = person ? person.language : (language || "ru");
    if (key === "public") selectedKey = "public";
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
      : currentLanguage === "en"
        ? "PUBLIC GREETING / 2027"
        : "ОБЩЕЕ ПОЗДРАВЛЕНИЕ / 2027";
    $("welcome-eyebrow").textContent = person
      ? person.eyebrow.toUpperCase()
      : config.publicGreeting.eyebrow.toUpperCase();
    $("welcome-title").innerHTML = currentCopy.title;
    $("welcome-subtitle").textContent = person
      ? currentCopy.subtitle
      : currentCopy.publicSubtitle;
    $("location-label").textContent = person
      ? currentCopy.location
      : currentCopy.publicLocation || currentCopy.location;
    $("object-caption").textContent = currentCopy.caption;
    $("scroll-label").textContent = currentCopy.scroll;
    $("letter-index").textContent = currentCopy.letterIndex;
    $("letter-eyebrow").textContent = currentCopy.letterEyebrow;
    $("letter-front-label").textContent = currentCopy.letterFront;
    $("letter-front-title").textContent = currentCopy.letterTitle;
    $("letter-front-copy").textContent = currentCopy.letterCopy;
    $("open-letter").innerHTML = currentCopy.open + " <span>↗︎</span>";
    $("close-letter").innerHTML = "← <span>" + currentCopy.close + "</span>";
    $("message-eyebrow").textContent = person
      ? person.eyebrow.toUpperCase()
      : config.publicGreeting.eyebrow.toUpperCase();
    $("message-title").textContent = person
      ? person.title
      : currentCopy.publicMessageTitle;
    $("message-body").textContent = person
      ? person.message
      : (config.publicGreeting.messages &&
          config.publicGreeting.messages[currentLanguage]) ||
        config.publicGreeting.message;
    $("message-signoff").textContent =
      "— " + (person ? person.signoff : config.publicGreeting.signoff);
    $("wish-copy").textContent = currentCopy.wishCopy;
    $("wish-label").textContent = currentCopy.wish;
    $("timer-index").textContent = currentCopy.timerIndex;
    $("timer-eyebrow").textContent = person
      ? currentCopy.timerEyebrow
      : currentCopy.publicTimerEyebrow || currentCopy.timerEyebrow;
    $("countdown-heading").textContent = currentCopy.timerTitle;
    $("footer-note").textContent = currentCopy.footer;
    $("change-label").textContent = person
      ? currentCopy.change
      : currentCopy.publicChange || currentCopy.change;
    $("change-recipient").hidden = false;

    wishSent = false;
    $("wish-button").disabled = false;
    $("letter-card").classList.remove("is-open");
    $("letter-front").hidden = false;
    $("letter-inside").hidden = true;
    const publicEdition =
      !person &&
      config.publicGreeting.editions &&
      config.publicGreeting.editions[currentLanguage];
    const zone = person
      ? person.timeZone
      : (publicEdition && publicEdition.timeZone) || config.publicTimeZone;
    const place = person
      ? person.location
      : (publicEdition && publicEdition.location) ||
        (currentLanguage === "en" ? "EVERYWHERE" : "ДЛЯ ВСЕХ");
    setupStage(key, person, zone, place);
    setupQuest(key);
    setupClock(zone, place, person);
    showScreen("experience");
    $("header-state").textContent = currentCopy.header;
  }

  function questText(value) {
    return (value && (value[currentLanguage] || value.ru || value.en)) || "";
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

  function shuffleQuestCards(values) {
    const cards = values.slice();
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
  }

  function setupQuest(key) {
    const quest = config.quests[key] || config.quests.public;
    const interaction = quest.interaction;
    const type = interaction.type;
    const state = {
      key,
      quest,
      interaction,
      type,
      completed: false,
      hintVisible: false,
      locked: false,
      demoPlaying: false,
      demoAt: -1,
    };

    if (type === "path") state.path = [];
    if (type === "memory") {
      state.cards = shuffleQuestCards(
        interaction.symbols.concat(interaction.symbols),
      );
      state.flipped = [];
      state.matched = [];
    }
    if (type === "sequence") state.picked = [];
    if (type === "pattern") state.selected = [];
    if (type === "dial" || type === "registration")
      state.values = interaction.initial.slice();
    if (type === "cipher") state.values = interaction.code.map(() => null);
    if (type === "stack") state.order = interaction.initial.slice();
    if (type === "rhythm") state.steps = [];

    questState = state;
    $("quest-index").textContent = currentCopy.questIndex;
    $("quest-eyebrow").textContent = currentCopy.questEyebrow;
    $("quest-title").textContent = questText(quest.story.title);
    $("quest-intro").textContent = questText(quest.story.intro);
    $("quest-instruction").textContent = questText(interaction.instruction);
    $("quest-hint-text").textContent = questText(
      interaction.hint || quest.story.hint,
    );
    $("quest-hint-text").hidden = true;
    $("quest-hint-button").textContent = currentCopy.questHintLabel;
    $("quest-reset-button").textContent = currentCopy.questResetLabel;
    $("quest-check-button").textContent = currentCopy.questCheckLabel + " ↗︎";
    $("quest-check-button").hidden = ![
      "pattern",
      "dial",
      "cipher",
      "registration",
      "stack",
    ].includes(type);
    $("quest-feedback").textContent = "";
    $("quest-reward").hidden = true;
    $("quest-reward-icon").textContent = quest.story.reward;
    $("quest-reward-label").textContent = currentCopy.questRewardLabel;
    $("quest-reward-title").textContent = questText(quest.story.rewardTitle);
    $("quest-stage").setAttribute("aria-label", currentCopy.questStageLabel);
    $("quest-stage").className = "quest-stage quest-interactive quest-" + type;
    renderQuestStage();
  }

  function renderQuestStage() {
    if (!questState) return;
    const state = questState;
    const data = state.interaction;
    const stage = $("quest-stage");
    stage.replaceChildren();

    if (state.type === "path" || state.type === "pattern") {
      const grid = questNode("div", "quest-grid");
      const blocked = new Set(data.blocked || []);
      for (let i = 0; i < 9; i++) {
        const selected =
          state.type === "path"
            ? state.path.includes(i)
            : state.selected.includes(i);
        const disabledCell = state.type === "path" && blocked.has(i);
        let label = selected
          ? state.type === "path"
            ? String(state.path.indexOf(i) + 1)
            : "✦︎"
          : "·";
        if (state.type === "path" && !selected) {
          if (disabledCell) label = "×";
          else if (i === data.target[0]) label = "A";
          else if (i === data.target[data.target.length - 1]) label = "B";
        }
        const button = questButton(
          label,
          "grid",
          i,
          disabledCell ? "is-blocked" : "",
        );
        button.classList.toggle("is-selected", selected);
        button.setAttribute(
          "aria-label",
          disabledCell
            ? currentCopy.questBlockedLabel + " " + (i + 1)
            : currentCopy.questPointLabel + " " + (i + 1),
        );
        button.disabled =
          state.completed ||
          state.locked ||
          disabledCell ||
          (state.type === "path" && selected);
        grid.append(button);
      }
      stage.append(grid);
      return;
    }

    if (state.type === "memory") {
      const grid = questNode("div", "quest-memory-grid");
      state.cards.forEach((symbol, index) => {
        const open =
          state.flipped.includes(index) || state.matched.includes(index);
        const button = questButton(open ? symbol : "◇", "memory", index);
        button.classList.toggle("is-selected", state.flipped.includes(index));
        button.classList.toggle("is-matched", state.matched.includes(index));
        button.setAttribute(
          "aria-label",
          open ? symbol : currentCopy.questCardBackLabel + " " + (index + 1),
        );
        button.disabled =
          state.completed ||
          state.locked ||
          state.matched.includes(index) ||
          state.flipped.includes(index);
        grid.append(button);
      });
      stage.append(grid);
      const progress = questNode(
        "p",
        "quest-mini-status",
        currentCopy.questProgress +
          " / " +
          state.matched.length / 2 +
          " — " +
          state.cards.length / 2,
      );
      stage.append(progress);
      return;
    }

    if (state.type === "sequence") {
      const demo = questButton(
        currentCopy.questPlaySequenceLabel,
        "sequence-demo",
        "play",
        "quest-demo",
      );
      demo.disabled = state.completed || state.demoPlaying;
      stage.append(demo);
      const row = questNode("div", "quest-symbols quest-sequence-symbols");
      data.symbols.forEach((symbol, index) => {
        const pickedAt = state.picked.indexOf(index);
        const button = questButton(
          pickedAt >= 0 ? String(pickedAt + 1) : symbol,
          "sequence",
          index,
          "quest-sequence-symbol" + (state.demoAt === index ? " is-demo" : ""),
        );
        button.classList.toggle("is-selected", pickedAt >= 0);
        button.disabled = state.completed || state.demoPlaying || pickedAt >= 0;
        row.append(button);
      });
      stage.append(row);
      stage.append(
        questNode(
          "p",
          "quest-mini-status",
          currentCopy.questProgress +
            " / " +
            state.picked.length +
            " — " +
            data.target.length,
        ),
      );
      return;
    }

    if (state.type === "dial") {
      const demo = questButton(
        currentCopy.questPlayReferenceLabel,
        "dial-demo",
        "play",
        "quest-demo",
      );
      demo.disabled = state.completed || state.demoPlaying;
      stage.append(demo);
      const group = questNode("div", "quest-counters");
      const labels =
        data.labels[currentLanguage] || data.labels.ru || data.labels.en;
      state.values.forEach((value, index) => {
        const counter = questNode("div", "quest-counter quest-tuner");
        counter.classList.toggle("is-heard", state.demoAt === index);
        counter.append(
          questNode("small", "quest-counter-label", labels[index]),
        );
        counter.append(questNode("strong", "quest-counter-value", value + 1));
        const controls = questNode("div", "quest-counter-controls");
        const minus = questButton("−", "dial", index + ":-1");
        const plus = questButton("+", "dial", index + ":1");
        minus.setAttribute(
          "aria-label",
          currentCopy.questDecreaseLabel + " " + labels[index],
        );
        plus.setAttribute(
          "aria-label",
          currentCopy.questIncreaseLabel + " " + labels[index],
        );
        minus.disabled = state.completed || state.demoPlaying || value <= 0;
        plus.disabled =
          state.completed || state.demoPlaying || value >= data.max - 1;
        controls.append(minus, plus);
        counter.append(controls);
        group.append(counter);
      });
      stage.append(group);
      return;
    }

    if (state.type === "cipher") {
      const key = questNode("div", "quest-key");
      data.key.forEach(([symbol, digit]) =>
        key.append(questNode("span", "", symbol + " = " + digit)),
      );
      stage.append(key);
      const message = questNode("div", "quest-code");
      data.code.forEach((symbol) =>
        message.append(questNode("span", "", symbol)),
      );
      stage.append(message);
      const rows = questNode("div", "quest-code-rows");
      data.code.forEach((symbol, index) => {
        const row = questNode("div", "quest-code-row");
        row.append(
          questNode(
            "small",
            "quest-counter-label",
            currentCopy.questPointLabel + " " + (index + 1) + " / " + symbol,
          ),
        );
        const options = questNode("div", "quest-counter-controls");
        [1, 2, 3, 4].forEach((digit) => {
          const button = questButton(
            state.values[index] === digit ? "✓" : String(digit),
            "cipher",
            index + ":" + digit,
          );
          button.classList.toggle("is-selected", state.values[index] === digit);
          button.disabled = state.completed;
          options.append(button);
        });
        row.append(options);
        rows.append(row);
      });
      stage.append(rows);
      return;
    }

    if (state.type === "registration") {
      const group = questNode("div", "quest-registration-grid");
      const labels =
        data.labels[currentLanguage] || data.labels.ru || data.labels.en;
      data.marks.forEach((mark, index) => {
        const card = questNode("div", "quest-registration-card");
        const guide = questNode("div", "quest-registration-guide");
        guide.append(
          questNode(
            "small",
            "quest-counter-label",
            currentCopy.questReferenceLabel || "REFERENCE",
          ),
        );
        const guideMark = questNode("span", "quest-registration-mark", "↗︎");
        guideMark.style.transform =
          "rotate(" + data.target[index] * 90 + "deg)";
        guide.append(guideMark);
        const control = questButton(
          "",
          "rotate",
          index,
          "quest-registration-control",
        );
        const currentMark = questNode("span", "quest-registration-mark", mark);
        currentMark.style.transform =
          "rotate(" + state.values[index] * 90 + "deg)";
        control.append(currentMark);
        control.setAttribute(
          "aria-label",
          currentCopy.questRotateLabel + " " + labels[index],
        );
        control.disabled = state.completed;
        card.append(
          guide,
          control,
          questNode("small", "quest-counter-label", labels[index]),
        );
        group.append(card);
      });
      stage.append(group);
      return;
    }

    if (state.type === "stack") {
      const rows = questNode("div", "quest-stack-list");
      const labels =
        data.layers[currentLanguage] || data.layers.ru || data.layers.en;
      state.order.forEach((layerIndex, position) => {
        const row = questNode("div", "quest-stack-row");
        row.append(
          questNode(
            "span",
            "quest-stack-number",
            String(position + 1).padStart(2, "0"),
          ),
        );
        row.append(questNode("strong", "quest-stack-name", labels[layerIndex]));
        const controls = questNode("div", "quest-stack-controls");
        const up = questButton(
          "↑",
          "stack",
          position + ":-1",
          "quest-stack-move",
        );
        const down = questButton(
          "↓",
          "stack",
          position + ":1",
          "quest-stack-move",
        );
        up.setAttribute(
          "aria-label",
          currentCopy.questMoveUpLabel + " " + labels[layerIndex],
        );
        down.setAttribute(
          "aria-label",
          currentCopy.questMoveDownLabel + " " + labels[layerIndex],
        );
        up.disabled = state.completed || position === 0;
        down.disabled = state.completed || position === state.order.length - 1;
        controls.append(up, down);
        row.append(controls);
        rows.append(row);
      });
      stage.append(rows);
      return;
    }

    if (state.type === "rhythm") {
      const demo = questButton(
        currentCopy.questPlaySignalLabel,
        "rhythm-demo",
        "play",
        "quest-demo",
      );
      demo.disabled = state.completed || state.demoPlaying;
      stage.append(demo);
      const pads = questNode("div", "quest-pad-grid");
      for (let i = 0; i < 4; i++) {
        const button = questButton(String(i + 1), "rhythm", i);
        button.classList.toggle(
          "is-selected",
          state.demoAt === i ||
            (state.steps.length > 0 &&
              state.steps[state.steps.length - 1] === i),
        );
        button.disabled = state.completed || state.demoPlaying;
        pads.append(button);
      }
      stage.append(pads);
      stage.append(
        questNode(
          "p",
          "quest-mini-status",
          currentCopy.questProgress +
            " / " +
            state.steps.length +
            " — " +
            data.target.length,
        ),
      );
    }
  }

  function questProgress(current, total) {
    $("quest-feedback").textContent =
      currentCopy.questProgress + " / " + current + " — " + total;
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

  function arraysEqual(a, b) {
    return (
      a.length === b.length && a.every((value, index) => value === b[index])
    );
  }

  function checkQuestAnswer() {
    if (!questState || questState.completed) return;
    const state = questState;
    const data = state.interaction;
    let valid = false;
    if (state.type === "pattern") {
      valid = arraysEqual(
        state.selected.slice().sort((a, b) => a - b),
        data.target.slice().sort((a, b) => a - b),
      );
    } else if (state.type === "dial" || state.type === "registration") {
      valid = arraysEqual(state.values, data.target);
    } else if (state.type === "cipher") {
      valid =
        state.values.every((value) => value !== null) &&
        arraysEqual(state.values, data.target);
    } else if (state.type === "stack") {
      valid = arraysEqual(state.order, data.target);
    }
    if (valid) completeQuest();
    else $("quest-feedback").textContent = currentCopy.questWrong;
  }

  function playSequenceDemo() {
    const state = questState;
    if (
      !state ||
      state.type !== "sequence" ||
      state.completed ||
      state.demoPlaying
    )
      return;
    state.demoPlaying = true;
    state.demoAt = -1;
    state.picked = [];
    renderQuestStage();
    let position = 0;
    const pulse = () => {
      if (questState !== state) return;
      if (position >= state.interaction.target.length) {
        state.demoPlaying = false;
        state.demoAt = -1;
        renderQuestStage();
        return;
      }
      state.demoAt = state.interaction.target[position];
      renderQuestStage();
      playQuestTone(state.demoAt);
      window.setTimeout(() => {
        if (questState !== state) return;
        state.demoAt = -1;
        renderQuestStage();
        position++;
        window.setTimeout(pulse, 180);
      }, 420);
    };
    pulse();
  }

  function playDialReference() {
    const state = questState;
    if (!state || state.type !== "dial" || state.completed || state.demoPlaying)
      return;
    state.demoPlaying = true;
    state.demoAt = -1;
    renderQuestStage();
    let position = 0;
    const pulse = () => {
      if (questState !== state) return;
      if (position >= state.interaction.target.length) {
        state.demoPlaying = false;
        state.demoAt = -1;
        renderQuestStage();
        return;
      }
      state.demoAt = position;
      renderQuestStage();
      playControlTone(position, state.interaction.target[position]);
      window.setTimeout(() => {
        if (questState !== state) return;
        state.demoAt = -1;
        renderQuestStage();
        position++;
        window.setTimeout(pulse, 120);
      }, 470);
    };
    pulse();
  }

  function playQuestSignal() {
    const state = questState;
    if (
      !state ||
      state.type !== "rhythm" ||
      state.completed ||
      state.demoPlaying
    )
      return;
    state.demoPlaying = true;
    state.demoAt = -1;
    state.steps = [];
    renderQuestStage();
    let position = 0;
    const pulse = () => {
      if (questState !== state) return;
      if (position >= state.interaction.target.length) {
        state.demoPlaying = false;
        state.demoAt = -1;
        renderQuestStage();
        return;
      }
      state.demoAt = state.interaction.target[position];
      renderQuestStage();
      playQuestTone(state.demoAt);
      window.setTimeout(() => {
        if (questState !== state) return;
        state.demoAt = -1;
        renderQuestStage();
        position++;
        window.setTimeout(pulse, 140);
      }, 260);
    };
    pulse();
  }

  function handleQuestAction(event) {
    const button = event.target.closest("[data-quest-action]");
    if (!button || !questState || questState.completed || button.disabled)
      return;
    const state = questState;
    const data = state.interaction;
    const action = button.dataset.questAction;
    const value = button.dataset.questValue;

    if (action === "grid") {
      const index = Number(value);
      if (state.type === "path") {
        const expected = data.target[state.path.length];
        if (index === expected) {
          state.path.push(index);
          $("quest-feedback").textContent = "";
          if (state.path.length === data.target.length) completeQuest();
          else questProgress(state.path.length, data.target.length);
        } else {
          state.path = [];
          $("quest-feedback").textContent = currentCopy.questWrong;
        }
        renderQuestStage();
      } else if (state.type === "pattern") {
        state.selected = state.selected.includes(index)
          ? state.selected.filter((item) => item !== index)
          : state.selected.concat(index);
        $("quest-feedback").textContent = "";
        renderQuestStage();
      }
      return;
    }

    if (action === "memory") {
      const index = Number(value);
      if (
        state.locked ||
        state.flipped.includes(index) ||
        state.matched.includes(index)
      )
        return;
      state.flipped.push(index);
      renderQuestStage();
      if (state.flipped.length === 2) {
        const [first, second] = state.flipped;
        if (state.cards[first] === state.cards[second]) {
          state.matched.push(first, second);
          state.flipped = [];
          if (state.matched.length === state.cards.length) completeQuest();
          else renderQuestStage();
        } else {
          state.locked = true;
          $("quest-feedback").textContent = currentCopy.questWrong;
          window.setTimeout(() => {
            if (questState !== state) return;
            state.flipped = [];
            state.locked = false;
            renderQuestStage();
          }, 850);
        }
      }
      return;
    }

    if (action === "sequence-demo") {
      playSequenceDemo();
      return;
    }

    if (action === "sequence") {
      const index = Number(value);
      const expected = data.target[state.picked.length];
      if (index === expected) {
        state.picked.push(index);
        $("quest-feedback").textContent = "";
        if (state.picked.length === data.target.length) completeQuest();
        else renderQuestStage();
      } else {
        state.picked = [];
        $("quest-feedback").textContent = currentCopy.questWrong;
        renderQuestStage();
      }
      return;
    }

    if (action === "dial-demo") {
      playDialReference();
      return;
    }

    if (action === "dial") {
      const [index, delta] = value.split(":").map(Number);
      state.values[index] = Math.max(
        0,
        Math.min(data.max - 1, state.values[index] + delta),
      );
      playControlTone(index, state.values[index]);
      $("quest-feedback").textContent = "";
      renderQuestStage();
      return;
    }

    if (action === "cipher") {
      const [index, digit] = value.split(":").map(Number);
      state.values[index] = digit;
      $("quest-feedback").textContent = "";
      renderQuestStage();
      return;
    }

    if (action === "rotate") {
      const index = Number(value);
      state.values[index] = (state.values[index] + 1) % 4;
      $("quest-feedback").textContent = "";
      renderQuestStage();
      return;
    }

    if (action === "stack") {
      const [position, direction] = value.split(":").map(Number);
      const next = position + direction;
      if (next < 0 || next >= state.order.length) return;
      [state.order[position], state.order[next]] = [
        state.order[next],
        state.order[position],
      ];
      $("quest-feedback").textContent = "";
      renderQuestStage();
      return;
    }

    if (action === "rhythm-demo") {
      playQuestSignal();
      return;
    }

    if (action === "rhythm") {
      const index = Number(value);
      const expected = data.target[state.steps.length];
      if (index === expected) {
        state.steps.push(index);
        $("quest-feedback").textContent = "";
        playQuestTone(index);
        if (state.steps.length === data.target.length) completeQuest();
        else renderQuestStage();
      } else {
        state.steps = [];
        $("quest-feedback").textContent = currentCopy.questWrong;
        renderQuestStage();
      }
    }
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
  $("public-entry").addEventListener("click", () => showScreen("public-language"));
  $("back-to-gate").addEventListener("click", () => showScreen("gate"));
  $("public-language-ru").addEventListener("click", () => enterExperience("public", "ru"));
  $("public-language-en").addEventListener("click", () => enterExperience("public", "en"));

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

  function setupClock(zone, place, person) {
    clearInterval(tickTimer);
    const intlLanguage = currentLanguage === "krl" ? "en-GB" : currentLanguage;
    const target = localMidnightUtc(config.year, zone);
    const publicEdition =
      !person &&
      config.publicGreeting.editions &&
      config.publicGreeting.editions[currentLanguage];
    const configuredPublicRelease =
      publicEdition && publicEdition.releaseAtUtc
        ? Date.parse(publicEdition.releaseAtUtc)
        : NaN;
    const releaseAt = person && Number.isFinite(person.videoStartSecondsBeforeMidnight)
      ? target - person.videoStartSecondsBeforeMidnight * 1000
      : Number.isFinite(configuredPublicRelease)
        ? configuredPublicRelease
        : target - config.releaseAtLocalMidnightMinusMinutes * 60000;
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
        second: "2-digit",
        hourCycle: "h23",
      }).format(new Date(releaseAt)) +
      " · " +
      place;

    const link = $("video-link");
    const note = $("video-note");
    const url =
      (person && person.youtubeUrl) ||
      (publicEdition && publicEdition.youtubeUrl) ||
      config.youtubeUrl ||
      "";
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
      // Public premieres are already live: keep their links available immediately.
      const unlocked = !person || now >= releaseAt;
      if (!unlocked) {
        $("countdown-heading").textContent = currentCopy.countdownBefore;
        $("release-status").textContent = currentCopy.locked;
        $("video-label").textContent = person
          ? currentCopy.videoLocked
          : currentCopy.publicVideoLocked || currentCopy.videoLocked;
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
        $("video-label").textContent = person
          ? currentCopy.videoReady
          : currentCopy.publicVideoReady || currentCopy.videoReady;
        link.classList.remove("is-locked");
        link.removeAttribute("aria-disabled");
        link.removeAttribute("tabindex");
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      note.textContent = validUrl
        ? person
          ? currentCopy.videoNote
          : currentCopy.publicVideoNote || currentCopy.videoNote
        : currentCopy.videoMissingNote;
    }
    tick();
    tickTimer = setInterval(tick, 250);
  }

  // Central, opt-in sound system. All browser audio passes through one master bus.
  // No sound is played until the visitor explicitly enables it.
  let audioContext = null;
  let masterGain = null;
  let ambientNodes = null;
  let soundEnabled = false;
  let soundVolume = 0.24;

  const soundToggle = $("sound-toggle");
  const soundVolumeControl = $("sound-volume");
  const soundLabel = $("sound-label");

  function ensureAudio() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) throw new Error("Web Audio is unavailable");
    audioContext ||= new AudioContextClass();
    if (!masterGain) {
      masterGain = audioContext.createGain();
      masterGain.gain.value = soundEnabled ? soundVolume : 0;
      masterGain.connect(audioContext.destination);
    }
    if (audioContext.state === "suspended") audioContext.resume();
    return audioContext;
  }

  function updateSoundControl() {
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    soundToggle.setAttribute(
      "aria-label",
      soundEnabled ? "Turn sound off" : "Turn sound on",
    );
    soundLabel.textContent = soundEnabled ? "SOUND / ON" : "SOUND / OFF";
    soundVolumeControl.disabled = !soundEnabled;
    soundToggle.classList.toggle("is-active", soundEnabled);
  }

  function setSoundEnabled(enabled) {
    soundEnabled = Boolean(enabled);
    try {
      if (soundEnabled) {
        const context = ensureAudio();
        masterGain.gain.setTargetAtTime(soundVolume, context.currentTime, 0.035);
        if (!experience.hidden) startAmbient();
        updateSoundControl();
        playChime();
      } else {
        if (audioContext && masterGain) {
          masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.06);
        }
        stopAmbient();
        updateSoundControl();
      }
    } catch (_) {
      soundEnabled = false;
      updateSoundControl();
    }
  }

  function startAmbient() {
    if (!soundEnabled || ambientNodes || experience.hidden) return;
    try {
      const context = ensureAudio();
      const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
      const samples = buffer.getChannelData(0);
      let previous = 0;
      for (let i = 0; i < samples.length; i++) {
        const white = Math.random() * 2 - 1;
        previous = (previous + 0.018 * white) / 1.018;
        samples[i] = previous * 3.2;
      }
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      source.buffer = buffer;
      source.loop = true;
      filter.type = "lowpass";
      filter.frequency.value = 680;
      filter.Q.value = 0.55;
      gain.gain.value = 0.0001;
      source.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      source.start();
      gain.gain.setTargetAtTime(0.045, context.currentTime, 2.4);
      ambientNodes = { source, gain };
    } catch (_) {
      ambientNodes = null;
    }
  }

  function stopAmbient() {
    if (!ambientNodes || !audioContext) return;
    const nodes = ambientNodes;
    ambientNodes = null;
    const now = audioContext.currentTime;
    nodes.gain.gain.cancelScheduledValues(now);
    nodes.gain.gain.setTargetAtTime(0.0001, now, 0.22);
    window.setTimeout(() => {
      try {
        nodes.source.stop();
        nodes.source.disconnect();
        nodes.gain.disconnect();
      } catch (_) {
        /* already stopped */
      }
    }, 1100);
  }

  function playQuestTone(index) {
    if (!soundEnabled) return;
    try {
      const context = ensureAudio();
      const oscillator = context.createOscillator();
      const overtone = context.createOscillator();
      const gain = context.createGain();
      const start = context.currentTime;
      const frequency = [330, 392, 494, 587][index] || 440;
      oscillator.type = "triangle";
      oscillator.frequency.value = frequency;
      overtone.type = "sine";
      overtone.frequency.value = frequency * 2.01;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.042, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.31);
      oscillator.connect(gain);
      overtone.connect(gain);
      gain.connect(masterGain);
      oscillator.start(start);
      overtone.start(start);
      oscillator.stop(start + 0.33);
      overtone.stop(start + 0.33);
    } catch (_) {
      /* visual playback remains available without audio */
    }
  }

  function playControlTone(index, value) {
    if (!soundEnabled) return;
    try {
      const context = ensureAudio();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const start = context.currentTime;
      const base = [110, 220, 440][index] || 220;
      oscillator.type = "sine";
      oscillator.frequency.value = base * Math.pow(2, value / 12);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.038, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.4);
      oscillator.connect(gain);
      gain.connect(masterGain);
      oscillator.start(start);
      oscillator.stop(start + 0.42);
    } catch (_) {
      /* visual tuning remains available without audio */
    }
  }

  function playChime() {
    if (!soundEnabled) return;
    try {
      const context = ensureAudio();
      [0, 1, 2].forEach((i) => {
        const oscillator = context.createOscillator();
        const overtone = context.createOscillator();
        const gain = context.createGain();
        const start = context.currentTime + i * 0.17;
        const frequency = [880, 1174.66, 1568][i];
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        overtone.type = "triangle";
        overtone.frequency.value = frequency * 2.003;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.047, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.78);
        oscillator.connect(gain);
        overtone.connect(gain);
        gain.connect(masterGain);
        oscillator.start(start);
        overtone.start(start);
        oscillator.stop(start + 0.8);
        overtone.stop(start + 0.8);
      });
    } catch (_) {
      /* audio is optional */
    }
  }

  soundToggle.addEventListener("click", () => setSoundEnabled(!soundEnabled));
  soundVolumeControl.addEventListener("input", () => {
    soundVolume = Number(soundVolumeControl.value) / 100;
    if (soundEnabled && audioContext && masterGain) {
      masterGain.gain.setTargetAtTime(soundVolume, audioContext.currentTime, 0.04);
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAmbient();
    else if (soundEnabled && !experience.hidden) startAmbient();
  });
  window.addEventListener("pagehide", stopAmbient);
  updateSoundControl();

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
