# LUMA ATELIER — Final polish & new pages

## 0. Кратко: что делает этот промпт

Дорабатывает существующий работающий магазин, не переписывая проект: устраняет полосы и проблемы отображения фото, убирает неработающий цвет Warm Grey из нового выбора, заменяет доступные слабые изображения, добавляет отдельные Journal и Collections (три цветовые коллекции с товарами), а также интерфейс профиля с демонстрационными входом/регистрацией и Google/Apple. Проверяет desktop/mobile, сохранение работающей корзины, lint/build. Не публикует сайт.

**Один проход Codex.** Все пункты ниже обязательны, кроме явно обозначенных ограничений ресурсов. Не запускать заново MASTER_PROMPT или FIX_MASTER_PROMPT_V5. Это дельта к уже выполненному V5; его результаты, тексты, фотографии и материалы сохранить. Этот документ имеет приоритет над прежними решениями (в частности Journal-toast, P2 Collections, Warm Grey и Account-инфодиалог). Бюджет ограничен: не пересказывать ТЗ, не делать большой рефакторинг, не добавлять зависимости, не переустанавливать node_modules. Работать в текущем проекте `C:\My project` (фактический корень с package.json), React/Vite/TS, HashRouter, существующие CSS, Lucide, локальные данные. UI только на английском. Без backend/auth/OAuth/оплаты. Не выполнять git push/deploy.

## 1. Ресурсы: установка и честный статус

Пользователь распаковывает `LUMA_FINAL_ASSETS.zip` в корень проекта, объединяя папки public и references (не заменяя папки целиком). Согласованные исходные 16 товарных фото и 18 материалов уже подключены в `public/images/refresh_v2/` и `public/images/refresh_v2/materials/`. Не переустанавливать весь комплект. Архив финальной дельты содержит:

| Путь от корня проекта | Назначение |
|---|---|
| `public/images/refresh_v2/ora-black.webp` | Новая отдельная AI-реконструкция Ora Table Lamp высокого разрешения; заменить старый файл с тем же именем. |
| `references/journal-final.png` | Утверждённый макет Journal, только визуальный ориентир. |
| `references/collections-final.png` | Утверждённый макет обзора трёх коллекций, только визуальный ориентир. |

Проверить фактическое наличие, WebP и корректность путей. Не вставлять целиком UI-макеты на сайт, не превращать их в фон, не извлекать из них миниатюры. Использовать существующий helper для `import.meta.env.BASE_URL`, без абсолютных URL `/images` на GitHub Pages. Не удалять hero или материалы. Новая лампа автоматически используется в Home, Shop, Product, Cart и Collections через прежний путь; не дублировать файлы. При необходимости обновить старые manifest/README согласно реальным размерам (проверить, не предполагать).

**Открытые проблемы фото:** `olive-plant.webp`, `riven-walnut.webp`, `horizon-beige.webp`, `toma-cream.webp`, `ceramic-vase.webp`, `decorative-book-set.webp` остаются прежними низкоразрешёнными кадрами. В финальном архиве их новых версий нет. Не генерировать и не скачивать самостоятельно, не подменять другой моделью и не увеличивать искусственно. Сохранить текущие пути: пользователь сможет впоследствии заменить каждый файл без изменения кода. До получения исходников показывать разумного размера (не растягивать сильнее необходимого, при возможности уменьшить область просмотра низкоразрешённого кадра без изменения общего дизайна). Не выдавать эти фото за high-res. Если файлы уже заменены пользователем на новые, использовать их и не откатывать. Точные размеры проверять по файлам. Новые фото — иллюстративные AI-реконструкции, не оригиналы работодателя.

## 2. Исправление галерей, цветов и материалов

- Скриншоты повторного QA: на Cove с интерьерным фото и Vale Olive видны бежевые полосы сверху/снизу из-за contain в квадратном контейнере; на Riven Walnut аналогично в Materials. Исправить системно, но не глобальным `img { object-fit: cover }`.
- Главная галерея Product: адаптивный media box, пропорции активного файла из данных/нативных dimensions, `width:100%; height:auto; display:block;` либо эквивалент. Отдельно обработать квадратные, широкие, вертикальные фото. Никаких полос от фиксированного квадрата, не обрезать предмет, не растягивать и не добавлять искусственные поля. Ограничить максимальный размер галереи разумными размерами доступного кадра; резервировать aspect-ratio до загрузки, использовать стабильные ширины колонок; допустима естественная смена высоты при разных пропорциях, без мерцания/скачка прокрутки. Не пытаться одновременно сохранить строго квадратный размер, отсутствие полей и полный прямоугольный кадр. Для слабых файлов допустима более компактная композиция, а не увеличенный квадрат с подложкой.
- Materials: отдельный контейнер с `aspect-ratio` 1:1 или 4:3 и `object-fit: cover`, поскольку кадры показывают фактуру, не целый предмет. Полностью заполнять карточку, radius ~8px, читаемая подпись и alt; не делать полупустых карточек. Сохранить материал по выбранному цвету, таблицу соответствия V5 не менять. Shipping без фото, Dimensions с размерами, Details индивидуальный текст.
- Миниатюры: `cover` в квадрате, тонкая оливковая рамка активного состояния, не синий заливочный фон; `user-select: none` только на image/thumbnail controls, `draggable={false}` на img, preserve keyboard focus-visible, aria-label/aria-current. Не отключать выделение текста по всему сайту. Если 1 фото, скрыть весь rail / carousel dots / стрелки и убрать зарезервированную колонку; если больше одного, сохранить переключение. На mobile не расширять viewport.
- Home/Shop/Cart: проверить пропорции всех изображений. Каталожные кадры одинакового визуального формата; использовать cover только если предмет полностью остаётся видимым, иначе подходящий контейнер с естественной пропорцией. Не обрезать ножки/края мебели. Для редакционных фото cover допустим. Сохранить radius, цвета, шрифты, hover и accessible focus. Не изменять размеры всего UI из-за фото.
- Cove: три доступных для нового выбора цвета Light Beige, Olive, Charcoal Grey. Старый Warm Grey (нет отдельного точного фото) скрыть из selectable swatches, не добавлять в Collections и не показывать длинные пояснения для обычных вариантов. Сохранить старый ID и ранее сохранённые позиции корзины с честной маркировкой, не мигрировать их в другой цвет автоматически. Если прямой URL просит legacy цвет — безопасный fallback на доступный вариант для новой карточки, не менять сохранённую корзину. Не переименовывать Charcoal Grey в Warm Grey. Vale Sand/Charcoal Grey/Olive и Riven Walnut/Natural Oak сохранить, фото и material samples переключаются по цвету, cart image соответствует colorId.
- Исправить `solid-looking wood frame` на `natural wood-toned frame` (не утверждать неподтверждённый состав). Для остальных товаров сохранить готовые английские тексты V5, убрать только неловкие формулировки. Не изобретать сертификаты или характеристики.

## 3. Journal — отдельная страница (обязательно)

Маршрут `/journal` и `/journal/:slug` (HashRouter), не toast, не всплывающее уведомление вместо страницы. Пункт Header и mobile menu ведут на страницу, активное состояние работает и внутри статьи. Визуальный ориентир `references/journal-final.png` — повторить структуру, а не рисовать изображение страницы. Использовать существующий Header и design tokens. Фон/типографика/цвет кнопок те же, что у сайта, editorial serif H1/H2, sans body, тонкие линии, аккуратный olive hover.

Desktop: центрированный intro, eyebrow `THE JOURNAL`, H1 `Stories on furniture, materials and thoughtful living.` (последняя часть italic), subtitle `Inspiration, ideas and practical tips for a more considered home.`; три равные карточки, gap ~24–32px, фото 4:3, radius 8–12px, без тяжёлых теней. Под фото category caps, H2, короткий текст, ссылка `Read more →`. Mobile: одна колонка, tablet две; padding 16–20px, типографика в рамках существующей системы, без горизонтального скролла. Вся карточка кликабельна семантически одной ссылкой либо фото+заголовок+CTA без вложенных интерактивных элементов.

**Данные статей:** один локальный typed array, использовать повторяемую карточку и один шаблон article detail. Источники изображений — реальные существующие ресурсы, не вырезки макета: `public/images/refresh_v2/materials/cove-fabric-light-beige.webp` для Materials; существующий hero-secondary из проекта для Living (выяснить путь из текущей Home, fallback `olive-plant.webp`); `cove-angle-light-beige.webp` для Care. Использовать существующий base helper. Это временные релевантные редакционные иллюстрации из проекта, не обещать точное совпадение отдельных фотографий с мокапом. Не добавлять новые зависимости/сетевые запросы.

### 3.1. Три готовые статьи (использовать тексты)

**MATERIALS — A Guide to Natural Materials** · `natural-materials`
Excerpt: `From wood to textured textiles, explore the materials that bring warmth and character to everyday spaces.`
Body:
`The materials around us shape how a room feels. Wood brings visual warmth through its grain, while woven fabrics add softness and a sense of comfort. A considered interior pairs these textures rather than relying on a single finish.`
`Start with one dominant wood tone and a neutral upholstery palette. A ceramic object or a brushed metal accent can introduce contrast without overwhelming the room. Small variations in texture make a restrained palette feel layered and lived in.`
`Choose finishes that suit the way you use a space. For this demonstration catalogue, material imagery is illustrative; actual care and composition should always be checked against the manufacturer's guidance.`

**LIVING — Creating a Calmer Home** · `calmer-home`
Excerpt: `Simple design choices and mindful details that bring ease, balance and comfort to everyday life.`
Body:
`A calm home begins with room to move, rest and enjoy the objects that matter. Leave breathing space around your furniture, keep frequently used surfaces clear and give each piece a purpose.`
`Build a palette around two or three compatible tones. Warm beige softens a space, olive introduces an earthy accent and charcoal adds depth. Use natural-looking textures and gentle lighting to connect the different elements.`
`A favourite chair, a low table and a softly lit corner can create a meaningful place to unwind. Thoughtful living is less about filling a room and more about making it feel comfortable for the people who use it.`

**CARE — How to Care for Your Furniture** · `furniture-care`
Excerpt: `Practical habits to help keep your furniture looking beautiful for longer.`
Body:
`Regular gentle care can make a difference. Dust finished surfaces with a soft cloth, use coasters on tables and blot accidental spills promptly rather than rubbing them.`
`Keep upholstered pieces away from prolonged direct sunlight where possible. Vacuum gently with a suitable attachment and follow the care instructions for the specific fabric before using cleaning products.`
`Avoid harsh abrasives on wood, metal and ceramic finishes. If a mark persists, check the relevant manufacturer's care guidance before attempting a stronger treatment. These are general tips, not product-specific guarantees.`

Article detail: breadcrumb Journal / title, Back to Journal, category, H1, image and readable text max-width ~720px, optional CTA `Explore the shop` → `/shop`. Unknown slug → friendly not-found + back. Direct link/reload/Back work. No dead Read more, no separate hand-coded layouts per article. No fake author/date/reviews.

## 4. Collections — цветовые подборки (обязательно, не P2)

Routes `/collections` и `/collections/:slug`; Shop остаётся самостоятельным полным каталогом. Header/mobile menu Collections ведёт строго на overview. Визуальный ориентир `references/collections-final.png`: intro `OUR COLLECTIONS`, H1 `Curated by color.` (color italic), subtitle `Three timeless palettes, each with a distinct mood and character.` Три карточки с большими фото, заголовком и описанием, `Explore collection →`. Desktop три колонки, tablet 2, mobile 1. Фото ~4:3 или как в референсе, `cover` для editorial, существующие tokens. Не создавать глобальный фильтр по названию цвета: коллекции являются кураторскими подборками реальных productId + colorId.

| slug | Название | Описание | Cover из существующих ресурсов |
|---|---|---|---|
| `light-beige` | Light Beige | A warm, versatile palette for bright, serene spaces. | существующий hero-main из Home; fallback `cove-light-beige.webp` |
| `olive` | Olive | A natural, grounding palette inspired by nature. | `vale-olive.webp` |
| `charcoal-grey` | Charcoal Grey | A deep, sophisticated palette with modern appeal. | `vale-charcoal-grey.webp` |

Обложки Olive/Charcoal — имеющиеся предметные фото, а не интерьерные кадры как в референсе: отдельные интерьерные файлы отсутствуют. Не вырезать их из мокапа, не генерировать. При будущей замене данных сохранить структуру.

**Состав (предлагаемый кураторский выбор, без создания дополнительных товаров):**
- Light Beige: Cove Light Beige ($1,350), Vale Sand ($2,490), Horizon Beige, Riven Natural Oak, Toma Cream, Ceramic Vase, Decorative Book Set (использовать реальные существующие названия/ID/цены). Последние нейтральные предметы — complementary pieces.
- Olive: Cove Olive ($1,350), Vale Olive ($2,490), Olive Plant Green ($180).
- Charcoal Grey: Cove Charcoal Grey ($1,350), Vale Charcoal Grey ($2,490), Ora Black ($620), Riven Walnut ($1,080) как complementary pieces.

Внутри выбранной коллекции: breadcrumbs `Collections / Olive` (соответствующее название), Back to Collections, H1 `The Olive Collection` и соответствующее описание, реальный счётчик товаров, grid карточек товаров (desktop 3, mobile 2, tablet 2). Можно reuse existing ProductCard с override variant image/color; цена, heart, название из источника. На карточке показывать выбранный цвет, соответствующее изображение, название и цену. Все карточки ведут на конкретный `/product/:slug?color=<existing-color-id>` внутри hash-route. При открытии Product читать валидный query, выбрать реальный colorId, обновить фото, swatch, материалы, галерею; при ручной смене синхронизировать query без лишней истории; при Back вернуться в подборку. Не использовать только временное state, deep link должен сохранять цвет после F5. Unknown collection/invalid color — безопасный fallback, не crash. Не подменять default цветами в карточке/корзине. Не добавлять реальные новые цены/ID, не менять данные каталога. Сохранить текущую навигацию Shop, About, Our Story и Search.

## 5. Account — демонстрационный экран входа и регистрации (обязательно)

Заменить старый toast/информационный диалог на оформленную панель профиля. Header icon User на desktop открывает компактный modal/side panel (ориентир ширины 420–460px), mobile — тот же компонент в полноширинной панели с доступным закрытием; добавить Account в mobile menu, если иконка профиля скрыта. Один reusable component, без маршрутов OAuth. Премиальный минимализм в цветах сайта: тёплый фон, заголовок serif, оливковый CTA, светлые bordered buttons, одинаковая высота 44–50px. Логотип/название LUMA ATELIER, заголовок `Welcome to LUMA ATELIER`, текст `Sign in or create an account.`

Показывать заметную пометку `Demo mode — no real account is created.` до полей. Два режима `Sign in` и `Create account` с переключением. Email address, Password (type password, label, accessible show/hide по желанию), кнопка `Sign in` или `Create account`. Социальные кнопки `Continue with Google` и `Continue with Apple` (Apple — корректное название вместо iPhone; простые подписи или корректно доступные локальные иконки, без скачивания логотипов). При клике любого CTA показывать внутри панели видимое сообщение `Demo mode. Authentication is not available in this preview.` с `role=status`; не отправлять запросы, не перенаправлять на Google/Apple, не имитировать реальный успешный вход. Действие не должно блокироваться пустыми полями из-за нативной validation: это демонстрация, можно показать сообщение без заполнения. Поля только для визуального демо, не требовать настоящих данных; `autocomplete=off` как best effort, пометка `Use sample details only`. Не читать, сохранять, логировать, передавать email/password в localStorage, analytics или сеть; очищать поля при закрытии/смене режима/действии, не менять состояние корзины и избранного. Не добавлять настоящую авторизацию, восстановление пароля или историю заказов. ESC, close X, focus trap/restore, body scroll restore, aria-modal, keyboard/touch. Checkout остаётся честным демо без оплаты.

## 6. Регрессии и приёмка

Приоритет — обязательная функция магазина, затем обязательные новые UI из этого задания. Не ломать V5: фильтры Category/Material/Price вертикальны, единый clear/reset, диапазон без ведущего нуля, поиск, сортировка, локальная корзина, количество, цвета, избранное, индивидуальные вкладки, mobile controls. Существующий state/IDs/storage keys сохранить. Не менять дизайн Home без обнаруженной ошибки. Проверить старые маршруты и вновь добавленные.

Acceptance checklist:
- Cove hero и Vale Olive: нет полос, предмет не обрезан, при смене варианта нет синего выделения, один кадр без rail; Riven Walnut Materials заполняет tile; другие картинки не искажены. Новая Ora под прежним путём доступна. Остальные слабые кадры остаются ограничением, не скрывать это.
- Cove/Vale/Riven корректно переключают доступные цвета и материалы; legacy Warm Grey недоступен для нового выбора, старые позиции не потеряны.
- Journal 3 карточки, 3 работающих article detail, refresh и back.
- Collections 3 overview карточки, 3 отдельные страницы, реальные товары, переход на Product с правильным цветом (проверить Olive/Charcoal/Light Beige), F5/Back; Shop не дублируется.
- Account: Sign in/Create account/Google/Apple открывают только demo message; не возникает запросов или хранения реквизитов. Закрытие и фокус работают.
- На 1440/768/390/320px нет горизонтального overflow или перекрытия. Сохранить мобильное меню и фильтры, клавиатурную навигацию. Проверить cart totals, увеличение/удаление, reload, empty state, search, sorting.
- `npm.cmd run lint`, `npm.cmd run build` (Windows); проверить base-aware paths, сборка, статические ссылки/asset refs. Если доступна простая браузерная проверка, проверить console и сеть; не повторять заблокированную GetCursorPos автоматизацию и не выдавать статические проверки за визуальные. Без новых пакетов для тестов.
- README: новые маршруты, demo account without authentication, limitations of AI assets and remaining low-resolution images, GitHub Pages workflow сохранить. Не заявлять публикацию. Не коммитить служебные промпты и мокапы без согласования; не удалять рабочие assets.

Отчёт короткий: выполненные пункты, какие файлы изменены, lint/build, что проверено вручную/статически, какие блокеры остались (в том числе отсутствующие новые фото). Не повторять этот документ. Не делать push/deploy. Остановиться после одной полной итерации.
