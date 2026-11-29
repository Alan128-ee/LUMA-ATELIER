# LUMA ATELIER — FIX MASTER PROMPT FOR CODEX

**Версия 5.0 — separate assets pack (товары отдельно + материалы отдельно) · Доработка существующего проекта · Windows · React/Vite/TypeScript · GitHub Pages**

## 1. Задача и ограничения

Работай непосредственно с существующим проектом `C:\My project` (или фактическим открытым корнем, содержащим `package.json`). Не создавай новый проект. Первоначальное ТЗ — `MASTER_PROMPT.md`, визуальные референсы — `references/design-reference.jpg` и `references/assets-reference.png`. Этот документ дополняет исходное ТЗ и имеет приоритет по перечисленным исправлениям. Исходные данные, маршруты и работающая логика должны сохраниться.

Ручной аудит пользователя подтвердил работу поиска и расчётов корзины; на скриншотах также видны работающие переключатели вкладок, фотографий, избранного и мобильные экраны. Полная проверка всех сценариев не подтверждена. Предыдущие lint/build проходили; браузерная автоматизация ранее завершалась `GetCursorPos: access denied`. Не повторяй неработающий UI-механизм и не выдавай статические проверки за браузерные.

Ресурс Codex ограничен. Выполни одну последовательную задачу: сначала P0, затем P1, P2 только если не мешает обязательной части. Прочитай только относящиеся к исправлениям файлы, не пересказывай ТЗ, не меняй стек, не устанавливай новые библиотеки без блокирующей необходимости, не проводи большой рефакторинг. Не удаляй `node_modules` и не переустанавливай зависимости, если текущие команды работают. На Windows при блокировке PowerShell используй `npm.cmd` или `cmd`. Не запускай бесконечные проверки. Не публикуй и не делай push без явного разрешения. В финале кратко перечисли изменённые файлы, проверки, ограничения и ручные проверки.

Сохрани React + Vite + TypeScript strict, HashRouter, CSS Modules / CSS variables, Context + useReducer, localStorage, локальный каталог, Lucide React, npm, GitHub Actions. Интерфейс полностью английский. Никаких backend, auth, оплаты или внешних API. Не ломай существующие сохранённые корзины и избранное: сохрани идентификаторы товаров/цветов и ключи хранения или обеспечь совместимую миграцию.

## 2. Реестр замечаний и порядок приоритета

| № | Приоритет | Исправление |
|---|---|---|
| 01 | P1 | Decor: предметные изображения вазы, растения целиком и набора книг вместо случайных фрагментов интерьера. |
| 02 | P0 | Desktop-фильтры: Category, Material, Price строго вертикально; не перекрывают сетку. |
| 03 | P0 | Удалить неработающий/дублирующий Clear filters, исправить сброс. |
| 04 | P1 | Двухграничный диапазон цены по макету. |
| 05 | P1 | Визуальное переключение цвета при наличии реальных файлов вариантов. |
| 06 | P1 | Заменить низкокачественные изображения при наличии новых ресурсов; не выдавать апскейл за оригинал. |
| 07 | P1 | Иконка shopping bag на Add to cart. |
| 08 | P1 | Читаемые хлебные крошки с разделителями и отступами. |
| 09 | P1 | Индивидуальные английские описания/характеристики 9 товаров (см. §7). |
| 10 | P1 | Контент и изображения вкладок соответствуют выбранной вкладке. |
| 11 | P2 | Shop и Collections — разные назначения. |
| 12 | P1 | Journal — понятное действие, без мёртвой кнопки. |
| 13 | P1 | Account — понятное demo-сообщение без авторизации. |
| 14 | P1 | About / Our Story — корректный переход к истории бренда. |
| 15 | P0 | Ввод цены: не накапливать ведущие нули, корректно обрабатывать пустое значение. |
| 16 | P1 | Галереи: только соответствующий товар и явно подписанные детали материала. |
| 17 | P1 | Mobile Add to cart и Apply Filters — pill-скругление. |
| 18 | P1 | Улучшить читаемость mobile-типографики. |
| 19 | P1 | Увеличить touch targets. |
| 20 | P2 | Мобильная корзина: комфортные пропорции, не растягивать искусственно пустое место. |
| 21 | P1 | Стилизовать radio/checkbox. |
| 22 | P1 | Исправить расстояния между Quantity, stepper и другими controls. |
| 23 | P2 | Дополнительные цвета только при наличии соответствующих изображений. |
| 24 | P0 | Проверить известный индикатор ошибки DevTools: точный текст не предоставлен; не угадывать причину. |

Уточнение: начальный счётчик пустой корзины 0 и минимальная цена 0 нормальны. Если счётчик остаётся 0 после добавления — это P0, воспроизвести и исправить. Не заполняй корзину заранее. Отсутствие товаров для Glass/Leather может быть нормальным при текущих данных; не фабрикуй ассортимент ради счётчика. В исходном задании изменение цвета обязательно как выбор варианта; изменение фотографии — согласованная визуальная доработка при наличии ресурсов.

## 3. Каталог, фильтры, сортировка и поиск — P0/P1

В текущем desktop-виде Category, Material, Price стоят рядом в тесной колонке, названия переносятся, числовые поля заходят в область карточек, сброс появляется сбоку. На mobile группы уже вертикальные — не сломай их.

- Найди настоящий контейнер групп и причину desktop-ошибки (например, конфликт grid/flex/global CSS), исправь локально. Sidebar — один вертикальный стек (`display: flex; flex-direction: column` или grid с одной колонкой), каждая группа занимает всю ширину. Не использовать глобальное исправление всех `form`/`fieldset`.
- Desktop-контейнер: sidebar ориентировочно 220–260 CSS px с разумным gap 24–36 px и `minmax(0,1fr)` для результатов. Сетка товаров — 2 колонки согласно макету. При недостатке ширины переключайся на мобильную панель фильтров, а не сжимай sidebar до нечитаемого состояния. Проверь ширины 360, 390, 430, 768, 1024, 1440, 1920. Не делать горизонтальный overflow.
- Группы Category, Material, Price разделены вертикальными отступами/тонкими линиями. Радио и checkbox — аккуратные, оливковый active, нативная семантика и focus-visible, вся строка кликабельна. Названия и динамические счётчики не должны распадаться из-за ширины колонки.
- Category: один выбор, All Products сбрасывает категорию. Материалы OR между собой; категория, цена, материалы и search — AND. Реальные счётчики: 9 всего, Chairs 2, Tables 1, Sofas 1, Lighting 2, Decor 3. Не менять цены/категории без причины. Popular сохраняет исходный порядок, сортировка по цене не мутирует источник.
- Цена: диапазон 0–5000 USD, включительные границы, шаг 1 (можно 10 для ползунков при возможности точного ввода). Два доступных range input с управляемыми нижней и верхней границами или простой эквивалент без новой библиотеки, с визуально общей дорожкой и двумя handles. Не позволять границам пересекаться; доступны клавиатура и подписи. Отобразить `$0 — $5,000` и актуальные значения. Числовые поля необязательны, но если оставлены — внутри sidebar, пустое промежуточное состояние допустимо при редактировании, нормализация на blur/Enter; не принуждать `0` в начале набора (например, `01111`). Валидация NaN/отрицательных/слишком больших значений.
- Один общий сброс фильтров по контексту: когда есть результаты — кнопка внутри панели фильтров, при пустом результате — CTA в empty state; не показывать вторую висящую/перекрывающую кнопку. Сброс очищает category, materials, price, search и возвращает Popular, если это предусмотрено общим Reset. Синхронизировать URL/query и состояние поиска/фильтров, чтобы ничего не оставалось скрыто активным. Проверить после повторного сброса.
- Mobile фильтры: draft state, Apply Filters с числом draft-результатов, закрытие без применения отменяет изменения. Вертикальная прокрутка содержимого, кнопка внизу доступна и не перекрывает поля; восстановление body scroll при закрытии/переходе. Сохранить Search, Sort, 2-column grid.
- Карточки: одинаковые пропорции, фото полностью показывают предмет (не отрезать ножки/края дивана). Предпочтительно `object-fit: contain` для предметных квадратных кадров, с естественным нейтральным фоном; `cover` только для специально подготовленных фотографий, где не обрезается предмет. Названия читаемым sans-serif как в макете, цена компактно, сердечко не перехватывает навигацию карточки. Сохранить keyboard access.

## 4. Изображения и цвета — обязательное подключение комплекта V4 (P1)

Используй **два отдельных архива**, которые пользователь может распаковать независимо друг от друга: `LUMA_PRODUCT_IMAGES_V4.zip` для товарных фото и `LUMA_MATERIALS_ONLY_V1.zip` для материалов. Товарные изображения должны лежать в `public/images/refresh_v2/`. Материалы должны лежать строго в `public/images/refresh_v2/materials/`. Если пользователь уже положил товарные фото отдельно, не трогай их и не перезаписывай без необходимости; архив материалов должен только добавить/обновить папку `materials/` внутри `public/images/refresh_v2/`. Структура путей сохранена намеренно, переименовывать папки не нужно. Приоритет этого раздела выше старых инструкций о `refresh/`, гипотетических именах файлов и цветах. Перед правками проверь наличие обеих групп файлов. Если распакован только архив товаров — можно продолжать, но сообщи, что материалы отсутствуют. Если распакован только архив материалов — не создавай битые ссылки на товарные фото. Не расходуй лимит на генерацию, скачивание или апскейл изображений. Не удаляй исходные hero-файлы, референсы и прежние ресурсы до успешной проверки.

**Явная инструкция по установке материалов:** пользователь распаковывает `LUMA_MATERIALS_ONLY_V1.zip` в корень проекта так, чтобы после распаковки существовали пути вида `public/images/refresh_v2/materials/cove-fabric-light-beige.webp`. Если архив распакован в отдельную временную папку, перенеси только содержимое `public/images/refresh_v2/materials/` в проект по тому же пути. Не клади material assets в `src/`, не импортируй их из произвольной папки `references/` и не смешивай их с корневыми товарными фото.

Это демонстрационные AI-реконструкции, не оригинальные фото работодателя. Из 16 товарных WebP-файлов 9 — отдельно сгенерированные кадры (1254×1254, 1448×1086 или 1536×1024), 7 — ранее подготовленные изображения 414 × 414 px из коллажа, без увеличения. Точные размеры см. обновлённый `LUMA_IMAGE_MANIFEST.txt`. Из 18 файлов материалов 9 обновлены отдельными полноразмерными AI-макрокадрами 1254 × 1254 px (7 уникальных кадров; два образца переиспользованы для близких по цвету материалов). Остальные 9 остаются неизменёнными fallback-файлами V3, включая кропы. Ни один файл не увеличен искусственно. Полный комплект отдельных макрофото пока не готов. Полностью проблема разрешения всех девяти товаров пока не закрыта. Не заявляй обратное в README или отчёте. Некоторые формы и оттенки могут немного отличаться от макета.

### Фиксированное соответствие файлов товарам

Все пути в таблице относительны к `public/images/refresh_v2/`. Используй перечисленные существующие файлы, а не старые маленькие кропы из исходного листа ресурсов.

| Товар | Основное фото (дефолт) | Другие фактически доступные изображения |
|---|---|---|
| Cove Lounge Chair | `cove-light-beige.webp` | `cove-charcoal-grey.webp`, `cove-olive.webp`, `cove-angle-light-beige.webp` |
| Vale Sofa | `vale-sand.webp` | `vale-charcoal-grey.webp`, `vale-olive.webp`, `vale-angle-sand.webp` |
| Ora Table Lamp | `ora-black.webp` | пока нет отдельного крупного кадра |
| Riven Coffee Table | `riven-walnut.webp` | `riven-natural-oak.webp` (более светлая отделка, крупный кадр) |
| Horizon Chair | `horizon-beige.webp` | пока нет отдельного крупного кадра |
| Toma Floor Lamp | `toma-cream.webp` | пока нет отдельного крупного кадра |
| Ceramic Vase | `ceramic-vase.webp` | пока нет отдельного крупного кадра |
| Olive Plant | `olive-plant.webp` | пока нет отдельного крупного кадра |
| Decorative Book Set | `decorative-book-set.webp` | пока нет отдельного крупного кадра |

### Цвета и отделки

- Cove: Light Beige `#D7C0A5` → `cove-light-beige.webp`; Olive `#424B3C` → `cove-olive.webp`; Charcoal Grey `#494641` → `cove-charcoal-grey.webp` (новый, более тёмный серый оттенок). Отдельного фото именно Warm Grey нет. Не называй графитовый кадр Warm Grey. Для сохранённого ранее Warm Grey сохрани старый ID и название с честной подписью `Image shown in Light Beige`, если в проекте существует такой вариант. Можно сохранить его в выборе по исходному ТЗ; не притворяйся, что фото меняется на точный цвет. Не перезаписывай сохранённые варианты корзины. Новому Charcoal Grey присвой отдельный стабильный colorId.
- Vale: Sand (сохранить существующий ID/HEX) → `vale-sand.webp`; Charcoal Grey `#494641` → `vale-charcoal-grey.webp`; Olive `#424B3C` → `vale-olive.webp`. Для новых цветов — отдельные стабильные ID.
- Riven: сохранить исходный Walnut и его изображение; добавь демонстрационный Natural Oak `#B77B42` → `riven-natural-oak.webp`. Не подменять Walnut кадром другой отделки. Если Natural Oak уже существует, используй его ID. Все варианты сохраняют исходную цену.
- Другие товары сохраняют имеющийся цвет; новые варианты без соответствующих файлов не добавляй. Сохраняй все существующие productId, ключи localStorage и совместимость сохранённых позиций корзины. Не удаляй пользовательские данные.

### Обязательная реализация привязки

- Обнови единый типизированный каталог, добавь для каждого доступного варианта явный путь к основному изображению и при необходимости массив галереи. Не разбрасывай условные пути по компонентам. Используй `import.meta.env.BASE_URL` или существующий base-aware helper для GitHub Pages.
- Главная и каталог: базовые изображения из таблицы. Страница товара: при выборе цвета с отдельным файлом сразу меняется главное фото, название, активный swatch и список/индекс галереи. Корзина: фото и название именно выбранного варианта, включая после reload. Не применять `filter: hue-rotate`, не менять цену.
- При выборе базового цвета Cove или Vale включи соответствующий дополнительный кадр `*-angle-*` и, для бежевого Cove, существующий интерьерный hero-main при визуальном совпадении. Не показывай бежевый ракурс как оливковый или графитовый. Не использовать цветовой кадр другого варианта в галерее текущего цвета, если это не явно подписанный образец. Не использовать другие товары и общие текстуры как фотографии текущего товара. Для остальных товаров — материалы из таблицы §4.1, только с явной маркировкой `Material detail` или `Illustrative material sample`; не дублировать фото и не фабриковать ракурс. Не скрывать обязательную возможность переключения доступных изображений на Cove и Vale.
- Большие фото показывай через `<img>` с `object-fit: contain` и нейтральным фоном, не растягивай и не обрезай предметы. При необходимости использовать существующий CSS aspect-ratio контейнер, без фиксированного принудительного искажения. `width`/`height` или aspect-ratio для предотвращения layout shift. Не подменять крупные файлы маленькими превью в Product. Для 414 × 414 px fallback — разумный размер, не использовать CSS-резкость, искусственное увеличение пикселей или имитацию high-res. Lazy load только ниже первого экрана.
- После подключения проверь все реальные пути, отсутствие 404, стабильный размер галереи при переключении, выбранные цвета в корзине и reload. Обнови README с честной информацией о смешанном разрешении, демонстрационных реконструкциях и отсутствии точного Warm Grey фото. Не обещай полноценные оригинальные ракурсы для всех товаров.

### 4.1. Обязательное подключение материалов V4 (P1)

Не генерируй фото заново и не используй старую случайную общую текстуру для всех товаров. Все имена ниже относительны к `public/images/refresh_v2/materials/`. Таблица является источником истины для привязки материалов по товару и выбранному цвету. Файлы уже подготовлены и приходят отдельным архивом `LUMA_MATERIALS_ONLY_V1.zip`; проверь существование по manifest. Применяй готовые пути через общий BASE_URL helper. Если пользователь установил материалы отдельно от товарных фото, логика путей всё равно должна работать без изменений.

| Товар / вариант | Основной материал (файл) | Дополнительный материал (файл) |
|---|---|---|
| Cove / Light Beige | `cove-fabric-light-beige.webp` | `cove-wood-frame.webp` |
| Cove / Charcoal Grey | `cove-fabric-charcoal-grey.webp` | `cove-wood-frame.webp` |
| Cove / Olive | `cove-fabric-olive.webp` | `cove-wood-frame.webp` |
| Cove / Warm Grey (legacy) | `cove-warm-grey-approx-sample.webp` | `cove-wood-frame.webp` |
| Vale / Sand | `vale-fabric-sand.webp` | `vale-wood-base.webp` |
| Vale / Charcoal Grey | `vale-fabric-charcoal-grey.webp` | `vale-wood-base.webp` |
| Vale / Olive | `vale-fabric-olive.webp` | `vale-wood-base.webp` |
| Ora / Black | `ora-black-metal.webp` | `brushed-brass.webp` |
| Riven / Walnut | `riven-walnut-detail.webp` | — |
| Riven / Natural Oak | `riven-natural-oak-detail.webp` | — |
| Horizon / Beige | `horizon-beige-upholstery.webp` | `brushed-brass.webp` |
| Toma / Cream | `toma-cream-shade.webp` | `brushed-brass.webp` |
| Ceramic Vase / Sand | `ceramic-vase-surface.webp` | — |
| Olive Plant / Green | `olive-leaves.webp` | `ceramic-vase-surface.webp` (illustrative pot surface only) |
| Decorative Book Set / Ivory | `book-cover-paper.webp` | — |

Для одноцветных товаров привязывай по существующему стабильному colorId, даже если текущее название цвета немного отличается от таблицы; не изменяй старые ID. Не добавляй варианты без соответствующего основного фото. Warm Grey — исключение из первоначального ТЗ: фото обивки является приблизительным тёплым taupe-образцом, не подтверждённым совпадением цвета. Показывай подпись `Approximate fabric sample; exact color image unavailable.` Основное фото Warm Grey остаётся Light Beige с явной подписью, как указано выше. Не называй этот образец точным фото Warm Grey.

**Новые самостоятельные макрофото V4 (обязательная замена при распаковке с перезаписью):**
- Cove: `cove-fabric-light-beige.webp`, `cove-fabric-charcoal-grey.webp`, `cove-fabric-olive.webp`.
- Vale: `vale-fabric-sand.webp`, `vale-fabric-charcoal-grey.webp`, `vale-fabric-olive.webp`.
- Riven: `riven-natural-oak-detail.webp`.
- Horizon: `horizon-beige-upholstery.webp`.
- Ceramic Vase / пример горшка Olive Plant: `ceramic-vase-surface.webp`.
- Все 9 файлов — 1254 × 1254 px; оливковый и бежевый образцы переиспользованы по два раза. Остальные 9 материалов остаются fallback V3: `cove-wood-frame.webp`, `vale-wood-base.webp`, `riven-walnut-detail.webp`, `ora-black-metal.webp`, `brushed-brass.webp`, `toma-cream-shade.webp`, `olive-leaves.webp`, `book-cover-paper.webp`, `cove-warm-grey-approx-sample.webp`. Не генерируй недостающие ресурсы, не заявляй, что они новые или высокоразрешённые. Все существующие пути сохранены. Если V3 уже подключён, не меняй заново маршруты/данные, достаточно замены файлов и проверки маркировки.

**Семантика и UI:**
- Расширь существующий тип данных минимально, например `materialImages` на товаре/варианте с `src`, `alt`, `label` и `kind: 'detail' | 'illustrative'`, используя текущие имена типов. Для общих материалов допустимо переиспользовать ссылки, не дублировать физические файлы. Смена цвета должна обновлять и соответствующую обивку на вкладке Materials, не только основное фото. Общий деревянный каркас/металлическая отделка могут оставаться одинаковыми при смене обивки.
- `detail` — кроп конкретного реконструированного товарного кадра; `illustrative` — демонстрационный образец материала. Все 9 обновлённых путей V4 маркируй `Illustrative material sample`; это не фото производителя и не гарантированное совпадение фактуры. Для fallback V3 см. origin в `LUMA_IMAGE_MANIFEST.json`. Образцы оливковой ткани Cove/Vale и бежевой ткани Cove/Horizon переиспользуются как приблизительные общие материалы. Не выдавай их за разные независимые снимки. Кадры `cove-wood-frame` и `vale-wood-base` показывают общую конструкцию.
- Вкладка Materials: текст из §7 + 1–2 соответствующих карточки материала с понятными английскими названиями (например `Textured upholstery — Olive`, `Wood frame`, `Metal finish — Black`, `Brass-toned metal`, `Ceramic surface`, `Olive foliage`, `Book cover and paper`). Не добавляй неподтверждённые характеристики производителя. При выборе другого цвета список обновляется без перезагрузки.
- Галерея: основное фото именно выбранного варианта, затем доступные настоящие дополнительные предметные кадры этого цвета; деталь из таблицы допускается как явно подписанная миниатюра `Material detail` / `Illustrative material sample` для переключения. Не подменяй главное фото текстурой при открытии страницы. Не показывай общую текстуру как новый ракурс товара. На Shipping фото нет, Dimensions — только размеры, Details — предметный кадр либо описание.
- Девять обновлённых файлов V4 имеют 1254 × 1254 px; используй их непосредственно в Materials и при необходимости как подписанные изображения галереи. Остальные девять файлов имеют прежнее разрешение V3, включая маленькие Toma и Warm Grey; показывай их только компактно, не растягивай на всю галерею. Точные размеры и источник — manifest. Никаких апскейлов, CSS sharpening и новых зависимостей. Используй WebP и естественные пропорции.
- Сохрани имеющиеся цены, productId/colorId, localStorage, порядок каталога и работающие фильтры. Материальные картинки не меняют логику фильтрации; не добавляй новые материал-категории только из-за иллюстрации.
- README: уточни, что 34 WebP (16 товарных, 18 материалов, из которых 9 путей обновлены 7 отдельными AI-макрокадрами) являются реконструкциями, кропами или иллюстративными образцами, а не оригинальными фотографиями производителя. Отсутствуют точное фото Warm Grey и крупные основные кадры для части товаров. Не обещай точность материала/цвета.
- Acceptance: для Cove и Vale вручную переключить все доступные цвета и проверить смену соответствующей обивки в Materials и фото в корзине; для Riven проверить Walnut/Natural Oak; для остальных шести товаров проверить собственные материалы по таблице. Все 34 изображения должны существовать, без 404 и перепутанных вариантов. Если браузер недоступен, проверить привязки статически и сообщить, что ручная проверка остаётся пользователю.

## 5. Product, mobile и корзина — P0/P1

- Breadcrumb: `Shop / Chairs / Cove Lounge Chair` и соответствующие категории; явные разделители с gap 6–10 px, ссылки на каталог/категорию, текущая страница не ссылка. Не менять маршруты `/product/:slug`.
- Add to cart: иконка Lucide ShoppingBag, размер 16–20px, gap 8–10px, короткое доступное уведомление. Desktop radius 6–8px; mobile Add to cart и Apply Filters `border-radius: 999px`, height 48–52px, ширина как в референсе. Proceed to Checkout mobile — умеренный radius 6–10px. Не округлять все элементы глобально.
- Mobile: base body ~14–15 CSS px, цена 18–20, h1 товара ~26–30, кнопки 48–52px; боковые отступы 16–20px. Учитывать фактическую ширину, не масштабировать весь UI. Иконки/stepper/swatches/filter labels — желательно 44×44px touch area, иконка визуально может быть меньше. Quantity label имеет явный gap 10–12px. Галерея — крупная, точки/стрелки доступны, фото не обрезается. Back должен работать и при прямой ссылке (fallback в Shop). Mobile menu и filters сохраняют focus/scroll/escape.
- Корзина: сохранить текущую вертикальную композицию и расчёты. На mobile увеличить читаемость, миниатюры примерно 72–88px и области кнопок, название/цвет/цена не пересекаются, Order Summary с естественными отступами. Не пытаться заполнить свободное место при одной позиции; это нормально. Не делать sticky checkout без необходимости. Сумма позиции = price×quantity, subtotal и total равны; shipping `Calculated at checkout`. Счётчик в шапке и Your Cart (N) — количество единиц; пустая корзина 0; одинаковые productId/colorId объединяются, другие цвета отдельные, quantity 1–99, сохранение после reload. Не изменять работающий reducer без подтверждённого дефекта.
- Tabs Details, Materials, Dimensions, Shipping: индивидуальный контент из §7; на Details допустимо предметное фото, на Materials — материалы по выбранному варианту из §4.1 с подписью, на Dimensions — таблица/список и при наличии подходящая схема, на Shipping — только текст, без случайной текстуры. Не изобретать технические чертежи. На mobile tabs могут скроллиться внутри собственного контейнера, не расширяя страницу.
- Проверить Header / Search: после отправки поиска закрывать расширенное поле, при Escape/крестике закрывать, вернуть фокус; при переходе на Product не оставлять открытый поиск, заслоняющий icons. Сохранить работу поиска и hash route.

## 6. Навигация и дополнительные действия — P1/P2

Shop остаётся полным каталогом. Collections — отличающееся назначение: P2 компактная страница `/collections` с 3 карточками категорий Chairs, Tables, Lighting (предоставленные баннеры из листа ресурсов или подходящие предметные изображения; не дублировать встроенный текст баннера поверх того же текста). Каждая открывает `/shop` с применённой категорией через существующий механизм query/состояния, работает reload и back. Если отдельная страница слишком затратна, реализуй отдельный компактный раздел Collections на Home с этими карточками и переход к нему; не делать два одинаковых перехода в Shop. Выбери минимальный вариант по текущей архитектуре.

About и Our Story ведут к существующему блоку истории бренда на главной; с другого маршрута сначала навигация домой, затем scroll к блоку после mount (не использовать второй `#` как обычный anchor поверх HashRouter). Учитывать reduced motion. Our Story не должна вести на саму себя без эффекта: если уже у блока — можно раскрыть дополнительный краткий текст о дизайне.

Journal — минимум видимый, доступный диалог или компактный editorial-раздел с 2–3 короткими заметками: `Living with natural materials`, `The art of a quieter home`, `Care for everyday furniture`. Не делать фиктивные внешние ссылки. Если есть запас ресурса, `/journal` с краткими заметками; отдельные article pages не нужны.

Account — видимое сообщение/диалог `This is a frontend demo. Customer accounts are not available.` Без форм логина и регистрации. Checkout аналогично: `Checkout is not available in this frontend demo.` Не использовать невидимый toast вне viewport; доступное закрытие, Escape, focus restore. Не придумывать реальные соцсети, ссылки или контакты сверх предоставленного макета.

## 7. Готовый английский контент для каталога

Используй существующие идентификаторы, цены и категории. Тексты ниже готовы для копирования в единый data source. Размеры являются **демонстрационными, приблизительными**, не подтверждёнными производителем. На вкладке Dimensions добавь `Illustrative dimensions for this demo; not manufacturer specifications.` Не утверждай, что материалы сертифицированы, что обивка конкретного состава или есть реальные гарантии. Краткие описания соответствуют визуальному виду, материалы/уход — пример. Каталог не требует реальной доставки. Общий текст Shipping для всех товаров: `Shipping is calculated at checkout. This is a frontend demonstration; delivery dates, shipping fees, and order placement are not available.`

### Cove Lounge Chair — Chairs — $1,350
- Description: A modern lounge chair with a solid-looking wood frame and soft, textured upholstery, designed for everyday comfort.
- Details: A gently reclined back, generously cushioned seat and open wooden frame create an inviting silhouette. The warm timber tones and understated proportions complement quiet living spaces, reading corners and bedrooms.
- Materials: Wood frame and textured fabric upholstery (illustrative). Dust the frame with a soft dry cloth; vacuum upholstery gently and blot spills without rubbing.
- Dimensions: W 76 × D 84 × H 82 cm; seat height 43 cm.
- Filters: Wood, Fabric. Existing colors: Light Beige, Warm Grey (legacy, exact photo unavailable), Olive; new Charcoal Grey has its own image per §4.

### Vale Sofa — Sofas — $2,490
- Description: A generous two-seat sofa with softly structured cushions and an understated timber base.
- Details: Broad seat cushions, relaxed back cushions and softly rounded arms balance an architectural profile with inviting comfort. A raised base keeps the silhouette light and gives the room an open feel.
- Materials: Fabric upholstery and wood base (illustrative). Vacuum with a soft upholstery attachment, rotate loose cushions where applicable and avoid direct prolonged sunlight.
- Dimensions: W 190 × D 90 × H 84 cm; seat height 44 cm.
- Filters: Wood, Fabric. Existing base color Sand; Charcoal Grey and Olive have separate images per §4.

### Ora Table Lamp — Lighting — $620
- Description: A sculptural dome table lamp with a dark shade, slim warm-metal stem and compact circular base.
- Details: A low-profile dome and slender stem create a balanced, graphic form. Its compact footprint makes it a natural fit for side tables, consoles and bedside surfaces.
- Materials: Metal shade, stem and base (illustrative). Unplug before cleaning; wipe with a soft dry cloth. No specific bulb rating is supplied.
- Dimensions: Ø 30 × H 48 cm.
- Filters: Metal. Base color Black.

### Riven Coffee Table — Tables — $1,080
- Description: A round coffee table with rich wood tones, a broad top and a sculptural pedestal base.
- Details: A generous circular surface and solid-looking cylindrical base emphasize natural grain and simple geometry. The rounded form softens a seating arrangement and offers space for everyday objects.
- Materials: Wood and wood finish (illustrative). Use coasters, wipe spills promptly and avoid abrasive cleaners and prolonged exposure to heat.
- Dimensions: Ø 90 × H 36 cm.
- Filters: Wood. Base color Walnut (preserve current ID/name if different); Natural Oak has its own image per §4.

### Horizon Chair — Chairs — $890
- Description: A softly contoured upholstered chair with a curved shell and slim, warm-toned legs.
- Details: The wraparound silhouette offers a sense of enclosure without visual heaviness. Its gently rounded seat and slender supports suit a dining corner, desk or occasional seating area.
- Materials: Fabric upholstery and metal legs (illustrative). Wipe legs with a dry cloth; gently vacuum the upholstered surface.
- Dimensions: W 66 × D 65 × H 79 cm; seat height 45 cm.
- Filters: Fabric, Metal. Base color Beige (preserve existing ID/name).

### Toma Floor Lamp — Lighting — $920
- Description: A slender floor lamp with a softly rounded shade, warm metal tones and a minimal circular base.
- Details: The tall, pared-back form introduces a quiet vertical accent alongside a sofa or lounge chair. A rounded shade echoes the soft geometries of the collection.
- Materials: Metal stem and base, shade finish as illustrated. Unplug before cleaning; dust with a soft dry cloth. Electrical specifications are not provided.
- Dimensions: Ø 35 × H 150 cm.
- Filters: Metal. Base color Cream (preserve existing ID/name).

### Ceramic Vase — Decor — $120
- Description: A warm neutral ceramic vase with a rounded body and an understated sculptural profile.
- Details: A simple rounded form and subtle surface texture bring a natural accent to a shelf, console or coffee table. Style alone or with a few decorative stems; water resistance is not specified.
- Materials: Ceramic (illustrative). Wipe gently with a soft cloth; avoid harsh abrasives and sudden temperature changes.
- Dimensions: Ø 19 × H 25 cm.
- Filters: Ceramic. Base color Sand (preserve existing ID/name).

### Olive Plant — Decor — $180
- Description: An olive-inspired decorative plant with delicate leaves and a quiet Mediterranean character.
- Details: Slender branches and small leaves add an organic accent to a neutral interior. The reference is a decorative styling concept; whether the plant is live or artificial is unspecified.
- Materials: Botanical/plant decorative element (illustrative). Care requirements depend on the actual plant type and are not specified in this demo.
- Dimensions: Approx. W 45 × H 90 cm, illustrative display size.
- Filters: Plant. Base color Green (preserve existing ID/name).

### Decorative Book Set — Decor — $75
- Description: A coordinated set of neutral-toned decorative books for shelves and coffee table styling.
- Details: A small stack of muted covers adds layered texture and a calm editorial accent to an interior. The set is a styling concept; exact titles, editions and contents are not specified.
- Materials: Paper and board (illustrative). Keep dry, dust with a soft cloth and avoid prolonged direct sunlight.
- Dimensions: Approx. W 24 × D 30 × H 9 cm as a stacked set.
- Filters: Paper. Base color Ivory (preserve existing ID/name).

Preserve any existing relevant material filters that are backed by the actual demo data; if a category has zero results for a material, make that fact clear (optional count/disabled, no fabricated matches). Do not change product prices: 1350, 2490, 620, 1080, 890, 920, 120, 180, 75 USD.

## 8. Проверки и сдача

Перед завершением сделай один ограниченный проход:

1. `npm.cmd run lint` / `npm run lint` и `npm.cmd run build` / `npm run build`. Исправь ошибки и новые предупреждения, не переписывай работающие файлы для косметического lint. Не утверждай, что команды запускались, если не запускались.
2. Если уже доступен обычный браузерный тест без запрещённого/заблокированного UI, проверь 390, 768, 1440 px: sidebar не перекрывает карточки, mobile modal/draft/apply, gallery, swatches, cart. Не устанавливай тяжёлый тестовый раннер только для этого, не повторяй GetCursorPos. Если браузер недоступен — укажи точный blocker; оставь ручной чек-лист ниже.
3. Проверить доступность всех реально подключённых картинок и assets с GitHub Pages base; не использовать `src="/images/..."` без base-aware механизма. HashRouter и существующий Pages workflow сохранить. Убедиться, что `npm ci` поддерживается lockfile, `dist` собирается, `.gitignore` исключает `node_modules`/`dist`/секреты/локальные логи. Не добавляй CI без необходимости поверх рабочего workflow.
4. DevTools: пользователь видел красный индикатор 1, точная ошибка неизвестна. Если console доступна — прочитать ошибку, воспроизвести и исправить, если относится к приложению. Если недоступна — попросить пользователя прислать текст Console; не писать «исправлено» без доказательства. Не подавлять ошибки глобально.
5. Обновить README: 9 товаров, demo dimensions/materials, локальные данные, ограничения изображений/реконструкций, нет auth/payments, запуск и Pages. Не выдумывать URL деплоя. Не коммитить мастер-промпты и референсы автоматически; пользователь проверит разрешение на публикацию материалов, которые передал работодатель. Не исключать файлы, необходимые для сборки/работы сайта.

### Ручная приёмка (пользователь)

- 1440px: sidebar 3 вертикальные группы, 2 колонки, нет наложений, сброс видим только в нужном контексте; фильтры комбинируются; min 1111 не превращается в 01111; пустой результат сбрасывается в 9 товаров.
- 390/430px: 2 колонки, меню/фильтры, draft cancel, Apply Filters pill, читаемая типографика, кнопки не обрезаны, нет горизонтального скролла; проверка 768px на переходе layout.
- Product: Cove Light Beige/Charcoal Grey/Olive и Vale Sand/Charcoal Grey/Olive меняют выбранное состояние и главное фото; Warm Grey явно обозначен как вариант без точного фото и с приблизительным образцом ткани; вкладка Materials меняет изображения в соответствии с таблицей §4.1; Riven Walnut/Natural Oak меняет фото; товарные фото не перепутаны; вкладки имеют разные релевантные данные, Shipping без текстуры. Gallery, quantity 1–99, Add to cart, favorites.
- Корзина с нуля: Cove $1,350; qty 2 = $2,700; Ora = $3,320; ещё Cove другого цвета = $4,670; reload сохраняет $4,670; удалить Ora = $4,050; удалить всё = $0. Счётчики 1/2/3/4 и 0 после удаления. Если баг — исправлять только подтверждённый сценарий.
- Shop, Collections, About/Our Story, Journal, Account, Search, Checkout: ни одной мёртвой интерактивной кнопки; нет имитации настоящих заказов, платежей или входа. Прямой hash-route и Back/Forward, F5.
- Console: проверить красные ошибки после reload и основных действий; отличать ошибки расширений браузера от ошибок приложения.
- Публикация: после отдельного разрешения пользователя создать/проверить Git-репозиторий, commit/push main, Settings → Pages → GitHub Actions, дождаться подтверждённого статуса workflow через доступный интерфейс, проверить публичный сайт и прямые hash-ссылки. Не утверждать публикацию без подтверждения.

### Формат итогового ответа Codex (максимум ~12 строк)

- P0: что исправлено, что заблокировано.
- P1/P2: что сделано, что отложено.
- Изображения: подключение комплекта V4 (товарные фото, материалы по цветам), какие фактические файлы подключены, каких нет.
- Lint/build: точный итог.
- Browser/Console: что реально проверено и что требует ручной проверки.
- 3–5 ключевых изменённых файлов и команда запуска `npm.cmd run dev`.

**Начинай с P0 и выполняй изменения, не пересказывай документ.**
