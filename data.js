const capePoints=[28.37895,28.3169,28.33481,28.91976,27.93813,28.76484,28.76205,29.94003,30.89166,30.30475,29.79968,28.76906,30.01322,31.45231,32.04512,33.03719,33.75492,33.14159,33.77363,34.81055,35.44355,34.91963,35.66018,36.58721,37.3502,37.71119,37.12922,37.18718,34.78475,32.62127,35.0767,36.11109,37.47425,37.84614,38.58039,39.20569,39.1526,39.59082,39.6591,39.05007,37.09143,38.23447,40.24602,40.34554,40.26092,41.08705,40.33656,40.26695,38.37166,38.33139];
// Наблюдения из опроса Schwab и проспекта Anthropic.
const surveyRows=[["Акции ИИ",37,62],["Все акции",35,55]];
const ipo={price:83,countBillions:13.366642274,salesBillions:35.282};
const episodes=[["Автопром","1928-03",42,-22,-58,-53],["Химия","1929-01",13,-47,-15,-67],["Электротехника","1929-01",18,-41,-8,-55],["Коммунальные услуги","1929-07",23,-45,4,-53],["Машиностроение","1936-05",37,-34,-3,-55],["Чёрная металлургия","1937-02",61,-35,-11,-63],["Табак","1961-11",13,-42,-52,-44],["Недвижимость","1968-05",24,-16,1,-52],["Бытовые услуги","1968-05",12,-63,-46,-69],["Развлечения","1972-05",24,-54,-39,-60],["Рестораны и отели","1972-06",40,-53,-39,-55],["Драгоценные металлы","1979-12",14,9,-17,-48],["Нефть и газ","1980-10",272,-25,-43,-49],["Строительство","1980-10",51,-40,-57,-64],["Компьютерная техника","1999-03",190,-32,-25,-68],["Разработка ПО","1999-03",551,-36,-29,-60],["Электроника","1999-12",347,-56,-37,-75],["Чёрная металлургия","2000-08",77,-70,-33,-66],["Измерительные приборы","2000-02",127,-65,-27,-61],["Чёрная металлургия","2007-05",48,-59,-22,-75],["Уголь","2008-06",13,-64,-49,-74],["Авиастроение","1939-10",12,-8,8,-27],["Текстиль","1946-05",21,-4,1,-32],["Авиастроение","1954-12",21,50,11,-17],["Фармацевтика","1958-11",17,31,18,-14],["Авиастроение","1965-11",31,48,37,-26],["Добыча сырья","1966-01",31,32,26,-28],["Измерительные приборы","1967-04",28,14,-3,-21],["Строительство","1967-06",19,21,7,-26],["Развлечения","1967-06",27,40,26,-17],["Рестораны и отели","1967-11",23,34,19,-29],["Авиастроение","1976-09",33,56,50,-19],["Здравоохранение","1978-04",36,70,63,-12],["Разработка ПО","1978-08",14,128,100,-25],["Здравоохранение","1980-04",35,124,92,-28],["Разработка ПО","1992-10",205,42,23,-8],["Текстиль","1992-10",49,-3,-23,-21],["Досуг","1992-10",44,22,3,-14],["Строительство","2003-10",51,68,49,-13],["Добыча сырья","2005-02",14,110,88,-12]];
const bibliography={
  "defm": [
    "Б. Малкиел. Bubbles in Asset Prices, 2010. Определение пузыря и обратная связь, с. 3–4",
    "https://gceps.princeton.edu/wp-content/uploads/2017/01/200malkiel.pdf#page=4",
    "Малкиел, с. 3–4"
  ],
  "sdef": [
    "Р. Шиллер. Speculative Asset Prices. Нобелевская лекция, 2013, с. 460–461. Определение пузыря",
    "https://www.nobelprize.org/uploads/2018/06/shiller-lecture.pdf#page=2",
    "Шиллер, с. 460–461"
  ],
  "g26": [
    "Alphabet. Данные за III квартал 2026 года, таблица Segment Results. Операционная прибыль Google Cloud за III кварталы 2025 и 2026 годов.",
    "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000080/googexhibit991q32026.htm",
    "Alphabet, III кв. 2026"
  ],
  "privateer": [
    "Вудс Роджерс. A Cruising Voyage Round the World. Введение и журнал экспедиции 1708–1711 годов. Финансирование каперского плавания и распределение прибыли.",
    "https://www.gutenberg.org/cache/epub/55538/pg55538-images.html",
    "Роджерс, журнал похода"
  ],
  "southP": [
    "Э. Одлыжко. Newton’s Financial Misadventures in the South Sea Bubble. Котировки в августе и сентябре 1720 г., с. 28",
    "https://www-users.cse.umn.edu/~odlyzko/doc/mania13.pdf#page=28",
    "Одлыжко, с. 28"
  ],
  "rail": [
    "Гарет Кэмпбелл. Government Policy during the British Railway Mania and the 1847 Commercial Crisis, с. 4–5 и рис. 1",
    "https://pureadmin.qub.ac.uk/ws/files/18161511/RailwayCrisis.pdf#page=6",
    "Г. Кэмпбелл, с. 4–5"
  ],
  "crash": [
    "Федеральная резервная система. Stock Market Crash of 1929. Условия покупки в долг и падение индекса Доу-Джонса",
    "https://www.federalreservehistory.org/essays/stock-market-crash-of-1929",
    "ФРС, биржевой крах 1929 года"
  ],
  "depression": [
    "Федеральная резервная система. The Great Depression. Биржевой крах 1929 года, банковские паники и распространение кризиса в 1930-е годы.",
    "https://www.federalreservehistory.org/essays/great-depression",
    "ФРС, Великая депрессия"
  ],
  "chips": [
    "МВФ. The AI Ecosystem, TNM 26/13, октябрь 2026 года. Табл. 1 и рис. 2, с. 4–6. Строка Developer — chips, изменения за ноябрь 2022 – август 2026 года.",
    "https://www.imf.org/-/media/files/publications/tnm/2026/english/tnmea2026013.pdf#page=12",
    "МВФ, табл. 1 и рис. 2"
  ],
  "jpmsep": [
    "J.P. Morgan Asset Management. Guide to the Markets, США, IV квартал 2026 года, с. 11. Вес пяти групп в S&P 500 на 30 сентября. При суммировании убран двойной счёт.",
    "https://am.jpmorgan.com/content/dam/jpm-am-aem/global/en/insights/market-insights/guide-to-the-markets/mi-guide-to-the-markets-us.pdf?mf_ct_campaign=yahoo-synd-feed#page=11",
    "J.P. Morgan, 30.09"
  ],
  "jpmnov": [
    "J.P. Morgan Asset Management. What are the different ways to invest in AI? Срез на 6 ноября 2026 года. Около 48% капитализации индекса.",
    "https://am.jpmorgan.com/wr/en/asset-management/liq/insights/market-insights/market-updates/bulletins/market-outlook-2027/what-are-the-different-ways-to-invest-in-ai/",
    "J.P. Morgan, 06.11"
  ],
  "weo": [
    "МВФ. World Economic Outlook, октябрь 2026 года, гл. 1, вставка 1.2, с. 28 и 30. Сценарий C, коррекция на рынке акций, инвестиции и мировой ВВП.",
    "https://www.imf.org/-/media/files/publications/weo/2026/october/english/ch1.pdf#page=28",
    "МВФ, сценарий C"
  ],
  "bookM": [
    "Б. Малкиел. Случайное блуждание на Уолл-стрит. Гл. 1, с. 29–30 оригинала. Как оценить акцию по будущим дивидендам. Оригинал на английском",
    "https://personal.lse.ac.uk/ROBERT49/teaching/ph232/pdf/Malkiel_A_Random_Walk_Down_Wall_Street.pdf#page=29",
    "Малкиел, гл. 1"
  ],
  "bookS": [
    "Р. Шиллер. Иррациональный оптимизм. Гл. 1. Определение спекулятивного пузыря и сопоставление курса акций с прибылью. Издание Принстона",
    "https://assets.press.princeton.edu/chapters/s7922.pdf#page=2",
    "Шиллер, гл. 1"
  ],
  "mit": [
    "Бертон Малкиел. The Efficient Market Hypothesis and Its Critics. Journal of Economic Perspectives 17(1), 2003, с. 59–82. Июнь 1992 года и полные доходности через десять лет, с. 67.",
    "https://web.mit.edu/lewellen/www/Documents/Malkiel%20JEP%202003%20.pdf#page=9",
    "Малкиел, 2003, с. 67"
  ],
  "sloop": [
    "Р. Шиллер. From Efficient Markets Theory to Behavioral Finance. JEP, 2003. Как рост цены порождает новый спрос, с. 91–93",
    "https://www.econ.queensu.ca/sites/econ.queensu.ca/files/Econ%20870/Shiller%20EMH%20JEP%202003.pdf#page=9",
    "Шиллер, JEP, с. 91–93"
  ],
  "policy": [
    "Б. Малкиел. Bubbles in Asset Prices. Выводы о банковском надзоре и ставке, с. 17–18",
    "https://gceps.princeton.edu/wp-content/uploads/2017/01/200malkiel.pdf#page=18",
    "Малкиел, с. 17–18"
  ],
  "fcritic": [
    "Юджин Фама. Two Pillars of Asset Pricing. Нобелевская лекция, 2013, с. 374. Прямой ответ на тест избыточной волатильности Шиллера.",
    "https://www.nobelprize.org/uploads/2018/06/fama-lecture.pdf#page=10",
    "Фама, с. 374"
  ],
  "damomodel": [
    "Асват Дамодаран. Discounted Cash Flow Valuation. Двухстадийная дивидендная модель, фаза устойчивого роста и связь между долей выплат, ростом и рентабельностью капитала, с. 72 PDF.",
    "https://pages.stern.nyu.edu/adamodar/pdfiles/eqnotes/dcfall2pg.pdf#page=72",
    "Дамодаран, модель"
  ],
  "fama": [
    "Ю. Фама. Two Pillars of Asset Pricing. Нобелевская лекция, 2013. Совместная проверка эффективности и модели",
    "https://www.nobelprize.org/uploads/2018/06/fama-lecture.pdf#page=3",
    "Фама, нобелевская лекция"
  ],
  "sh81": [
    "Р. Шиллер. Do Stock Prices Move Too Much to Be Justified by Subsequent Changes in Dividends? American Economic Review 71(3), 1981, с. 421–436. Таблица 2, строки 5 и 6.",
    "https://www.math.mcmaster.ca/~grasselli/Shiller81.pdf#page=12",
    "Шиллер, 1981, табл. 2"
  ],
  "shreply": [
    "Роберт Шиллер. Speculative Asset Prices, 2013, рис. 2. Сравнение цен с тремя вариантами дисконтирования выплат, включая переменные ставки и модель потребления.",
    "https://www.nobelprize.org/uploads/2018/06/shiller-lecture.pdf#page=14",
    "Шиллер, рис. 2"
  ],
  "sn": [
    "Р. Шиллер. Speculative Asset Prices. Нобелевская лекция, с. 463–470. Ограничение на дисперсию, методы расчёта и возражения.",
    "https://www.nobelprize.org/uploads/2018/06/shiller-lecture.pdf#page=7",
    "Шиллер, с. 463–470"
  ],
  "cstudy": [
    "Джон Кэмпбелл и Роберт Шиллер. Valuation Ratios and the Long-Run Stock Market Outlook. NBER 8221, 2001. Как прогнозы меняются в зависимости от выбранного показателя.",
    "https://www.nber.org/papers/w8221",
    "Кэмпбелл и Шиллер"
  ],
  "shdata": [
    "Р. Шиллер. US Stock Markets 1871–Present, ie_data.xls, лист Data. Месячные цены, дивиденды, прибыль, инфляция и доходности",
    "https://shillerdata.com/",
    "Шиллер, ряды рынка США"
  ],
  "capexls": [
    "Р. Шиллер. Файл ie_data.xls, лист Data, снимок от 4 декабря 2026 года. B, C, D, E, H, J, K и M. Декабрьская точка предварительная.",
    "https://img1.wsimg.com/blobby/go/e5e77e0b-59d1-44d9-ab25-4763ac982e53/downloads/0d0587e6-7cac-4f90-aca1-314aab25f4ae/ie_data.xls?ver=1796408277969",
    "Шиллер, таблица Data"
  ],
  "fed96": [
    "Кэмпбелл и Шиллер. NBER 8221, с. 2. Предупреждение в ФРС в 1996 году и последующая динамика рынка.",
    "https://www.nber.org/system/files/working_papers/w8221/w8221.pdf#page=4",
    "Кэмпбелл и Шиллер, ФРС"
  ],
  "famaH": [
    "Юджин Фама. Two Pillars of Asset Pricing, с. 377. Индекс CRSP с дивидендами в день первого предупреждения в декабре 1996 года и на минимуме 11 марта 2003 года.",
    "https://www.nobelprize.org/uploads/2018/06/fama-lecture.pdf#page=13",
    "Фама, с. 377"
  ],
  "mud": [
    "Б. Малкиел. Bubbles in Asset Prices. Почему пузырь трудно распознать до краха, с. 15–17",
    "https://gceps.princeton.edu/wp-content/uploads/2017/01/200malkiel.pdf#page=16",
    "Малкиел, с. 15–17"
  ],
  "mbuy": [
    "Б. Малкиел. Авторская версия статьи в JEP, с. 13–15. Дивиденды, выкуп акций и пример 1992 года",
    "https://www.princeton.edu/~ceps/workingpapers/91malkiel.pdf#page=14",
    "Малкиел, с. 13–15"
  ],
  "sch": [
    "Charles Schwab. Trader Sentiment Survey, III квартал 2025 года. График на с. 15. Сопоставление ожиданий на три месяца по группам акций.",
    "https://content.schwab.com/web/retail/public/about-schwab/schwab-trader-client-sentiment-report-q3-2025.pdf#page=15",
    "Schwab, с. 15"
  ],
  "schpress": [
    "Charles Schwab. Данные и метод опроса активных клиентов за III квартал 2025 года.",
    "https://pressroom.aboutschwab.com/press-releases/press-release/2025/Bullish-Sentiment-Rebounds-Even-as-More-Than-Half-of-Traders-Believe-the-Market-is-Over-Valued/default.aspx",
    "Schwab, методика"
  ],
  "op": [
    "Opinium. How do the Anthropic and SpaceX IPOs compare? Мотивы возможных участников IPO, опрос 13–17 ноября 2026 года, Великобритания.",
    "https://www.opinium.com/how-do-the-anthropic-and-spacex-ipos-compare/",
    "Opinium, ноябрь 2026"
  ],
  "palmActual": [
    "3Com. Форма 10-K за 2002 г., раздел Palm Separation, с. 22–23, и примечание 3. Доли при IPO и фактический коэффициент выделения Palm",
    "https://www.sec.gov/Archives/edgar/data/738076/000091205702029644/a2085483z10-k.htm",
    "3Com, 10-K, прим. 3"
  ],
  "palm10q": [
    "Palm. Форма 10-Q за квартал, завершившийся в марте 2001 г. После IPO за 3Com сохранилось 532 млн акций Palm, около 94% акций в обращении",
    "https://www.sec.gov/Archives/edgar/data/1100389/000091205701508073/a2045036z10-q.htm",
    "Palm, форма 10-Q"
  ],
  "lam": [
    "О. Ламонт и Р. Талер. Can the Market Add and Subtract? Journal of Political Economy, 2003, с. 230–231. Котировки обеих акций и ожидаемая пропорция 1,525",
    "https://static1.squarespace.com/static/5e6033a4ea02d801f37e15bb/t/5f6153e412af1c304a46f694/1600213990058/lamont%2Band%2Bthaler%2Badd%2Band%2Bsubtract%2Bjpe.pdf#page=4",
    "Ламонт и Талер, с. 230"
  ],
  "mpnew": [
    "Б. Малкиел. Статья в Journal of Economic Perspectives, 2003, с. 76. Почему кажущаяся возможность арбитража при выделении Palm не давала доступной прибыли.",
    "https://web.mit.edu/lewellen/www/Documents/Malkiel%20JEP%202003%20.pdf#page=18",
    "Малкиел, с. 76"
  ],
  "sh3": [
    "Р. Шиллер. From Efficient Markets Theory to Behavioral Finance. Journal of Economic Perspectives, 2003, с. 98. Кому мешают ограничения коротких продаж в случае Palm.",
    "https://emlab.berkeley.edu/~craine/EconH195/Fall_13/webpage/Shiller_Efficient%20Mkts.pdf#page=16",
    "Шиллер, 2003, с. 98"
  ],
  "loanRate": [
    "Дж. Д’Аволио. The Market for Borrowing Stock, Journal of Financial Economics 66, 2002, с. 287, табл. 4. Максимальная ставка по акциям Palm в выборке",
    "https://static1.squarespace.com/static/5e6033a4ea02d801f37e15bb/t/5f5be636844f06065a200cdb/1599858231220/davolio_borrowing_stock_JF.pdf#page=17",
    "Д’Аволио, табл. 4"
  ],
  "lam47": [
    "Ламонт и Талер. Табл. 2 и раздел II.C. Продолжительность отрицательной оценки остального бизнеса 3Com и её смена после новостей о распределении.",
    "https://static1.squarespace.com/static/5e6033a4ea02d801f37e15bb/t/5f6153e412af1c304a46f694/1600213990058/lamont%2Band%2Bthaler%2Badd%2Band%2Bsubtract%2Bjpe.pdf#page=10",
    "Ламонт и Талер, табл. 2"
  ],
  "gsy": [
    "Р. Гринвуд, А. Шлейфер, Ян Ю (Yang You). Bubbles for Fama. Journal of Financial Economics 131, 2019, с. 20–43. Разделы 2 и 3, рис. 1 и табл. 1.",
    "https://www.hbs.edu/ris/download.aspx?name=Bubbles+for+Fama.pdf#page=5",
    "Greenwood et al., рис. 1"
  ],
  "gsyU": [
    "Greenwood, Shleifer, You. Bubbles for Fama. Раздел 3. Базовая частота падения отраслевого портфеля на 40% за два года.",
    "https://www.hbs.edu/ris/download.aspx?name=Bubbles+for+Fama.pdf#page=10",
    "Базовая частота, § 3"
  ],
  "kenind": [
    "Кеннет Френч. 49 Industry Portfolios, раздел Average Value Weighted Returns, Monthly. Группы Hardw, Chips и Softw, а также число компаний, данные за октябрь 2026 года.",
    "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/det_49_ind_port.html",
    "Френч, 49 отраслей"
  ],
  "ken": [
    "Кеннет Френч. Data Library. Доходность рынка США восстановлена как Mkt−RF плюс RF из Fama/French 3 Factors. Загрузка месячных таблиц.",
    "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
    "Френч, рынок США"
  ],
  "fids": [
    "Кеннет Френч. 49 Industry Portfolios. Справочник SIC. Группа 35 объединяет компьютеры, 36 программное обеспечение, 37 электронное оборудование.",
    "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/ftp/Siccodes49.zip",
    "Справочник SIC"
  ],
  "aiqu": [
    "Global X Artificial Intelligence UCITS ETF (AIQU), USD Acc. Performance History, Discrete, 30 ноября 2026 года. Полная доходность по стоимости чистых активов. Два годовых интервала.",
    "https://globalxetfs.eu/funds/aiqu",
    "Global X, AIQU"
  ],
  "prospect": [
    "Anthropic. Проспект эмиссии 424B4. Сводные данные за январь–сентябрь и поквартальная отчётность, с. 165. Доллары США, миллионы.",
    "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm",
    "Anthropic, 424B4"
  ],
  "caps": [
    "Anthropic. Проспект эмиссии 424B4. The Offering, Dividend Rights и Dividend Policy (с. 129). Цена размещения, классы акций и права на дивиденды.",
    "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm",
    "Anthropic, 424B4"
  ],
  "closing": [
    "Anthropic. Сообщение 8-K о закрытии размещения 20 ноября 2026 года и полном исполнении опциона",
    "https://www.sec.gov/Archives/edgar/data/2130357/000162828026075973/ant-20261119.htm",
    "Anthropic, 8-K"
  ],
  "damo": [
    "Асват Дамодаран. Оценка подразумеваемой премии за риск рынка США на 1 декабря 2026 года. Базовая доходность 4,96%, премия с поправкой на выплаты 4,62 п. п. Значения обновляются.",
    "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/home.htm?trk=public_post_reshare-text",
    "Дамодаран, ставки"
  ],
  "fomc": [
    "ФРС США. Summary of Economic Projections, 9 декабря 2026 года, табл. 1. Медианные долгосрочные прогнозы участников FOMC по инфляции и росту реального ВВП.",
    "https://www.federalreserve.gov/monetarypolicy/files/fomcprojtabl20261209.pdf#page=2",
    "ФРС США, табл. 1"
  ],
  "aopen": [
    "Anthropic. Проспект, с. 49. Открытые веса, возможность перехода клиентов на альтернативные решения и риск снижения тарифов.",
    "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm#:~:text=which%20could%20exert%20pricing%20pressure",
    "Проспект, с. 49"
  ],
  "ostp": [
    "OpenAI. Ответ на запрос администрации США по AI Action Plan, март 2025 года, с. 8. Предложенные условия для дата-центров стран Tier I.",
    "https://cdn.openai.com/global-affairs/ostp-rfi/ec680b75-d539-4653-b297-8bcf6e5f7686/openai-response-ostp-nsf-rfi-notice-request-for-information-on-the-development-of-an-artificial-intelligence-ai-action-plan.pdf#page=8",
    "OpenAI, обращение"
  ],
  "oss": [
    "OpenAI. Introducing gpt-oss. Выпуск двух моделей с открытыми весами.",
    "https://openai.com/index/introducing-gpt-oss/",
    "OpenAI, gpt-oss"
  ],
  "amodei": [
    "Дарио Амодеи. Our position on open-weights models, 27 июля 2026 года. Позиция Anthropic относительно запрета и тестирования моделей.",
    "https://www.anthropic.com/news/position-open-weights-models",
    "Позиция Anthropic"
  ],
  "antbuy": [
    "Anthropic. Проспект, с. 20 и 176. Условия одновременного частного размещения акций. Google и NVIDIA по 120 481 927 акций, примерно по 10 млрд долларов.",
    "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm#:~:text=120%2C481%2C927",
    "Проспект, с. 20"
  ],
  "contract": [
    "Anthropic. Проспект 424B4, с. 179–180. Infrastructure Service Arrangements. Минимум по договору с Google, корректировки и исключения.",
    "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm",
    "Anthropic, с. 179–180"
  ],
  "googleN": [
    "Google Cloud. Типы ускорителей. Виртуальные машины A4X используют NVIDIA GB200. Это пример оборудования в облаке Google.",
    "https://docs.cloud.google.com/compute/docs/gpus/",
    "Google Cloud, A4X"
  ],
  "ftc": [
    "Федеральная торговая комиссия США. Partnerships Between Cloud Service Providers and AI Developers, январь 2025 года, § 4.3, с. 19–20. Обратный поток средств через облачные закупки.",
    "https://www.ftc.gov/system/files/ftc_gov/pdf/p246201_aipartnerships6breport_redacted_0.pdf#page=22",
    "FTC, § 4.3"
  ],
  "teradebt": [
    "TeraWulf. Сообщение от 16 декабря 2026 года о цене выпуска Raylan Finance. Условия финансирования кампуса Justified, арендатор и распределение процентов.",
    "https://www.sec.gov/Archives/edgar/data/1083301/000162828026079803/tectonic-exx991pressreleas.htm",
    "TeraWulf, 16.12"
  ],
  "terag": [
    "TeraWulf. Форма 10-Q за III квартал 2026 года, с. 54. Объём кредитной поддержки Google и условия её вступления в силу.",
    "https://www.sec.gov/Archives/edgar/data/1083301/000162828026071671/wulf-20260930.htm#:~:text=Google%20will%20backstop%20certain%20obligations",
    "TeraWulf, с. 54"
  ],
  "googq": [
    "Alphabet. Форма 10-Q за III квартал 2026 года, с. 56–57. Долг группы и обязательства поддержки договоров ЦОД учитываются отдельно.",
    "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm#:~:text=future%20backstops",
    "Alphabet, 10-Q"
  ],
  "houseS": [
    "К. Кейс и Р. Шиллер. Is There a Bubble in the Housing Market? Brookings, 2003. Описание опроса на с. 319–320, ответы в табл. 9 на с. 323",
    "https://www.brookings.edu/wp-content/uploads/2003/06/2003b_bpea_caseshiller.pdf#page=25",
    "Кейс и Шиллер, табл. 9"
  ],
  "houseM": [
    "Б. Малкиел. Bubbles in Asset Prices. Перепродажа ипотечных кредитов и стимулы банков, с. 11–12",
    "https://gceps.princeton.edu/wp-content/uploads/2017/01/200malkiel.pdf#page=13",
    "Малкиел, с. 11–12"
  ],
  "subprime": [
    "ФРС США. Subprime Mortgage Crisis. Расширение выдачи ипотечных кредитов, секьюритизация и последствия падения цен жилья.",
    "https://www.federalreservehistory.org/essays/subprime-mortgage-crisis",
    "ФРС, ипотека"
  ],
  "loans": [
    "Р. Рамчаран, С. Верани и С. ван ден Хёвел. From Wall Street to Main Street. Journal of Finance. С. 17, табл. V, столбец 1 и примечание 19. Расчёт сжатия кредита.",
    "https://lusk.usc.edu/sites/default/files/working_papers/TheJournalofFinanceRamcharan.pdf#page=17",
    "Рамчаран и соавт., с. 17"
  ],
  "bis": [
    "Банк международных расчётов. Who is funding the AI build-out and who bears the risk? BIS Bulletin № 143 от 16.12.2026. С. 3–4, рис. 2A и примечание 1. Бумаги дата-центров США на конец 2025 года.",
    "https://www.bis.org/publications/bulletin-143-who-funding-ai-build-out-and-who-bears-risk.pdf#page=5",
    "БМР, бюл. 143, рис. 2A"
  ],
  "stress": [
    "Банк международных расчётов. BIS Bulletin № 143, с. 5. Рис. 4B. Потери страховщиков США по акциям и долговым бумагам компаний ИИ в стресс-сценариях.",
    "https://www.bis.org/publications/bulletin-143-who-funding-ai-build-out-and-who-bears-risk.pdf#page=7",
    "БМР, рис. 4B"
  ],
  "weoY": [
    "МВФ. World Economic Outlook, октябрь 2026 года, вставка 1.2, с. 30. Потребление, инвестиции, внешняя торговля и отклонение мирового ВВП от базовой траектории.",
    "https://www.imf.org/-/media/files/publications/weo/2026/october/english/ch1.pdf#page=30",
    "МВФ, с. 30"
  ],
  "mort": [
    "Р. Шиллер и соавторы. Mitigating Financial Fragility with Continuous Workout Mortgages. Разд. 1–2. Пересмотр платежей и стоимость защиты",
    "https://eprints.lancs.ac.uk/id/eprint/89166/1/CWM2_30b.pdf#page=10",
    "Шиллер и соавт., разд. 1–2"
  ]
};
