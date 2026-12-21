# rankforge.com · правки оформления · главная

Статус: **согласовано** · 21.12.2026 · правок: 38 (E01, E02, E03, E04, E05, E06, E07, E08, E09, E11, E12, E13, E14, E15, E16, E17, E18, E19, E20, E21, E22, E23, E24, E25, E26, E27, E28, E29, E30, E31, E32, E33, E37, E38, E39, E41, E42, E43)

Проход — по главной странице, по каталогу признаков шаблонного оформления 0.4. Внутренние страницы пока не смотрели. Правки примерены только на главной, кроме теней: E43 переносит решения по теням на остальные страницы. В исходнике правки меняют компоненты и общие стили, поэтому заденут и другие страницы. Насколько — видно в таблице «Где встречается» у каждой правки: шесть снятых страниц (главная, /about, /buy-keyword-installs, /case-studies, /get-indexed, /pricing). Если правку на других страницах пока не хочется, её можно ограничить главной.

Копия для примерки: папка `rankforge-copy`, запуск `python3 -I tools/serve.py 4185`, затем http://localhost:4185/. Копия живая: страница прода со скриптами сайта (хиро, меню, формы работают), недостающее докачивается с прода. В левом нижнем углу — панель «Правки»: каждая включается и выключается, клавиша E — все сразу.

Классы ниже — из исходника как есть: Tailwind-утилиты и глобальные классы (`.nav-plate`, `.tile-light`, `.tile-link`), их можно найти поиском по проекту. `[data-lm-page="home"]` в копии ограничивает правку главной; в «Что поменять» он уже снят.

Тексты сайта не переписывались. Где правка меняет написание (E02 — капс в обычный регистр, «// » перед подписями; E01 — «//» и номер над заголовками) или убирает подпись (E03), это сказано в самой правке.

Кривые анимаций — пара владельца: появление `cubic-bezier(0.72, 0, 0, 1)`, уход `cubic-bezier(1, 0, 0.28, 1)`; в проекте — две переменные, а не числа в каждом правиле. Исключения: E14 — ход ведёт прокрутка, кривая взята из показанного образца; E06 — тень плашек, `ease` за 0.3 с, как на lovemobile.

**Файлы из копии** — правкам ниже нужно не только CSS (пути от `rankforge-copy/site/`, они же в архиве):

- E01 · `edits/E01-section-labels.js` — какие подписи теряют «//» и номер; стили подписей не меняются
- E02 · `edits/E02-mono-caps-labels.js` — какие подписи набраны капсом прямо в тексте и как они пишутся без капса
- E05 · `edits/E05-hero-keyword.js` — смена слова в заголовке первого экрана: буквы, блюр и сдвиг; библиотек не нужно
- E12 · `edits/E12-button-hovers.js` — образец разметки кнопки: слой заливки, надпись и стрелка дважды; как выбирается цвет контура на светлом и тёмном фоне
- E14 · `edits/E14-headings-on-scroll.js` — ход заголовков от прокрутки: разбивка на слова и буквы, расчёт состояния по месту заголовка в окне; библиотек не нужно
- E15 · `edits/E15-arrow-links.js` — образец разметки текстовой ссылки: текст в своём span, стрелка дважды
- E16 · `edits/E16-menu-chevrons.js` — образец разметки стрелки в меню: две стрелки в одной ячейке
- E20 · `edits/icons/veil.svg` — иконка Veil вместо /mock/apps/veil.webp
- E20 · `edits/icons/cloak.svg` — иконка Cloak вместо /mock/apps/cloak.webp
- E20 · `edits/icons/tunnel.svg` — иконка Tunnel вместо /mock/apps/tunnel.webp
- E20 · `edits/icons/relay.svg` — иконка Relay вместо /mock/apps/relay.webp
- E20 · `edits/icons/you.svg` — иконка Your app вместо /mock/apps/you.webp
- E29 · `edits/E29-step-transition.js` — переход между шагами: круг, линия, описание и пример справа; библиотек не нужно
- E30 · `edits/E30-country-chips.js` — плашки стран под мышью: рост, толчок соседей, движение по кадрам; библиотек не нужно
- E21 · `edits/E21-footer.js` — образец разметки подвала: где стоят знак и название
- E21 · `edits/footer/mark.svg` — знак, белый
- E21 · `edits/footer/wordmark.svg` — название rankforge, белое, без знака
- E41 · `edits/E41-footer-wordmark-outline.js` — контур названия в подвале и белый блик по нему: две линии под мягкими масками, ход маски по петле с постоянной скоростью, паузы, порядок букв; библиотек не нужно
- E41 · `edits/footer/wordmark-outline.svg` — контур названия rankforge без внутренних швов: 13 петель — 9 букв и 4 отверстия
- E27 · `edits/E27-campaigns.webp` — картинка экрана платформы с новым видом вместо /mock/platform/campaigns.webp — её видят на телефоне
- E39 · `edits/E39-hero-field-strokes.js` — включение «Поля» на главной: ждёт оживления разметки, грузит движок, без WebGL2 оставляет шары
- E39 · `research/ideas.js` — движок набросков: WebGL2, без библиотек; для «Поля» нужны общая часть (HEAD, mount, hero) и IDEAS.field

## E01 · Подписи над заголовками разделов: без «//» и без номера (каталог: caps-eyebrow)

Где: главная, все 10 подписей над заголовками — от «// 01 WHY SEARCH TRAFFIC» до «// 09 GET STARTED» и  
«// BOOK A DEMO».  
Было: «// 01 WHY SEARCH TRAFFIC».  
Стало: «WHY SEARCH TRAFFIC» — название раздела капсом остаётся, двойная косая черта и номер убраны.  
Решения владельца 16.12.2026: «название раздела верни над заголовками, только убери двойной слеш», затем «убрать 01,  
просто заголовок над заголовком».  
В исходнике: убрать «// 01 » и остальные номера из текста подписи (компонент span.font-mono.block.text-fg-muted над  
заголовком раздела). Шрифт, капс, разрядка и отступы — как на проде, стили не меняются. В копии текст меняет парный  
скрипт E01-section-labels.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main span.font-mono.block.text-fg-muted[style*="uppercase"]` | 10 | 4 | 14 | 1 | 12 | 4 |

**Что поменять:** только текст, стили не трогать.

## E02 · Остальные моноширинные подписи капсом: меню, подвал, карточки кейсов, форма, баннер акции (каталог: caps-eyebrow)

Где: главная —  
• полоса акции сверху «30% BACK ON YOUR FIRST DEPOSIT»;  
• карточки «Published campaign results»: строка «// CASE STUDIES · CRYPTO · 4 MIN» и дата «AUGUST 26, 2026»;  
• «NO CREDIT CARD REQUIRED» под кнопкой финального блока;  
• подписи полей формы «Talk to a person»: NAME, WORK EMAIL, APP STORE OR GOOGLE PLAY LINK, MAIN STORE COUNTRY,  
WHAT YOU WANT TO FIX;  
• меню шапки: «// LATEST» над статьёй в «Resources»; в мобильном меню — заголовок открытого раздела («// SERVICES»,  
«// PLATFORMS», «// SOLUTIONS», «// RESOURCES»);  
• заголовки колонок подвала «// SERVICES», «// SOLUTIONS», «// COMPANY», «// LEGAL».  
Было: моноширинный шрифт, прописные, разрядка 0.06–0.08em, у части — косые черты «//».  
Стало: шрифт сайта, обычные буквы, без разрядки и без «//». В карточках кейсов убрана ссылка «// Case studies»:  
весь блок — кейсы, она повторяет заголовок; осталась категория и время чтения.  
В исходнике: у этих подписей снять font-mono, uppercase и tracking; подписи полей и подвала, набранные капсом в  
тексте, набрать так: Name, Work email, App Store or Google Play link, Main store country, What you want to fix;  
Services, Solutions, Company, Legal; в меню — Latest и название раздела без «//». В разметке копии текст меняет парный скрипт E02-mono-caps-labels.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.uppercase.tracking-\[0\.08em\]` | 1 | 1 | 1 | 1 | 1 | 1 |
| `main p.font-mono[style*="uppercase"]` | 7 | 1 | 1 | 15 | 1 | 1 |
| `main label.font-mono` | 5 | 0 | 0 | 0 | 0 | 1 |
| `body > header span.font-mono.text-eyebrow` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer span.font-mono.text-eyebrow` | 4 | 4 | 4 | 4 | 4 | 4 |
| `main p.font-mono > a[href="/blog/category/case-studies"]` | 3 | 0 | 0 | 7 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.uppercase.tracking-\[0\.08em\],
main p.font-mono[style*="uppercase"],
main label.font-mono,
body > header span.font-mono.text-eyebrow,
footer span.font-mono.text-eyebrow {
  font-family: inherit !important;
  text-transform: none !important;
  letter-spacing: normal !important;
}
main p.font-mono > a[href="/blog/category/case-studies"] { display: none !important; }
```

## E03 · «How a campaign runs»: номер шага дважды — в кружке и в подписи «01 / plan» (каталог: section-numbers, echo-text)

Где: главная, «How a campaign runs», три шага слева.  
Было: кружок 1 / 2 / 3 и над заголовком шага фиолетовая подпись «01 / plan», «02 / run», «03 / hold».  
Номер повторяет кружок, слово повторяет заголовок («plan» над «Choose your keywords»).  
Стало: кружок с номером и заголовок шага.  
В исходнике: убрать span.text-accent-violet над заголовком шага в списке шагов (tablist «Campaign steps»).

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `[aria-label="Campaign steps"] span.text-accent-violet` | 3 | 0 | 3 | 0 | 3 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
[aria-label="Campaign steps"] span.text-accent-violet { display: none !important; }
```

## E04 · Хиро: полоса свечения под скриншотом платформы (каталог: gradient-glow)

Где: главная, первый экран, под скриншотом платформы.  
Было: под скриншотом — полоса свечения (.hero-shot + .band-flush::before).  
Стало: полосы нет, под скриншотом ровный фон раздела.  
Фиолетовые шары за заголовком (WebGL, canvas в .hero-field) остаются как на проде — решение владельца 16.12.2026:  
«Вернуть шары».  
В исходнике: убрать правило .hero-shot + .band-flush::before.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.hero-shot + .band-flush` | 1 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.hero-shot + .band-flush::before { display: none !important; }
```

## E05 · Хиро: слово в заголовке меняется через блюр, без окошка и перелива (каталог: highlight-word, gradient-glow)

Где: главная, заголовок «Rank higher in App Store and Google Play for …» — подставляются fitness, vpn, photo  
editor, meditation и другие запросы.  
Было: слово набрано переливом сиреневый → светло-сиреневый, жирнее заголовка (600 при 500); новое слово падает сверху,  
старое уезжает вниз с пружиной cubic-bezier(0.34, 1.4, 0.64, 1), и оба срезаются по краю окошка (clip-path у обёртки):  
край маски виден, у букв «y» и «g» отрезан хвост.  
Стало: слово веса заголовка и ровного светло-фиолетового цвета, без перелива — существующий --accent-violet-soft  
(владелец 16.12.2026: «сделай их фиолетовыми эти надписи» — «на хиро»; до этого слово было белым). Смена — как у заголовков разделов (E14), только по времени, а не от  
прокрутки (владелец 16.12.2026: «говняный эффект смены текста, может возьмём проявление с блюром заголовков ниже …  
один меняется на другой … и чтоб маски не было видно»):  
• старое слово растворяется по буквам слева направо: прозрачность 1 → 0, блюр 0 → 0.2 кегля, сдвиг влево на 0.25 кегля;  
0.35 с на букву, cubic-bezier(1, 0, 0.28, 1);  
• новое собирается по буквам слева направо на том же месте: прозрачность 0 → 1, блюр 0.2 кегля → 0, каждое слово  
подъезжает справа на 0.5 кегля; 0.5 с на букву, cubic-bezier(0.72, 0, 0, 1); начинается через 0.13 с после старого, чтобы строка не пустела;  
• буквы отстают друг от друга на 0.016 с, вся смена — до 1 с; обрезки нет вовсе.  
• слово ходит циклом (владелец 19.12.2026: «первый раз показать изначально белым, потом через 1 секунду переходит в  
фиолетовый и начинает меняться, смена тоже чуть дольше, а в конце, поменявшись, через 2 секунды текст опять становится  
белым, потом следующий цикл через 6 секунд»): «your keyword» белым, как заголовок → через 1 с становится фиолетовым  
(0.6 с, кривая «вперёд») → через 0.7 с начинает меняться: fitness, vpn, photo editor, meditation, budget planner,  
language learning и снова your keyword, раз в 2 с (было 1.4 с) → через 2 с после последней смены белеет (0.6 с, кривая  
«назад») → через 6 с всё сначала. Свой таймер вместо таймера сайта; слова и их порядок — сайта.  
• в момент смены буквы слегка светятся (владелец 19.12.2026: «когда анимация идёт смены, сделай тоже небольшое свечение  
у текста в момент перехода»): text-shadow 0 0 0.3em светло-фиолетовым rgba(202, 171, 253, 0.6) и 0 0 0.8em фиолетовым  
rgba(140, 84, 229, 0.5). У нового слова свечение каждой буквы вспыхивает вместе с её проявлением — пик на 0.36 с, кривая  
«вперёд» — и гаснет к 0.9 с мягкой кривой cubic-bezier(0.4, 0, 0.2, 1); у старого разгорается до половины, пока буквы  
растворяются. В покое свечения нет.  
• с первого кадра страницы на месте слова стоит «your keyword», без появления; первая же смена идёт через блюр. Слова  
самого сайта с прыжком сверху не показываются ни разу («при рефреше проигрывается старая анимация, убери её»).  
Запросы и их порядок прежние. При системной настройке «уменьшить движение» слово стоит на месте, фиолетовым.  
В исходнике: у обёртки слова снять clip-path, у слова — градиент (background-clip: text) и font-semibold, цвет — --accent-violet-soft; первый  
кадр отдать с сервера готовым словом, без transition; вместо  
transform/transition — ход из E05-hero-keyword.js (Web Animations, без библиотек); цикл и цвет — там же.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.hero-ink h1 span.relative.block[aria-label]` | 1 | 0 | 0 | 0 | 0 | 0 |
| `.hero-ink h1 span.relative.block[aria-label] > span.absolute` | 7 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.hero-ink h1 span.relative.block[aria-label] { clip-path: none !important; color: var(--accent-violet-soft); }
.hero-ink h1 span.relative.block[aria-label] > span.absolute { visibility: hidden !important; }
.hero-ink h1 span.relative.block[aria-label]::after, .hero-ink h1 span.relative.block[aria-label] > .rfK__w {
  position: absolute; left: 50%; top: 0; display: block; white-space: pre; translate: -50% 0;
  background: none; color: inherit; -webkit-text-fill-color: currentColor; font-weight: inherit;
}
.hero-ink h1 span.relative.block[aria-label]:not(.rfK)::after { content: attr(aria-label); content: attr(aria-label) / ""; }
.rfK__p { display: inline-block; white-space: pre; }
/* цикл цвета: в покое слово белое, как заголовок; фиолетовое, пока идут смены. Без движения — фиолетовое всегда */
@media (prefers-reduced-motion: no-preference) {
  .hero-ink h1 span.relative.block[aria-label] { color: var(--fg); transition: color 0.6s cubic-bezier(1, 0, 0.28, 1); }
  .hero-ink h1 span.relative.block[aria-label].rfK--hot { color: var(--accent-violet-soft); transition: color 0.6s cubic-bezier(0.72, 0, 0, 1); }
}
```

## E06 · Белые плашки: без тени и без перелива, тень — только при наведении на карточки, которые нажимаются (каталог: gray-shadow, double-edge)

Решение владельца на lovemobile (01.12.2026) действует и здесь: тени у карточек в покое нет; плашку от фона отделяет  
её цвет.  
Где: главная, 21 белая плашка — «Three ways to move up» (3), «How a campaign runs» (панель справа), «Track positions  
and visibility» (2), «Published campaign results» (3), карусель отзывов (12: четыре отзыва по три раза), и  
панели-макеты внутри плашек (tile-inner, track-card).  
Было: у плашек серо-чёрная тень (ink 4 % + ink 30 % на 26/50 px), у вложенных панелей ещё одна (ink 45 %); заливка —  
перелив белый → сиреневый 4 %.  
Стало в покое: белая заливка, теней нет.  
Стало при наведении: тень только у трёх карточек кейсов — они целиком ведут на страницу кейса. Остальные плашки не  
нажимаются и на мышь не отвечают (владелец 16.12.2026: «в блоках, которые не нажимаются, не нужно делать тень у  
карточек»).  
Тень — как у карточек lovemobile (там E16), владелец 16.12.2026: «тут ховер сделать также как на lm и тень разблюреная  
сильнее и чуть серее, а то слишком фиолетовая, а прозрачность тени тоже бери из LM».  
• Карточка не двигается; за 0.3 с (ease) вырастает тень 0 53px 79px, плотность 16 %.  
• Цвет тени: 30 % violet-500 и 70 % серого. Серый — тон приглушённого текста сайта (60 % ink-900 на белом, #6D6D6D):  
стального, как на lovemobile, в палитре rankforge нет, а по светлоте они совпадают.  
• Тень проходит под соседними карточками (z-index −1), а не ложится на них.  
• На проде при наведении были подъём на 1 px и чёрная тень 38 % — их больше нет. Заголовок-ссылка не подчёркивается  
(владелец 16.12.2026: «подчеркивание убрать у карточек в ссылках»). Появление карточек по очереди при прокрутке  
остаётся как на проде.  
• Только для мыши (hover: hover): на телефоне тень после касания не залипает.  
В исходнике: правила .tile-light / .tile-fill (background, box-shadow), .tile-inner (box-shadow), .tile-link и  
.tile-link:hover (в transition оставить opacity и transform появления); у ссылки в заголовке карточки кейса убрать  
group-hover:underline. Тёмные плашки (.ground-ink, .tone-dark) не трогаются.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.tile-light:not(.ground-ink *):not(.tone-dark *)` | 13 | 0 | 5 | 7 | 1 | 0 |
| `.tile-fill:not(.ground-ink *):not(.tone-dark *)` | 0 | 3 | 3 | 0 | 3 | 0 |
| `.tile-inner` | 5 | 0 | 1 | 7 | 1 | 0 |
| `.track-card` | 1 | 0 | 1 | 0 | 1 | 0 |
| `main :has(> .tile-link)` | 1 | 0 | 0 | 1 | 0 | 0 |
| `main .tile-link:not(.ground-ink *)` | 3 | 0 | 0 | 7 | 0 | 0 |
| `main .stagger > .tile-link:nth-child(2)` | 1 | 0 | 0 | 1 | 0 | 0 |
| `main .stagger > .tile-link:nth-child(3)` | 1 | 0 | 0 | 1 | 0 | 0 |
| `.tile-link h3 > a` | 3 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.tile-light:not(.ground-ink *):not(.tone-dark *),
.tile-fill:not(.ground-ink *):not(.tone-dark *) {
  background: var(--color-white-000) !important;
  box-shadow: none !important;
}
.tile-inner, .track-card { box-shadow: none !important; }

main :has(> .tile-link) { isolation: isolate; }
main .tile-link:not(.ground-ink *) {
  z-index: 0;
  transition: opacity 0.6s var(--rf-step, 0s), transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) var(--rf-step, 0s),
    box-shadow 0.3s ease, z-index 0s 0.3s !important;
}
main .stagger > .tile-link:nth-child(2) { --rf-step: 0.08s; }
main .stagger > .tile-link:nth-child(3) { --rf-step: 0.16s; }
main .tile-link:not(.ground-ink *):hover { transform: none !important; }
.tile-link h3 > a { text-decoration: none !important; }

@media (hover: hover) {
  main .tile-link:not(.ground-ink *):hover {
    box-shadow: 0 53px 79px 0 color-mix(in srgb,
      color-mix(in srgb, var(--color-violet-500) 30%, color-mix(in srgb, var(--color-ink-900) 60%, var(--color-white-000)))
      16%, transparent) !important;
    z-index: -1; transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  main .tile-link:not(.ground-ink *) { transition: none !important; }
}
```

## E07 · Второй край: рамка поверх тени у баннера куки и тень у рамки скриншота в хиро (каталог: double-edge)

Правило владельца 11.12.2026: тень — тоже край, рамка поверх неё — второй край.  
Где: главная — баннер куки внизу слева; рамка скриншота платформы в хиро (.hero-screen); белая панель-макет kg-panel  
внутри плашки «Three ways to move up».  
Было: баннер куки — тёмная плашка, рамка белым 18 % и тень shadow-lg. Рамка скриншота — кольцо белым 11 %, светлая  
полоса по верхнему краю 16 % и тень ink 85 % на 40/70 px (на чёрном фоне её не видно).  
У kg-panel — рамка 1 px и серая тень (0 1px 1px 4 % + 0 10px 24px -20px 18 %) на белой плашке.  
Стало: у баннера тень без рамки — он лежит поверх страницы; тень та же, что у шапки (E11), в тон сайта. У скриншота одно  
кольцо: без тени и без полосы (заливка #1C1C1D → #101011 почти равна чёрному фону #0B0B0C, край даёт кольцо). У kg-panel  
рамка без тени: заливка панели равна белой плашке под ней, рамка и есть край.  
В исходнике: у баннера куки снять border / border-border и shadow-lg заменить токеном тени плашки; у .hero-screen в  
box-shadow оставить только inset 0 0 0 1px; у .kg-panel снять box-shadow.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `[aria-label="Cookie notice"]` | 1 | 1 | 1 | 1 | 1 | 1 |
| `.kg-panel` | 1 | 0 | 1 | 0 | 0 | 0 |
| `.hero-screen` | 1 | 0 | 1 | 0 | 1 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
[aria-label="Cookie notice"] { border-color: transparent !important; box-shadow: var(--rf-plate-shadow) !important; }
.kg-panel { box-shadow: none !important; }
.hero-screen { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--color-white-000) 11%, transparent) !important; }
```

## E08 · Бесконечное движение: чипы стран покачиваются, шевроны под финальным призывом ползут вверх (каталог: motion-for-show)

Где: главная — «Move up in the countries you choose», 28 чипов стран; финальный блок «Ready to move your app  
higher?», значок из трёх шевронов под текстом.  
Было: каждый чип плавает вверх-вниз по кругу (country-float, 6 с, бесконечно, со сдвигом фазы); шевроны  
поднимаются и гаснут (cta-chevron-rise, 2.4 с, бесконечно).  
Стало: чипы стоят; значка шевронов нет — он ничего не сообщает.  
В исходнике: снять animation у .country-chip; убрать svg с .cta-chevron из финального блока. На сайте уже есть  
такие же правила под prefers-reduced-motion — их можно сделать обычными.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.country-chip` | 28 | 28 | 0 | 0 | 0 | 0 |
| `svg:has(.cta-chevron)` | 1 | 1 | 1 | 1 | 1 | 1 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.country-chip { animation: none !important; }
svg:has(.cta-chevron) { display: none !important; }
```

## E09 · Финальный блок: линии и бегущие точки остаются, но у краёв блока растворяются

Где: главная, «Ready to move your app higher?» на чёрном фоне, от 1024 px (уже сайт линии не рисует).  
Было: лучи сходятся к кнопке «Start free», по ним бегут точки; лучи, которым не хватило высоты, обрезаны верхней и нижней  
кромкой блока.  
Стало (владелец 16.12.2026: «перенести анимацию и в наш макет, но доработать, чтоб линии, которые не входят в блок, не  
обрезались, а постепенно уходили в фейд вместе с анимацией»): рисунок и движение те же, к верху, низу и бокам линии  
плавно гаснут до нуля, вместе с ними — точки. (До этого правка убирала линии совсем.)  
В исходнике: маска на canvas финального блока — два линейных градиента с mask-composite: intersect.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main section[data-slot="cta"] > canvas` | 1 | 0 | 1 | 0 | 1 | 1 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main section[data-slot="cta"] > canvas {
  -webkit-mask-image:
    linear-gradient(to bottom, transparent 0%, rgb(0 0 0 / 0.12) 6%, rgb(0 0 0 / 0.5) 15%, #000 28%, #000 72%, rgb(0 0 0 / 0.5) 85%, rgb(0 0 0 / 0.12) 94%, transparent 100%),
    linear-gradient(to right, transparent 0%, #000 10%, #000 95%, transparent 100%);
  mask-image:
    linear-gradient(to bottom, transparent 0%, rgb(0 0 0 / 0.12) 6%, rgb(0 0 0 / 0.5) 15%, #000 28%, #000 72%, rgb(0 0 0 / 0.5) 85%, rgb(0 0 0 / 0.12) 94%, transparent 100%),
    linear-gradient(to right, transparent 0%, #000 10%, #000 95%, transparent 100%);
  -webkit-mask-composite: source-in; mask-composite: intersect;
}
```

## E11 · Шапка и её выпадающие меню: тень в тон сайта и размытая, как на Wise Wolves и lovemobile (каталог: gray-shadow)

Владелец 14.12.2026: «по меню сверху, тень не должна быть серая … и более размытая как на вайсулвс мы делали».  
Где: главная — шапка, когда под ней светлый раздел (класс header-light на body: шапка становится светлой плашкой),  
и три выпадающих меню шапки (Services, Solutions, Company).  
Было: шапка — 0 8px 20px -14px, чернила 30 % (серая, короткая). Выпадающие меню объявляют --shadow-overlay (0 8px 24px,  
чернила 10 %), но тень не рисуется вовсе (вычисленное значение none): меню цвета #F7F7F7 лежит на странице того же цвета,  
и края у него нет.  
Стало: одна тень на шапку и её меню (меню висит поверх страницы, его заливка равна фону — край даёт тень, не рамка) — 0 24px 72px -16px, плотность 26 %, цвет — смесь violet-500 60 % и ink-900 40 %  
(тон сайта: фиолетовый акцент на чернилах). Геометрия и плотность — те же, что у плашки шапки Wise Wolves  
(0 24px 72px -16px, 26 %); там цвет — navy, здесь — свой фиолетовый.  
Смена тона шапки — одним движением (владелец 16.12.2026: «и мигает, когда переход фона происходит»). Было: фон 0.2 с,  
ссылки меню 0.15 с, у каждого своя кривая: подпись на миг совпадала с фоном и пропадала. Стало: фон, тень, логотип, ссылки  
меню, контур и подпись «Log in» — 0.3 с cubic-bezier(1, 0, 0.28, 1), с одного кадра.  
Подложка при прокрутке (владелец 16.12.2026: «при скролле более плавно проявлять подложку под меню»). Было: наверху  
страницы шапка прозрачная, на 4-м пикселе прокрутки тёмная подложка появлялась за 0.3 с по крутой кривой — щелчком.  
Стало: подложка — отдельный слой ::before под содержимым шапки, проявляется и уходит прозрачностью за 0.9 с,  
cubic-bezier(0.4, 0, 0.2, 1). Цвет подложки (тёмная ↔ светлая) меняется отдельно, вместе с подписями, как написано выше.  
В исходнике: фон шапки перенести на ::before, у header-top менять его opacity, а не background; токен тени плашки  
(--shadow-plate) и правило body.header-light > header { box-shadow }; --shadow-overlay  
внутри шапки — тот же токен.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `body > header` | 1 | 1 | 1 | 1 | 1 | 1 |
| `body:not(.header-light) > header` | 1 | 1 | 1 | 1 | 1 | 1 |
| `body > header img[src^="/logo"]` | 2 | 2 | 2 | 2 | 2 | 2 |
| `body > header nav > a` | 6 | 6 | 6 | 6 | 6 | 6 |
| `body > header nav > div > button` | 4 | 4 | 4 | 4 | 4 | 4 |
| `body > header .rounded-card.bg-bg-card` | 4 | 4 | 4 | 4 | 4 | 4 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
:root {
  --rf-plate-shadow: 0 24px 72px -16px color-mix(in srgb, color-mix(in srgb, var(--color-violet-500) 60%, var(--color-ink-900)) 26%, transparent);
}
body > header {
  --rf-tone: 0.3s cubic-bezier(1, 0, 0.28, 1);
  transition: box-shadow var(--rf-tone) !important;
  background: transparent !important;
}
body > header::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background-color: color-mix(in srgb, var(--color-white-000) 6%, var(--color-ink-900));
  transition: background-color var(--rf-tone), opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1);
}
body.header-light > header::before { background-color: var(--color-paper-200); }
body.header-top:not(.header-light) > header::before { opacity: 0; }
body > header img[src^="/logo"] { transition: filter var(--rf-tone) !important; }
body > header nav > a, body > header nav > div > button { transition: color var(--rf-tone); }
body.header-light > header { box-shadow: var(--rf-plate-shadow) !important; }
body > header { --shadow-overlay: var(--rf-plate-shadow); }
body > header .rounded-card.bg-bg-card { box-shadow: var(--rf-plate-shadow) !important; }
```

## E12 · Ховер кнопок как на WW: заливка ↔ контур, надпись и стрелка перекатываются (решение владельца, как на lovemobile)

Владелец 14.12.2026: «давай подумаем еще какие-то вариации анимации кнопок при наведении, что-то как на ww но иначе»;  
следом: «ховеры норм но нужно как-то менять на бордер и заливку и обратно как на первом… и текст тоже что-то делает и  
стрелки если есть». Из пяти показанных вариантов выбран A: «берем а».  
Где: главная, 17 кнопок и «Close» в открытом мобильном меню:  
• шапка: «Log in», «Start for free»;  
• хиро: «Start free», «Book a demo»;  
• «Start now», «See pricing»;  
• три жёлтые в «Three ways to move up»;  
• «Open the platform»;  
• кнопки кейсов;  
• «Pick a time»;  
• финальный «Start free»;  
• подвал;  
• «OK» в баннере куки.  
Текстовые ссылки «Learn more» и «Buy app installs» — отдельной правкой E15.  
Было: жёлтая — прозрачность 0.85 за 0.15 с; белая — смена фона за 0.15 с; кривая сайта.  
Стало, при наведении:  
• заливка сжимается до 90 % × 80 % и гаснет (0.45 с);  
• проступает контур 1.6 px:  
— на светлом фоне чернилами;  
— на тёмном в цвет заливки кнопки (жёлтый, белый);  
• надпись уезжает вверх, снизу поднимается её копия в цвете контура (0.35 с);  
• стрелка, если она есть, уезжает вправо, слева въезжает копия (0.35 с).  
Кнопка в контур (без заливки, см. E13) — наоборот: заливается белым из 90 % × 80 %, подпись становится чернильной.  
Уход курсора возвращает всё обратно. Фокус с клавиатуры (:focus-visible) — то же, что наведение.  
Кривые — пара владельца: наведение cubic-bezier(0.72, 0, 0, 1), уход cubic-bezier(1, 0, 0.28, 1).  
Скругление 12 остаётся, как на сайте.  
В исходнике: компонент Button рисует  
• слой заливки отдельным элементом;  
• надпись дважды (видимая и копия aria-hidden);  
• стрелку дважды.  
Цвет контура задаётся тоном секции (светлая / тёмная).

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `a.btn:not([class*="hover:underline"]), button.btn:not([class*="hover:underline"])` | 17 | 6 | 14 | 6 | 12 | 8 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
:root {
  --rf-in: cubic-bezier(0.72, 0, 0, 1);
  --rf-out: cubic-bezier(1, 0, 0.28, 1);
}
.rfB {
  position: relative; isolation: isolate; overflow: hidden; opacity: 1 !important;
  box-shadow: inset 0 0 0 1.6px transparent !important;
  transition: box-shadow 0.45s var(--rf-out) !important;
}
.rfB:not(.rfB--read) { background-color: transparent !important; }   /* заливку рисует слой .rfB__fill */
.rfB.is-h { box-shadow: inset 0 0 0 1.6px var(--rfHO) !important; transition-timing-function: var(--rf-in) !important; }
/* кнопка в контур (E13): контур 1.6 в цвет подписи остаётся и при наведении — заливка того же цвета встаёт внутрь него.
   Цвет контура меняется только вместе с фоном шапки, поэтому время и кривая у них одни (--rf-tone из E11) */
.rfB--out { transition: box-shadow var(--rf-tone, 0.3s cubic-bezier(1, 0, 0.28, 1)) !important; }
.rfB--out, .rfB--out.is-h { box-shadow: inset 0 0 0 1.6px var(--rfLc) !important; }
.rfB.rfB--read, .rfB.rfB--read *, .rfB.rfB--still, .rfB.rfB--still * { transition: none !important; }

.rfB__fill { position: absolute !important; inset: 0; z-index: 0; border-radius: inherit; pointer-events: none;
  background: var(--rfF); transition: transform 0.45s var(--rf-out), opacity 0.4s var(--rf-out); }
.rfB.is-h .rfB__fill { opacity: 0; transform: scaleY(0.8) scaleX(0.9); transition-timing-function: var(--rf-in); }
.rfB--out .rfB__fill { background: var(--rfHF); opacity: 0; transform: scaleY(0.8) scaleX(0.9); }
.rfB--out.is-h .rfB__fill { opacity: 1; transform: none; }

.rfB > .rfB__g, .rfB > .rfB__ar { position: relative; z-index: 1; }
.rfB__g { display: inline-flex; align-items: center; }
.rfB__t { display: inline-grid; overflow: hidden; vertical-align: top; }
.rfB__o, .rfB__c { grid-area: 1 / 1; display: block; white-space: nowrap;
  transition: transform 0.35s var(--rf-out), opacity 0.35s var(--rf-out); }
.rfB__o { color: var(--rfLc); }
.rfB--out .rfB__o { transition: transform 0.35s var(--rf-out), opacity 0.35s var(--rf-out), color var(--rf-tone, 0.3s cubic-bezier(1, 0, 0.28, 1)); }
.rfB__c { color: var(--rfHO); opacity: 0; transform: translateY(70%) scale(0.9); }
.rfB--out .rfB__c { color: var(--rfHL); }
.rfB.is-h .rfB__o { opacity: 0; transform: translateY(-70%) scale(0.9); transition-timing-function: var(--rf-in); }
.rfB.is-h .rfB__c { opacity: 1; transform: none; transition-timing-function: var(--rf-in); }

.rfB__ar { display: inline-grid; overflow: hidden; flex: none; }
.rfB__aro, .rfB__arc { grid-area: 1 / 1; display: block; line-height: 0;
  transition: transform 0.35s var(--rf-out), opacity 0.35s var(--rf-out); }
.rfB__aro { color: var(--rfLc); }
.rfB__arc { color: var(--rfHO); opacity: 0; transform: translateX(-100%); }
.rfB--out .rfB__arc { color: var(--rfHL); }
.rfB.is-h .rfB__aro { opacity: 0; transform: translateX(100%); transition-timing-function: var(--rf-in); }
.rfB.is-h .rfB__arc { opacity: 1; transform: none; transition-timing-function: var(--rf-in); }

@media (prefers-reduced-motion: reduce) {
  .rfB, .rfB * { transition-duration: 0.01s !important; }
}
```

## E13 · Кнопка без заливки — сплошной контур, без полупрозрачных стилей (решение владельца)

Владелец 14.12.2026 по «Log in» в тёмной шапке: «тут кнопка в бордер изначально у нас нет полупрозрачной чтоб не делать  
лишних стилей».  
Принцип набора: у кнопки без заливки обводка в цвет её подписи, не бледнее. Толщина 1.6, как решено для lovemobile.  
Счёт по главной: 61 кнопка и ссылка, полупрозрачных — 4 (заливка, обводка или кольцо), и ещё одна появляется при  
открытии мобильного меню; все правятся здесь:  
• шапка, «Log in» в тёмном состоянии (наверху страницы)  
было: заливка 10 % белого (body > header .nav-plate), ховер 16 % белого;  
стало: прозрачная, контур 1.6 белым — в цвет подписи;  
• подвал, «Log in»  
было: обводка 1 px var(--border-strong) = 32 % белого (класс border-border-strong);  
стало: контур 1.6 белым — в цвет подписи;  
• мобильное меню, «Close» (видна, когда раздел открыт)  
было: та же обводка 1 px, 32 % белого;  
стало: контур 1.6 белым — в цвет подписи;  
• «How a campaign runs», неактивные шаги «2» и «3» (кружки 32 × 32)  
было: кольцо 1 px var(--border-strong) = 32 % чернил, цифра var(--fg-muted) = 60 % чернил;  
стало: кольцо 1.6 и цифра чернилами var(--fg) — решение владельца 14.12 («Кольцо и цифра чернилами»).  
Активный шаг не меняется: жёлтая заливка. Правка идёт за состоянием: какой шаг неактивен, тот и в контур.  
• шапка, «Log in» в светлом состоянии (после прокрутки)  
было: белая плашка на светлом фоне, без обводки; при смене фона шапки плашка гасла и проступала — кнопка мигала;  
стало: тот же контур 1.6, чернилами — в цвет подписи (владелец 16.12.2026: «на белом кнопка логина не в бордере, а в  
плашке … и мигает, когда переход фона происходит»). Кнопка в обоих состояниях одна и та же, меняется только цвет  
контура и подписи — за то же время и по той же кривой, что и фон шапки (E11).  
Контур — внутренняя тень, а не border: border браузер округляет до пикселей экрана (1.6 → 1.5 на ретине, 1 на обычном),  
тень рисуется ровно 1.6 и не меняет размер кнопки. Размеры прежние: 64 × 36 в шапке, 66 × 36 в подвале (на ≥1024 — 38),  
85 × 36 у «Close»; в подвале и у «Close» снятый 1 px border возвращён полем (14 + 1 = 15, на ≥1024 16 + 1 = 17).  
Ховер обеих «Log in» и «Close» — из E12: контурная кнопка заливается белым, подпись становится чернильной. У кружков шагов  
ховер свой, сайта: правка его не трогает.  
В исходнике: у кружка неактивного шага (How a campaign runs) — box-shadow: inset 0 0 0 1.6px var(--fg); color: var(--fg)  
вместо var(--border-strong) и var(--fg-muted). У Button варианта outline — box-shadow: inset 0 0 0 1.6px currentColor вместо border-border-strong; для  
nav-plate в шапке, тёмной и светлой, — тот же outline; правила .nav-plate с заливкой (10 % и 16 % белого, белая) не нужны.  
Переход цвета: box-shadow и color — как у фона body > header (E11).

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `body > header .nav-plate` | 1 | 1 | 1 | 1 | 1 | 1 |
| `.mobile-menu .btn.border-border-strong` | 0 | 0 | 0 | 0 | 0 | 0 |
| `footer .btn.border-border-strong` | 1 | 1 | 1 | 1 | 1 | 1 |
| `main button.rounded-full.h-8.w-8[style*="--border-strong"]` | 2 | 0 | 2 | 0 | 2 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
body > header .nav-plate,
body > header .nav-plate:hover {
  background: transparent !important;
  box-shadow: inset 0 0 0 1.6px currentColor;
}
.mobile-menu .btn.border-border-strong,
footer .btn.border-border-strong {
  border-width: 0 !important;
  padding-inline: 15px !important;
  box-shadow: inset 0 0 0 1.6px currentColor;
}
@media (min-width: 1024px) {
  .mobile-menu .btn.border-border-strong,
  footer .btn.border-border-strong { padding-inline: 17px !important; }
}
main button.rounded-full.h-8.w-8[style*="--border-strong"] {
  box-shadow: inset 0 0 0 1.6px currentColor !important;
  color: var(--fg) !important;
}
```

## E14 · Заголовки разделов собираются от прокрутки: блюр, проявление и съезжание слов

Владелец 16.12.2026: «а можем сделать от скрола заголовки в таком виде как тут блюр и фейд и разезжание текста» —  
образец https://fantasy.co/work/bny-eliza («A nerve center for enterprise AI»).  
Где: главная, 10 заголовков:  
• девять h2 разделов — от «Most searches never scroll to your app» до «Talk to a person»;  
• «Ready to move your app higher?» в финальном блоке.  
• при каждом h2 и у финального блока «GET STARTED» — надзаголовок капсом над заголовком (9 разделов и финальный блок) и подпись под ним (8 разделов, финальный блок и подпись «Three ways to move up» в соседней колонке — итого 10):  
владелец 19.12.2026: «почему контент не проявляется, а только заголовки из тени выходят», «текст подписи и капсом  
заголовок точно нужно сделать»; «тут всё ещё по-старому: описание, капс уже стоят всегда и не проявляются» — про финальный  
блок и описание в соседней колонке, которые сначала не подхватывались. Надзаголовок собирается так же, как заголовок, по буквам; подпись — по словам: каждое  
проявляется из блюра 0.25 кегля и съезжает справа на 0.4 кегля, шаг 0.05, своё место прокрутки у каждого блока —  
поэтому идут сверху вниз: надзаголовок, заголовок, подпись.  
Заголовок хиро не трогается: в нём крутится ключевое слово. Заголовки карточек и вопросов тоже: они мелкие.  
Было: раздел один раз всплывает целиком (0.6 с), заголовок — вместе с ним. Это остаётся.  
Стало: состояние заголовка привязано к месту прокрутки, а не ко времени. Верх заголовка на 90 % высоты окна — начало,  
на 50 % — всё собрано; прокрутка назад разбирает его обратно.  
• буквы по одной, слева направо: прозрачность 0 → 1 и блюр 0.2 кегля → 0, линейно;  
• слова с отставанием: съезжают справа на 0.8 кегля, кривая cubic-bezier(0.16, 1, 0.3, 1).  
Числа и кривая — из кода образца (пересчитаны в доли кегля, чтобы работать на 28 и 44 px). Пара кривых владельца сюда  
не ставится: она про время, а здесь движение ведёт рука на прокрутке.  
Не анимируется: заголовок, видимый до прокрутки; при системной настройке «уменьшить движение»; при печати.  
В исходнике: компонент заголовка раздела рисует слова и буквы в span; у самого заголовка aria-label с полным текстом,  
внутренность aria-hidden — читалка с экрана произносит фразу, а не буквы. У надзаголовка (span) — скрытая копия  
текста (sr-only) вместо aria-label; подпись режется только на слова, текст остаётся текстом. Ход — скрипт E14-headings-on-scroll.js, без  
библиотек.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main h2` | 9 | 2 | 8 | 7 | 6 | 2 |
| `main p.text-balance` | 1 | 1 | 1 | 1 | 1 | 1 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.rfH__w { display: inline-block; position: relative; white-space: nowrap; }
.rfH__c { position: relative; }
@media print {
  .rfH__w { transform: none !important; }
  .rfH__c { opacity: 1 !important; filter: none !important; }
}
```

## E15 · Текстовые ссылки со стрелкой: при наведении стрелка уезжает вбок, текст съезжает за ней

Владелец 16.12.2026, по снимку «Buy app installs →»: «это тоже сделать анимационно стрелка вбок текст тже как-то выезжать».  
Где: главная, 4 ссылки: «Buy app installs» и три «Learn more» в «Three ways to move up».  
Было: подчёркивание текста без перехода.  
Стало, при наведении, цепочкой с шагом 0.04 с, каждая часть 0.45 с:  
• стрелка справа уезжает вправо и гаснет;  
• текст съезжает вправо на её место (стрелка 16 + зазор 8 = 24 px);  
• слева въезжает такая же стрелка.  
Подчёркивание убрано: сигнал теперь — движение. Ширина ссылки не меняется, соседи не двигаются.  
Уход курсора возвращает всё обратно той же цепочкой в обратном порядке. Фокус с клавиатуры — то же, что наведение.  
При системной настройке «уменьшить движение» остаётся подчёркивание.  
Кривые — пара владельца: наведение cubic-bezier(0.72, 0, 0, 1), уход cubic-bezier(1, 0, 0.28, 1).  
В исходнике: в компоненте текстовой ссылки со стрелкой текст лежит в своём span, стрелка нарисована дважды (левая —  
aria-hidden). Образец разметки — E15-arrow-links.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main a.btn[class*="hover:underline"]:has(> svg.lucide-arrow-right)` | 4 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.rfL { position: relative; overflow: hidden; }
.rfL__t, .rfL__out, .rfL__in { display: inline-flex; transition: transform 0.45s, opacity 0.45s;
  transition-timing-function: var(--rf-out, cubic-bezier(1, 0, 0.28, 1)); }
.rfL__in { position: absolute; left: 0; top: 50%; margin-top: -8px; opacity: 0; transform: translateX(-24px); }
.rfL__t { transition-delay: 0.04s; }
.rfL__out { transition-delay: 0.08s; }
@media (prefers-reduced-motion: no-preference) {
  .rfL:hover, .rfL:focus-visible { text-decoration: none !important; }
  .rfL:hover :is(.rfL__t, .rfL__out, .rfL__in), .rfL:focus-visible :is(.rfL__t, .rfL__out, .rfL__in) {
    transition-timing-function: var(--rf-in, cubic-bezier(0.72, 0, 0, 1)); }
  .rfL:hover .rfL__out, .rfL:focus-visible .rfL__out { transform: translateX(24px); opacity: 0; transition-delay: 0s; }
  .rfL:hover .rfL__t, .rfL:focus-visible .rfL__t { transform: translateX(24px); }
  .rfL:hover .rfL__in, .rfL:focus-visible .rfL__in { transform: none; opacity: 1; transition-delay: 0.08s; }
}
```

## E16 · Стрелки в меню шапки: смена через фейд снизу вверх и сверху вниз вместо поворота

Владелец 16.12.2026, по снимку меню: «стремные акнимации у стрелок, какие-то очень влоб, может из фейда снизу вверхз и  
сверху вниз делать смену?».  
Где: шапка на десктопе (от 1024 px), стрелки у «Services», «Platforms», «Solutions», «Resources». На мобильном меню  
открывается на весь экран и закрывает стрелки, они там не двигались и не двигаются.  
Было: стрелка крутится на 180° за 0.15 с.  
Стало:  
• меню открывается — стрелка вниз уходит вверх и гаснет, снизу из фейда поднимается стрелка вверх;  
• меню закрывается — стрелка вверх уходит вниз и гаснет, сверху из фейда опускается стрелка вниз.  
Ход 8 px, 0.35 с — как у надписи и стрелки на кнопках (E12). Новая стрелка отстаёт от старой на 0.04 с: старая успевает  
погаснуть, и в середине они не складываются в крестик.  
Кривые — пара владельца: открытие cubic-bezier(0.72, 0, 0, 1), закрытие cubic-bezier(1, 0, 0.28, 1).  
При системной настройке «уменьшить движение» стрелки меняются без хода.  
В исходнике: в кнопке меню стоят две стрелки в одной ячейке (lucide chevron-down и chevron-up), видимую выбирает  
aria-expanded; поворот в style убрать. Образец разметки — E16-menu-chevrons.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `body > header button[aria-expanded] > svg.lucide-chevron-down.transition-transform` | 4 | 4 | 4 | 4 | 4 | 4 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.rfC { display: inline-grid; flex: none; }
.rfC > span { grid-area: 1 / 1; display: block; transition: transform 0.35s, opacity 0.35s;
  transition-timing-function: var(--rf-out, cubic-bezier(1, 0, 0.28, 1)); }
.rfC svg { display: block; transform: none !important; transition: none !important; }
.rfC > .rfC__dn { transition-delay: 0.04s; }
.rfC__up { opacity: 0; transform: translateY(8px); }
[aria-expanded="true"] > .rfC > span { transition-timing-function: var(--rf-in, cubic-bezier(0.72, 0, 0, 1)); }
[aria-expanded="true"] > .rfC > .rfC__dn { opacity: 0; transform: translateY(-8px); transition-delay: 0s; }
[aria-expanded="true"] > .rfC > .rfC__up { opacity: 1; transform: none; transition-delay: 0.04s; }
@media (prefers-reduced-motion: reduce) { .rfC > span { transition: none; } }
```

## E17 · Вопросы: линия под каждым вопросом, при наведении остальные гаснут, плюс поворачивается в минус

Где: главная, раздел FAQ «Questions asked before a first campaign», список из шести вопросов справа.  
Было: линия над первым вопросом (белый 32 %), между вопросами — 18 %, под последним линии нет. При наведении ничего  
не меняется. Плюс и минус фиолетовые, это два знака шрифта: «+» мгновенно подменяется на «–».  
Стало (владелец 16.12.2026: «тут наоборот верхнюю убрать и нижнюю добавить линию, а при ховере активную оставлять  
яркой, а остальные заглушать, также подсвечивать нижнюю полоску чуть сильнее под вопросом»; затем «сильнее затенять при  
ховере остальные, плюсы белые, и анимацию превращения креста в минус и обратно переделать, топорная»):  
• линии сверху нет, под последним вопросом линия есть — у каждого вопроса ровно одна, своя, снизу;  
• плюс белый, в цвет вопроса;  
• вопрос под мышью остаётся белым, по бледной линии под ним слева направо выезжает белая (--fg), 0.5 с;  
мышь ушла — белая не едет обратно, а гаснет на месте за 0.3 с («линии под ховером вопроса прям белой», «чтоб она  
выезжала с изингами слева направо», «а обратно не заезжала, а гасла»). Это отдельная полоска .faq-item::after поверх рамки, сама рамка цвет не меняет;  
• остальные вопросы, их плюсы и раскрытые ответы гаснут до белого 32 % — тот же тон, что --border-strong;  
мягко, как в меню (E25): гаснут за 0.45 с, возвращаются за 0.7 с;  
• плюс → минус: знак собран из двух полосок 12 × 1.5. При раскрытии обе поворачиваются по часовой стрелке и сходятся в  
одну: горизонтальная — на пол-оборота, вертикальная — на четверть. При закрытии — тем же путём обратно. 0.5 с;  
• ответ раскрывается и закрывается вместе со знаком: те же 0.5 с и та же кривая. На проде раскрытие шло 0.3 с по своей  
кривой, а закрытия не было вовсе — ответ исчезал сразу: interpolate-size стоял только у открытого состояния;  
• кривые: вперёд cubic-bezier(0.72, 0, 0, 1), назад cubic-bezier(1, 0, 0.28, 1);  
• наведение — только для мыши (hover: hover): на телефоне касание ничего не гасит;  
• при prefers-reduced-motion всё меняется сразу, без движения.  
В исходнике: у обёртки списка убрать border-t border-border-strong, у details.faq-item — last:border-b-0; в глобальных  
стилях — .faq-summary::after (вместо content «+» / «–» две полоски ::before и ::after) и .faq-item::details-content  
(длительность и кривая); новое правило наведения рядом с .faq-item.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main :has(> .faq-item)` | 1 | 0 | 1 | 0 | 1 | 1 |
| `main .faq-item` | 6 | 0 | 8 | 0 | 5 | 6 |
| `main .faq-summary` | 6 | 0 | 8 | 0 | 5 | 6 |
| `main .faq-item[open] > .faq-summary` | 0 | 0 | 0 | 0 | 0 | 0 |
| `main .faq-body` | 6 | 0 | 8 | 0 | 5 | 6 |
| `main .faq-body .text-accent-structural` | 3 | 0 | 0 | 0 | 0 | 2 |
| `main .faq-item[open]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `main :has(> .faq-item) > .faq-item > .faq-summary` | 6 | 0 | 8 | 0 | 5 | 6 |
| `main :has(> .faq-item) > .faq-item > .faq-body` | 6 | 0 | 8 | 0 | 5 | 6 |
| `main :has(> .faq-item) > .faq-item .text-accent-structural` | 3 | 0 | 0 | 0 | 0 | 2 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main :has(> .faq-item) { border-top-width: 0 !important; }
main .faq-item { position: relative; border-bottom-width: 1px !important; }
main .faq-item::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: var(--fg);
  transform: scaleX(0); transform-origin: left; opacity: 0; pointer-events: none;
}

main .faq-summary { position: relative; padding-right: 48px; }
main .faq-summary::before,
main .faq-summary::after,
main .faq-item[open] > .faq-summary::after {
  content: ""; position: absolute; right: 6px; top: calc(50% - 0.75px);
  width: 12px; height: 1.5px; border-radius: 1px; background: currentColor; color: inherit;
}
main .faq-summary::before { transform: rotate(90deg); }
main .faq-summary::after { transform: rotate(0deg); }
main .faq-item[open] > .faq-summary::before,
main .faq-item[open] > .faq-summary::after { transform: rotate(180deg); }

@media (prefers-reduced-motion: no-preference) {
  main .faq-item::after { transition: opacity 0.3s cubic-bezier(1, 0, 0.28, 1), transform 0s 0.3s; }  /* длина сбрасывается, когда линия уже погасла */
  main .faq-item:hover::after { transition: opacity 0.15s linear, transform 0.5s cubic-bezier(0.72, 0, 0, 1); }
  main .faq-summary, main .faq-body,
  main .faq-body .text-accent-structural { transition: color var(--rf-dim-out, 0.7s cubic-bezier(0.4, 0, 0.2, 1)); }
  main .faq-summary::before,
  main .faq-summary::after { transition: transform 0.5s cubic-bezier(1, 0, 0.28, 1); }
  main .faq-item::details-content {
    interpolate-size: allow-keywords;
    transition: height 0.5s cubic-bezier(1, 0, 0.28, 1), content-visibility 0.5s allow-discrete;
  }
  main .faq-item[open] > .faq-summary::before,
  main .faq-item[open] > .faq-summary::after,
  main .faq-item[open]::details-content { transition-timing-function: cubic-bezier(0.72, 0, 0, 1); }
}
@media (hover: hover) {
  main .faq-item:hover::after { transform: scaleX(1); opacity: 1; }
  main :has(> .faq-item:hover) > .faq-item:not(:hover) > .faq-summary,
  main :has(> .faq-item:hover) > .faq-item:not(:hover) > .faq-body,
  main :has(> .faq-item:hover) > .faq-item:not(:hover) .text-accent-structural {
    color: var(--border-strong);
    transition: color var(--rf-dim-in, 0.45s cubic-bezier(0.4, 0, 0.2, 1));
  }
}
```

## E18 · «Talk to a person»: четыре обещания в ряд, номер над текстом

Где: главная, раздел «BOOK A DEMO» (форма справа), список из четырёх пунктов под текстом слева.  
Было: четыре строки одна под другой, 14 px, фиолетовая галочка 16 × 16 слева от текста.  
Стало (владелец 16.12.2026: «тут поделить на 4 блока в ряд», «в блоках шрифт чуть мельче», затем «01. 02. и так далее  
вместо галочек и без бордера»):  
• четыре колонки равной ширины в один ряд, шаг 16; до текста сверху 32, как на проде;  
• над текстом номер «01.», «02.», «03.», «04.» — белый (--fg), кегль и начертание заголовков шагов выше  
(clamp(18px, 1.5vw, 22px), 500), цифры одной ширины; без рамки; до текста 8;  
• текст 13 px, межстрочный 1.5;  
• на 1024–1199 и на телефоне уже 640 — две в ряд: четыре колонки там уже 110 px, текст рвётся по слову.  
Текст пунктов не менялся.  
В исходнике: у ul — ol и grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 (xl здесь — от 1200); у li —  
flex-col, gap-2; вместо иконки Check — номер с нулём впереди и точкой; у текста font-size 13px, line-height 1.5 вместо  
14 / 1.6.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main div:has(+ .tile-light form) > ul:has(> li > svg.lucide-check)` | 1 | 0 | 0 | 0 | 0 | 0 |
| `main div:has(+ .tile-light form) > ul > li` | 4 | 0 | 0 | 0 | 0 | 0 |
| `main div:has(+ .tile-light form) > ul > li > svg.lucide-check` | 4 | 0 | 0 | 0 | 0 | 0 |
| `main div:has(+ .tile-light form) > ul > li:has(> svg.lucide-check)` | 4 | 0 | 0 | 0 | 0 | 0 |
| `main div:has(+ .tile-light form) > ul > li > span` | 4 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main div:has(+ .tile-light form) > ul:has(> li > svg.lucide-check) {
  display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 16px !important; counter-reset: rf-demo;
}
main div:has(+ .tile-light form) > ul > li { flex-direction: column; gap: 8px !important; counter-increment: rf-demo; }
main div:has(+ .tile-light form) > ul > li > svg.lucide-check { display: none !important; }
main div:has(+ .tile-light form) > ul > li:has(> svg.lucide-check)::before {
  content: counter(rf-demo, decimal-leading-zero) "."; color: var(--fg); font-size: clamp(18px, 1.5vw, 22px); line-height: 1.35;
  font-weight: 500; letter-spacing: -0.02em; font-variant-numeric: tabular-nums;
}
main div:has(+ .tile-light form) > ul > li > span { font-size: 13px !important; line-height: 1.5 !important; text-wrap: pretty; }
@media (min-width: 640px) and (max-width: 1023.98px), (min-width: 1200px) {
  main div:has(+ .tile-light form) > ul:has(> li > svg.lucide-check) { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
```

## E19 · Форма «Talk to a person»: тёмные поля, белая рамка активного, стрелки у списков

Где: главная, раздел «BOOK A DEMO», форма справа: поля Name, Work email, App Store or Google Play link и списки  
Main store country, What you want to fix.  
Владелец 16.12.2026: «бордер активной области белый, а не фиолетовый, и давай внутренние фоны в формах сделаем тёмным  
фоном, и пропустил стрелки у двух дропдаунов нижних».  
Было:  
• заливка полей — 7 % белого поверх серой плашки;  
• рамка активного поля — 2 px, сиреневая (--color-violet-200);  
• у обоих списков стрелки нет: стоит appearance-none, место справа оставлено (pr-8), а саму стрелку не поставили —  
список не отличить от обычного поля.  
Стало:  
• заливка полей — фон страницы, ink-900 (#0B0B0C);  
• рамка активного поля — те же 2 px, белая (--fg);  
• справа в списке стрелка вниз 16 × 16, белая, отступ от края 12 — тот же рисунок, что в меню шапки (lucide ChevronDown).  
В исходнике: .ground-ink .demo-field — background: var(--color-ink-900); .ground-ink .demo-field:focus —  
outline-color: var(--fg); select обернуть в relative и положить поверх иконку ChevronDown (h-4 w-4, absolute right-3,  
pointer-events-none, text-fg). В копии стрелка нарисована фоном.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.ground-ink .demo-field` | 5 | 0 | 0 | 0 | 0 | 0 |
| `.ground-ink select.demo-field` | 2 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.ground-ink .demo-field { background-color: var(--color-ink-900) !important; }
.ground-ink .demo-field:focus { outline-color: var(--fg) !important; }
.ground-ink select.demo-field {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important; background-position: right 12px center !important; background-size: 16px 16px !important;
}
```

## E20 · Иконки приложений в примерах: рисунок по названию, все пять в одном стиле

Где: главная — экран телефона в первом экране, «Three ways to move up» (выдача «free vpn» и карточка «Your app»),  
«Run it yourself…» (строка с местом приложения) и остальные примеры, где стоят Veil, Cloak, Tunnel, Relay и Your app.  
Было: пять картинок в разной манере: тонкие линии у Tunnel, тени и детали у Cloak, градиент у Relay, контурная буква у  
Your app. В размере 34 px детали слипаются.  
Стало (владелец 16.12.2026: «иконки норм сделай относительно названий, приблизительно в одном стиле»): один приём на  
все — ровный фон, крупный белый знак и второй тон того же цвета, без линий, теней и градиентов:  
• Veil — круг, наполовину закрытый вуалью; • Cloak — фигура в плаще с капюшоном; • Tunnel — арка в арке;  
• Relay — сигнал через узлы; • Your app — буква A.  
Цвета фонов — те, что уже заданы этим приложениям в коде первого экрана (#3D6BD6, #1F8F7A, #D2702A, #C24560), у  
Your app — фиолетовый сайта #8C54E5.  
В исходнике: заменить файлы /mock/apps/veil, cloak, tunnel, relay, you на SVG из папки edits/icons (в примерах других  
страниц встанут те же рисунки). У приложений не с главной (Vault, Aura, Savor и других) иконки прежние.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `[style*="/mock/apps/veil.webp"]` | 2 | 0 | 2 | 0 | 1 | 0 |
| `[style*="/mock/apps/cloak.webp"]` | 2 | 0 | 2 | 0 | 1 | 0 |
| `[style*="/mock/apps/tunnel.webp"]` | 2 | 0 | 2 | 0 | 1 | 0 |
| `[style*="/mock/apps/you.webp"]` | 4 | 0 | 3 | 0 | 1 | 0 |
| `[style*="/mock/apps/relay.webp"]` | 2 | 0 | 2 | 0 | 1 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
[style*="/mock/apps/veil.webp"] { background-image: url(icons/veil.svg) !important; }
[style*="/mock/apps/cloak.webp"] { background-image: url(icons/cloak.svg) !important; }
[style*="/mock/apps/tunnel.webp"] { background-image: url(icons/tunnel.svg) !important; }
[style*="/mock/apps/you.webp"] { background-image: url(icons/you.svg) !important; }
[style*="/mock/apps/relay.webp"] { background-image: url(icons/relay.svg) !important; }
```

## E21 · Подвал: ровные колонки ссылок, внизу крупное название и знак

Где: главная, подвал.  
Было: слева логотип, описание, кнопки и почта, справа четыре колонки ссылок; внизу линия и строка «Copyright…».  
Стало (владелец 16.12.2026, по образцу подвала Quartr: «попробовать такой футер, но у нас будет тёмный»):  
• пять колонок одной ширины: Services, Solutions, Company, Legal, последняя — описание, кнопки и почта;  
• заголовки колонок белые, 15 / 600; ссылки 14 px, белый 60 % (--fg-muted), без подчёркивания; от заголовка до списка 20 px, шаг ссылок 12 px;  
• наведение — как у меню и вопросов: ссылка под мышью белая, остальное в её столбце вместе с заголовком гаснет до 32 %,  
соседние столбцы не меняются; мягко, как в меню: 0.45 с туда, 0.7 с обратно («такой же ховер, как и везде: по ховеру столбец сереет, а выделенный раздел  
белеет»). Зона наведения ссылки доходит до середины промежутка: между ссылками столбец не мигает;  
• внизу название rankforge белым, почти на четыре колонки; справа от него, в пятой колонке, у нижнего края — знак  
64 × 64, под ним «Platform» и копирайт 12 px. Всё это стоит по левому краю пятой колонки, под описанием и кнопками  
(знак сюда перенёс владелец 16.12.2026: «иконку названия сюда лучше», сначала она стояла сверху слева);  
• у «Platform» вместо знака «↗» — иконка: квадрат со стрелкой в правый верхний угол. Основа — lucide  
square-arrow-out-up-right, углы квадрата круглее: 6 на сетке 24 вместо 2 («бери иконку более кругленькую»).  
14 × 14, штрих 2 на сетке 24 = 1.17 px — как у стрелок 14 px в меню и в полосе акции; при наведении  
подчёркивания нет («тут иконку нормальную, есть в наборах… и толщину проверь»);  
• линии над нижней строкой нет;  
• ниже 1024 px колонки по две в ряд, описание с кнопками — первым и на всю ширину, название — на всю ширину, под  
ним знак 48 × 48 и подписи.  
Тексты, ссылки и их порядок не менялись; после предлогов и союзов пробел неразрывный, чтобы «for» и «or» не висели в  
конце строки.  
В исходнике: вместо картинки logo-dark.svg — ничего (знак уходит вниз); сетку сделать  
из пяти равных колонок, блок с описанием поставить последним; в нижнюю строку первыми добавить название и знак  
картинками (edits/footer/wordmark.svg и edits/footer/mark.svg, оба вырезаны из logo-dark.svg). Разметка — в E21-footer.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `footer .grid img[src="/logo-dark.svg"]` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer .grid img[src="/logo-dark.svg"] + p` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer .grid > div:first-child` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer .grid` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer .grid span.font-mono` | 4 | 4 | 4 | 4 | 4 | 4 |
| `footer .grid ul` | 4 | 4 | 4 | 4 | 4 | 4 |
| `footer .grid li` | 21 | 21 | 21 | 21 | 21 | 21 |
| `footer .grid li a` | 21 | 21 | 21 | 21 | 21 | 21 |
| `footer .grid p` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer .grid ~ div a` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer .grid > div:has(li a) li a` | 21 | 21 | 21 | 21 | 21 | 21 |
| `footer .grid > div:has(li a) > span.font-mono` | 4 | 4 | 4 | 4 | 4 | 4 |
| `footer .grid ~ div` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer .grid ~ div > a` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer .grid ~ div > span` | 1 | 1 | 1 | 1 | 1 | 1 |
| `footer .grid + div` | 1 | 1 | 1 | 1 | 1 | 1 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
footer:has(.rfF__word) { padding-top: 72px; padding-bottom: 48px; }
footer .rfF__mark { display: block; width: 48px; height: 48px; }
footer .rfF__word { display: block; width: 100%; height: auto; }
footer .grid img[src="/logo-dark.svg"] { display: none; }
footer .grid img[src="/logo-dark.svg"] + p { margin-top: 0; }
footer .grid > div:first-child { grid-column: 1 / -1; }
footer .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 24px; }

footer .grid span.font-mono { font-size: 15px; line-height: 20px; font-weight: 600; color: var(--fg); margin-bottom: 20px; }
footer .grid ul { gap: 12px; }
footer .grid li { display: flex; }
footer .grid li a, footer .grid p { text-wrap: balance; }
footer .grid li a { position: relative; line-height: 20px; color: var(--fg-muted); transition: color var(--rf-dim-out, 0.7s cubic-bezier(0.4, 0, 0.2, 1)); }
footer .grid li a::after { content: ""; position: absolute; inset: -6px 0; }
footer .grid span.font-mono { transition: color var(--rf-dim-out, 0.7s cubic-bezier(0.4, 0, 0.2, 1)); }
footer .grid ~ div a { transition: color var(--rf-dim-out, 0.7s cubic-bezier(0.4, 0, 0.2, 1)); }
@media (hover: hover) {
  footer .grid > div:has(li a:hover) li a:not(:hover),
  footer .grid > div:has(li a:hover) > span.font-mono { color: color-mix(in srgb, var(--fg) 32%, transparent); transition: color var(--rf-dim-in, 0.45s cubic-bezier(0.4, 0, 0.2, 1)); }
  footer .grid li a:hover,
  footer .grid ~ div a:hover { color: var(--fg); text-decoration: none; transition: color var(--rf-dim-in, 0.45s cubic-bezier(0.4, 0, 0.2, 1)); }
}

footer .grid ~ div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px 24px; margin-top: 64px; padding-top: 0; border-top: 0; font-size: 13px; line-height: 20px; }
footer .grid ~ div > .rfF__word { grid-column: 1 / -1; margin-bottom: 24px; }
footer .grid ~ div > .rfF__mark { grid-column: 1 / -1; margin-bottom: 8px; }
footer .grid ~ div > a { order: 1; }
footer .grid ~ div > a .rfF__ext { display: block; width: 14px; height: 14px; flex: none; }
footer .grid ~ div > a:has(.rfF__ext) { gap: 6px; text-decoration: none; }
footer .grid ~ div > a:has(.rfF__ext) > span { display: none; }

@media (min-width: 1024px) {
  footer .grid { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 32px; }
  footer .grid > div:first-child { grid-column: auto; order: 1; }
  footer .grid ~ div { grid-template-columns: repeat(5, minmax(0, 1fr)); grid-template-rows: 1fr auto auto; gap: 4px 32px; margin-top: 96px; font-size: 12px; }
  footer .grid ~ div > .rfF__word { grid-column: 1 / 5; grid-row: 1 / 4; align-self: end; width: 92%; margin-bottom: 0; }
  footer .grid ~ div > .rfF__mark { grid-column: 5; grid-row: 1; align-self: end; width: clamp(48px, 4.5vw, 64px); height: auto; margin-bottom: 20px; }
  footer .grid ~ div > a { grid-column: 5; grid-row: 2; justify-self: start; order: 0; }
  footer .grid ~ div > span { grid-column: 5; grid-row: 3; }
}
```

## E22 · Метка «indexed»: белая с фиолетовым текстом вместо зелёной

Где: главная, «Three ways to move up», карточка «Get indexed» — строка «Your app» в выдаче «free vpn».  
Было: зелёный текст на светло-зелёном фоне (--accent-up на --accent-up-tint) поверх фиолетовой строки.  
Стало (владелец 16.12.2026: «нафига зелёный чип, пусть будет белый и фиолетовый текст»): фон белый (--bg-card), текст  
фиолетовый (--accent-violet). Размер и шрифт прежние.  
В исходнике: у этой метки в компоненте строки выдачи (badge) заменить два цвета. Метка одна на странице; зелёные  
стрелки роста позиций и переключатели не трогаем.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main .rounded-full[style*="--accent-up-tint"]` | 1 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .rounded-full[style*="--accent-up-tint"] { color: var(--accent-violet) !important; background: var(--bg-card) !important; }
```

## E23 · Скругления — сквирклом: кнопки, поля и форма, карточки, иконки приложений

Где: главная — все кнопки (шапка, первый экран, разделы, форма, подвал, плашка cookie), поля и плашка формы «Talk to a  
person», белые карточки и панели, обложки кейсов, верх и низ светлых разделов, иконки  
приложений в примерах.  
Было: углы — дуга окружности.  
Стало (владелец 16.12.2026: «все кнопки и скругления у форм делать сквирклом, как мы обычно делаем»): углы —  
сквиркл, как при сглаживании 100 % в Figma. На глаз радиусы те же: 12 у кнопок, полей и карточек, 24 у панелей, 28 у  
крупных плашек. Число в стиле больше в 1.83 раза: сквиркл с тем же числом выглядит острее дуги.  
Работает в Chrome и Edge с версии 139. Safari и Firefox corner-shape пока не знают: для них всё внутри @supports,  
углы остаются прежними дугами.  
Не трогали: круглые чипы и переключатели, корпус телефона, мелкие детали внутри примеров интерфейса.  
В исходнике: рядом с --radius-button, --radius-card, --radius-panel, --radius-sheet добавить corner-shape: squircle и  
под @supports поднять сами переменные до 22, 22, 44 и 51 px; углам со своим числом — то же умножение.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.rounded-button` | 21 | 6 | 14 | 6 | 12 | 14 |
| `.rounded-card` | 16 | 8 | 12 | 5 | 12 | 15 |
| `.demo-field` | 5 | 0 | 0 | 0 | 0 | 0 |
| `[style*="--radius-card"]` | 4 | 1 | 1 | 8 | 1 | 1 |
| `.rounded-panel` | 4 | 0 | 1 | 0 | 1 | 2 |
| `[style*="--radius-panel"]` | 10 | 0 | 5 | 14 | 0 | 0 |
| `[style*="--radius-sheet"]` | 3 | 0 | 0 | 0 | 0 | 0 |
| `.site-frame main > .ground-ink + :not(.ground-ink)` | 1 | 1 | 2 | 1 | 2 | 1 |
| `.site-frame main > :not(.ground-ink):has(+ .ground-ink)` | 2 | 1 | 3 | 2 | 3 | 2 |
| `main .tile-inner[style*="border-radius:18px"]` | 2 | 0 | 1 | 0 | 1 | 0 |
| `main .kg-panel` | 1 | 0 | 1 | 0 | 0 | 0 |
| `main .track-card` | 1 | 0 | 1 | 0 | 1 | 0 |
| `main .hero-screen` | 1 | 0 | 1 | 0 | 1 | 0 |
| `main .hero-screen-in` | 0 | 0 | 0 | 0 | 0 | 0 |
| `[style*="/mock/apps/"]` | 12 | 0 | 11 | 0 | 5 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
@supports (corner-shape: squircle) {
  .rounded-button,
  .rounded-card,
  .demo-field,
  [style*="--radius-card"] { border-radius: 22px !important; corner-shape: squircle; }
  .rfB__fill { corner-shape: squircle; }
  .rounded-panel,
  [style*="--radius-panel"] { border-radius: 44px !important; corner-shape: squircle; }
  [style*="--radius-sheet"] { border-radius: 51px !important; corner-shape: squircle; }
  .site-frame main > .ground-ink + :not(.ground-ink) { border-top-left-radius: 51px; border-top-right-radius: 51px; corner-shape: squircle; }
  .site-frame main > :not(.ground-ink):has(+ .ground-ink) { border-bottom-left-radius: 51px; border-bottom-right-radius: 51px; corner-shape: squircle; }
  main .tile-inner[style*="border-radius:18px"],
  main .kg-panel { border-radius: 33px !important; corner-shape: squircle; }
  main .track-card { border-radius: 26px !important; corner-shape: squircle; }
  main .hero-screen { border-radius: 40px; corner-shape: squircle; }
  main .hero-screen-in { border-radius: 26px; corner-shape: squircle; }
  @media (max-width: 900px) { main .hero-screen { border-radius: 26px; } main .hero-screen-in { border-radius: 20px; } }
  [style*="/mock/apps/"] { border-radius: 48% !important; corner-shape: squircle; }
}
```

## E24 · Первый экран: три факта под кнопками через точку, без галочек

Где: главная, первый экран, строка «Free keyword tracker · No credit card · iOS and Android» под кнопками.  
Было: три пункта с белыми галочками, между пунктами 24 px.  
Стало (владелец 16.12.2026: «галочки нафиг, просто через точку в центре»): галочек нет, между пунктами точка «·» тем же  
цветом, что текст, по 10 px с каждой стороны; строка по центру. На телефоне кегль 13 и по 6 px у точки — три факта  
встают в одну строку.  
В исходнике: у списка убрать иконки lucide-check и gap-x-6, между пунктами поставить «·».

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main ul.justify-center > li:has(> svg.lucide-check)` | 3 | 0 | 0 | 0 | 0 | 0 |
| `main ul.justify-center > li > svg.lucide-check` | 3 | 0 | 0 | 0 | 0 | 0 |
| `main ul.justify-center:has(> li > svg.lucide-check)` | 1 | 0 | 0 | 0 | 0 | 0 |
| `main ul.justify-center > li:has(> svg.lucide-check):not(:last-child)` | 2 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main ul.justify-center > li:has(> svg.lucide-check) { gap: 0; }
main ul.justify-center > li > svg.lucide-check { display: none; }
main ul.justify-center:has(> li > svg.lucide-check) { column-gap: 0; }
main ul.justify-center > li:has(> svg.lucide-check):not(:last-child)::after { content: "·"; margin-inline: 10px; }
@media (max-width: 639px) {
  main ul.justify-center:has(> li > svg.lucide-check) { font-size: 13px !important; }
  main ul.justify-center > li:has(> svg.lucide-check):not(:last-child)::after { margin-inline: 6px; }
}
```

## E25 · Меню шапки: пункт под мышью яркий, остальные гаснут

Где: шапка на десктопе (от 1024 px), ряд «Services, Platforms, Solutions, Resources, Pricing, MCP, Book a demo».  
Было: при наведении цвет пунктов не менялся (белый 78 %, на светлой шапке — чернила той же плотности).  
Стало (владелец 16.12.2026: «в меню наверху тот же эффект от ховера, когда выделенный элемент остаётся яркий, а  
остальные гаснут»): тот же приём, что у вопросов (E17):  
• пункт под мышью — 100 % (--fg), остальные вместе со стрелками — 32 % того же цвета;  
• пока открыто выпадающее меню и мышь внутри него, яркой остаётся его кнопка;  
• мягко: гаснет и загорается за 0.45 с, возвращается за 0.7 с, кривая cubic-bezier(0.4, 0, 0.2, 1) — владелец: «нежнее  
делать выход из анимации и приход, когда наводим на отдельный элемент меню, также и в верхнем меню, а то дёргано».  
Пара кривых сайта крутая посередине, на смене яркости это щелчок; она остаётся у движения;  
• яркость меняет прозрачность пункта, а не цвет: цвет меняется только вместе с фоном шапки (E11), и одно другому не  
мешает. Работает на тёмной и светлой шапке;  
• зона наведения у каждого пункта — во всю высоту шапки и до середины промежутка: между пунктами ряд не мигает.  
Кнопки «Log in» и «Start for free» не участвуют. На телефоне (hover: none) ничего не гаснет.  
В исходнике: правило наведения у nav шапки, прозрачный слой зоны наведения у пунктов.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `body > header` | 1 | 1 | 1 | 1 | 1 | 1 |
| `body > header nav > a` | 6 | 6 | 6 | 6 | 6 | 6 |
| `body > header nav > div > button` | 4 | 4 | 4 | 4 | 4 | 4 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
{
  --rf-dim-in: 0.45s cubic-bezier(0.4, 0, 0.2, 1);
  --rf-dim-out: 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}
@media (hover: hover) {
  body > header { --rf-rest: 0.78; }
  body.header-light > header { --rf-rest: 0.72; }
  body > header nav > a, body > header nav > div > button {
    position: relative; color: var(--fg); opacity: var(--rf-rest);
    transition: color var(--rf-tone, 0.3s cubic-bezier(1, 0, 0.28, 1)), opacity var(--rf-dim-out);
  }
  body > header nav > a::after { content: ""; position: absolute; inset: -24px -13px; }
  body > header nav > div > button::after { content: ""; position: absolute; inset: 0 -13px; }
  body > header nav:has(> :hover) > a, body > header nav:has(> :hover) > div > button {
    opacity: 0.32; transition: color var(--rf-tone, 0.3s cubic-bezier(1, 0, 0.28, 1)), opacity var(--rf-dim-in);
  }
  body > header nav > a:hover, body > header nav > div:hover > button { opacity: 1 !important; }
}
```

## E26 · Текст под заголовками — на ступень спокойнее заголовка

Где: главная, весь текст под заголовками, на тёмных и на светлых разделах: описания разделов и первого экрана, подписи  
под крупными числами, тексты карточек, отзывов и кейсов, ответы в FAQ, четыре пункта и вводный текст у формы.  
Было: на тёмном белый 78 %, на светлом чернила 72 % — рядом с заголовком читается почти тем же цветом.  
Стало (владелец 16.12.2026: «давай весь текст от заголовков чуть отделим темнее цветом, чтоб не просто белый текст был,  
на белом фоне также чуть бледнее»): 60 % на обоих фонах. Это уже существующий второй тон --fg-muted, которым набраны  
подписи над заголовками и даты, нового цвета нет. Контраст: 7.2 : 1 на тёмном, от 4.8 : 1 на светлом.  
Не меняются: заголовки, кнопки, вопросы FAQ, названия стран, имена и цифры в отзывах, меню шапки.  
В исходнике: --fg-body получает значение --fg-muted (в :root, .tone-dark, .tone-dark .bg-bg-card и .ground-ink  
.bg-bg-card); шапке (body > header) оставить прежние 78 % и 72 %. Здесь ограничено главной.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main` | 1 | 1 | 1 | 1 | 1 | 1 |
| `main .tone-dark` | 5 | 2 | 3 | 2 | 3 | 2 |
| `main .bg-bg-card` | 35 | 28 | 4 | 0 | 3 | 3 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main,
main .tone-dark,
main .bg-bg-card { --fg-body: var(--fg-muted); }
```

## E27 · Интерфейс платформы в примерах: без второго края, все контролы одной высоты, один вид у подписей (каталог: double-edge)

Где: главная, экран платформы под первым экраном — все четыре слайда (Campaigns, Keywords, Top-10, Rating history);  
тени у переключателей — ещё и в примерах разделов «Keyword boosting» и «Every keyword, every day».  
Владелец 16.12.2026: «внутри интерфейса всё проверь, а то вижу тень и бордер сразу в элементе и в контролах, а тут  
кнопка старта крупнее, чем формы слева».  
Было → стало:  
• тень у выбранного сегмента (All, Incent, Day…) и у бегунка переключателя → нет: белое на сером и на зелёном видно и так;  
• волосяное кольцо у окна и у белых карточек, линия между меню и серым фоном, серое кольцо у своей иконки в Top-10 →  
нет: край уже даёт заливка, а чужие иконки приглушены до 40 %;  
• высота контролов 33, 35, 36, 38, 41, 44 и 45 px → 36 у всех: списки, кнопки, сегменты, поиск, даты. «Create a  
campaign» — 36 × 12.5 px / 600, как «Boost rating» и «Add keyword», радиус 10 вместо 12;  
• подписи 10, 10.5, 11, 11.5 и 12 px двух серых и чёрного цвета → 11 px, #68736E. «Status» встал в ряд с «Traffic» и  
«Installations»;  
• обводки контролов 8 % и 12 % → 12 %; линии таблиц 8 % и 12 % → 8 %;  
• радиусы карточек 12 и 18 → 12; углы карточек и контролов — сквиркл, как на всём сайте (E23);  
• до загрузки на месте экрана показывалась картинка campaigns.webp со старым видом → скрыта от 901 px, экран проявляется  
сразу новым. Уже 901 px сайт показывает только эту картинку: там она переснята с новым видом (E27-campaigns.webp, 2232 × 1240).  
Не менялись: тексты, цифры, порядок. Зелёный у полос, переключателей и линии «after campaign» остаётся — решение  
владельца 16.12.2026, на фиолетовый не менять.  
В исходнике: правки — в компонентах примера (значения записаны стилями в разметке); /mock/platform/campaigns.webp заменить на E27-campaigns.webp: её видят на телефоне.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main [style*="0px 1px 2px"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `main [style*="0 1px 2px"]` | 6 | 0 | 5 | 0 | 1 | 0 |
| `.hero-screen [style*="0px 0px 0px 0.5px"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="0px 0px 0px 2px"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen-in > div > div:first-child` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen > img.plat-shot` | 1 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="border-radius: 10px"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen .live-cta` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="padding: 2px; border-radius: 9px"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="padding: 2px; border-radius: 9px"] > span` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="border-radius: 10px"][style*="border: 1px solid rgba(16, 24, 21, 0.08)"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="border-bottom: 1px solid rgba(16, 24, 21, 0.12)"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen .tile-inner` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen :is([style*="font-size: 10px"], [style*="font-size: 10.5px"], [style*="font-size: 11px"], [style*="font-size: 11.5px"]):not([style*="line-height: 12px"])` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="border-top"][style*="font-size: 12px"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="gap: 8px"] > [style*="font-size: 12px; font-weight: 500; color: rgb(16, 24, 21)"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="gap: 8px"]:has(> [style*="font-size: 12px; font-weight: 500; color: rgb(16, 24, 21)"])` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="border-radius: 8px"]` | 0 | 0 | 0 | 0 | 0 | 0 |
| `.hero-screen [style*="border-radius: 12px"]` | 0 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main [style*="0px 1px 2px"],
main [style*="0 1px 2px"],
.hero-screen [style*="0px 0px 0px 0.5px"],
.hero-screen [style*="0px 0px 0px 2px"] { box-shadow: none !important; }
.hero-screen-in > div > div:first-child { border-right: 0 !important; }
@media (min-width: 901px) { .hero-screen > img.plat-shot { visibility: hidden; } }
@media (max-width: 900px) { .hero-screen > img.plat-shot { content: url("E27-campaigns.webp"); aspect-ratio: 2286 / 1240; object-fit: cover; object-position: top; } }   /* уже 901 px сайт показывает только картинку */

.hero-screen [style*="border-radius: 10px"],
.hero-screen .live-cta { height: 36px; padding-block: 0 !important; border-radius: 10px !important; font-size: 12.5px !important; }
.hero-screen .live-cta { padding-inline: 14px !important; font-weight: 600 !important; }
.hero-screen [style*="padding: 2px; border-radius: 9px"] { height: 36px; border-radius: 10px !important; }
.hero-screen [style*="padding: 2px; border-radius: 9px"] > span { display: inline-flex; align-items: center; padding-block: 0 !important; }
.hero-screen [style*="border-radius: 10px"][style*="border: 1px solid rgba(16, 24, 21, 0.08)"] { border-color: rgba(16, 24, 21, 0.12) !important; }
.hero-screen [style*="border-bottom: 1px solid rgba(16, 24, 21, 0.12)"] { border-bottom-color: rgba(16, 24, 21, 0.08) !important; }
.hero-screen .tile-inner { border-radius: 12px !important; }

.hero-screen :is([style*="font-size: 10px"], [style*="font-size: 10.5px"], [style*="font-size: 11px"], [style*="font-size: 11.5px"]):not([style*="line-height: 12px"]),
.hero-screen [style*="border-top"][style*="font-size: 12px"],
.hero-screen [style*="gap: 8px"] > [style*="font-size: 12px; font-weight: 500; color: rgb(16, 24, 21)"] { font-size: 11px !important; font-weight: 400 !important; color: rgb(104, 115, 110) !important; }
.hero-screen [style*="gap: 8px"]:has(> [style*="font-size: 12px; font-weight: 500; color: rgb(16, 24, 21)"]) { gap: 5px !important; }

@supports (corner-shape: squircle) {
  .hero-screen [style*="border-radius: 10px"],
  .hero-screen .live-cta,
  .hero-screen [style*="padding: 2px; border-radius: 9px"] { border-radius: 18px !important; corner-shape: squircle; }
  .hero-screen [style*="border-radius: 8px"] { border-radius: 15px !important; corner-shape: squircle; }
  .hero-screen [style*="border-radius: 12px"],
  .hero-screen .tile-inner { border-radius: 22px !important; corner-shape: squircle; }
}
```

## E28 · «Get indexed»: видно поле поиска, между строками выдачи бледные линии

Где: главная, «Three ways to move up», карточка «Get indexed» — поле «free vpn» и пять приложений под ним.  
Было: поле и строки — белые плашки (--bg-card) на белой карточке: ни поля, ни границ строк не видно.  
Стало (владелец 16.12.2026: «тут нужно, чтоб видна была форма поиска и сепараторы между выдачами, но очень бледные, почти  
незаметные»):  
• поле поиска — фон страницы (--bg), как у поля «Search keywords» в примере к шагам ниже;  
• между строками — линия 1 px, чернила 6 %, по ширине содержимого строки. Рядом с фиолетовой строкой «Your app» линий  
нет: край ей даёт своя заливка;  
• строка «Your app» на сайте то есть, то нет. Раньше она гасла на месте, и под ней оставалась дыра. Теперь она  
разворачивается сверху вниз и отодвигает нижнюю строку «Relay», а пропадая, сворачивается, и «Relay» подтягивается под  
«Tunnel» («когда пропадает, то нижний подтягивается с изингом, а когда появляется, то уезжает в момент появления, как бы  
раздвигает нижний»). 0.7 с, вперёд cubic-bezier(0.72, 0, 0, 1), назад cubic-bezier(1, 0, 0.28, 1); высота карточки не  
меняется. Пока «Your app» скрыта, между «Tunnel» и «Relay» стоит такая же бледная линия.  
В исходнике: фон поля — bg-bg вместо bg-bg-card; линия — отдельный элемент между соседними обычными строками,  
посередине промежутка 8 px; у обёртки «Your app» вместо translateY — clip-path, у строки под ней — translateY на высоту  
строки с промежутком (62 px).

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main .grid.gap-2 > .rounded-full.bg-bg-card` | 1 | 0 | 0 | 0 | 0 | 0 |
| `main .grid.gap-2:has(> .rounded-full.bg-bg-card) > .rounded-card` | 4 | 0 | 0 | 0 | 0 | 0 |
| `main .grid.gap-2:has(> .rounded-full.bg-bg-card) > .rounded-card + .rounded-card` | 2 | 0 | 0 | 0 | 0 | 0 |
| `main .grid.gap-2:has(> .rounded-full.bg-bg-card) > .rounded-card + div:not(.rounded-card)` | 1 | 0 | 0 | 0 | 0 | 0 |
| `main .grid.gap-2 > .rounded-card + div:not(.rounded-card) + .rounded-card` | 1 | 0 | 0 | 0 | 0 | 0 |
| `main .grid.gap-2 > .rounded-card + div:not(.rounded-card):is([style*="opacity: 0"], [style*="opacity:0"])` | 0 | 0 | 0 | 0 | 0 | 0 |
| `main .grid.gap-2 > .rounded-card + div:not(.rounded-card):is([style*="opacity: 0"], [style*="opacity:0"]) + .rounded-card` | 0 | 0 | 0 | 0 | 0 | 0 |
| `main .grid.gap-2 > .rounded-card + div:not(.rounded-card)` | 1 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .grid.gap-2 > .rounded-full.bg-bg-card { background: var(--bg) !important; }
main .grid.gap-2:has(> .rounded-full.bg-bg-card) > .rounded-card { position: relative; }
main .grid.gap-2:has(> .rounded-full.bg-bg-card) > .rounded-card + .rounded-card::before {
  content: ""; position: absolute; left: 12px; right: 12px; top: -4.5px; height: 1px;
  background: color-mix(in srgb, var(--fg) 6%, transparent);
}

/* обёртка «Your app»: сайт ставит ей opacity 1 или 0 */
main .grid.gap-2:has(> .rounded-full.bg-bg-card) > .rounded-card + div:not(.rounded-card) {
  transform: none !important; clip-path: inset(0 0 0 0 round 12px);
  transition: clip-path 0.7s cubic-bezier(0.72, 0, 0, 1), opacity 0.7s cubic-bezier(0.72, 0, 0, 1) !important;
}
main .grid.gap-2 > .rounded-card + div:not(.rounded-card) + .rounded-card { transition: transform 0.7s cubic-bezier(0.72, 0, 0, 1); }
main .grid.gap-2 > .rounded-card + div:not(.rounded-card) + .rounded-card::before {
  content: ""; position: absolute; left: 12px; right: 12px; top: -4.5px; height: 1px;
  background: color-mix(in srgb, var(--fg) 6%, transparent); opacity: 0; transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
main .grid.gap-2 > .rounded-card + div:not(.rounded-card):is([style*="opacity: 0"], [style*="opacity:0"]) {
  clip-path: inset(0 0 100% 0 round 12px) !important; transition-timing-function: cubic-bezier(1, 0, 0.28, 1) !important;
}
main .grid.gap-2 > .rounded-card + div:not(.rounded-card):is([style*="opacity: 0"], [style*="opacity:0"]) + .rounded-card {
  transform: translateY(calc(-100% - 8px)); transition-timing-function: cubic-bezier(1, 0, 0.28, 1);
}
main .grid.gap-2 > .rounded-card + div:not(.rounded-card):is([style*="opacity: 0"], [style*="opacity:0"]) + .rounded-card::before {
  opacity: 1; transition-delay: 0.4s;
}
@media (prefers-reduced-motion: reduce) {
  main .grid.gap-2 > .rounded-card + div:not(.rounded-card),
  main .grid.gap-2 > .rounded-card + div:not(.rounded-card) + .rounded-card { transition: none !important; }
}
```

## E29 · «How a campaign runs»: плавный переход между шагами

Где: главная, «How a campaign runs» — три шага слева и пример справа. Шаги переключаются сами раз в 5 с и по нажатию.  
Было: жёлтый кружок гас у одного номера и загорался у другого, описание пропадало и появлялось целиком — список  
прыгал на высоту двух строк, пример справа подменялся мгновенно.  
Стало (владелец 16.12.2026: «тут сделать анимацию перехода какую-то плавную и наглядную, а не так, что прыгает всё»):  
• жёлтый круг один: у старого номера он схлопывается в точку (0.3 с, кривая «назад» cubic-bezier(1, 0, 0.28, 1)) и  
раскрывается из точки у нового (0.5 с, кривая «вперёд» cubic-bezier(0.72, 0, 0, 1)); у пройденного шага остаётся  
чёрный круг с галочкой (как и было на сайте). Владелец 19.12.2026: «жёлтая иконка не переезжает в другой раздел тупо,  
а схлопывается в точку и разворачивается из точки в другом разделе с изингом». Сначала круг ехал от номера к номеру;  
• пока пример играет, по краю жёлтого круга растёт чернильная обводка 1.6 px: от верхней точки по часовой стрелке, ровно  
за 5 с до смены шага; замкнулась — круг поехал дальше («когда проигрывает видео, нужна индикация в кружке в виде  
строука»). Шаг выбрали нажатием — автосмена останавливается, как и сейчас на сайте, и обводка  
гаснет (решение владельца 17.12.2026: остановку оставить);  
• чёрточки между кружками — 1.6 px, как контур кнопок, и почти незаметные: 6 % чернил, тот же тон, что у линий в выдаче  
(E28). Было: 1 px, 16 %, а после пройденного шага чёрные («толщиной как бордер у кнопок, но сами бледно-серые»);  
• описание старого шага складывается, нового — раскрывается, в том же движении: список не прыгает;  
• пример справа не двигается: старый гаснет, новый проявляется на том же месте, 0.2 с и 0.45 с, cubic-bezier(0.4, 0, 0.2, 1);  
• блок справа — по высоте содержимого («нафига такой высокий блок, если все три меньше, и тут дыры; и сделай, чтоб не  
прыгали графики при переключении»). Было: 460 px при содержимом 261, 281 и 293, каждое стояло по центру, и заголовок  
примера на каждом шаге был на новом месте. Стало: у всех трёх одна высота (293, по самому высокому — графику), отступ  
от края 32 со всех сторон, заголовок и низ примера на одном месте; у ключевых слов поле,  
слова и «Installs per day» стоят через равные промежутки, у позиций строки чуть выше;  
• описание — 0.7 с, кривая cubic-bezier(0.72, 0, 0, 1).  
При prefers-reduced-motion переход мгновенный, автосмены нет (как и было).  
В исходнике (CampaignStepper): круг — один элемент в списке шагов; при смене шага scale 1 → 0 на старом месте, затем  
translateY = верх активного номера в конечной раскладке и scale 0 → 1;  
описание — строка сетки 0fr → 1fr вместо hidden; у примера — выход и вход с ключом шага; обводка — svg-круг в жёлтом круге с  
ключом шага, stroke-dashoffset 1 → 0 линейно за те же 5000 мс, что setInterval, и только пока он идёт (блок виден, шаг не  
выбирали). Образец — E29-step-transition.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `#campaign-step-panel` | 1 | 0 | 1 | 0 | 1 | 0 |
| `#campaign-step-panel .tile-inner` | 0 | 0 | 0 | 0 | 0 | 0 |
| `#campaign-step-panel .tile-inner > .relative:has(> .flex-wrap)` | 0 | 0 | 0 | 0 | 0 | 0 |
| `#campaign-step-panel .tile-inner .flex-wrap` | 0 | 0 | 0 | 0 | 0 | 0 |
| `#campaign-step-panel .tile-inner > .relative:has(> .flex-wrap) > div` | 0 | 0 | 0 | 0 | 0 | 0 |
| `#campaign-step-panel .tile-inner > .grid` | 0 | 0 | 0 | 0 | 0 | 0 |
| `main [aria-label="Campaign steps"]` | 1 | 0 | 1 | 0 | 1 | 0 |
| `main #campaign-step-panel` | 1 | 0 | 1 | 0 | 1 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
[aria-label="Campaign steps"].rfS { position: relative; --rfs: 0.7s cubic-bezier(0.72, 0, 0, 1); }
.rfS__d { position: absolute; left: 0; top: 0; width: 32px; height: 32px; border-radius: 999px; background: var(--accent); z-index: 1;
  pointer-events: none; }
.rfS.rfS--still .rfS__d { transition: none !important; }
.rfS [role="tab"] { grid-template: 32px / 32px; font-size: 0 !important; transition: background-color 0.2s ease, box-shadow 0.2s ease !important; }
/* кольцо (или чёрный круг) нового шага остаётся на месте, пока жёлтый круг его не накроет */
.rfS [role="tab"][aria-selected="true"] { background: transparent !important; box-shadow: none !important; transition-delay: 0.45s !important; }
.rfS [role="tab"]::after { content: attr(data-n); font-size: var(--rfSz, 15px); grid-area: 1 / 1; position: relative; z-index: 2; color: var(--fg); transition: opacity 0.2s ease; }
.rfS [role="tab"].stepper-done::after { opacity: 0; }
.rfS [role="tab"] > svg { grid-area: 1 / 1; position: relative; z-index: 2; color: var(--color-white-000); animation: rfS-ok 0.45s 0.2s cubic-bezier(0.72, 0, 0, 1) both; }
@keyframes rfS-ok { from { opacity: 0; transform: scale(0.4); } }
.rfS__r { position: absolute; inset: 0; width: 32px; height: 32px; transform: rotate(-90deg); fill: none; stroke: var(--fg); stroke-width: 1.6; opacity: 0; }
.rfS [role="tab"] + span { width: 1.6px; background: color-mix(in srgb, var(--fg) 6%, transparent) !important; }
.rfS button[aria-hidden] { display: grid; grid-template-rows: auto 0fr; align-content: start; transition: grid-template-rows var(--rfs), opacity 0.5s cubic-bezier(0.72, 0, 0, 1) !important; }
.rfS [role="presentation"]:has([aria-selected="true"]) > button[aria-hidden] { grid-template-rows: auto 1fr; }
.rfS button[aria-hidden] > p { display: block !important; min-height: 0; margin: 0 !important; overflow: hidden; transition: opacity 0.45s cubic-bezier(0.72, 0, 0, 1) 0.12s; }
.rfS button[aria-hidden] > p::before { content: ""; display: block; height: 8px; }
.rfS button[aria-hidden] > p[hidden] { opacity: 0; transition: opacity 0.3s cubic-bezier(0.72, 0, 0, 1); }
.rfS__g { position: absolute; inset: 0; z-index: 1; display: flex; flex-direction: column; justify-content: center; pointer-events: none; }
.rfS__g *, .rfS__g *::before, .rfS__g *::after { animation-duration: 0.001s !important; animation-delay: 0s !important; transition: none !important; }
/* блок справа: одна высота на все три примера */
#campaign-step-panel { height: auto !important; min-height: 0; padding: 12px; }
#campaign-step-panel .tile-inner { display: flex; flex-direction: column; min-height: 293px; }
#campaign-step-panel .tile-inner > .relative:has(> .flex-wrap) { flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
#campaign-step-panel .tile-inner .flex-wrap { max-width: 540px; }   /* шесть слов всегда в две строки */
#campaign-step-panel .tile-inner > .relative:has(> .flex-wrap) > div { margin: 0; }
#campaign-step-panel .tile-inner > .grid { flex: 1; }
@media (max-width: 639px) { #campaign-step-panel .tile-inner { min-height: 285px; } }   /* отступы карточки там 16, а не 20 */
@media (prefers-reduced-motion: reduce) {
  .rfS, .rfS *, .rfS *::after { transition: none !important; animation: none !important; }
}
```

## E30 · Страны: плашка под мышью растёт и раздвигает соседей

Где: главная, список стран — 28 плашек с флагами и «and 122 more».  
Было: плашки на мышь не отвечали.  
Стало (владелец 16.12.2026: «тут просто какой-то интерактив от мышки хочется, чтоб по ховеру увеличивался и немного  
раздвигал всё остальное»; затем «ещё сильнее увеличивать, но плавнее выход и заход, а то дёргано выходит»):  
• плашка под мышью увеличивается до 1.45 (широкая — чуть меньше: прибавка не больше 64 px), без тени и смены цвета;  
• отходят только соседи: слева, справа и те, что прямо над ней и под ней. Сосед двигает следующего, только если  
промежуток между ними сжался до 5 px (в покое 10), поэтому толчок затухает через 3–5 плашек, остальные ряды стоят  
(«отодвигаются только те, которые рядом, а они уже двигают остальные, если нужно, а не все ряды разом»);  
• в промежутке между плашками держится ближайшая, ничего не мигает;  
• движение — не переход с заданным временем, а плавная погоня за целью: скорость не обрывается, когда мышь перешла на  
соседнюю плашку или ушла на полпути. Туда около 0.3 с, обратно около 0.8 с, без перелёта и отскока (владелец  
19.12.2026: «энергичнее увеличение делать, а то вяло» — было 0.6 с);  
• флаг и подпись не дрожат («флаги как-то потряхивает при сайзе»): пока плашка движется, растягивается готовый слой, а  
чёткость возвращается, когда она остановилась;  
• уменьшаясь, плашка остаётся поверх соседей, пока не вернётся к своему размеру. Список места не меняет: сдвиг рисуется  
поверх раскладки.  
На телефоне (hover: none) и при prefers-reduced-motion выключено.  
В исходнике: обработчик мыши на списке, сдвиг и размер — transform у плашек, считаются по кадрам  
(requestAnimationFrame); will-change: transform только у плашки в движении, в покое — opacity. Образец —  
E30-country-chips.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main li.country-chip` | 28 | 28 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.rfF > li { position: relative; will-change: opacity; transition: none !important; }
.rfF { cursor: default; }
```

## E31 · Кейсы: понятное время чтения и кнопка по центру

Где: главная, «Published campaign results» — три карточки и кнопка под ними.  
Было: «4 min», «3 min», «3 min» справа от категории — неясно, что это; «All case studies» стояла у левого края.  
Стало (владелец 16.12.2026: «непонятно, что это время на чтение, посмотри, как подписать»; «это по центру блока всего»):  
• «4 min read», «3 min read», «3 min read» — принятая подпись времени чтения, без иконки;  
• кнопка «All case studies» — по центру всего блока.  
В исходнике: в карточке кейса текст «{n} min» → «{n} min read»; у обёртки кнопки — flex и justify-center.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main p.font-mono > span.ml-auto` | 3 | 0 | 0 | 7 | 0 | 0 |
| `main div:has(> a.btn[href="/case-studies"])` | 2 | 0 | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main p.font-mono > span.ml-auto::after { content: " read"; }
main div:has(> a.btn[href="/case-studies"]) { display: flex; justify-content: center; }
```

## E32 · «Get indexed» и «App ratings»: примеры в рамках, как у карточки «Keyword boosting» над ними

Где: главная, «Three ways to move up», две нижние карточки.  
Было: список приложений и рейтинг лежали прямо на белой карточке, над заголовком и кнопками, без своего края.  
Стало (владелец 16.12.2026: «тут тоже в бордеры завернуть блоки, как выше, чтоб не сливалось с кнопками под ними»):  
• у обоих примеров рамка 1 px, тот же тон, что у примера «Keyword boosting» (rgb(16 24 21 / 0.08)), угол 18 (сквиркл 33),  
без тени и заливки; внутри отступ 16;  
• рамки в ряду одной высоты, заголовки и кнопки под ними — на одной линии: описание держит место под две строки;  
• у рейтинга полосы распределены по высоте рамки, линия над оценкой — 8 %, в тон рамки.  
Тексты не менялись. На телефоне карточки идут одна под другой, отступ внутри рамки 12.  
В исходнике: обёртке примера (div.relative.mb-10) — рамка, скругление и отступ; flex-1 на десктопе.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main .services-bento .tile-light.lg\:col-span-6 > .mb-10` | 2 | 0 | 0 | 0 | 0 | 0 |
| `main .services-bento .tile-light.lg\:col-span-6 > .mb-10:has(.h-11)` | 1 | 0 | 0 | 0 | 0 | 0 |
| `main .services-bento .tile-light.lg\:col-span-6 > .mb-10 > div` | 2 | 0 | 0 | 0 | 0 | 0 |
| `main .services-bento .tile-light.lg\:col-span-6 > .mb-10:has(.h-11) > div > .grid` | 1 | 0 | 0 | 0 | 0 | 0 |
| `main .services-bento .tile-light.lg\:col-span-6 > .mb-10 .border-t` | 1 | 0 | 0 | 0 | 0 | 0 |
| `main .services-bento .tile-light.lg\:col-span-6 > .mb-10 + div > p` | 2 | 0 | 0 | 0 | 0 | 0 |
| `main .services-bento .tile-light.lg\:col-span-6 > .mb-10 .border-t > .mt-3` | 1 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main .services-bento .tile-light.lg\:col-span-6 > .mb-10 {
  display: flex; flex-direction: column; border: 1px solid rgb(16 24 21 / 0.08); border-radius: 18px; padding: 12px 12px 4px; margin-bottom: 32px;
}
main .services-bento .tile-light.lg\:col-span-6 > .mb-10:has(.h-11) { padding: 0; }
main .services-bento .tile-light.lg\:col-span-6 > .mb-10 > div { flex: 1; }
main .services-bento .tile-light.lg\:col-span-6 > .mb-10:has(.h-11) > div > .grid { background: transparent; }  /* белые углы примера не закрывают рамку */
main .services-bento .tile-light.lg\:col-span-6 > .mb-10 .border-t { border-color: rgb(16 24 21 / 0.08); }
@supports (corner-shape: squircle) {
  main .services-bento .tile-light.lg\:col-span-6 > .mb-10 { border-radius: 33px; corner-shape: squircle; }
}
@media (min-width: 1024px) {
  main .services-bento .tile-light.lg\:col-span-6 > .mb-10 { flex: 1; padding: 16px 16px 8px; }
  main .services-bento .tile-light.lg\:col-span-6 > .mb-10 + div > p { min-height: 2lh; }
  main .services-bento .tile-light.lg\:col-span-6 > .mb-10:has(.h-11) > div > .grid { height: 100%; padding: 20px; grid-template-rows: auto 1fr; gap: 16px; }
  main .services-bento .tile-light.lg\:col-span-6 > .mb-10 .border-t { display: flex; flex-direction: column; padding-top: 20px; }
  main .services-bento .tile-light.lg\:col-span-6 > .mb-10 .border-t > .mt-3 { flex: 1; align-content: space-between; margin-top: 24px; }
}
```

## E33 · Отзывы: соседние столбцы едут навстречу

Где: главная, «Real apps, real campaigns, real numbers» — три столбца карточек с отзывами.  
Было: все три столбца едут вверх, за 44–58 с на круг — почти с одной скоростью, движение читается как общая прокрутка.  
Стало (владелец 16.12.2026: «а тут разве не в разные стороны пускаю столбцы?»): средний столбец едет вниз, крайние —  
вверх. Скорость, маска сверху и снизу и остановка при наведении прежние. На планшете два столбца едут навстречу, на  
телефоне столбец один и едет вверх.  
В исходнике: второму столбцу .wall-run — animation-direction: reverse.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.wall-mask div:nth-child(2) > .wall-run` | 1 | 0 | 1 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.wall-mask div:nth-child(2) > .wall-run { animation-direction: reverse; }
```

## E37 · Полоса акции сверху: при наведении растёт вниз, красится в фиолетовый, «Claim it» становится кнопкой

Владелец 18.12.2026, по снимку полосы «30% back on your first deposit · Claim it →»: «этот блок нужно сделать прикольнее,  
по ховеру он может чуть разъезжаться вниз, но при этом только сдвигая немного меню вниз, плашку красить анимационно в  
фиолетовый и стрелку с кнопкой анимировать лучше».  
Где: главная, жёлтая полоса акции над шапкой.  
Было: при наведении только подчёркивание «Claim it».  
Стало, при наведении на ссылку полосы:  
• полоса вырастает вниз с 40 до 60 px, текст остаётся по её центру (владелец 20.12.2026: «баннер ещё чуть больше  
раздвигать, а то как баг кажется» — при 10 px рост читался как дёрганье вёрстки, а не как движение);  
• шапка с меню сдвигается вниз на те же 20 px поверх первого экрана, страница под ней не двигается;  
• фиолетовый (--accent-violet, #8C54E5) заливает полосу из точки, где курсор вошёл, в обе стороны за 0.7 с: вошли  
посередине — расходится в стороны, с края — идёт через всю полосу; текст под ним становится белым (владелец 19.12.2026:  
«перекрас делать в точке, где курсор: если это центр, то в разные стороны разъезжается»);  
• за «Claim it» вырастает жёлтая кнопка (--accent) с чернильной надписью — жёлтый остаётся в полосе только в кнопке;  
• буквы «Claim it» по очереди уезжают вверх, снизу поднимаются такие же (шаг 0.02 с);  
• стрелка уезжает вправо, слева въезжает такая же.  
• текст и кнопка чуть расходятся: текст на 8 px влево, кнопка на 8 px вправо.  
Уход курсора: полоса и шапка возвращаются, фиолетовый стягивается в точку, где курсор вышел. Простое гашение не  
годится: фиолетовый поверх жёлтого на полпути даёт грязно-бежевый. Кнопка возвращается к «Claim it →» сразу, а не когда  
фиолетовый ушёл: жёлтая подложка сжимается в центр за 0.3 с без гашения, надпись становится белой, буквы и стрелка  
возвращаются за 0.3 с (владелец: «кнопка чтоб возвращалась раньше в состояние текст со стрелкой, а не когда форма  
пропадает»).  
Кнопка закрытия полосы эффект не запускает. Только на устройствах с мышью; при «уменьшить движение» — как было.  
Кривые — пара владельца: вперёд cubic-bezier(0.72, 0, 0, 1), назад cubic-bezier(1, 0, 0.28, 1).  
В исходнике: компонент полосы акции — слой заливки под ссылкой, его фиолетовая копия с белым текстом (aria-hidden),  
«Claim it» по буквам и стрелка дважды; шапке — translate при наведении на ссылку полосы. Образец разметки —  
E37-offer-strip.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `body > .top-banner > a` | 1 | 1 | 1 | 1 | 1 | 1 |
| `body > .top-banner + header` | 1 | 1 | 1 | 1 | 1 | 1 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
/* без мыши и при «уменьшить движение» — полоса как была: копии и подложка кнопки скрыты */
.rfP__v, .rfP__pill, .rfP__ch > span + span, .rfP__ar > svg + svg { display: none; }
.rfP__ch { display: inline; }
.rfP__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .rfP__v { display: block; }
  .rfP__pill, .rfP__ch > span + span, .rfP__ar > svg + svg { display: inline-block; }
  .rfP__ar > svg + svg { display: block; }
  .rfP {
    --rfP-in: cubic-bezier(0.72, 0, 0, 1);
    --rfP-out: cubic-bezier(1, 0, 0.28, 1);
    --rfP-grow: 20px;   /* = сдвиг шапки ниже */
    background: transparent !important;
  }
  /* слой заливки: растёт вниз, не трогая поток страницы */
  .rfP__plate { position: absolute; left: 0; right: 0; top: 0; height: 40px; background: var(--accent); z-index: -1;
    transition: height 0.45s var(--rfP-out); }
  .rfP { isolation: isolate; }
  .rfP > a { position: relative; }
  .rfP__row { transition: transform 0.45s var(--rfP-out); }
  .rfP > button { transition: transform 0.45s var(--rfP-out), opacity 0.15s !important; }

  /* фиолетовая копия: раскрывается из точки входа курсора, стягивается в точку выхода; края заливки ведёт
     E37-offer-strip.js от того места, где они сейчас, поэтому быстрый заход и уход не дают скачка */
  .rfP__v { position: absolute; left: 0; right: 0; top: 0; height: 40px; overflow: hidden; pointer-events: none;
    background: var(--accent-violet); color: #fff; clip-path: inset(0 100% 0 0);
    transition: height 0.45s var(--rfP-out); }
  /* текст и кнопка сходятся обратно, когда подложка кнопки уже сжалась: иначе она наезжает на текст */
  .rfP__row > span:first-child, .rfP__cta { transition: transform 0.45s var(--rfP-out) 0.12s; }

  /* «Claim it»: кнопка, буквы, стрелка */
  .rfP__cta { position: relative; display: inline-flex; align-items: center; gap: 4px; text-decoration: none !important; }
  .rfP__pill { position: absolute; inset: -6px -12px; border-radius: 13px; background: var(--accent); opacity: 0;
    transform: scale(0);
    /* на уходе подложка сжимается в центр и пропадает, когда её уже нет: гашение поверх фиолетового давало коричневый */
    transition: transform 0.3s var(--rfP-out), opacity 0s linear 0.3s; }
  .rfP__v .rfP__cta { transition: transform 0.45s var(--rfP-out) 0.12s, color 0.3s var(--rfP-out); }
  .rfP__lab, .rfP__ar { position: relative; display: inline-flex; }
  .rfP__ch { position: relative; display: inline-block; overflow: hidden; vertical-align: top; }
  .rfP__ch > span { display: inline-block; transition: transform 0.3s var(--rfP-out); transition-delay: calc(var(--i) * 0.012s); }
  .rfP__ch > span + span { position: absolute; left: 0; top: 0; transform: translateY(105%); }
  .rfP__ar { overflow: hidden; }
  .rfP__ar > svg { transition: transform 0.3s var(--rfP-out), opacity 0.3s var(--rfP-out); }
  .rfP__ar > svg + svg { position: absolute; left: 0; top: 0; transform: translateX(-120%); opacity: 0; }

  /* наведение на ссылку полосы */
  .rfP:has(> a:hover) .rfP__plate, .rfP:has(> a:hover) .rfP__v { height: calc(40px + var(--rfP-grow)); transition-timing-function: var(--rfP-in); transition-duration: 0.5s; }
  .rfP:has(> a:hover) .rfP__row, .rfP:has(> a:hover) > button { transform: translateY(calc(var(--rfP-grow) / 2)); transition-timing-function: var(--rfP-in); transition-duration: 0.5s; }
  .rfP:has(> a:hover) .rfP__row > span:first-child { transform: translateX(-8px); transition: transform 0.5s var(--rfP-in); }
  .rfP:has(> a:hover) .rfP__cta { transform: translateX(8px); transition: transform 0.5s var(--rfP-in); }
  .rfP:has(> a:hover) .rfP__pill { opacity: 1; transform: none; transition: transform 0.45s var(--rfP-in) 0.08s, opacity 0.3s var(--rfP-in) 0.08s; }
  .rfP:has(> a:hover) .rfP__v .rfP__cta { color: var(--fg-on-accent, #0b0b0c); transition: transform 0.5s var(--rfP-in), color 0.2s var(--rfP-in) 0.08s; }
  .rfP:has(> a:hover) .rfP__ch > span { transform: translateY(-105%); transition-timing-function: var(--rfP-in); transition-delay: calc(0.1s + var(--i) * 0.02s); }
  .rfP:has(> a:hover) .rfP__ch > span + span { transform: none; }
  .rfP:has(> a:hover) .rfP__ar > svg { transform: translateX(120%); opacity: 0; transition-timing-function: var(--rfP-in); transition-delay: 0.12s; }
  .rfP:has(> a:hover) .rfP__ar > svg + svg { transform: none; opacity: 1; transition-delay: 0.2s; }

  /* шапка сдвигается вниз на рост полосы и только она: первый экран остаётся на месте */
  /* переход шапки дописан к переходу тени из E11, а не заменяет его */
  htmlbody:has(> .rfP) > header {
    transition: box-shadow var(--rf-tone, 0.3s cubic-bezier(1, 0, 0.28, 1)), translate 0.45s cubic-bezier(1, 0, 0.28, 1) !important; }
  htmlbody:has(> .rfP > a:hover) > header { translate: 0 20px;
    transition: box-shadow var(--rf-tone, 0.3s cubic-bezier(1, 0, 0.28, 1)), translate 0.5s cubic-bezier(0.72, 0, 0, 1) !important; }
}
@supports (corner-shape: squircle) {
  .rfP__pill { corner-shape: squircle; }
}
```

## E38 · Таблица «Keyword / Installs» у телефона: на уровне «Your app», с тенью, шире поля внутри, без паузы

Владелец 18.12.2026, по снимку таблицы: «этот блок выше поставить и пространства больше по краям внутри и убери паузу,  
зачем она там?»; следом, по снимку правки: «ещё выше, там где блок Your app, и повесь размытую тень под плашку, чтоб не  
сливалось».  
Где: главная, блок «Most searches never scroll to your app», карточка с запросами и установками справа от телефона.  
Было: карточка свисает ниже телефона на 18 px; поля по бокам 12 px, по высоте 8 px; в шапке значок паузы — он ничего не  
делает, это не кнопка; под него в каждой строке пустая колонка 24 px.  
Стало:  
• карточка поднята к блоку «Your app» в телефоне и стоит по его середине: верх карточки на 88 px ниже верха телефона  
(на телефоне — на 53 px); «Your app» доезжает туда, когда список в телефоне поднимает его на первое место;  
• под карточкой та же тень, что у плашки меню (--rf-plate-shadow из E11: размытие 72 px, тон — фиолетовый с чернилами,  
26 %), чтобы белая карточка не сливалась с белым экраном телефона (E06 снимал с неё тень). Владелец про первую тень:  
«неровная, нужно сильнее размывать и тон как у плашки меню»;  
• поля по бокам 20 px, по высоте 10 px (на телефоне — 14 и 9);  
• паузы и пустой колонки нет, две колонки делят ширину поровну — полосы установок стали шире;  
• ширина карточки 264 px вместо 226, чтобы полосы не сузились от новых полей.  
• на телефоне полосы одной ширины, 92 px, и стоят в одну линию; было — по ширине текста, вразнобой.  
В исходнике: у карточки track-card убрать значок паузы и третью колонку сетки, поменять отступы строк и положение.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.store-demo .track-card:not(.toggle-card)` | 1 | 0 | 1 | 0 | 0 | 0 |
| `.store-demo .track-card:not(.toggle-card) > div` | 5 | 0 | 5 | 0 | 0 | 0 |
| `.store-demo .track-card:not(.toggle-card) > div > span:nth-child(3)` | 5 | 0 | 5 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.store-demo .track-card:not(.toggle-card) { top: 88px !important; bottom: auto !important; min-width: 264px !important;
  box-shadow: var(--rf-plate-shadow, 0 24px 72px -16px color-mix(in srgb, color-mix(in srgb, var(--color-violet-500) 60%, var(--color-ink-900)) 26%, transparent)) !important; }
.store-demo .track-card:not(.toggle-card) > div {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) !important; column-gap: 12px !important; padding: 10px 20px !important; }
.store-demo .track-card:not(.toggle-card) > div > span:nth-child(3) { display: none !important; }
@media (max-width: 640px) {
  .store-demo .track-card:not(.toggle-card) { top: 53px !important; bottom: auto !important; min-width: 0 !important; }
  .store-demo .track-card:not(.toggle-card) > div {
    grid-template-columns: minmax(0, 1fr) 92px !important; column-gap: 8px !important; padding: 9px 14px !important; }
}
```

## E39 · Хиро: фон «Поле» — штрихи оседают, светлые всё время идут вверх по колонкам и раздвигают поле (вариант фона 3)

Где: главная, первый экран, фон за заголовком; ниже, у экрана платформы, гаснет в фон страницы.  
Было: размытые фиолетовые шары (WebGL, canvas в .hero-field).  
Стало (владелец 18.12.2026, по доске набросков /research/: «последние две прикольные берём», «предпоследнюю берём как есть»;  
следом: «нет светящихся вверх», «без остановки, пусть постоянно выезжают, и по траектории полос пускать и искажать  
вместе так же, как курсор искажает полоски»):  
• сотни одинаковых тёмных штрихов медленно оседают — это выдача;  
• пять светлых штрихов всё время поднимаются в случайных колонках поля, ровно, и уходят за верх;  
• сменилось слово в заголовке — снизу с разгоном вылетает самый яркий, со шлейфом, и тоже уходит за верх;  
• каждый светлый штрих раздвигает поле вокруг себя так же, как курсор, и подсвечивает свою колонку под собой;  
• светлый блок — одна сплошная палка ровной толщины по оси своей колонки, свечение вокруг — мягкий эллипс короче палки,  
ниже тянется шлейф (владелец 19.12.2026: «свечение блока и сам блок делать в штриховых полосках, чтоб при искажении  
они не съезжали с их траектории», «странное свечение в виде песочных часов — слить в одну палку и свечение чуть  
размыть», «короче палки свечение сделать», «центр не утоньшать», «палки при искажении курсором мимо едут»):  
– палка и свечение сдвигаются курсором вместе с колонкой, а место, где палка раздвигает поле, едет вместе с палкой —  
палка не проезжает мимо своей «дыры» в поле;  
– своё раздвигание палку не искажает (иначе середина узкая, края раздуты — «песочные часы»); штрихов своей колонки на  
длине палки нет — там только палка;  
– соседние колонки у палки подсвечиваются фиолетовым, ниже — светлый шлейф по своей колонке;  
– палка гнёт окружающие штрихи сильнее (владелец 20.12.2026: «давай сильнее деформации от палок сделаем на остальные  
пунктиры вокруг»): сдвиг до 26 px на расстоянии 96 px от палки (было до 16 px вплотную), к палке и вдаль сходит на нет  
плавно; свою колонку поперёк не сдвигает;  
• толщина штрихов и палок держится в экранных пикселях: как бы ни гнули поле палки и курсор, штрих удлиняется, но не  
толстеет (иначе там, где сдвиги складываются, штрихи раздувались в капли);  
• у курсора сдвиг поля к центру сходит на нет плавно, на 46 px (было 26): при крутом спаде штрих под самым курсором  
раздувался в фиолетовую каплю;  
• под текстом заголовка гаснут и поле, и светлые штрихи — текст читается и в тот миг, когда штрих проходит под ним.  
Подъём штрихов — течение, а не переход: фоновые едут ровно, штрих под слово — с разгоном; гаснет мягкой  
cubic-bezier(0.4, 0, 0.2, 1).  
Вне экрана и в скрытой вкладке не рисует; при «уменьшить движение» — неподвижный кадр.  
Огонь E34, дым E36 и поле E39 — варианты одного места: на сайт идёт один (фокус E40 владелец снял 20.12.2026).  
В исходнике: компонент вместо шаров в .hero-field. Образец — E39-hero-field-strokes.js и движок research/ideas.js: из  
него нужны общая часть (HEAD, mount, hero) и набросок IDEAS.field, остальные наброски — для доски.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.hero-ink .hero-field` | 1 | 0 | 1 | 0 | 1 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.hero-field:not(.rfF-show) { display: none; }   /* шаров нет с первого кадра; без WebGL2 скрипт их возвращает */
.hero-ink > canvas.rfIdea { position: absolute !important; left: 0; top: 0; width: 100%; z-index: 1 !important; pointer-events: none; }
```

## E41 · Подвал: крупное название rankforge — еле видным серым контуром, изредка по букве проходит белый блик

Где: главная, подвал, крупное название внизу (его поставила E21).  
Было: название залито белым — самое яркое пятно подвала.  
Стало: название без заливки, тонким серым контуром — 1 px на любой ширине, белый 14 %. Изредка по контуру буквы  
быстро проходит блик — свет, а не штрих с краями:  
• середина блика толщиной 1.6 px, к концам он сужается до 0.75 px и гаснет до нуля; свет виден примерно на 180 px  
пути, вокруг лёгкое свечение 3 px; яркость в середине — белый 50 %; на мелкой петле (отверстия букв) блик короче —  
не больше 30 % её длины, чтобы не светилось всё кольцо;  
• блик обходит петлю буквы целиком с постоянной скоростью — 300, 360 или 420 px/с, у каждого из трёх бликов своя;  
появляется и гаснет за 0.6 с (cubic-bezier(0.72, 0, 0, 1) и cubic-bezier(1, 0, 0.28, 1));  
• обойдя петлю, ждёт 2–5 с и проходит по следующей петле справа — буква за буквой всё название, отверстия «a»,  
«o», «g», «e» тоже; на одной петле два блика не сходятся;  
• идут, только пока подвал на экране. При системной настройке «уменьшить движение» — только серый контур.  
Контур — обводка букв без внутренних швов: буквы логотипа сложены из перекрывающихся фигур, и обводка самого логотипа  
рисует линии внутри «f», «k» и других. Поэтому контур снят отдельно — footer/wordmark-outline.svg, 13 петель: 9 букв и  
4 отверстия.  
История: 19.12.2026 владелец снял бегущие свечения («убери эффекта, сделай просто серой»). 20.12.2026 попросил  
фиолетовые палочки, бегущие рывками. 21.12.2026 — белые палочки со свечением, плавно; в тот же день: «концы сузить у  
свечения, чтоб был как блик, а не палка с видимыми границами, и меньше акцента; скорость прохода выше, но не так  
часто, и дольше».  
В исходнике: вместо картинки названия — inline SVG с путями из footer/wordmark-outline.svg: один путь серым контуром  
(vector-effect: non-scaling-stroke); на каждый блик — две копии петли (0.75 и 1.6 px) под двумя круглыми масками с  
радиальным градиентом (радиус 90 px и 45 px, на мелкой петле — 15 % её длины и вдвое меньше) и общий фильтр свечения (feGaussianBlur + исходная линия). Маски едут  
по петле через getPointAtLength в requestAnimationFrame; логика — в E41-footer-wordmark-outline.js.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `footer .rfW` | 0 | 0 | 0 | 0 | 0 | 0 |
| `footer .rfW__base` | 0 | 0 | 0 | 0 | 0 | 0 |
| `footer .rfW__run` | 0 | 0 | 0 | 0 | 0 | 0 |
| `footer .rfW__glint` | 0 | 0 | 0 | 0 | 0 | 0 |
| `footer .grid ~ div` | 1 | 1 | 1 | 1 | 1 | 1 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
footer img.rfF__word { opacity: 0.14; }
footer img.rfF__word.rfW-src { display: none; }
footer .rfW { overflow: visible; }
footer .rfW__base { fill: none; stroke: color-mix(in srgb, var(--fg) 14%, transparent); stroke-width: 1px; stroke-linejoin: round; }
footer .rfW__run { fill: none; stroke: var(--fg); stroke-linejoin: round; }
footer .rfW__glint { opacity: 0; }
```

## E42 · «App ratings»: описание в две строки

Где: главная, блок услуг, вкладка «App ratings» — заголовок, описание и кнопки «Start a rating campaign» и «Learn more».  
Было: «Ratings from users who install your app, added to a campaign.» одной строкой во всю колонку (414 px из 512).  
Стало (владелец 19.12.2026: «в две строчки текст описание»): описание шириной не больше 19 кеглей (285 px), перенос  
встаёт после запятой — «Ratings from users who install your app, / added to a campaign.»: первая строка у заголовка  
длинная, вторая короче, смысловые части не рвутся. Текст прежний.  
В исходнике: у описания этой вкладки max-width: 19em и text-wrap: wrap.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `main div.relative:has(> div > a[href="/buy-app-ratings"]) > h3 + p` | 1 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
main div.relative:has(> div > a[href="/buy-app-ratings"]) > h3 + p { max-width: 19em; text-wrap: wrap; }
```

## E43 · Тени на остальных страницах — те же решения, что на главной (каталог: gray-shadow, double-edge)

Владелец 21.12.2026, на внутренних страницах копии: «был ховер же и тени размытые и дефолтно теней не было под  
карточками и блоками, откуда опять … серые»; «они не серые, они как в меню плавающем: цвет и разблюр».  
Почему появились: правки E06, E07, E11 и E38 в копии стоят только на главной, а /about, /pricing, /case-studies,  
/buy-keyword-installs и /get-indexed показывали прод как есть. В исходнике E06, E07 и E11 меняют стили компонентов и  
накрывают все страницы сами; эта правка показывает это в копии и добавляет то, чего на главной нет.  
Где: все страницы, кроме главной:  
• карточки и панели — tile-light, tile-fill, tile-accent, tile-inner, kg-panel, step-panel, calc-card (/pricing);  
кейсы на /case-studies (7), примеры кейсов на /buy-keyword-installs (12), три карточки цен на /buy-keyword-installs и  
/get-indexed, «Three things we hold to» на /about;  
• рамка скриншота в хиро (.hero-screen) на /buy-keyword-installs и /get-indexed;  
• плашки поверх макетов: hero-corner в хиро (на /get-indexed — белая плашка, на /buy-keyword-installs — телефон),  
toggle-card и таблица запросов у телефона (track-card);  
• баннер куки и выпадающее меню шапки.  
Было: у карточек серая тень (ink 4 % на 1/2 px и ink до 6 % ниже), у акцентных — ещё фиолетовое свечение; кольцо 0.5 px  
у tile-inner и calc-card; у рамки скриншота тень ink 85 % на 40/70 px; у плашек поверх макетов тень ink 35–50 %, у  
телефона в углу хиро — тень фильтром ink 45 % на 24/40 px; у  
баннера куки серая shadow-lg; при наведении на кейсы — та же серая тень, чуть плотнее.  
Стало, как на главной:  
• в покое у карточек и панелей теней и колец нет — плашку от фона отделяет её цвет (E06);  
• при наведении на карточку-ссылку (кейсы) — размытая тень 0 53px 79px в тоне сайта, 16 %, за 0.3 с, карточка не  
двигается; появление карточек по очереди при прокрутке остаётся как на проде (E06);  
• у рамки скриншота — только внутреннее кольцо (E07);  
• плашки поверх макетов, баннер куки и меню шапки — тень плавающей плашки --rf-plate-shadow: размытие 72 px, тон —  
фиолетовый с чернилами, 26 % (E11, E38); у телефона в углу хиро тень идёт по силуэту фильтром — тот же тон и  
плотность, размытие прежнее, 40 px.  
Не трогали: тени внутри интерфейса в телефоне — поле поиска, крестик, нижняя панель, ручки переключателей. Это часть  
интерфейса App Store: без тени белое поле на белом экране пропадает (проверено снимком).  
В исходнике: то же, что в E06, E07, E11; дополнительно у .tile-accent, .calc-card снять box-shadow; у .hero-corner и  
.toggle-card — токен тени плашки вместо своей; у .hero-corner с телефоном в filter: drop-shadow — цвет токена.

**Где встречается** (узлов в разметке, которую отдаёт сервер):

| селектор | главная | /about | /buy-keyword-installs | /case-studies | /get-indexed | /pricing |
|---|---|---|---|---|---|---|
| `.tile-light:not(.ground-ink *):not(.tone-dark *)` | 13 | 0 | 5 | 7 | 1 | 0 |
| `.tile-fill:not(.ground-ink *):not(.tone-dark *)` | 0 | 3 | 3 | 0 | 3 | 0 |
| `.tile-accent:not(.ground-ink *):not(.tone-dark *)` | 0 | 0 | 2 | 0 | 1 | 0 |
| `.tile-inner` | 5 | 0 | 1 | 7 | 1 | 0 |
| `.kg-panel` | 1 | 0 | 1 | 0 | 0 | 0 |
| `.calc-card` | 0 | 0 | 0 | 0 | 0 | 2 |
| `.hero-screen` | 1 | 0 | 1 | 0 | 1 | 0 |
| `.hero-corner:not(:has(.store-demo))` | 0 | 0 | 0 | 0 | 1 | 0 |
| `.track-card` | 1 | 0 | 1 | 0 | 1 | 0 |
| `[aria-label="Cookie notice"]` | 1 | 1 | 1 | 1 | 1 | 1 |
| `body > header .rounded-card.bg-bg-card` | 4 | 4 | 4 | 4 | 4 | 4 |
| `.hero-corner:has(.store-demo)` | 0 | 0 | 1 | 0 | 0 | 0 |
| `body > header` | 1 | 1 | 1 | 1 | 1 | 1 |
| `main :has(> .tile-link)` | 1 | 0 | 0 | 1 | 0 | 0 |
| `main .tile-link:not(.ground-ink *)` | 3 | 0 | 0 | 7 | 0 | 0 |
| `main .stagger > .tile-link:nth-child(2)` | 1 | 0 | 0 | 1 | 0 | 0 |
| `main .stagger > .tile-link:nth-child(3)` | 1 | 0 | 0 | 1 | 0 | 0 |
| `main .stagger > .tile-link:nth-child(4)` | 0 | 0 | 0 | 1 | 0 | 0 |
| `main .stagger > .tile-link:nth-child(5)` | 0 | 0 | 0 | 1 | 0 | 0 |
| `main .stagger > .tile-link:nth-child(6)` | 0 | 0 | 0 | 1 | 0 | 0 |
| `.tile-link h3 > a` | 3 | 0 | 0 | 0 | 0 | 0 |

**Что поменять** (так правка сделана в копии; в исходнике — то же значение в стилях компонента, без `!important`):

```css
.tile-light:not(.ground-ink *):not(.tone-dark *),
.tile-fill:not(.ground-ink *):not(.tone-dark *) {
  background: var(--color-white-000) !important;
  box-shadow: none !important;
}
.tile-accent:not(.ground-ink *):not(.tone-dark *),
.tile-inner,
.kg-panel,
.calc-card { box-shadow: none !important; }
.hero-screen {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--color-white-000) 11%, transparent) !important;
}
.hero-corner:not(:has(.store-demo)),
.track-card,
[aria-label="Cookie notice"],
body > header .rounded-card.bg-bg-card { box-shadow: var(--rf-plate-shadow) !important; }
[aria-label="Cookie notice"] { border-color: transparent !important; }
/* телефон в углу хиро — тень фильтром по силуэту, тот же тон, что у плашки */
.hero-corner:has(.store-demo) {
  filter: drop-shadow(0 24px 40px color-mix(in srgb, color-mix(in srgb, var(--color-violet-500) 60%, var(--color-ink-900)) 26%, transparent)) !important;
}
body > header { --shadow-overlay: var(--rf-plate-shadow); }

main :has(> .tile-link) { isolation: isolate; }
main .tile-link:not(.ground-ink *) {
  z-index: 0;
  transition: opacity 0.6s var(--rf-step, 0s), transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) var(--rf-step, 0s),
    box-shadow 0.3s ease, z-index 0s 0.3s !important;
}
main .stagger > .tile-link:nth-child(2) { --rf-step: 0.08s; }
main .stagger > .tile-link:nth-child(3) { --rf-step: 0.16s; }
main .stagger > .tile-link:nth-child(4) { --rf-step: 0.24s; }
main .stagger > .tile-link:nth-child(5) { --rf-step: 0.32s; }
main .stagger > .tile-link:nth-child(6) { --rf-step: 0.4s; }
main .tile-link:not(.ground-ink *):hover { transform: none !important; }
.tile-link h3 > a { text-decoration: none !important; }
@media (hover: hover) {
  main .tile-link:not(.ground-ink *):hover {
    box-shadow: 0 53px 79px 0 color-mix(in srgb,
      color-mix(in srgb, var(--color-violet-500) 30%, color-mix(in srgb, var(--color-ink-900) 60%, var(--color-white-000)))
      16%, transparent) !important;
    z-index: -1; transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  main .tile-link:not(.ground-ink *) { transition: none !important; }
}
```

## Замечено, но не правилось

- **Хиро / рамка скриншота платформы** (`.hero-screen`): кольцо 1 px из 11 % белого поверх градиента #1C1C1D → #101011
  на чернильном фоне #0B0B0C. По цвету оно почти совпадает с фоном, поэтому второго края не даёт. E07 сняла только
  тень у рамки, само кольцо оставлено.
- **Макеты интерфейса внутри блоков** (таблица ключевых слов, панель кампании): серые тени у переключателей (15 штук,
  1–2 px), заглавные буквы в шапках таблиц (Keyword / Position / Installs). Это изображение продукта, а не оформление
  сайта: их не трогали.
- **Полупрозрачные токены системы**: `--fg-muted` (60 % чернил), `--border` (16 %), `--border-strong` (32 %). E13
  убирает полупрозрачность только у кнопок. Тексты и линии на этих токенах остались как есть: например, названия
  неактивных шагов в «How a campaign runs» и линия между кружками.
