// All release instants are derived from local midnight in each recipient's IANA time zone.

const ql = (ru, uk, en, krl) => ({ ru, uk, en, krl });

window.NEW_YEAR_CONFIG = {
  year: 2027,
  releaseAtLocalMidnightMinusMinutes: 5,
  publicTimeZone: "Europe/Moscow",
  // Paste the unlisted YouTube Live WATCH URL here (not the Studio/encoder URL).
  youtubeUrl: "",
  recipients: {
    eric: {
      name: "Eric",
      location: "New York",
      timeZone: "America/New_York",
      language: "en",
      eyebrow: "A transmission across the ocean",
      title: "Hey, Eric.",
      message: "A whole year of distance, time zones and everything happening in between. I hope the next one brings you more good surprises, strange discoveries, beautiful moments and reasons to make things. Sending a little New Year signal from my side of the world.",
      signoff: "With love, Eli."
    },
    danilo: {
      name: "Данило",
      location: "Україна",
      timeZone: "Europe/Kyiv",
      language: "uk",
      eyebrow: "Повідомлення крізь відстань",
      title: "Данило, з Новим роком!",
      message: "Бажаю тобі більше спокою, сил, свободи для власних задумів і людей поруч, з якими можна бути собою. Нехай у новому році з'являється більше хороших приводів усміхатися, створювати щось своє і дивитися вперед.",
      signoff: "Обіймаю, Eli."
    },
    family: {
      name: "Моя семья",
      location: "Москва",
      timeZone: "Europe/Moscow",
      language: "ru",
      eyebrow: "Для самых близких",
      title: "С Новым годом!",
      message: "Пусть в новом году будет больше спокойных дней, здоровья, тепла и поводов собираться вместе. Желаю вам сил, хороших новостей, взаимной поддержки и маленьких радостей, из которых складывается большая жизнь.",
      signoff: "С любовью, Eli."
    },
    german: {
      name: "Герман",
      location: "Karjala",
      timeZone: "Europe/Moscow",
      language: "krl",
      eyebrow: "Uuzi vuosi, yhtehine hetki",
      title: "Hyviä Uuttu Vuottu, Herman!",
      message: "Toivon sinule tervehysty, hyvyy da rauhuo. Olgah uudes vuodes äijy hyviä hetkii, uuzii idejoi da onnistumii. Suvaiče omii unelmii, luota iččeh da pidä hyvät ristityt lähellä. Hyviä Uuttu Vuottu!",
      signoff: "Eli."
    },
    yulia: {
      name: "Юля",
      location: "Москва",
      timeZone: "Europe/Moscow",
      language: "ru",
      eyebrow: "Персональная передача",
      title: "Юля, с Новым годом!",
      message: "Пусть следующий год принесёт побольше лёгкости, вдохновения, приятных неожиданностей и моментов, которые захочется запомнить. Желаю тебе беречь себя, радоваться своим достижениям и чаще оказываться там, где хорошо.",
      signoff: "Обнимаю, Eli."
    },
    eugene: {
      name: "Юджин",
      location: "По твоему времени",
      timeZone: "Europe/Moscow",
      language: "ru",
      eyebrow: "Персональная передача",
      title: "Юджин, с Новым годом!",
      message: "Желаю тебе в новом году больше света, свободы, неожиданных открытий и людей, с которыми можно разделить самые странные и самые хорошие моменты. Пусть впереди будет место для нового и важного.",
      signoff: "Eli."
    },
    vasily: {
      name: "Василий",
      location: "Москва",
      timeZone: "Europe/Moscow",
      language: "ru",
      eyebrow: "Персональная передача",
      title: "Василий, с Новым годом!",
      message: "Желаю тебе в новом году спокойствия, хороших поворотов, верных решений и побольше поводов радоваться тому, что получается. Пусть рядом будут люди, с которыми легко, а впереди — новые возможности и приятные открытия.",
      signoff: "Eli."
    },
    oleg: {
      name: "Олег",
      location: "Вена",
      timeZone: "Europe/Vienna",
      language: "ru",
      eyebrow: "Персональная передача",
      title: "Олег, с Новым годом!",
      message: "Пусть новый год принесёт тебе интересные встречи, ясные планы, вдохновение и побольше моментов, когда всё складывается неожиданно хорошо. Желаю тебе сил на важное, пространства для нового и радости в повседневных вещах.",
      signoff: "Eli."
    },
    max: {
      name: "Макс",
      location: "Одеса",
      timeZone: "Europe/Kyiv",
      language: "ru",
      eyebrow: "Персональная передача",
      title: "Макс, с Новым годом!",
      message: "Желаю тебе в новом году больше ярких идей, хороших людей рядом, неожиданных приключений и свободы делать то, что действительно хочется. Пусть впереди будет много поводов улыбаться и историй, которые захочется сохранить.",
      signoff: "Eli."
    }
  },
  quests: {
    danilo: {
      type: "path", target: [0, 1, 4, 7, 8], reward: "↗",
      title: ql("Проведи сигнал домой", "Проведи сигнал додому", "Guide the signal home", "Vie siguali kottih"),
      intro: ql("Найди непрерывный путь от первого огонька до последнего. Маршрут состоит из пяти точек.", "Знайди безперервний шлях від першого вогника до останнього. Маршрут має п'ять точок.", "Find an unbroken route from the first light to the last. The route has five points.", "Eci yhtenäine tie ensimäzes valos viimeses. Ties on viisi kohtua."),
      hint: ql("Начни в левом верхнем углу и двигайся вниз по диагонали через центр.", "Почни у верхньому лівому куті й рухайся вниз через центр.", "Start in the upper-left corner and cross the centre on your way down.", "Aloita yläh vasemmas nurgas da mene kesken kautta alaspäi."),
      success: ql("Сигнал дошёл. Маршрут восстановлен.", "Сигнал дійшов. Маршрут відновлено.", "The signal arrived. The route is restored.", "Siguali tuli perille. Tie on löydetty."),
      rewardTitle: ql("Знак пути", "Знак шляху", "Wayfinder mark", "Tien merkki")
    },
    family: {
      type: "memory", reward: "⌂",
      title: ql("Собери коробку воспоминаний", "Збери коробку спогадів", "Fill the memory box", "Kerä muistolaatikko"),
      intro: ql("Открой карточки и найди четыре пары зимних символов. Не торопись — здесь важна внимательность.", "Відкрий картки й знайди чотири пари зимових символів. Не поспішай — тут важлива уважність.", "Turn the cards over and find four pairs of winter symbols. Take your time; attention is the key.", "Ava kortit da löyä neljä talvimerkkien parie. Ei ole kiire — tarkkuus on tärkeä."),
      hint: ql("Запоминай расположение символа, когда открываешь карточку. Каждая пара встречается дважды.", "Запам'ятовуй розташування символу, коли відкриваєш картку. Кожна пара трапляється двічі.", "Remember where each symbol appears. Every symbol has one matching pair.", "Pidä mieles merkin paikka. Jokaine merkki tulou kahesti."),
      success: ql("Все пары найдены. Коробка собрана.", "Усі пари знайдено. Коробку зібрано.", "Every pair is found. The box is complete.", "Kaikki parit on löydetty. Laatikko on täysi."),
      rewardTitle: ql("Домашний знак", "Домашній знак", "Home mark", "Kodin merkki")
    },
    german: {
      type: "order", symbols: ["✳", "◇", "✧", "❄"], target: [2, 0, 3, 1], reward: "✧",
      title: ql("Собери зимний знак", "Збери зимовий знак", "Assemble the winter sign", "Kerä talvimerkki"),
      intro: ql("Четыре знака перепутались. Выбери их в правильном порядке, чтобы восстановить послание.", "Чотири знаки переплуталися. Обери їх у правильному порядку, щоб відновити повідомлення.", "Four symbols are out of order. Select them in the right sequence to restore the message.", "Nelli merkkiä on menny sekaisin. Valiče ne oigehas järjestykses, jotta viesti palau."),
      hint: ql("Начни с мерцающего знака, затем выбери геометрический, снежный и последний знак.", "Почни з мерехтливого знака, потім обери геометричний, сніжний і останній знак.", "Begin with the sparkling mark, then choose the geometric, snowy and final marks.", "Aloita kiiltäväs merkis, sit valiče geometriine, lumine da viimeine merkki."),
      success: ql("Знаки встали на свои места. Hyviä Uuttu Vuottu!", "Знаки стали на свої місця. З Новим роком!", "The symbols are back in place. Happy New Year!", "Merkit on omis paikois. Hyviä Uuttu Vuottu!"),
      rewardTitle: ql("Знак нового года", "Знак нового року", "New-year mark", "Uuven vuoen merkki")
    },
    yulia: {
      type: "pattern", target: [0, 2, 4, 6, 8], reward: "❄",
      title: ql("Восстанови снежинку", "Віднови сніжинку", "Restore the snowflake", "Palauta lumihiutale"),
      intro: ql("На сетке осталось пять светящихся точек. Отметь их, чтобы вернуть узору симметрию.", "На сітці залишилося п'ять світних точок. Познач їх, щоб повернути візерунку симетрію.", "Five lights remain on the grid. Select them to bring symmetry back to the pattern.", "Ruudos on viisi valuohtukohtua. Valitse ne, jotta kuvio tulou symmetriseks."),
      hint: ql("Нужны четыре угла и центральная точка.", "Потрібні чотири кути й центральна точка.", "You need the four corners and the centre point.", "Tarvitaan neljä nurkkua da keskuskohtua."),
      success: ql("Снежинка снова светится.", "Сніжинка знову світиться.", "The snowflake is shining again.", "Lumihiutale kiiltää taas."),
      rewardTitle: ql("Снежный узор", "Сніжний візерунок", "Snowflake pattern", "Lumikuvo")
    },
    eugene: {
      type: "dial", target: [2, 4, 1], max: 5, initial: [0, 0, 0], reward: "⌁",
      title: ql("Настрой дальний сигнал", "Налаштуй далекий сигнал", "Tune the distant signal", "Säädä kaukane siguali"),
      intro: ql("Три частоты сбились. Настрой каждый регулятор и найди чистый сигнал.", "Три частоти збилися. Налаштуй кожен регулятор і знайди чистий сигнал.", "Three frequencies have drifted. Tune each dial until the signal becomes clear.", "Kolme taajuuttu on siirtyny. Säädä jokahine nuppi, jotta siguali tulou selväks."),
      hint: ql("Первый регулятор — на 2, второй — на 4, третий — на 1.", "Перший регулятор — на 2, другий — на 4, третій — на 1.", "Set the first dial to 2, the second to 4 and the third to 1.", "Pane ensimäine nuppi 2:he, toine 4:he da kolmas 1:he."),
      success: ql("Частоты совпали. Сигнал чистый.", "Частоти збіглися. Сигнал чистий.", "The frequencies match. The signal is clear.", "Taajuudet sopietah. Siguali on selvä."),
      rewardTitle: ql("Чистая частота", "Чиста частота", "Clear frequency", "Selvä taajuus")
    },
    eric: {
      type: "cipher", key: [["✦", 3], ["◇", 1], ["☾", 4], ["❄", 2]], code: ["☾", "❄", "✦", "◇"], target: [4, 2, 3, 1], reward: "⌘",
      title: ql("Расшифруй дальнее сообщение", "Розшифруй далеке повідомлення", "Decode the distant message", "Avaa kaukane viesti"),
      intro: ql("Сообщение пришло из другого часового пояса. Используй таблицу знаков и собери четырёхзначный код.", "Повідомлення надійшло з іншого часового поясу. Скористайся таблицею знаків і склади чотиризначний код.", "A message arrived from another time zone. Use the symbol key to assemble its four-digit code.", "Viesti tuli toizes aikavyöhykkehes. Käytä merkkitaulukkua da kokoa nelinumeroine koodi."),
      hint: ql("Каждому символу соответствует число в таблице. Читай символы сообщения слева направо.", "Кожному символу відповідає число в таблиці. Читай символи повідомлення зліва направо.", "Each symbol maps to a number in the key. Read the message from left to right.", "Jokahiselle merkile vastua numeru taulukos. Lue viesti vasemmas oikeale."),
      success: ql("Сообщение расшифровано. Связь установлена.", "Повідомлення розшифровано. Зв'язок встановлено.", "Message decoded. Connection established.", "Viesti on avattu. Yhteys on löydetty."),
      rewardTitle: ql("Знак связи", "Знак зв'язку", "Connection mark", "Yhteyven merkki")
    },
    vasily: {
      type: "gears", target: [2, 1, 3], initial: [0, 0, 0], reward: "⚙",
      title: ql("Запусти часовой механизм", "Запусти годинниковий механізм", "Start the clockwork", "Käynnistä kellomekanismi"),
      intro: ql("Три шестерёнки остановились в неправильном положении. Поворачивай их, пока метки не совпадут.", "Три шестерні зупинилися в неправильному положенні. Обертай їх, доки позначки не збігатимуться.", "Three gears stopped in the wrong position. Turn them until their marks align.", "Kolme hammasratasta pysähty vääris asennois. Pyöritä niit, kunnes merkit sopietah."),
      hint: ql("Каждая шестерёнка поворачивается на четверть круга. Целевые положения: 2, 1 и 3.", "Кожна шестерня повертається на чверть оберту. Потрібні положення: 2, 1 і 3.", "Each gear turns by a quarter. The target positions are 2, 1 and 3.", "Jokahine ratas pyörii neljänneksen. Oigeat asennot ollah 2, 1 da 3."),
      success: ql("Механизм заработал. Время снова движется.", "Механізм запрацював. Час знову рухається.", "The mechanism is running. Time is moving again.", "Mekanismi käynnisty. Aigu liikkuu taas."),
      rewardTitle: ql("Шестерёнка времени", "Шестерня часу", "Time gear", "Ajan ratas")
    },
    oleg: {
      type: "balance", target: [2, 3, 3], max: 4, reward: "♧",
      title: ql("Распредели три огня", "Розподіли три вогні", "Balance the three lights", "Jua kolmet valot"),
      intro: ql("У тебя восемь искр и три фонаря. Распредели искры так, чтобы каждый фонарь загорелся в нужную силу.", "У тебе вісім іскор і три ліхтарі. Розподіли іскри так, щоб кожен ліхтар засвітився з потрібною силою.", "You have eight sparks and three lanterns. Distribute them so each lantern shines at the right strength.", "Sinul on kaheksan kipunua da kolme lyhtyy. Jua kipunat, jotta jokahine lyhty kiiltää oigein."),
      hint: ql("Нужно распределить искры как 2, 3 и 3. Всего должно получиться восемь.", "Потрібно розподілити іскри як 2, 3 і 3. Разом має бути вісім.", "The distribution is 2, 3 and 3. The total must be eight.", "Jua kipunat: 2, 3 da 3. Yhteh tulou kaheksan."),
      success: ql("Все фонари светят ровно.", "Усі ліхтарі світять рівно.", "All three lanterns are balanced.", "Kaikki kolme lyhtyy kiiltävät tasaisešti."),
      rewardTitle: ql("Три огня", "Три вогні", "Three lights", "Kolme valuo")
    },
    max: {
      type: "rhythm", target: [0, 2, 1, 3, 0], reward: "♫",
      title: ql("Повтори зимний импульс", "Повтори зимовий імпульс", "Echo the winter pulse", "Toista talvine sykäys"),
      intro: ql("У сигнала есть собственный ритм. Повтори пять импульсов в правильном порядке.", "У сигналу є власний ритм. Повтори п'ять імпульсів у правильному порядку.", "The signal has its own rhythm. Echo its five pulses in the right order.", "Sigualil on oma rytmi. Toista viisi sykäystä oigehas järjestykses."),
      hint: ql("Последовательность: первый, третий, второй, четвёртый, первый.", "Послідовність: перший, третій, другий, четвертий, перший.", "The sequence is: first, third, second, fourth, first.", "Järjestys: ensimäine, kolmas, toine, neljäs, ensimäine."),
      success: ql("Ритм восстановлен. Можно отправлять сигнал.", "Ритм відновлено. Можна надсилати сигнал.", "The rhythm is restored. The signal is ready to send.", "Rytmi on palautettu. Siguali voijah lähettää."),
      rewardTitle: ql("Ритм 2027", "Ритм 2027", "2027 rhythm", "Vuojen 2027 rytmi")
    },
    public: {
      type: "pattern", target: [0, 4, 8], reward: "✳",
      title: ql("Собери общий знак", "Збери спільний знак", "Assemble the shared sign", "Kerä yhteine merkki"),
      intro: ql("Отметь три точки по диагонали — и откроется маленький знак для всех.", "Познач три точки по діагоналі — і відкриється маленький знак для всіх.", "Select the three diagonal points to reveal a small sign for everyone.", "Valiče kolme kohtuu viistosti — sit yhteine merkki avautuu kaikile."),
      hint: ql("Выбери верхний левый угол, центр и нижний правый угол.", "Обери верхній лівий кут, центр і нижній правий кут.", "Choose the upper-left corner, the centre and the lower-right corner.", "Väljii yläh vasen nurkka, keskus da alah oigei nurkka."),
      success: ql("Общий знак открыт. С Новым годом!", "Спільний знак відкрито. З Новим роком!", "The shared sign is revealed. Happy New Year!", "Yhteine merkki on avattu. Hyviä Uuttu Vuottu!"),
      rewardTitle: ql("Общий знак", "Спільний знак", "Shared mark", "Yhteine merkki")
    }
  },
  publicGreeting: {
    eyebrow: "Открытое поздравление",
    title: "С Новым 2027 годом!",
    message: "Пусть новый год будет временем новых связей, смелых идей, внимательности друг к другу и пространства для того, чтобы создавать своё. Где бы вы ни встретили эту полночь — пусть у вас будет что-то хорошее впереди.",
    signoff: "Eli."
  }
};
