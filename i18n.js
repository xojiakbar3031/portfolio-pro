// Uch til: o'zbekcha matn HTML'ning o'zida, ruscha va inglizcha shu yerda.
// [data-i18n] matnni, [data-i18n-html] HTML'ni almashtiradi; tanlov localStorage'da saqlanadi.
(function () {
  var T = {
    ru: {
      skip: "Перейти к содержимому", cursorOpen: "Открыть",
      navAgent: "Агент", navWork: "Работы", navAbout: "Обо мне", navServices: "Услуги", navContact: "Контакты",
      cta: "Обсудить проект", cv: "Скачать резюме",
      heroKicker: "Открыт для фриланс-проектов",
      heroL1: "AI-инженер", heroL2: "& фронтенд", heroL3: "разработчик.",
      heroLead: "Делаю голосовых агентов, понимающих узбекский, веб-приложения с ИИ и Telegram-ботов. Снаружи быстрый интерфейс, внутри Whisper, LLM и реальные API.",
      f1k: "Открытых проектов", f2k: "ИИ-инструментов в агенте", f3k: "Языка",
      floatK: "Проект для клиента · 2026", floatT: "Сайт техникума №4 в Ангрене, на 3 языках",
      agentEy: "Главный проект",
      agentH: "Голосовой агент, который понимает <em class=\"grad\">узбекскую речь</em>",
      agentP: "Зажимаете F10 и говорите. Whisper переводит речь в текст прямо на компьютере, LLM-агент выбирает нужный из 9 инструментов и отвечает голосом на узбекском.",
      agentLink: "Код на GitHub",
      workEy: "Избранные работы", workH: "Проекты, <em class=\"grad\">код открыт</em>",
      workP: "Всё на GitHub. Четыре можно попробовать в браузере прямо сейчас.", live: "Живое демо",
      idxK: "Все проекты списком", hsHint: "Листайте →",
      heroX1: "А внутри", heroX2: "Whisper, LLM", heroX3: "и 9 функций.", wgRepos: "открытых проектов",
      st1: "Вы говорите", st1p: "Зажимаете F10 и говорите команду на узбекском.",
      st2: "Whisper слышит", st2p: "Речь превращается в текст прямо на компьютере, без интернета.",
      st3: "Агент выбирает инструмент", st3p: "LLM выбирает нужный из 9 инструментов и выполняет работу.",
      st4: "Голосовой ответ", st4p: "Озвучивает результат на узбекском.",
      zoomLine: "AI-инженер и фронтенд-разработчик · Ангрен, Узбекистан",
      w1: "Whisper расшифровывает запись лекции, ИИ делает из неё резюме, главные мысли и задачи.",
      w2: "Предупреждает перед CPI, NFP и FOMC, сравнивает итог с прогнозом. 24/7.",
      w3: "Каталог книг, онлайн-заявка на членство и панель сотрудников с экспортом в CSV.",
      w4: "SPA с реальными видео, поиском, подписками, комментариями и историей.",
      w5: "Живой каталог из TVMaze API, топ-10 и поиск. Без фреймворков, чистый JavaScript.",
      w8: "Неофициальный концепт жилого массива: город строится при скролле.",
      w6: "Концепт магазина одежды: 3D-гардероб и сборка образа.",
      w7: "Telegram-приложение для спортзала: вход по меняющемуся QR, абонементы и оплаты, админ-панель. Работает в реальном зале.", clientTag: "Реальный клиент",
      aboutEy: "Обо мне",
      aboutBig: "Я из Ангрена. В 2025 году начал с HTML и CSS, а сегодня делаю ИИ-агентов, понимающих узбекский, и сайты, которые работают на клиентов.",
      t1: "Курс фронтенда", t1p: "HTML, CSS, JavaScript и React с нуля.",
      t2: "Первый реальный клиент", t2p: "Техникум №4 в Ангрене: сайт на трёх языках, онлайн-приём, админ-панель и уведомления в Telegram. Работает на VPS.",
      t3: "Направление ИИ", t3p: "Голосовой агент (Whisper + LLM), Audio → Notes и Telegram-боты 24/7.",
      servEy: "Услуги", servH: "Что могу <em class=\"grad\">добавить в ваш продукт</em>",
      s1: "ИИ-ассистент и голосовое управление", s1p: "Чат, выжимка из документов и аудио, агент, который сам вызывает инструменты. Groq, Gemini, OpenAI, Whisper.",
      s2: "Telegram-боты", s2p: "Уведомления, парсеры и автоматизация 24/7, с тестами.",
      s3: "Сайт и админ-панель", s3p: "На Next.js, одинаково работает на телефоне и компьютере. Разверну на сервере и передам.",
      s4: "Интеграция API", s4p: "Надёжное и безопасное подключение оплаты, Telegram и сервисов данных.",
      p1: "Разговор", p1p: "Договариваемся о цели, сроке и цене.",
      p2: "Дизайн", p2p: "Вы утверждаете вид до кода.",
      p3: "Код", p3p: "Показываю каждый этап.",
      p4: "Деплой", p4p: "Размещаю на сервере и проверяю работу.",
      formEy: "Контакты", formH: "Есть идея проекта? <em class=\"grad\">Напишите.</em>",
      formLead: "Что хотите сделать и к какому сроку. Отвечу в течение дня, цену и срок назову на первом созвоне.",
      fName: "Ваше имя", fContact: "Email или Telegram", fMsg: "О проекте",
      formErr: "Пожалуйста, заполните все поля.", formSending: "Отправка...",
      formOk: "Сообщение дошло. Отвечу в течение дня.", formFail: "Не отправилось. Напишите в Telegram: @FEL1X333",
      toTop: "Наверх ↑",
      title: "Хожиакбар Сайдуллаев: AI-инженер и фронтенд-разработчик"
    },
    en: {
      skip: "Skip to content", cursorOpen: "Open",
      navAgent: "Agent", navWork: "Work", navAbout: "About", navServices: "Services", navContact: "Contact",
      cta: "Discuss a project", cv: "Download CV",
      heroKicker: "Open for freelance projects",
      heroL1: "AI engineer", heroL2: "& frontend", heroL3: "developer.",
      heroLead: "I build voice agents that understand Uzbek, AI-powered web apps and Telegram bots. A fast interface outside, Whisper, LLMs and real APIs inside.",
      f1k: "Open-source projects", f2k: "AI tools in the agent", f3k: "Languages",
      floatK: "Client project · 2026", floatT: "Angren Technical College No. 4 site, in 3 languages",
      agentEy: "Main project",
      agentH: "A voice agent that takes <em class=\"grad\">commands in Uzbek</em>",
      agentP: "Hold F10 and speak. Whisper turns speech into text on the computer itself, an LLM agent picks one of 9 tools and answers out loud in Uzbek.",
      agentLink: "See the code on GitHub",
      workEy: "Selected work", workH: "Projects, <em class=\"grad\">open source</em>",
      workP: "All on GitHub. Four of them run in your browser right now.", live: "Live demo",
      idxK: "Every project in one list", hsHint: "Keep scrolling →",
      heroX1: "And inside:", heroX2: "Whisper, LLMs", heroX3: "and 9 tools.", wgRepos: "open projects",
      st1: "You speak", st1p: "Hold F10 and say a command in Uzbek.",
      st2: "Whisper listens", st2p: "Speech becomes text on the computer itself, offline.",
      st3: "The agent picks a tool", st3p: "The LLM picks one of 9 tools and does the job.",
      st4: "Spoken answer", st4p: "It says the result out loud in Uzbek.",
      zoomLine: "AI engineer and frontend developer · Angren, Uzbekistan",
      w1: "Whisper transcribes a lecture recording, AI turns it into a summary, key points and action items.",
      w2: "Warns before CPI, NFP and FOMC releases and posts the figure against the forecast. 24/7.",
      w3: "Book catalogue, online membership applications and a staff panel with CSV export.",
      w4: "An SPA with real videos, search, subscriptions, comments and watch history.",
      w5: "A live catalogue from the TVMaze API, top 10 and search. No framework, plain JavaScript.",
      w8: "An unofficial concept for a housing district: the city builds itself as you scroll.",
      w6: "A clothing shop concept: 3D wardrobe and outfit builder.",
      w7: "A Telegram app for a gym: entry by a rotating QR code, memberships and payments, an admin panel. Running in a real gym.", clientTag: "Real client",
      aboutEy: "About me",
      aboutBig: "I'm from Angren. I started with HTML and CSS in 2025, and today I build AI agents that understand Uzbek and websites that work for real clients.",
      t1: "Frontend course", t1p: "HTML, CSS, JavaScript and React from scratch.",
      t2: "First real client", t2p: "Angren Technical College No. 4: a site in three languages, online admissions, an admin panel and Telegram notifications. Running on a VPS.",
      t3: "AI work", t3p: "A voice agent (Whisper + LLM), Audio → Notes and 24/7 Telegram bots.",
      servEy: "Services", servH: "What I can <em class=\"grad\">add to your product</em>",
      s1: "AI assistant and voice control", s1p: "Chat, summaries of documents and audio, an agent that calls its own tools. Groq, Gemini, OpenAI, Whisper.",
      s2: "Telegram bots", s2p: "Notifications, parsers and 24/7 automation, with tests.",
      s3: "Website and admin panel", s3p: "In Next.js, the same on phone and desktop. Deployed to your server and handed over.",
      s4: "API integration", s4p: "Payments, Telegram and data services, connected reliably and securely.",
      p1: "A call", p1p: "We agree on the goal, deadline and price.",
      p2: "Design", p2p: "You approve the look before any code.",
      p3: "Code", p3p: "I show you every stage.",
      p4: "Deploy", p4p: "I put it on the server and check it works.",
      formEy: "Contact", formH: "Got a project idea? <em class=\"grad\">Write to me.</em>",
      formLead: "Say what you want to build and by when. I reply within a day and give a price and timeline on the first call.",
      fName: "Your name", fContact: "Email or Telegram", fMsg: "About the project",
      formErr: "Please fill in every field.", formSending: "Sending...",
      formOk: "Your message is in. I reply within a day.", formFail: "It didn't send. Write on Telegram: @FEL1X333",
      toTop: "Back to top ↑",
      title: "Xojiakbar Saydullayev: AI engineer and frontend developer"
    }
  };

  var txt = [].slice.call(document.querySelectorAll('[data-i18n]'));
  var htm = [].slice.call(document.querySelectorAll('[data-i18n-html]'));
  var uz = {
    title: document.title,
    formErr: "Iltimos, barcha maydonlarni to'ldiring.", formSending: "Yuborilmoqda...",
    formOk: "Xabaringiz yetib keldi. Bir kun ichida javob beraman.", formFail: "Yuborilmadi. Telegram orqali yozing: @FEL1X333"
  };
  txt.forEach(function (el) { uz[el.getAttribute('data-i18n')] = el.textContent; });
  htm.forEach(function (el) { uz[el.getAttribute('data-i18n-html')] = el.innerHTML; });
  T.uz = uz;
  var CV = { uz: 'assets/Xojiakbar-Saydullayev-CV-UZ.pdf', ru: 'assets/Xojiakbar-Saydullayev-CV.pdf', en: 'assets/Xojiakbar-Saydullayev-CV.pdf' };
  var lang = 'uz';

  window.__t = function (k, d) { var v = (T[lang] || {})[k]; return v != null ? v : d; };

  function apply(l, rerender) {
    lang = T[l] ? l : 'uz';
    var d = T[lang];
    txt.forEach(function (el) { var v = d[el.getAttribute('data-i18n')]; if (v != null) el.textContent = v; });
    htm.forEach(function (el) { var v = d[el.getAttribute('data-i18n-html')]; if (v != null) el.innerHTML = v; });
    document.documentElement.lang = lang;
    document.title = d.title;
    [].forEach.call(document.querySelectorAll('[data-cv]'), function (a) { a.setAttribute('href', CV[lang]); });
    [].forEach.call(document.querySelectorAll('.lang button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    try { localStorage.setItem('lang', lang); } catch (e) {}
    if (rerender) {
      if (window.__splitTitle) window.__splitTitle();
      if (window.__splitBig) window.__splitBig();
    }
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lang]');
    if (t) apply(t.dataset.lang, true);
  });

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (saved && saved !== 'uz' && T[saved]) apply(saved, false);
})();
