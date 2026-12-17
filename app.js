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
      wishDone:"ЖЕЛАНИЕ ОТПРАВЛЕНО", timerIndex:"03 / ОБЩИЙ МОМЕНТ", timerEyebrow:"ТВОЙ НОВЫЙ ГОД",
      timerTitle:"Мы почти у цели.", zone:"ЧАСОВОЙ ПОЯС", days:"ДНЕЙ", hours:"ЧАСОВ", minutes:"МИНУТ", seconds:"СЕКУНД",
      locked:"ДОСТУП К ВИДЕО ЗАКРЫТ", ready:"ДОСТУП К ВИДЕО ОТКРЫТ", release:"ОТКРЫТИЕ",
      videoLocked:"ВИДЕО ПОКА ЗАКРЫТО", videoReady:"ВОЙТИ В НОВОГОДНЮЮ ТРАНСЛЯЦИЮ",
      videoMissing:"ССЫЛКА НА ВИДЕО НЕ ДОБАВЛЕНА",
      videoNote:"Доступ к видео откроется за пять минут до полуночи по твоему местному времени.",
      videoMissingNote:"Ссылка на YouTube ещё не добавлена. Видео станет доступно после настройки ссылки.",
      footer:"СДЕЛАНО НА РАССТОЯНИИ", change:"СМЕНИТЬ ПОЛУЧАТЕЛЯ",
      countdownBefore:"Мы почти у цели.", countdownOpen:"Пора встречать Новый год.", countdownAfter:"С Новым годом! Пусть он будет хорошим.",
      local:"МЕСТНОЕ ВРЕМЯ", publicTitle:"С Новым<br>годом!", publicSubtitle:"Открытое поздравление для всех, кто оказался здесь.",
      publicMessageTitle:"С Новым 2027 годом!",
      questIndex:"02 / ТВОЙ МАЛЕНЬКИЙ КВЕСТ", questEyebrow:"ПЕРСОНАЛЬНОЕ ЗАДАНИЕ", questHintLabel:"ПОДСКАЗКА", questHideHintLabel:"СКРЫТЬ ПОДСКАЗКУ", questResetLabel:"НАЧАТЬ ЗАНОВО", questCheckLabel:"ПРОВЕРИТЬ", questRewardLabel:"ТВОЙ ЗНАК 2027", questWrong:"Пока не совпало. Попробуй ещё раз.", questProgress:"ПРОГРЕСС", questPointLabel:"Точка", questCardBackLabel:"Закрытая карточка", questFrequencyLabel:"Частота", questLanternLabel:"Фонарь", questGearLabel:"Шестерёнка", questStageLabel:"Игровое поле", questPlaySignalLabel:"ПРОИГРАТЬ СИГНАЛ",
      questInstructions:{path:"Нажимай точки по очереди, не перескакивая через шаги.",memory:"Открывай по две карточки и запоминай, где спрятаны одинаковые символы.",order:"Выбирай символы в правильном порядке. Ошибка сбросит текущую последовательность.",pattern:"Отметь нужные точки на сетке, затем нажми «Проверить».",dial:"Меняй значения регуляторов кнопками − и +, затем проверь результат.",cipher:"Сопоставь символы с числами в ключе и выбери четыре цифры по порядку.",gears:"Нажимай на шестерёнки, чтобы поворачивать их на четверть оборота.",balance:"Распредели искры между тремя фонарями кнопками − и +, затем проверь сумму.",rhythm:"Повтори последовательность, нажимая четыре пронумерованные площадки."}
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
      wishDone:"БАЖАННЯ ВІДПРАВЛЕНО", timerIndex:"03 / СПІЛЬНА МИТЬ", timerEyebrow:"ТВІЙ НОВИЙ РІК",
      timerTitle:"Ми вже майже там.", zone:"ЧАСОВИЙ ПОЯС", days:"ДНІВ", hours:"ГОДИН", minutes:"ХВИЛИН", seconds:"СЕКУНД",
      locked:"ДОСТУП ДО ВІДЕО ЗАКРИТО", ready:"ДОСТУП ДО ВІДЕО ВІДКРИТО", release:"ВІДКРИТТЯ",
      videoLocked:"ВІДЕО ПОКИ ЗАКРИТЕ", videoReady:"УВІЙТИ В НОВОРІЧНУ ТРАНСЛЯЦІЮ",
      videoMissing:"ПОСИЛАННЯ НА ВІДЕО НЕ ДОДАНО",
      videoNote:"Доступ до відео відкриється за п'ять хвилин до півночі за твоїм місцевим часом.",
      videoMissingNote:"Посилання на YouTube ще не додано. Відео стане доступним після налаштування посилання.",
      footer:"СТВОРЕНО НА ВІДСТАНІ", change:"ЗМІНИТИ ОТРИМУВАЧА",
      countdownBefore:"Ми вже майже там.", countdownOpen:"Час зустрічати Новий рік.", countdownAfter:"З Новим роком! Нехай він буде добрим.",
      local:"МІСЦЕВИЙ ЧАС", publicTitle:"З Новим<br>роком!", publicSubtitle:"Відкрите привітання для всіх, хто опинився тут.",
      publicMessageTitle:"З Новим 2027 роком!",
      questIndex:"02 / ТВІЙ НЕВЕЛИКИЙ КВЕСТ", questEyebrow:"ОСОБИСТЕ ЗАВДАННЯ", questHintLabel:"ПІДКАЗКА", questHideHintLabel:"СХОВАТИ ПІДКАЗКУ", questResetLabel:"ПОЧАТИ ЗНОВУ", questCheckLabel:"ПЕРЕВІРИТИ", questRewardLabel:"ТВІЙ ЗНАК 2027", questWrong:"Поки не збіглося. Спробуй ще раз.", questProgress:"ПРОГРЕС", questPointLabel:"Точка", questCardBackLabel:"Закрита картка", questFrequencyLabel:"Частота", questLanternLabel:"Ліхтар", questGearLabel:"Шестерня", questStageLabel:"Ігрове поле", questPlaySignalLabel:"ПРОГРАТИ СИГНАЛ",
      questInstructions:{path:"Натискай точки по черзі, не пропускаючи кроків.",memory:"Відкривай по дві картки й запам'ятовуй, де сховані однакові символи.",order:"Обирай символи в правильному порядку. Помилка скине поточну послідовність.",pattern:"Познач потрібні точки на сітці, потім натисни «Перевірити».",dial:"Змінюй значення регуляторів кнопками − і +, потім перевір результат.",cipher:"Зістав символи з числами в ключі та обери чотири цифри по черзі.",gears:"Натискай на шестерні, щоб повертати їх на чверть оберту.",balance:"Розподіли іскри між трьома ліхтарями кнопками − і +, потім перевір суму.",rhythm:"Повтори послідовність, натискаючи чотири пронумеровані майданчики."}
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
      wishDone:"WISH SENT", timerIndex:"03 / ONE SHARED MOMENT", timerEyebrow:"YOUR LOCAL NEW YEAR",
      timerTitle:"We're almost there.", zone:"TIME ZONE", days:"DAYS", hours:"HOURS", minutes:"MINUTES", seconds:"SECONDS",
      locked:"VIDEO ACCESS LOCKED", ready:"VIDEO ACCESS OPEN", release:"RELEASE",
      videoLocked:"THE VIDEO IS NOT OPEN YET", videoReady:"ENTER THE NEW YEAR BROADCAST",
      videoMissing:"VIDEO LINK NOT ADDED",
      videoNote:"The video opens five minutes before midnight in your local time zone.",
      videoMissingNote:"The YouTube link has not been added yet. Video access will be available once configured.",
      footer:"MADE ACROSS TIME ZONES", change:"CHANGE RECIPIENT",
      countdownBefore:"We're almost there.", countdownOpen:"It's almost time to celebrate.", countdownAfter:"Happy New Year. May it be a good one.",
      local:"LOCAL TIME", publicTitle:"A happy<br>new year!", publicSubtitle:"An open greeting for everyone who found their way here.",
      publicMessageTitle:"Happy New Year 2027!",
      questIndex:"02 / YOUR LITTLE QUEST", questEyebrow:"A PERSONAL CHALLENGE", questHintLabel:"SHOW A HINT", questHideHintLabel:"HIDE THE HINT", questResetLabel:"START AGAIN", questCheckLabel:"CHECK", questRewardLabel:"YOUR 2027 MARK", questWrong:"Not quite. Give it another try.", questProgress:"PROGRESS", questPointLabel:"Point", questCardBackLabel:"Face-down card", questFrequencyLabel:"Frequency", questLanternLabel:"Lantern", questGearLabel:"Gear", questStageLabel:"Game board", questPlaySignalLabel:"PLAY THE SIGNAL",
      questInstructions:{path:"Select the points in order without skipping a step.",memory:"Turn over two cards at a time and remember where each symbol appears.",order:"Choose the symbols in the correct order. A wrong choice resets the sequence.",pattern:"Select the required points on the grid, then check your answer.",dial:"Adjust each dial with − and +, then check the result.",cipher:"Match the symbols to the numbers in the key and enter the four digits in order.",gears:"Tap the gears to rotate them by a quarter turn.",balance:"Distribute the sparks among the three lanterns with − and +, then check the total.",rhythm:"Repeat the pattern by tapping the four numbered pads."}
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
      wishDone:"TOIVOMUS ON LÄHETETTY", timerIndex:"03 / YHTEINE HETKI", timerEyebrow:"SINUN UUZ VUOSI",
      timerTitle:"Myö ollah jo likel.", zone:"AIKAVYÖHYKE", days:"PÄIVÄÄ", hours:"TUNNIT", minutes:"MINUUTIT", seconds:"SEKUNDAT",
      locked:"VIDEO EI OLE VIE AUKI", ready:"VIDEO ON AUKI", release:"AVAUTUMINEN",
      videoLocked:"VIDEO ON VIELÄ SULJETTU", videoReady:"MÄNE UUVVEN VUODEN LÄHETYKSEH",
      videoMissing:"VIDEO-LINKKU PUUTTUU",
      videoNote:"Video-linkku avautuu viisi minuttu enne puoliyötä sinun aikavyöhykkehes.",
      videoMissingNote:"YouTube-linkku ei ole vie lisätty.",
      footer:"TEHTY LOITTONA", change:"VAIHDA KIRJUN SAAJUA",
      countdownBefore:"Uuz vuosi on jo likel.", countdownOpen:"Nyt on aigu pruazniekah!", countdownAfter:"Hyviä Uuttu Vuottu! Olgah se hyvä.",
      local:"PAIKALLINE AIKU", publicTitle:"Hyviä<br>Uuttu Vuottu!", publicSubtitle:"Avoin tervehys kaikile, kudai löysi tie tänne.",
      publicMessageTitle:"Hyviä Uuttu Vuottu 2027!",
      questIndex:"02 / SINUN PIENI TEHTÄVY", questEyebrow:"OMA TEHTÄVY", questHintLabel:"VIHJE", questHideHintLabel:"PEITÄ VIHJE", questResetLabel:"ALOITA UUDESTAH", questCheckLabel:"TARKISTA", questRewardLabel:"SINUN VUODEN 2027 MERKKI", questWrong:"Ei vie oigein. Koeta uvvessah.", questProgress:"EDISTYS", questPointLabel:"Kohtu", questCardBackLabel:"Suljettu kortti", questFrequencyLabel:"Taajuus", questLanternLabel:"Lyhty", questGearLabel:"Ratas", questStageLabel:"Pelukenttä", questPlaySignalLabel:"SOITA SIGUALI",
      questInstructions:{path:"Paina kohtii järjestykses, älä jätä askelta väliin.",memory:"Ava kaksi korttii kerral da muista, missä samanlaiset merkit ollah.",order:"Valiče merkit oigehas järjestykses. Väärä valinta alottaa järjestyksen uvvessah.",pattern:"Merkitse tarpelliset kohat ruudos da tarkista vastaus.",dial:"Säädä nupit − da + painikkeil, sit tarkista tulos.",cipher:"Yhdistä merkit numeroloih taulukos da valiče neljä numerua järjestykses.",gears:"Paina rattahia, jotta pyörität niit neljänneksen.",balance:"Jua kipunat kolmen lyhtyn kesken − da + painikkeil, sit tarkista yhtehmäärä.",rhythm:"Toista järjestys painamal neljä numeruallista painiketta."}
    }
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
    setupQuest(key);
    setupClock(zone, place);
    showScreen("experience");
    $("header-state").textContent = currentCopy.header;
  }


  function questText(value) {
    return value && (value[currentLanguage] || value.ru || value.en) || "";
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
    if (value !== undefined && value !== null) button.dataset.questValue = String(value);
    return button;
  }

  function shuffleQuestCards(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function setupQuest(key) {
    const quest = config.quests[key] || config.quests.public;
    const state = { key, quest, completed: false, hintVisible: false, locked: false };
    switch (quest.type) {
      case "path": state.path = []; break;
      case "memory":
        state.cards = shuffleQuestCards(["✦", "✦", "❄", "❄", "☾", "☾", "✳", "✳"]);
        state.flipped = [];
        state.matched = [];
        break;
      case "order": state.picked = []; break;
      case "pattern": state.selected = []; break;
      case "dial": state.values = quest.initial.slice(); break;
      case "cipher": state.values = quest.code.map(() => null); break;
      case "gears": state.values = quest.initial.slice(); break;
      case "balance": state.values = [0, 0, 0]; break;
      case "rhythm": state.steps = []; state.demoAt = -1; state.demoPlaying = false; break;
    }
    questState = state;
    $("quest-index").textContent = currentCopy.questIndex;
    $("quest-eyebrow").textContent = currentCopy.questEyebrow;
    $("quest-title").textContent = questText(quest.title);
    $("quest-intro").textContent = questText(quest.intro);
    $("quest-instruction").textContent = currentCopy.questInstructions[quest.type] || "";
    $("quest-stage").setAttribute("aria-label", currentCopy.questStageLabel);
    $("quest-hint-text").textContent = questText(quest.hint);
    $("quest-hint-text").hidden = true;
    $("quest-hint-button").textContent = currentCopy.questHintLabel;
    $("quest-reset-button").textContent = currentCopy.questResetLabel;
    $("quest-check-button").textContent = currentCopy.questCheckLabel + " ↗";
    $("quest-check-button").hidden = !["pattern", "dial", "cipher", "gears", "balance"].includes(quest.type);
    $("quest-feedback").textContent = "";
    $("quest-reward").hidden = true;
    $("quest-reward-icon").textContent = quest.reward;
    $("quest-reward-label").textContent = currentCopy.questRewardLabel;
    $("quest-reward-title").textContent = questText(quest.rewardTitle);
    renderQuestStage();
  }

  function renderQuestStage() {
    if (!questState) return;
    const state = questState;
    const quest = state.quest;
    const stage = $("quest-stage");
    stage.replaceChildren();

    if (quest.type === "path" || quest.type === "pattern") {
      const grid = questNode("div", "quest-grid");
      for (let i = 0; i < 9; i++) {
        const selected = quest.type === "path" ? state.path.includes(i) : state.selected.includes(i);
        const label = quest.type === "path"
          ? (selected ? String(state.path.indexOf(i) + 1) : (i === quest.target[0] ? "A" : i === quest.target[quest.target.length - 1] ? "✦" : "·"))
          : (selected ? "✦" : "·");
        const button = questButton(label, "grid", i);
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-label", currentCopy.questPointLabel + " " + (i + 1) + (selected ? ", selected" : ""));
        button.disabled = state.completed || state.locked || (quest.type === "path" && selected);
        grid.append(button);
      }
      stage.append(grid);
      return;
    }

    if (quest.type === "memory") {
      const grid = questNode("div", "quest-memory-grid");
      state.cards.forEach((symbol, index) => {
        const open = state.flipped.includes(index) || state.matched.includes(index);
        const button = questButton(open ? symbol : "◇", "memory", index);
        button.classList.toggle("is-selected", state.flipped.includes(index));
        button.classList.toggle("is-matched", state.matched.includes(index));
        button.setAttribute("aria-label", open ? symbol : currentCopy.questCardBackLabel + " " + (index + 1));
        button.disabled = state.completed || state.locked || state.matched.includes(index) || state.flipped.includes(index);
        grid.append(button);
      });
      stage.append(grid);
      return;
    }

    if (quest.type === "order") {
      const row = questNode("div", "quest-symbols");
      quest.symbols.forEach((symbol, index) => {
        const selectedAt = state.picked.indexOf(index);
        const button = questButton(selectedAt >= 0 ? String(selectedAt + 1) : symbol, "order", index);
        button.classList.toggle("is-selected", selectedAt >= 0);
        button.disabled = state.completed || selectedAt >= 0;
        row.append(button);
      });
      stage.append(row);
      return;
    }

    if (quest.type === "dial" || quest.type === "balance") {
      const group = questNode("div", "quest-counters");
      state.values.forEach((value, index) => {
        const counter = questNode("div", "quest-counter");
        counter.append(questNode("small", "quest-counter-label", quest.type === "dial" ? currentCopy.questFrequencyLabel + " " + (index + 1) : currentCopy.questLanternLabel + " " + (index + 1)));
        counter.append(questNode("strong", "quest-counter-value", value));
        const controls = questNode("div", "quest-counter-controls");
        const minus = questButton("−", quest.type, index + ":-1");
        const plus = questButton("+", quest.type, index + ":1");
        minus.disabled = state.completed || value <= 0;
        plus.disabled = state.completed || value >= (quest.type === "dial" ? quest.max : quest.max);
        controls.append(minus, plus);
        counter.append(controls);
        group.append(counter);
      });
      stage.append(group);
      return;
    }

    if (quest.type === "cipher") {
      const key = questNode("div", "quest-key");
      quest.key.forEach(([symbol, digit]) => key.append(questNode("span", "", symbol + " = " + digit)));
      stage.append(key);
      const message = questNode("div", "quest-code");
      quest.code.forEach(symbol => message.append(questNode("span", "", symbol)));
      stage.append(message);
      const rows = questNode("div", "quest-symbols");
      quest.code.forEach((symbol, index) => {
        const row = questNode("div", "quest-code-row");
        row.append(questNode("small", "quest-counter-label", symbol));
        const options = questNode("div", "quest-counter-controls");
        [1, 2, 3, 4].forEach(digit => {
          const button = questButton(state.values[index] === digit ? "✓" : String(digit), "cipher", index + ":" + digit);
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

    if (quest.type === "gears") {
      const group = questNode("div", "quest-counters");
      state.values.forEach((value, index) => {
        const gear = questNode("div", "quest-gear");
        const mark = questNode("div", "quest-gear-mark", "⚙");
        mark.style.transform = "rotate(" + value * 90 + "deg)";
        const button = questButton("", "gear", index, "quest-dial");
        button.append(mark);
        button.disabled = state.completed;
        gear.append(button, questNode("small", "quest-counter-label", currentCopy.questGearLabel + " " + (index + 1)));
        group.append(gear);
      });
      stage.append(group);
      return;
    }

    if (quest.type === "rhythm") {
      const demo = questButton(currentCopy.questPlaySignalLabel, "rhythm-demo", "play", "quest-demo");
      demo.disabled = state.completed || state.demoPlaying;
      stage.append(demo);
      const pads = questNode("div", "quest-pad-grid");
      for (let i = 0; i < 4; i++) {
        const button = questButton(String(i + 1), "rhythm", i);
        button.classList.toggle("is-selected", state.demoAt === i || (state.steps.length > 0 && state.steps[state.steps.length - 1] === i));
        button.disabled = state.completed || state.locked || state.demoPlaying;
        pads.append(button);
      }
      stage.append(pads);
    }
  }

  function questProgress(current, total) {
    $("quest-feedback").textContent = currentCopy.questProgress + " / " + current + " — " + total;
  }

  function completeQuest() {
    if (!questState || questState.completed) return;
    const state = questState;
    state.completed = true;
    $("quest-feedback").textContent = questText(state.quest.success);
    $("quest-reward-icon").textContent = state.quest.reward;
    $("quest-reward-title").textContent = questText(state.quest.rewardTitle);
    $("quest-reward").hidden = false;
    $("quest-check-button").hidden = true;
    renderQuestStage();
    playChime();
  }

  function checkQuestAnswer() {
    if (!questState || questState.completed) return;
    const state = questState;
    const quest = state.quest;
    const same = (a, b) => a.length === b.length && a.every((value, index) => value === b[index]);
    let valid = false;
    if (quest.type === "pattern") valid = same(state.selected.slice().sort((a, b) => a - b), quest.target.slice().sort((a, b) => a - b));
    if (quest.type === "dial" || quest.type === "gears" || quest.type === "balance" || quest.type === "cipher") valid = same(state.values, quest.target);
    if (valid) completeQuest();
    else $("quest-feedback").textContent = currentCopy.questWrong;
  }


  function playQuestSignal() {
    const state = questState;
    if (!state || state.quest.type !== "rhythm" || state.completed || state.demoPlaying) return;
    state.demoPlaying = true;
    state.demoAt = -1;
    state.steps = [];
    renderQuestStage();
    let position = 0;
    const pulse = () => {
      if (questState !== state) return;
      if (position >= state.quest.target.length) {
        state.demoPlaying = false;
        state.demoAt = -1;
        renderQuestStage();
        return;
      }
      state.demoAt = state.quest.target[position];
      renderQuestStage();
      playQuestTone(state.demoAt);
      window.setTimeout(() => {
        if (questState !== state) return;
        state.demoAt = -1;
        renderQuestStage();
        position += 1;
        window.setTimeout(pulse, 140);
      }, 260);
    };
    pulse();
  }

  function handleQuestAction(event) {
    const button = event.target.closest("[data-quest-action]");
    if (!button || !questState || questState.completed || button.disabled) return;
    const state = questState;
    const quest = state.quest;
    const value = button.dataset.questValue;
    if (button.dataset.questAction === "rhythm-demo") {
      playQuestSignal();
      return;
    }

    if (button.dataset.questAction === "grid") {
      const index = Number(value);
      if (quest.type === "path") {
        const expected = quest.target[state.path.length];
        if (index === expected) {
          state.path.push(index);
          if (state.path.length === quest.target.length) completeQuest();
          else questProgress(state.path.length, quest.target.length);
        } else {
          state.path = [];
          $("quest-feedback").textContent = currentCopy.questWrong;
        }
      } else {
        state.selected = state.selected.includes(index) ? state.selected.filter(item => item !== index) : state.selected.concat(index);
        questProgress(state.selected.length, quest.target.length);
      }
      renderQuestStage();
      return;
    }

    if (button.dataset.questAction === "memory") {
      const index = Number(value);
      if (state.locked || state.flipped.includes(index) || state.matched.includes(index)) return;
      state.flipped.push(index);
      renderQuestStage();
      if (state.flipped.length === 2) {
        const [first, second] = state.flipped;
        if (state.cards[first] === state.cards[second]) {
          state.matched.push(first, second);
          state.flipped = [];
          if (state.matched.length === state.cards.length) completeQuest();
          else {
            questProgress(state.matched.length / 2, state.cards.length / 2);
            renderQuestStage();
          }
        } else {
          state.locked = true;
          $("quest-feedback").textContent = currentCopy.questWrong;
          window.setTimeout(() => {
            if (questState !== state) return;
            state.flipped = [];
            state.locked = false;
            renderQuestStage();
          }, 700);
        }
      }
      return;
    }

    if (button.dataset.questAction === "order") {
      const index = Number(value);
      const expected = quest.target[state.picked.length];
      if (index === expected) {
        state.picked.push(index);
        if (state.picked.length === quest.target.length) completeQuest();
        else {
          questProgress(state.picked.length, quest.target.length);
          renderQuestStage();
        }
      } else {
        state.picked = [];
        $("quest-feedback").textContent = currentCopy.questWrong;
        renderQuestStage();
      }
      return;
    }

    if (button.dataset.questAction === "dial" || button.dataset.questAction === "balance") {
      const [index, delta] = value.split(":").map(Number);
      const max = quest.max || 5;
      state.values[index] = Math.max(0, Math.min(max, state.values[index] + delta));
      renderQuestStage();
      return;
    }

    if (button.dataset.questAction === "cipher") {
      const [index, digit] = value.split(":").map(Number);
      state.values[index] = digit;
      renderQuestStage();
      return;
    }

    if (button.dataset.questAction === "gear") {
      const index = Number(value);
      state.values[index] = (state.values[index] + 1) % 4;
      renderQuestStage();
      return;
    }

    if (button.dataset.questAction === "rhythm") {
      const index = Number(value);
      const expected = quest.target[state.steps.length];
      if (index === expected) {
        state.steps.push(index);
        if (state.steps.length === quest.target.length) completeQuest();
        else {
          questProgress(state.steps.length, quest.target.length);
          renderQuestStage();
        }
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
    $("quest-hint-button").textContent = questState.hintVisible ? currentCopy.questHideHintLabel : currentCopy.questHintLabel;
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
    $("release-time").textContent = currentCopy.release + " / " + new Intl.DateTimeFormat(intlLanguage, {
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
    } catch (_) { /* visual playback remains available without audio */ }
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