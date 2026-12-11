// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Какой файл в src/routes создаёт страницу, доступную по адресу /about?",
    "options": [
      "src/routes/about/page.svelte",
      "src/routes/+about.svelte",
      "src/routes/about/+page.svelte",
      "src/server/routes/about.js"
    ],
    "correctIndex": 2,
    "explanation": "Файл +page.svelte отрисовывает страницу, URL которой соответствует каталогу маршрута. Имя файла и родительская папка определяют путь.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Что отдаёт файл src/routes/+page.svelte?",
    "options": [
      "Перенаправление на /home",
      "Только ответ API",
      "Страницу 404",
      "Главную страницу по адресу /"
    ],
    "correctIndex": 3,
    "explanation": "Корневой +page.svelte соответствует корневому маршруту, поэтому отдаёт главную страницу по адресу /.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Как объявляется динамический сегмент маршрута для значения, например slug записи блога?",
    "options": [
      "Папка с именем [slug]",
      "Папка с именем {slug}",
      "Папка с именем $slug",
      "Строка запроса ?slug="
    ],
    "correctIndex": 0,
    "explanation": "Квадратные скобки в имени папки объявляют динамический параметр, впоследствии доступный как params.slug. Фигурные скобки и префиксы $ не являются синтаксисом параметров маршрута.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Какой это тип сегмента — [...path] в имени папки маршрута?",
    "options": [
      "Необязательный одиночный сегмент",
      "Сегмент с регулярным выражением",
      "Rest-параметр, захватывающий ноль или более сегментов пути",
      "Статический литеральный сегмент"
    ],
    "correctIndex": 2,
    "explanation": "Rest-параметр захватывает все оставшиеся сегменты как одну строку. Он используется для маршрутов catch-all, например путей к файлам или страниц документации.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Как объявить необязательный параметр маршрута в SvelteKit?",
    "options": [
      "С помощью круглых скобок, например (lang)",
      "С помощью двойных квадратных скобок, например [[lang]]",
      "С завершающим вопросительным знаком, например lang?",
      "С ведущим двоеточием, например :lang"
    ],
    "correctIndex": 1,
    "explanation": "Сегменты в двойных скобках необязательны: [[lang]] соответствует маршрутам как с этим сегментом, так и без него. Круглые скобки вместо этого объявляют группы маршрутов.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Как папка группы маршрутов, например (marketing), влияет на URL?",
    "options": [
      "Добавляет /marketing к каждому URL",
      "Делает маршруты приватными",
      "Отключает пререндеринг для её дочерних элементов",
      "Организует файлы, не добавляя сегмент URL"
    ],
    "correctIndex": 3,
    "explanation": "Папка в круглых скобках — это группа маршрутов: её имя не появляется в URL. Группы позволяют применять разные макеты к пересекающимся пространствам URL.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Какой файл определяет серверный эндпоинт для маршрута /api/items?",
    "options": [
      "src/routes/api/items/+page.server.js",
      "src/routes/api/items/+server.js с экспортированными обработчиками запросов",
      "src/routes/api/items.js",
      "src/server/api/items.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Файлы +server.js экспортируют обработчики, такие как GET или POST, возвращающие объекты Response. Серверные файлы страниц вместо этого передают данные и действия в +page.svelte.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "api-endpoints"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Когда два маршрута могли бы соответствовать URL, какой побеждает: статический сегмент или динамический сегмент [param]?",
    "options": [
      "Статический сегмент",
      "Динамический сегмент",
      "[param] только если его load выполняется первым",
      "Они неоднозначны, и отрисовываются оба"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit сортирует маршруты по специфичности, поэтому точное статическое совпадение имеет приоритет над динамическим параметром на том же уровне.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Какой файл необходим маршруту, чтобы быть конечной страницей, а не только уровнем макета?",
    "options": [
      "Только файл +layout.svelte",
      "Запись в svelte.config.js",
      "Файл +page.svelte (или эндпоинт +server.js) в папке маршрута",
      "Файл index.html в корне проекта"
    ],
    "correctIndex": 2,
    "explanation": "Макеты оборачивают дочерние маршруты, но сами не создают страницу. Конечной странице нужен +page.svelte, а конечному эндпоинту — +server.js.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Как ограничить динамический параметр известными значениями, такими как 'new' или 'edit'?",
    "options": [
      "Классом CSS на папке",
      "Записью в package.json",
      "Только строками запроса",
      "Matcher-ом параметра, экспортированным из файла matchers"
    ],
    "correctIndex": 3,
    "explanation": "Модуль matcher в каталоге src/params проверяет значения параметров при сопоставлении маршрутов. Несовпадающие значения переходят к другим маршрутам или к 404.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Что отрисовывает компонент +layout.svelte?",
    "options": [
      "Общий UI, такой как заголовок, при этом дочерние страницы отрисовываются в его слот",
      "Только страницу ошибки",
      "Содержимое svelte.config.js",
      "Ответ API в формате JSON"
    ],
    "correctIndex": 0,
    "explanation": "Макет оборачивает вложенные страницы и макеты, отрисовывая дочернее содержимое через {@render children()}. Поэтому изменения макета сохраняются при навигациях внутри его поддерева.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Как макеты вкладываются в SvelteKit?",
    "options": [
      "Макеты заменяются только самым глубоким макетом",
      "Для вложения требуются явные импорты в каждой странице",
      "Дочерний макет или страница отрисовывается внутри каждого макета-предка вплоть до корневого макета",
      "Макеты вкладываются только на один уровень глубины"
    ],
    "correctIndex": 2,
    "explanation": "Наследование макетов следует дереву папок: корневой макет оборачивает всё, а каждый вложенный макет оборачивает своих потомков. Более глубокие маршруты могут сбросить эту цепочку.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Как страница может отказаться от родительского макета и отрисовываться непосредственно под корневым макетом?",
    "options": [
      "Добавив layout={false} в разметку",
      "Сбросив цепочку макетов, например файл с именем +page@.svelte на нужном уровне",
      "Не импортируя макет в страницу",
      "Обернув страницу в группу маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Синтаксис сброса @ прерывает наследование макетов на выбранном предке. +page@.svelte отрисовывает страницу только под корневым макетом.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Где в дочерней странице появляются данные макета, загруженные родительским +layout.server.js?",
    "options": [
      "Только внутри родительского компонента макета",
      "Только в +error.svelte",
      "Нигде, если явно не импортировать",
      "Объединяются с данными, доступными дочерней странице и её макетам"
    ],
    "correctIndex": 3,
    "explanation": "Данные load из макетов и страницы объединяются, при этом более глубокие функции load могут перезаписывать ключи с одинаковыми именами. Дочерние компоненты также получают данные от предков.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Какова цель корневого +layout.svelte в типичном приложении SvelteKit?",
    "options": [
      "Определять эндпоинты API",
      "Предоставлять оболочку документа, глобальные стили и общий каркас для всех маршрутов",
      "Заменять svelte.config.js",
      "Хранить серверные секреты"
    ],
    "correctIndex": 1,
    "explanation": "Корневой макет — самая внешняя обёртка, обычно предоставляющая семантические ориентиры, глобальный CSS и загрузку meta или шрифтов. Каждый маршрут отрисовывается внутри него, если не сброшен.",
    "docUrl": "https://svelte.dev/docs/kit/project-structure",
    "topics": [
      "layouts-and-pages",
      "sveltekit-config"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "В Svelte 5 как компонент макета получает отрисованное дочернее содержимое через props?",
    "options": [
      "Prop children, вызываемый как {@render children()}",
      "Только через <slot />",
      "Через export let children в виде строки",
      "Через ключ контекста с именем children"
    ],
    "correctIndex": 0,
    "explanation": "Макеты в Svelte 5 получают prop children, который является сниппетом. Его отрисовка через {@render children()} вставляет содержимое вложенной страницы.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Что происходит с общим корневым макетом при клиентской навигации между страницами-сиблингами?",
    "options": [
      "Он перезагружает весь документ",
      "Он размонтируется и монтируется заново каждый раз",
      "Он остаётся смонтированным и не пересоздаётся",
      "Он заменяется на +error.svelte"
    ],
    "correctIndex": 2,
    "explanation": "Клиентская навигация повторно использует постоянные макеты, поэтому заголовки и состояние сохраняются при смене страниц. Меняется только внутреннее содержимое.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "navigation"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Какие файлы могут сбрасывать наследование макетов с помощью синтаксиса @?",
    "options": [
      "Только файлы +server.js",
      "Только файлы в src/lib",
      "Только записи в svelte.config.js",
      "Файлы макетов и страниц, например +layout@.svelte или +page@root.svelte"
    ],
    "correctIndex": 3,
    "explanation": "Любой файл макета или страницы может назвать предка, до которого сбрасывается наследование, с помощью @. +page@root.svelte отрисовывается только под корневым макетом.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Что группа маршрутов позволяет делать такого, чего не может один корневой макет?",
    "options": [
      "Применять разные макеты к пространствам URL сиблингов, например маркетинговый сайт и оболочку приложения",
      "Создавать URL со скобками",
      "Пропускать корневой макет во всех случаях",
      "Делать страницы приватными по имени группы"
    ],
    "correctIndex": 0,
    "explanation": "Группы разделяют маршруты, не влияя на URL, поэтому у каждого раздела может быть свой макет. Это позволяет, например, соседствовать оболочкам (app) и (marketing).",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Как SvelteKit решает, какие макеты применяются к конкретной странице?",
    "options": [
      "По импортам, объявленным в файле страницы",
      "По порядку ссылок в подвале",
      "Проходя по папкам маршрутов от корня вниз до папки страницы",
      "По записям в массиве макетов в app.html"
    ],
    "correctIndex": 2,
    "explanation": "Применение макетов полностью определяется файловой системой: каждый макет-предок +layout.svelte оборачивает маршрут до границы сброса. Импорт в странице не нужен.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Какова основная задача load-функции в SvelteKit?",
    "options": [
      "Стилизовать компоненты",
      "Загружать или вычислять данные для страницы или макета перед их отрисовкой",
      "Определять анимации",
      "Заменять form actions"
    ],
    "correctIndex": 1,
    "explanation": "Load-функции возвращают данные, которые передаются в виде props в +page.svelte и +layout.svelte. Они могут запрашивать API, обращаться к базам данных на сервере и вызывать перенаправления или ошибки.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Какой load-файл выполняется только на сервере?",
    "options": [
      "+page.js",
      "Любой load внутри файла .svelte",
      "Сам +page.svelte",
      "+page.server.js (или +layout.server.js)"
    ],
    "correctIndex": 3,
    "explanation": "Серверные load-файлы выполняются исключительно на сервере, где могут обращаться к секретам и базам данных. Универсальные load в +page.js выполняются на сервере при начальном запросе и на клиенте далее.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Какой аргумент получает серверная load-функция, включающий cookies, url и params?",
    "options": [
      "Специальный store $load",
      "Объект события, передаваемый в load-функцию",
      "Глобальные переменные window",
      "Строку отрисованного HTML"
    ],
    "correctIndex": 1,
    "explanation": "Load-функции получают событие с params, url, fetch, platform, cookies (только на сервере) и другим. Обычный шаблон — деструктуризация нужных полей.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "cookies-and-session"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Когда выполняется универсальная load в +page.js?",
    "options": [
      "На сервере при начальной загрузке и в браузере при последующих клиентских навигациях",
      "Только в браузере, всегда",
      "Только во время сборки",
      "Только когда компонент явно её импортирует"
    ],
    "correctIndex": 0,
    "explanation": "Универсальные load выполняются там, где происходит навигация: на сервере при первом запросе, затем в браузере при клиентских переходах. Серверные load всегда выполняются на сервере.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Как сделать данные родительского макета доступными внутри load страницы без повторной загрузки?",
    "options": [
      "Импортировав файл макета",
      "Прочитав store $page",
      "Вызвав await parent() внутри load-функции",
      "Передав props между load-файлами"
    ],
    "correctIndex": 2,
    "explanation": "parent() возвращает данные из load макетов-предков. Это позволяет load страницы зависеть от данных сессии или пользователя, загруженных один раз в корневом макете.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Что происходит, когда load-функция выбрасывает redirect(302, '/login')?",
    "options": [
      "Страница отрисовывается с предупреждающим баннером",
      "Страница ошибки показывает 302",
      "Load молча игнорируется",
      "Маршрутизатор переходит на /login вместо отрисовки страницы"
    ],
    "correctIndex": 3,
    "explanation": "Выброс redirect из load прерывает отрисовку и отправляет пользователя по целевому адресу. Используйте это для проверок авторизации и постоянных перемещений.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Какое утверждение о возвращаемых значениях load верно?",
    "options": [
      "Результаты серверного load должны быть сериализуемыми при отправке клиенту (devalue обрабатывает Date, Map и т. д.)",
      "Load может возвращать функции и экземпляры классов в браузер",
      "Load может возвращать только строки",
      "Возвраты load игнорируются в макетах"
    ],
    "correctIndex": 0,
    "explanation": "Данные, пересекающие границу от сервера к клиенту, сериализуются с помощью devalue, который поддерживает богатые типы, но не функции. Универсальные load на клиенте хранят значения в памяти.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Как load получает параметры поиска текущего URL?",
    "options": [
      "Только через window.location",
      "Неявно через params.q",
      "Через аргумент url, например url.searchParams.get('q')",
      "Через prop form"
    ],
    "correctIndex": 2,
    "explanation": "Событийный url — это объект URL, поэтому searchParams открывает доступ к значениям запроса. Это работает и в серверных, и в универсальных load.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Почему загрузку данных стоит помещать в серверный load, а не в универсальный?",
    "options": [
      "Он работает быстрее во всех случаях",
      "Он может использовать секреты, базы данных и приватные ключи API, которые никогда не должны попадать в браузер",
      "Он пропускает сериализацию",
      "Он отключает клиентскую навигацию"
    ],
    "correctIndex": 1,
    "explanation": "Серверные load выполняются в доверенной среде, поэтому учётные данные и прямой доступ к базе там безопасны. Универсальные load должны считать любой встроенный ключ публичным.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "environment-variables"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Как load-функция может сохранять свои данные актуальными после мутации, конкретно, а не перезагружая всё подряд?",
    "options": [
      "Вызвав location.reload()",
      "Всегда используя invalidateAll()",
      "Данные load никогда нельзя обновить",
      "Объявив зависимости через depends() и инвалидировав именно этот ключ"
    ],
    "correctIndex": 3,
    "explanation": "depends('app:data') помечает данные load; invalidate('app:data') повторно запускает только load, объявившие её. invalidateAll() — более грубый вариант с перезагрузкой всего.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Какую роль играет действие по умолчанию у form action?",
    "options": [
      "Оно обрабатывает все GET-запросы",
      "Оно обрабатывает обычный POST на URL страницы, когда в ?/ не указано именованное действие",
      "Оно заменяет load-функции",
      "Оно выполняется только в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Экспортированное действие по умолчанию принимает отправки форм на сам маршрут страницы. Именованные действия выбираются через ?/name в атрибуте action формы.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Где должны определяться form actions в SvelteKit?",
    "options": [
      "В файле +page.server.js, экспортирующем объект actions",
      "В +page.js",
      "Внутри компонента +page.svelte",
      "В обработчиках GET в +server.js"
    ],
    "correctIndex": 0,
    "explanation": "Действия — это серверные обработчики, привязанные к маршруту страницы. Они получают событие запроса, могут читать FormData, устанавливать cookies и возвращать fail() или redirect().",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Как именованное form action вызывается из разметки?",
    "options": [
      "С помощью action='/login' на странице",
      "Вызвав функцию только из onsubmit",
      "С помощью URL действия формы, такого как ?/login",
      "С помощью data-атрибута на кнопке"
    ],
    "correctIndex": 2,
    "explanation": "Именованные действия адресуются добавлением ?/name к URL страницы в action формы. Соответствующий ключ в экспортированном объекте actions обрабатывает POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Что делает возврат fail(400, { error: '...' }) из действия?",
    "options": [
      "Выбрасывает страницу ошибки 400",
      "Перенаправляет на /error",
      "Молча сохраняет объект",
      "Переотрисовывает страницу с этими данными, доступными как prop form, с указанным статусом"
    ],
    "correctIndex": 3,
    "explanation": "fail() — это путь ошибки валидации: он возвращает ошибки и введённые данные, чтобы страница могла их показать, не теряя своё состояние. Он не выбрасывает исключение.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Почему успешное изменяющее form action обычно должно перенаправлять после POST?",
    "options": [
      "Шаблон Post/Redirect/Get предотвращает дубли отправок при обновлении и даёт чистый URL для шаринга",
      "Перенаправления требуются спецификацией HTTP для POST",
      "Это позволяет избежать повторного запуска load",
      "Это делает действие декларативным"
    ],
    "correctIndex": 0,
    "explanation": "Перенаправление после мутации не даёт обновлению браузера повторно отправить форму. Следующий GET затем запускает load со свежими данными.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Как компонент страницы получает данные, возвращённые успешным действием?",
    "options": [
      "Только через prop data",
      "Только через store состояния $app",
      "Через prop form (данные формы, возвращённые действием)",
      "Они автоматически отбрасываются"
    ],
    "correctIndex": 2,
    "explanation": "Значения, возвращённые действиями, появляются как prop form в +page.svelte. Ошибки валидации от fail() приходят тем же путём и различаются по форме.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Как действие читает отправленные поля из формы?",
    "options": [
      "Через event.params.form",
      "Через await request.formData(), затем formData.get('fieldName')",
      "Через url.searchParams для тел POST",
      "Через глобальный store FormData"
    ],
    "correctIndex": 1,
    "explanation": "Событие запроса предоставляет разобранное тело через request.formData(). Каждый именованный ввод становится записью, доступной через get().",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "На какой метод HTTP отвечают form actions SvelteKit?",
    "options": [
      "На GET и POST одинаково",
      "PUT",
      "DELETE",
      "POST"
    ],
    "correctIndex": 3,
    "explanation": "Действия обрабатывают отправки POST; GET на тот же URL вместо этого запускает load. Такое разделение позволяет поисковым формам использовать GET, а мутациям — действия POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "data-fetching"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Какую проблему решает серверная валидация в действии?",
    "options": [
      "Она делает формы доступными",
      "Клиентскую валидацию можно обойти, поэтому сервер должен повторно проверять типы, диапазоны и права",
      "Она отменяет необходимость в подписях",
      "Она отключает прогрессивное улучшение"
    ],
    "correctIndex": 1,
    "explanation": "Всё, что гарантируется только в браузере, можно пропустить с помощью curl или отключённых скриптов. Действия должны валидировать и очищать ввод так, как будто он враждебен.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Что происходит, если форма делает POST на страницу, чей +page.server.js не экспортирует действий?",
    "options": [
      "SvelteKit отвечает ошибкой (405/обработка неизвестного действия) вместо запуска действия",
      "Ближайший load макета выполняется как действие",
      "Форма молча завершается успешно",
      "Придумывается действие по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Без экспортированного объекта actions нет обработчика для POST. Убедитесь, что серверный файл целевой страницы экспортирует действие, названное формой.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Что даёт возврат Response с типом содержимого JSON в эндпоинте?",
    "options": [
      "Отрисовывает страницу со стилизацией JSON",
      "Перенаправляет на страницу документации API",
      "Отдаёт машиночитаемый ответ API по этому маршруту",
      "Сохраняет данные в сессии"
    ],
    "correctIndex": 2,
    "explanation": "Эндпоинты возвращают стандартные объекты Response; json() из @sveltejs/kit устанавливает тело и тип содержимого. Клиенты запрашивают его как любой другой API.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Для каких методов эндпоинт +server.js может экспортировать обработчики?",
    "options": [
      "Только GET",
      "Только POST и GET",
      "Для любого имени; маршрутизатор выводит его сам",
      "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS (в виде экспортированных функций)"
    ],
    "correctIndex": 3,
    "explanation": "Каждая экспортированная функция в верхнем регистре соответствует этому методу HTTP для маршрута. Неподдерживаемые методы автоматически получают ответ 405.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Какой аргумент получает обработчик эндпоинта?",
    "options": [
      "Событие запроса с params, request, url, cookies, locals и platform",
      "Только сырые объекты Node req/res",
      "Никаких аргументов; используются глобальные переменные",
      "Объект props, как у компонентов"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики получают то же событие запроса, что и load и действия. Деструктурируйте нужное, например ({ params, request, cookies }).",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Как должен отвечать эндпоинт, когда запрашиваемый ресурс не существует?",
    "options": [
      "Возвращать 200 с телом строки ошибки",
      "Перенаправлять на главную страницу",
      "Возвращать Response со статусом 404 (или выбрасывать error(404, ...))",
      "Возвращать 500 для всех промахов"
    ],
    "correctIndex": 2,
    "explanation": "Корректный статус 404 сигнализирует клиентам и мониторингу об отсутствии. error() выдаёт стилизованную страницу ошибки при навигациях и JSON-подобное тело для вызовов API.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Что должно быть истинно, чтобы GET-эндпоинт пререндерился во время сборки?",
    "options": [
      "Он использует adapter-node",
      "Он экспортирует prerender = true и возвращает только сериализуемые, обходимые данные",
      "Он устанавливает ssr = false",
      "Он назван +server.js в src/lib"
    ],
    "correctIndex": 1,
    "explanation": "Пререндеренные эндпоинты запрашиваются во время сборки и записываются на диск. Их ответы должны быть достаточно детерминированными для фиксации и не зависеть от состояния конкретного запроса.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "ssr-prerendering"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "В каком файле следует держать логику, общую для нескольких эндпоинтов, например проверки авторизации?",
    "options": [
      "В компоненте +page.svelte",
      "src/lib/public.js, импортируемый везде",
      "В корневом +layout.svelte",
      "В серверном модуле в src/lib/server, импортируемом обработчиками"
    ],
    "correctIndex": 3,
    "explanation": "Код в src/lib/server может импортироваться только серверным кодом, что удерживает секреты вне клиентского бандла. Общие помощники эндпоинтов принадлежат туда.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "environment-variables"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Как в SvelteKit эндпоинт может установить cookie в своём ответе?",
    "options": [
      "Только добавив заголовок Set-Cookie вручную",
      "Через cookies.set(...) из события запроса перед возвратом Response",
      "Cookies можно устанавливать только в hooks",
      "Через document.cookie в обработчике"
    ],
    "correctIndex": 1,
    "explanation": "API cookies из события корректно устанавливает заголовки за вас, включая обработку path. Ручные заголовки тоже работают, но обходят его гарантии.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Что даёт аргумент url в обработчике эндпоинта?",
    "options": [
      "Объект URL текущего запроса, включая параметры поиска и origin",
      "Данные страницы-источника перехода",
      "Только строку pathname",
      "Store Svelte"
    ],
    "correctIndex": 0,
    "explanation": "url.searchParams и url.pathname дают структурированный доступ к цели запроса. Относительные fetch на сервере также автоматически разрешаются относительно этого origin.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Почему обычно неправильно реализовывать мутацию как GET-эндпоинт?",
    "options": [
      "GET не может возвращать JSON",
      "Обработчики GET не могут обращаться к cookies",
      "GET должен быть безопасным/идемпотентным; краулеры, префетчеры и повторы могут запускать его непреднамеренно",
      "GET всегда медленнее"
    ],
    "correctIndex": 2,
    "explanation": "Семантика HTTP обещает, что GET не имеет побочных эффектов. Мутации принадлежат эндпоинтам POST (или PUT/PATCH/DELETE) или form actions.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "form-actions"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Какой статус возвращает SvelteKit для метода эндпоинта без экспортированного обработчика?",
    "options": [
      "404 Not Found",
      "200 с пустым телом",
      "500 Internal Server Error",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "Если файл +server.js существует, но в нём нет, например, DELETE, запросы этим методом получат 405. Полностью отсутствующий маршрут вместо этого был бы 404.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Дано src/routes/blog/[slug]/+page.svelte; переход на /blog/hello-world устанавливает params.slug в какое значение?",
    "options": [
      "'hello-world'",
      "'blog'",
      "undefined",
      "'hello-world/' hash"
    ],
    "correctIndex": 0,
    "explanation": "Папка [slug] захватывает этот сегмент URL. Load-функции и страницы читают его из params.slug.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Код: выполняется preload fetch('/about'), затем пользователь нажимает ссылку href='/pricing?utm=1'. Какой маршрут соответствует?",
    "options": [
      "404 из-за строки запроса",
      "Страница группы /(pricing)",
      "Страница /pricing с url.searchParams utm=1",
      "Снова страница /about"
    ],
    "correctIndex": 2,
    "explanation": "Строки запроса не участвуют в сопоставлении маршрутов. Папка /pricing соответствует, а запрос можно прочитать через url.searchParams в load.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Файлы: src/routes/(app)/dashboard/+page.svelte и src/routes/(marketing)/pricing/+page.svelte. Какие URL они отдают?",
    "options": [
      "/app/dashboard и /marketing/pricing",
      "/dashboard и /pricing (группы не добавляют сегмент)",
      "/(app)/dashboard и /(marketing)/pricing",
      "Только один из них; группы конфликтуют"
    ],
    "correctIndex": 1,
    "explanation": "Папки в круглых скобках невидимы в URL. Обе страницы сосуществуют, поскольку их реальные пути различаются.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Сниппет: export async function load({ params }) { return { post: posts[params.id] }; } с маршрутом /posts/[id]. Для /posts/42 posts получает какой ключ?",
    "options": [
      "Число 42",
      "undefined без matcher",
      "'posts/42'",
      "Строку '42'"
    ],
    "correctIndex": 3,
    "explanation": "Параметры маршрута всегда являются строками из URL. Преобразуйте явно, если нужно числовое сравнение.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Файлы маршрута: src/routes/[[lang]]/+page.svelte. Соответствует ли / этой странице?",
    "options": [
      "Нет, [[lang]] требует перенаправления по умолчанию",
      "Да, необязательный сегмент можно пропустить",
      "Только если lang установлен в cookies",
      "Нет, корню нужен собственный +page.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Двойные скобки делают сегмент необязательным, поэтому / соответствует при lang в undefined. /en соответствовал бы при lang='en'.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "src/routes/docs/[...rest]/+page.svelte. Для /docs/a/b/c чему равен params.rest?",
    "options": [
      "'a/b/c'",
      "['a','b','c'] в виде массива",
      "Только 'a'",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Rest-параметры объединяют оставшиеся сегменты в одну строку, разделённую слэшами. Разделите по '/', если нужны отдельные части.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Ссылка указывает на /products/new, и существуют обе страницы products/new/+page.svelte и products/[id]/+page.svelte. Какая отрисовывается?",
    "options": [
      "Страница [id] с id='new'",
      "Ошибка неоднозначности 500",
      "Статическая страница new",
      "Только корневой макет"
    ],
    "correctIndex": 2,
    "explanation": "Статические сегменты превосходят динамические при сопоставлении. Страница [id] всё равно обслуживала бы /products/123.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Код в +page.server.js: if (!event.locals.user) throw redirect(307, '/login'); Что происходит для анонимного посетителя?",
    "options": [
      "Страница отрисовывается без данных пользователя",
      "Показывается страница ошибки 307",
      "Load выполняется дважды",
      "Навигация перенаправляет на /login до отрисовки"
    ],
    "correctIndex": 3,
    "explanation": "Redirect, выброшенный из load/действий, прерывает выполнение и переходит к цели с указанным статусом. 307 сохраняет метод; 302/303 распространены для GET-потоков.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Файлы: src/routes/+layout@.svelte только в группе (admin). Что даёт @. для страниц в этой группе?",
    "options": [
      "Страницы пропускают промежуточные макеты и отрисовываются под корневым макетом",
      "Он удаляет корневой макет для всех",
      "Он заставляет сегмент группы появиться в URL",
      "Он отключает гидратацию"
    ],
    "correctIndex": 0,
    "explanation": "Завершающий @. сбрасывает наследование до ближайшего предка выше цепочки папок файла, как указано, — здесь фактически до корневого макета. Промежуточные макеты обходятся.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages",
      "ssr-prerendering"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Маршрут: src/routes/shop/[category]/[item]/+page.svelte. Переход на /shop/shoes/runner даёт params...?",
    "options": [
      "{ category: 'shop/runner' }",
      "{ id: 'shoes/runner' }",
      "{ category: 'shoes', item: 'runner' }",
      "Установлен только item"
    ],
    "correctIndex": 2,
    "explanation": "Каждая папка в скобках вносит один именованный параметр. Несколько динамических сегментов естественно вкладываются по глубине.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Сниппет в +layout.svelte (Svelte 5): let { children } = $props(); Что должна включать разметка, чтобы показать страницу?",
    "options": [
      "<slot />",
      "{@render children()}",
      "{children} как текст",
      "Ничего; children отрисовывается автоматически"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 передаёт дочернее содержимое как prop-сниппет. Его отрисовка через {@render children()} помещает вложенную страницу.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Корневой +layout.server.js возвращает { user }. Дочерний +page.svelte получает data с...",
    "options": [
      "Только результатом собственного load страницы",
      "Ничем; макеты хранят данные приватно",
      "user только после обновления",
      "user, объединённым, если только load страницы не перезапишет тот же ключ"
    ],
    "correctIndex": 3,
    "explanation": "Данные макета текут вниз и объединяются в данные страницы. Более глубокий load, возвращающий собственный ключ user, побеждает для этой страницы.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Файлы: src/routes/+layout.svelte (заголовок A), src/routes/admin/+layout.svelte (сайдбар), страница admin. Переход на /admin отрисовывает...",
    "options": [
      "Только макет/страницу admin",
      "Заголовок A, затем макет сайдбара, затем страницу admin внутри обоих",
      "Заголовок A заменяется сайдбаром",
      "Сначала страницу admin, макеты после"
    ],
    "correctIndex": 1,
    "explanation": "Макеты вкладываются от корня внутрь по папкам. Страница — самая внутренняя.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Сниппет: <main>{@render children()}</main> в +layout.svelte, но имя файла вместо этого +page.svelte. Результат для дочерних маршрутов?",
    "options": [
      "Это страница, а не макет: дочерние маршруты не отрисовываются внутри неё",
      "Он всё равно автоматически оборачивает детей",
      "Дети отрисовываются дважды",
      "SvelteKit выдаёт ошибку при сборке"
    ],
    "correctIndex": 0,
    "explanation": "Только файлы +layout.svelte действуют как обёртки. Неверно названный +page.svelte создаёт собственный конечный маршрут.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Страница использует +page@root.svelte внутри src/routes/app/settings/. Какие макеты её оборачивают?",
    "options": [
      "Корневой и макет app",
      "Вообще никаких макетов",
      "Только корневой +layout.svelte",
      "Только макет app"
    ],
    "correctIndex": 2,
    "explanation": "Сброс @root пропускает каждый промежуточный макет между корнем и страницей. Корневой макет всё равно применяется.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Код: export async function load({ parent }) { const { session } = await parent(); ... } в load страницы. Где должна загружаться session?",
    "options": [
      "В том же load страницы",
      "В +error.svelte",
      "В svelte.config.js",
      "В load-функции макета-предка"
    ],
    "correctIndex": 3,
    "explanation": "parent() читает данные, возвращённые load макетов-предков. Серверный load корневого макета — типичное место для данных сессии.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages",
      "cookies-and-session"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "У двух групп-сиблингов (shop) и (blog) у каждой свой +layout.svelte с разными заголовками. Переход на корневой /about использует...",
    "options": [
      "Только корневой макет; ни один макет группы не применяется",
      "Оба макета групп",
      "Макет shop по умолчанию",
      "Объединённый заголовок"
    ],
    "correctIndex": 0,
    "explanation": "Макеты групп применяются только к маршрутам внутри их папки. Корневая страница находится вне обеих групп.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Сниппет в макете: {#if $page.url.pathname.startsWith('/admin')} admin nav {/if} (стиль store в Svelte 4). При навигации на /admin/users это обновляется, потому что...",
    "options": [
      "Макеты никогда не переотрисовываются при навигации",
      "Это обновляется только при полной перезагрузке",
      "Store страницы реагирует на изменения URL, повторно вычисляя разметку макета",
      "Макет должен быть перемонтирован"
    ],
    "correctIndex": 2,
    "explanation": "Постоянные макеты остаются смонтированными, но реактивные выражения всё равно повторно выполняются. Каркас, зависящий от пути, поэтому обновляется без перемонтирования.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "navigation"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Конфликт данных макета: load корневого макета возвращает { theme: 'dark' }, load страницы возвращает { theme: 'light' }. Page data.theme равен...?",
    "options": [
      "'dark' — корень всегда побеждает",
      "'light' — более глубокий load побеждает при коллизии ключей",
      "Массиву обоих значений",
      "Ошибке слияния 500"
    ],
    "correctIndex": 1,
    "explanation": "Результаты load объединяются неглубоко: более близкие (глубокие) источники перезаписывают предков для дублирующихся ключей.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Файл src/routes/+layout.svelte содержит только {@render children()} и импорт глобального CSS. Маршрут без +page.svelte под ним отдаёт...",
    "options": [
      "Пустую страницу по этому URL",
      "Макет как самостоятельную страницу",
      "Перенаправление на /",
      "404 для этого конечного маршрута (только макет не создаёт страницу)"
    ],
    "correctIndex": 3,
    "explanation": "Макетам нужна конечная страница или эндпоинт под ними. Без них URL нечего отрисовывать в качестве конечного элемента.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Сниппет: export const load = async ({ fetch }) => { const r = await fetch('/api/items'); return { items: await r.json() }; } в +page.js. На сервере этот fetch...",
    "options": [
      "Падает; относительный fetch только для браузера",
      "Работает с относительным URL, поскольку SvelteKit разрешает его относительно origin запроса",
      "Всегда требует абсолютного URL https",
      "По замыслу обходит cookies"
    ],
    "correctIndex": 1,
    "explanation": "Обёртка fetch в load обрабатывает относительные URL на сервере и пробрасывает cookies. Серверный относительный fetch разрешается относительно origin запроса.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching",
      "api-endpoints"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Код: export async function load({ params, fetch }) { const res = await fetch(`/api/posts/${params.slug}`); if (!res.ok) error(404); return { post: await res.json() }; } При отсутствующем slug пользователь видит...",
    "options": [
      "Ближайший +error.svelte со статусом 404",
      "Пустую страницу",
      "Тело JSON 404 на странице",
      "Только корневой макет без UI ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Выброс error(404) в load отрисовывает ближайшую границу ошибки. JSON в стиле API возникает только когда сам запрос нацелен на эндпоинт.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Универсальный load возвращает Promise без await: return { stream: fetchData() } в +page.server.js. Эффект?",
    "options": [
      "Сборка падает",
      "Promise становится undefined",
      "Страница отрисовывается, пока данные потоково поступают; компонент await-ит promise там, где использует",
      "Серверный load всегда должен await-ить"
    ],
    "correctIndex": 2,
    "explanation": "Возврат promise без await включает стриминг: оболочка отрисовывается сразу, а данные разрешаются позже. Компоненты должны обрабатывать состояние ожидания.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Код: const { data } = await parent(); внутри собственного load в +layout.svelte. Что происходит?",
    "options": [
      "Выбрасывается исключение; parent() только для страниц",
      "Возвращает будущие данные страницы",
      "Запускает цикл перезагрузки",
      "parent() в load макета возвращает данные его макетов-предков (корня)"
    ],
    "correctIndex": 3,
    "explanation": "parent() доступен в любом load и проходит вверх по предкам. В корневом макете предков нет, поэтому вызывать его там бессмысленно.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Load в +page.server.js использует cookies.get('session') и поиск в БД. При дословном переносе в +page.js (универсальный) импорт БД ломается, потому что...",
    "options": [
      "Универсальный load также выполняется в браузере, где серверные модули и секреты недоступны",
      "Универсальный load запрещает fetch",
      "API cookies отличается только именем файла",
      "Код БД медленнее работает на клиенте"
    ],
    "correctIndex": 0,
    "explanation": "Универсальные файлы бандлятся для обеих сред. Импорт $lib/server или секретного env там приводит к падению сборки или утечке.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "environment-variables"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Сниппет: depends('app:cart'); в load, позже invalidate('app:cart') после добавления в корзину. Какие load повторно выполняются?",
    "options": [
      "Каждый load на странице",
      "Никакие; depends носит лишь рекомендательный характер",
      "Только load, объявившие зависимость app:cart",
      "Только load корневого макета"
    ],
    "correctIndex": 2,
    "explanation": "Целевая инвалидация повторно запускает совпадающих зависимых. Используйте invalidateAll() только когда действительно нужно обновить всё.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Load: return { now: new Date() } в +page.server.js; компонент его отображает. После клиентской навигации туда-обратно с кэшированием данные...",
    "options": [
      "Заморожены с самого первого запроса навсегда",
      "Повторно запрашиваются повторным запуском load (с учётом инвалидации) и показывают время на момент навигации",
      "Всегда undefined на клиенте",
      "Обновляются только при жёстком обновлении"
    ],
    "correctIndex": 1,
    "explanation": "Load повторно выполняются при навигации, если SvelteKit не может их переиспользовать; явная инвалидация управляет устареванием. Даты сериализуются и оживают как Date на клиенте.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Код: export async function load({ url }) { return { q: url.searchParams.get('q') ?? '' }; } Переход на /search (без q) даёт q = ...?",
    "options": [
      "null",
      "undefined (падает при отрисовке)",
      "'q'",
      "'' (пустая строка, через fallback ??)"
    ],
    "correctIndex": 3,
    "explanation": "get() возвращает null при отсутствии, поэтому ?? '' подставляет запасное значение. Итоговые данные — { q: '' }.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Серверный load: const session = await getSession(cookies); if (!session) redirect(303, '/login?next=' + url.pathname); Анонимный GET /settings попадает на...",
    "options": [
      "Страницу ошибки 404",
      "/login?next=/settings",
      "/settings с пустыми данными",
      "Цикл обратно на /settings"
    ],
    "correctIndex": 1,
    "explanation": "Выброс redirect в load отправляет браузер к цели. Сохранение next позволяет входу затем вернуть пользователя обратно.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "cookies-and-session",
      "error-handling"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Два load: load корневого макета await-ит медленный запрос сессии; load страницы await-ит parent(). Навигация ждёт...",
    "options": [
      "Сначала сессию (parent блокирует load страницы) — последовательная зависимость",
      "Оба автоматически параллельно",
      "Load страницы побеждает и пропускает сессию",
      "Ничего; parent() мгновенен"
    ],
    "correctIndex": 0,
    "explanation": "await parent() создаёт водопад: load страницы не может продолжиться, пока не разрешатся данные макета. Избегайте его, когда данные действительно не нужны.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Код: export const actions = { default: async ({ request }) => { const d = await request.formData(); return { name: d.get('name') }; } }; Разметка формы постит в '.' Что обновляется?",
    "options": [
      "Поле store $page",
      "Ничего без enhance на JS",
      "Prop form страницы становится { name: <значение> }",
      "Меняется только URL"
    ],
    "correctIndex": 2,
    "explanation": "Без enhance POST — это полная отправка формы; результат действия приходит как prop form при переотрисовке. С enhance он обновляется без перезагрузки.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Именованное действие: <form method='POST' action='?/subscribe'> и actions = { subscribe: ... }. Нажатие отправки запускает...",
    "options": [
      "Действие по умолчанию",
      "GET-эндпоинт",
      "/subscribe как новый маршрут",
      "Действие subscribe в +page.server.js"
    ],
    "correctIndex": 3,
    "explanation": "?/subscribe выбирает именованный ключ. Он не создаёт сегмент URL /subscribe.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "routing"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Код действия: const email = data.get('email'); if (!email?.includes('@')) return fail(400, { error: 'Invalid email', email }); При неверном вводе страница может...",
    "options": [
      "Прочитать form.error и form.email, чтобы показать сообщение и заполнить ввод заново",
      "Поймать только выброшенную страницу 400",
      "Автоматически прочитать это из prop data",
      "Это теряется, если не сохранить в cookie"
    ],
    "correctIndex": 0,
    "explanation": "Данные fail() объединяются в prop form. Возврат полей обратно позволяет повторно заполнить вводы после неудачной отправки.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms",
      "error-handling"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Сниппет: if (success) redirect(303, '/thanks'); — почему здесь 303, а не 302?",
    "options": [
      "303 требуется для cookies",
      "302 отрисовал бы страницу thanks инлайн",
      "303 заставляет последующий запрос быть GET, чисто завершая Post/Redirect/Get",
      "303 отключает действие"
    ],
    "correctIndex": 2,
    "explanation": "После POST статус 303 превращает перенаправление в GET, чтобы обновление повторно делало GET цели вместо повторной отправки. Статусы 302 могут сохранять странное поведение браузера.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Форма: <form method='POST' use:enhance> с действием, возвращающим fail(400,...). При включённом JS при неудаче...",
    "options": [
      "Всегда происходит навигация на всю страницу",
      "Страница обновляется через семантику applyAction: prop form получает данные неудачи без полной перезагрузки",
      "Неудача проглатывается",
      "Браузер показывает сырой JSON"
    ],
    "correctIndex": 1,
    "explanation": "enhance перехватывает отправку, постит через fetch, затем по умолчанию применяет результат (включая неудачи) к состоянию страницы. Без JS происходит обычный POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Код: const file = data.get('avatar'); file — это File в действии с enctype='multipart/form-data'. Чтобы сохранить его, обычно...",
    "options": [
      "Вставляют объект File напрямую в SQL",
      "SvelteKit уже сохранил его",
      "Получают через url.searchParams",
      "Читают его arrayBuffer()/stream на сервере и пишут в хранилище/БД"
    ],
    "correctIndex": 3,
    "explanation": "Записи файлов приходят как Blob/File в FormData. Серверный код стримит или буферизует их в выбранное вами хранилище.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Действие читает data.getAll('tag') из чекбоксов с именем tag. При двух отмеченных боксах вы получаете...",
    "options": [
      "Всегда только первое значение",
      "Массив обоих значений (FormData.getAll)",
      "Строку, объединённую запятыми",
      "Ошибку"
    ],
    "correctIndex": 1,
    "explanation": "Повторяющиеся имена собираются в несколько записей; getAll возвращает их все. get() в одиночку возвращает только первую.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Форма использует method='GET' action='/search'. Какой код SvelteKit видит q=shoes?",
    "options": [
      "Load страницы через url.searchParams.get('q')",
      "Form action",
      "Только колбэк отправителя enhance",
      "params.q"
    ],
    "correctIndex": 0,
    "explanation": "GET-формы навигируют со строками запроса; load читает их из url. Действия только для POST и не вызываются.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "data-fetching",
      "routing"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Код действия: await db.insert(...); redirect(303, '/items'); Пользователь быстро дважды нажимает отправку. SvelteKit гарантирует...",
    "options": [
      "Выполнение ровно один раз",
      "Второй клик ставится в очередь как GET",
      "Ничего автоматического — оба POST могут выполниться, если вы не добавите идемпотентность/отключающие элементы управления",
      "enhance по умолчанию дебаунсит"
    ],
    "correctIndex": 2,
    "explanation": "Действия выполняются на каждый полученный запрос. Предотвращайте дубли отключённым состоянием, ключами идемпотентности или уникальными ограничениями.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Сниппет: export const actions = { login: async (...) => {...} }, но action формы равен '?/logout'. Результат?",
    "options": [
      "Действие login выполняется как запасное",
      "Поведение по умолчанию перенаправляет на /",
      "SvelteKit угадывает ближайшее имя",
      "Ошибка неизвестного действия для этого POST (нет совпадающего обработчика)"
    ],
    "correctIndex": 3,
    "explanation": "Именованные действия распределяются строго по ключу. Несовпадающий ?/name не откатывается к другому действию.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Код: export function GET({ params }) { return json({ id: params.id }); } на /api/items/[id]. GET /api/items/7 возвращает...",
    "options": [
      "200 JSON { id: '7' }",
      "200 с id 7 в виде числа",
      "HTML-страницу товара 7",
      "404, потому что [id] только для страниц"
    ],
    "correctIndex": 0,
    "explanation": "Параметры из имени папки также поступают в обработчики эндпоинтов в виде строк. json() сериализует объект.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "routing"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Эндпоинт: export async function POST({ request }) { const body = await request.json(); ... } Клиент отправляет невалидный JSON. request.json()...",
    "options": [
      "Молча возвращает null",
      "Возвращает { error: 'bad json' }",
      "Выбрасывает SyntaxError — обработайте его, чтобы вернуть Response 400",
      "SvelteKit автоматически отвечает обработчику 400"
    ],
    "correctIndex": 2,
    "explanation": "Разбор — дело платформы; испорченное тело отклоняет promise. Поймайте его и ответьте 400 с полезным сообщением.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Код: return new Response('ok', { status: 201, headers: { 'x-id': id } }); Клиент наблюдает...",
    "options": [
      "Статус 200; пользовательские заголовки отброшены",
      "Статус 201, тело 'ok' и заголовок x-id",
      "Перенаправление на тот же URL",
      "Ближайшую страницу +page.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Эндпоинты возвращают сырые объекты Response как есть. Статус и заголовки — точно те, что вы задали.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Файл эндпоинта экспортирует только GET. Клиент отправляет DELETE на тот же URL. Ответ — это...",
    "options": [
      "404 Not Found",
      "501 от сервера",
      "Он переходит к странице",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "Маршрут существует, но обработчика метода нет, отсюда 405. Добавьте экспорт DELETE, чтобы поддерживать его.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Сниппет: export const prerender = true; export function GET() { return json({ builtAt: NOW }); } с adapter-static. Эндпоинт...",
    "options": [
      "Обновляет NOW на каждый запрос",
      "Запрашивается при сборке и отдаётся как статический файл с телом времени сборки",
      "Требует adapter-node для работы",
      "Выполняется только в dev"
    ],
    "correctIndex": 1,
    "explanation": "Пререндеренные GET-эндпоинты замораживаются при сборке. NOW — это то, чем он был во время сборки, а не во время запроса.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Обработчик: export function GET({ cookies }) { cookies.set('seen', '1', { path: '/' }); return new Response('ok'); } Браузер сохраняет cookie, потому что...",
    "options": [
      "SvelteKit добавляет Set-Cookie к Response",
      "document.cookie неявно выполняется на сервере",
      "Cookies хранятся в locals",
      "Только действия могут устанавливать cookies"
    ],
    "correctIndex": 0,
    "explanation": "API cookies из события работает в эндпоинтах, load, действиях и hooks. Он добавляет корректный заголовок к вашему Response.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Код: const r = await fetch('/api/cart', { method: 'POST', body: JSON.stringify(item) }); внутри действия. Обработчик POST получает...",
    "options": [
      "Записи request.formData() автоматически",
      "params.item из URL",
      "request.json(), разбирающий строковое тело",
      "Ничего; для POST через fetch нужна страница"
    ],
    "correctIndex": 2,
    "explanation": "fetch отправляет тело как есть; обработчики разбирают его по типу содержимого. Это независимо от form actions.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "form-actions",
      "data-fetching"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Эндпоинт на /api/search/[q]/+server.js с GET, возвращающим результаты для params.q. Добавление +page.svelte в ту же папку делает /api/search/cats...",
    "options": [
      "Отрисовывает страницу и игнорирует эндпоинт для всех запросов",
      "Эндпоинт всегда перекрывает страницу",
      "Сборка падает с понятной ошибкой дублирующего маршрута во всех версиях",
      "Неоднозначно: у маршрута есть и конечная страница, и эндпоинт для GET — предпочитайте отдельные папки для API и страницы"
    ],
    "correctIndex": 3,
    "explanation": "Папка должна предлагать одно основное поведение для GET. Разделение страницы и API на разные маршруты избегает путаницы и сюрпризов согласования.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Сниппет: if (!locals.user?.isAdmin) return json({ error: 'Forbidden' }, { status: 403 }); Анонимный вызывающий получает...",
    "options": [
      "403 JSON, логика обработчика останавливается там",
      "Перенаправление на /login",
      "401 всегда при любой неудаче авторизации",
      "Он продолжает по пути успеха"
    ],
    "correctIndex": 0,
    "explanation": "Ранний возврат с 403 — это стандартный гейт авторизации в эндпоинтах. Используйте 401 для неаутентифицированных, 403 — для аутентифицированных, но не имеющих прав.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Пререндеренный GET-эндпоинт возвращает данные, включая свежесгенерированный токен при каждом вызове. В рантайме пользователи видят...",
    "options": [
      "Уникальный токен на каждый запрос",
      "Никакого токена; пререндер его отбрасывает",
      "Токен, замороженный при сборке, одинаковый для всех посетителей (запах безопасности)",
      "Ротацию токена адаптером"
    ],
    "correctIndex": 2,
    "explanation": "Пререндеринг снимает снимки ответов. Секреты на каждый запрос никогда не должны запекаться в статичный вывод.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "ssr-prerendering",
      "environment-variables"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Какой основной серверный hook в SvelteKit и где он живёт?",
    "options": [
      "handle в src/hooks.server.js, оборачивающий каждый запрос",
      "load в +page.js",
      "onMount в корневом макете",
      "Экспорт middleware в svelte.config.js"
    ],
    "correctIndex": 0,
    "explanation": "handle({ event, resolve }) выполняется на каждый запрос и может аутентифицировать, устанавливать locals и прерывать ответы. sequence() компонует несколько handle.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Как компоновать несколько серверных hooks по порядку?",
    "options": [
      "Экспортировав массив",
      "Вручную вложив импорты в каждый файл",
      "С помощью sequence(hookA, hookB) из @sveltejs/kit/hooks",
      "resolve() выстраивает цепочку автоматически"
    ],
    "correctIndex": 2,
    "explanation": "sequence оборачивает обработчики так, что каждый вызывает resolve, передавая управление внутрь. Первый в списке — самый внешний.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Что handle() может делать с event.locals?",
    "options": [
      "Сохранять данные для всех пользователей как база данных",
      "Прикреплять данные на запрос (например, user, db), которые читают load, действия и эндпоинты",
      "Автоматически показывать секреты клиенту",
      "Полностью заменять cookies"
    ],
    "correctIndex": 1,
    "explanation": "locals — это серверная записная книжка на запрос. Всё чувствительное там остаётся на сервере, если вы явно не вернёте это из load.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Какой hook настраивает серверный ответ при неожиданных ошибках?",
    "options": [
      "Только +error.svelte",
      "Вызовы error() в load",
      "catch в макете",
      "handleError в hooks.server.js / hooks.client.js"
    ],
    "correctIndex": 3,
    "explanation": "handleError получает { error, event } и может логировать, сообщать и формировать возвращаемый объект ошибки. Клиентская версия покрывает сбои на стороне браузера.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Что позволяет делать reroute (в hooks)?",
    "options": [
      "Переименовывать папки во время сборки",
      "Переписывать запрошенный путь на другой маршрут до сопоставления",
      "Перенаправлять каждый GET в POST",
      "Менять вывод адаптера"
    ],
    "correctIndex": 1,
    "explanation": "Hook reroute отображает входящие URL в id маршрутов, позволяя поддерживать легаси-URL без перенаправлений. Он выполняется до разрешения маршрута.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Для чего нужен handleFetch?",
    "options": [
      "Перехватывать вызовы fetch, сделанные в load/эндпоинтах, чтобы добавлять заголовки или переписывать URL",
      "Загружать файлы во время сборки",
      "Лениво загружать компоненты",
      "Усиливать формы"
    ],
    "correctIndex": 0,
    "explanation": "handleFetch оборачивает внутренний fetch, используемый во время SSR, например чтобы прикреплять заголовки авторизации к внутренним вызовам API или проксировать запросы.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "data-fetching"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Где живут клиентские hooks и что там выполняется?",
    "options": [
      "В onMount в +page.svelte",
      "Только в тестах",
      "src/hooks.client.js — например, handleError для ошибок гидратации/браузера",
      "В SvelteKit их не существует"
    ],
    "correctIndex": 2,
    "explanation": "Клиентские hooks обрабатывают сообщаемые браузером ошибки и подобные задачи. Серверные hooks никогда не выполняются в браузере.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Для чего нужна функция init в hooks.server.js?",
    "options": [
      "Авторизация на каждый запрос",
      "Настройка гидратации клиента",
      "Усиление форм",
      "Разовая работа запуска сервера перед обработкой запросов"
    ],
    "correctIndex": 3,
    "explanation": "init выполняется один раз при инициализации серверного модуля, подходит для прогрева кэшей или подключения пулов. Это не на каждый запрос, как handle.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Как handle обычно производит ответ?",
    "options": [
      "Возвратом await resolve(event, options)",
      "Записью напрямую в объект res",
      "Возвратом void; SvelteKit отрисует в любом случае",
      "Через event.respond()"
    ],
    "correctIndex": 0,
    "explanation": "resolve(event) запускает отрисовку/маршрутизацию и возвращает Response. Опции могут трансформировать чанки или задавать пользовательскую обработку respondWith.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Почему загрузку сессии стоит помещать в handle, а не в каждый load?",
    "options": [
      "Load не может читать cookies",
      "Так быстрее печатать",
      "handle выполняется один раз на запрос и заполняет locals для всего нижестоящего серверного кода",
      "Hooks также выполняются в браузере"
    ],
    "correctIndex": 2,
    "explanation": "Один handle заполняет event.locals.user; load/действия/эндпоинты затем совместно используют его без повторного разбора cookies.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Что даёт пререндеринг страницы с помощью export const prerender = true?",
    "options": [
      "Отключает SSR в продакшене",
      "HTML страницы генерируется во время сборки и отдаётся статически",
      "Кэширует страницу на 60 секунд",
      "Влияет только на режим dev"
    ],
    "correctIndex": 1,
    "explanation": "Пререндеренные маршруты отрисовываются во время сборки (обходом от entries) и сохраняются как статические файлы. Серверная отрисовка на посетителя не нужна.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Что позволяет создать полностью статический сайт в SvelteKit?",
    "options": [
      "Только ssr = false с adapter-node",
      "prerender = true без адаптера",
      "csr = false везде",
      "Пререндеринг всех маршрутов плюс adapter-static"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static выдаёт только файлы; каждый маршрут должен быть пререндерабельным (или обрабатываться fallback для SPA). Серверные эндпоинты/действия не могут быть статичными.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Как SvelteKit обнаруживает пререндерабельные страницы для сборки?",
    "options": [
      "Только папки, содержащие +page.server.js",
      "Обходом ссылок от entries пререндеринга (по умолчанию entries включают /)",
      "Вручную перечислены в svelte.config.js",
      "Каждый динамический маршрут автоматически"
    ],
    "correctIndex": 1,
    "explanation": "Пререндерер стартует с entries, следует по ссылкам и снимает снимки достижимых маршрутов. Динамическим страницам нужны entries() для перечисления параметров.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Что делает export const ssr = false для маршрута?",
    "options": [
      "Пропускает серверную отрисовку; страница отрисовывается только в браузере (в стиле SPA)",
      "Полностью отключает JavaScript",
      "Пререндерит во время сборки",
      "Прячет страницу от краулеров"
    ],
    "correctIndex": 0,
    "explanation": "При выключенном ssr сервер отправляет оболочку, а отрисовывает клиент. Полезно для маршрутов только приложения за авторизацией, которым не нужно SEO.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Что делает export const csr = false?",
    "options": [
      "Отключает серверную отрисовку",
      "Глобально предотвращает клиентскую навигацию",
      "Отрисовывает HTML на сервере без клиентского JS гидратации для этого маршрута",
      "Принудительно включает пререндеринг"
    ],
    "correctIndex": 2,
    "explanation": "csr=false поставляет статичный снимок HTML без интерактивности. Подходит для страниц контента, предназначенных только для чтения.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Что такое гидратация в терминах SvelteKit?",
    "options": [
      "Запись HTML на диск",
      "Загрузка данных API",
      "Регистрация service worker",
      "Браузерный JS, прикрепляющий интерактивность к серверно отрисованному HTML"
    ],
    "correctIndex": 3,
    "explanation": "После первой отрисовки SvelteKit гидратирует компоненты, чтобы кнопки и вводы работали, затем обрабатывает навигации в стиле SPA.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Почему страница может обоснованно не пройти пререндеринг?",
    "options": [
      "Её load запрашивает данные на запрос (авторизация, текущее время), которые нельзя заморозить при сборке",
      "Она содержит элемент <form>",
      "Она использует макет",
      "У неё динамический импорт"
    ],
    "correctIndex": 0,
    "explanation": "Всё, зависящее от запроса или настенных часов, даёт разный вывод при каждом визите. Перенесите такие страницы на SSR или отметьте prerender как auto.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Какая настройка prerender по умолчанию, когда не указана?",
    "options": [
      "Всегда true",
      "Всегда false",
      "'auto' — пререндерить только если страница статически достижима/пригодна",
      "Зависит от адаптера"
    ],
    "correctIndex": 2,
    "explanation": "При 'auto' известные статичные страницы пререндерятся, а динамические отрисовываются по требованию. Явное true принуждает к проверкам пригодности.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Как динамический маршрут [slug] можно пререндерить для известных slug?",
    "options": [
      "Перечислить slug в svelte.config.js",
      "Экспортировать entries(), возвращающий [{ slug: 'a' }, { slug: 'b' }]",
      "Добавить их как строки запроса",
      "Установить ssr = false"
    ],
    "correctIndex": 1,
    "explanation": "entries() в серверном модуле маршрута перечисляет комбинации параметров для краулера сборки. Неизвестные slug получат 404 или отрисовку по требованию по конфигурации.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "В SPA с fallback у adapter-static что обслуживает неизвестные глубокие ссылки?",
    "options": [
      "Серверная страница 404, генерируемая на запрос",
      "Ближайший +error.svelte от сервера",
      "Ничего; глубокие ссылки ломаются",
      "Fallback-оболочка HTML, затем управление перехватывает клиентская маршрутизация"
    ],
    "correctIndex": 3,
    "explanation": "Fallback для SPA поставляет один файл оболочки (например, 200.html/index.html), который хост отдаёт для всех путей. Клиентский маршрутизатор затем разрешает настоящий маршрут.",
    "docUrl": "https://svelte.dev/docs/kit/single-page-apps",
    "topics": [
      "ssr-prerendering",
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Какая опция страницы управляет поведением URL с завершающим слэшем?",
    "options": [
      "prerender",
      "trailingSlash ('always' | 'never' | 'ignore')",
      "csr",
      "ssr"
    ],
    "correctIndex": 1,
    "explanation": "trailingSlash нормализует перенаправления между /path и /path/. Выберите одну каноническую форму, чтобы избежать проблем дублирования контента.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Где можно экспортировать опции страницы, такие как ssr и prerender?",
    "options": [
      "Из файлов +page.js/+layout.js/+page.server.js/+server.js (не из компонентов .svelte)",
      "Из script-тегов +page.svelte",
      "Только svelte.config.js",
      "Из meta-тегов app.html"
    ],
    "correctIndex": 0,
    "explanation": "Опции живут в JS-модулях маршрута, чтобы их могли читать и серверные, и клиентские инструменты. Экспорт из .svelte не оказывает эффекта.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Как опции страницы наследуются через макеты к страницам?",
    "options": [
      "Корень всегда перезаписывает детей",
      "Опции никогда не наследуются",
      "Побеждает ближайший экспорт к маршруту; макеты задают значения по умолчанию для детей",
      "Дети объединяют булеву логику ИЛИ"
    ],
    "correctIndex": 2,
    "explanation": "Опции каскадируются вниз по дереву, и применяется ближайшее определение. Страница может повторно включить ssr под макетом, который его отключил.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Что trailingSlash = 'always' делает для маршрута /about?",
    "options": [
      "Создаёт маршрут-папку /about/",
      "Добавляет слэш только в dev",
      "Отключает маршрут /about",
      "Перенаправляет/нормализует к /about/ и пререндерит или отдаёт со слэшем"
    ],
    "correctIndex": 3,
    "explanation": "Опция канонизирует форму URL. Статичные хосты обрабатывают завершающую форму как индекс каталога при пререндеринге.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "deployment"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Может ли prerender быть true на странице, чей load читает cookies для персонализации?",
    "options": [
      "Нет — пререндеренный HTML одинаков для всех; персонализированные страницы не должны требовать пререндеринга",
      "Да, cookies запекаются по пользователю при сборке",
      "Только с adapter-node",
      "Да, если ssr также true"
    ],
    "correctIndex": 0,
    "explanation": "Load, зависящие от cookies, нельзя заморозить. Таким маршрутам нужен SSR (серверная отрисовка на запрос) или клиентская загрузка.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering",
      "cookies-and-session"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Что происходит, если макет задаёт ssr = false, а дочерняя страница задаёт ssr = true?",
    "options": [
      "Ошибка сборки: конфликтующие опции",
      "SSR остаётся выключенным для дочерней страницы",
      "Дочерний маршрут отрисовывается на сервере; побеждает ближайшая опция",
      "500 в рантайме"
    ],
    "correctIndex": 2,
    "explanation": "Опции страниц разрешаются на маршрут по ближайшему определению. Смешение легально и разрешается по близости.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Какая пара опций даёт классическую оболочку SPA для всего приложения?",
    "options": [
      "prerender = true + csr = false",
      "Корневой макет: ssr = false с fallback adapter-static",
      "trailingSlash = 'always' + entries",
      "ssr = false только в dev"
    ],
    "correctIndex": 1,
    "explanation": "Отключение SSR в корне и поставка fallback-оболочки делает каждый маршрут клиентски отрисовываемым. Данные затем должны загружаться на клиенте или из внешнего API.",
    "docUrl": "https://svelte.dev/docs/kit/single-page-apps",
    "topics": [
      "page-options",
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Убирает ли установка csr = false клиентскую навигацию для этой страницы?",
    "options": [
      "Нет, goto() по-прежнему работает бесшовно",
      "Это ломает все ссылки",
      "Ломается только enhance",
      "Ссылки становятся навигациями на всю страницу, поскольку там не выполняется JS гидратации"
    ],
    "correctIndex": 3,
    "explanation": "Без гидратации на этой странице нет SPA-маршрутизатора, поэтому якоря делают обычные загрузки документа. Этот компромисс подходит чисто информационным страницам.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "navigation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Каков риск сочетания prerender = true с серверным load, вызывающим приватный API с секретами?",
    "options": [
      "Никакого; секреты отбрасываются автоматически",
      "Вывод времени сборки может встроить данные, производные от секретов, если load возвращает их на страницу",
      "Сборка падает при любом fetch",
      "Пререндеринг запрещает серверные load"
    ],
    "correctIndex": 1,
    "explanation": "Пререндеренные страницы — это публичные статичные файлы. Никогда не возвращайте секреты из load, питающих пререндеренные маршруты.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Как ведёт себя trailingSlash = 'ignore'?",
    "options": [
      "И /path, и /path/ обслуживаются без перенаправления к канонической форме",
      "Всегда перенаправляет к форме без слэша",
      "404 для URL со слэшем",
      "Работает только с adapter-static"
    ],
    "correctIndex": 0,
    "explanation": "'ignore' оставляет URL как запрошен. Многие приложения выбирают 'never' ради чистых канонических URL.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Почему SvelteKit предоставляет кастомный fetch в load вместо глобального fetch?",
    "options": [
      "Он полифиллит fetch для старых браузеров",
      "Он отключает кэширование",
      "Он разрешает относительные URL на сервере, пробрасывает cookies и надлежащим образом дедуплицирует/кэширует",
      "Он требуется только для JSON"
    ],
    "correctIndex": 2,
    "explanation": "Обёрнутый fetch понимает внутренние маршруты, пробрасывает контекст запроса и питает обнаружение пререндеринга. Предпочитайте его внутри load/эндпоинтов.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Чем последовательная и параллельная загрузка данных различаются в load-функциях?",
    "options": [
      "Load всегда параллелизует за вас",
      "Последовательные await требуются для корректности",
      "Параллельный fetch небезопасен с cookies",
      "Await-ы fetch один за другим выстраивают водопад; Promise.all или promise без await запускают их конкурентно"
    ],
    "correctIndex": 3,
    "explanation": "Независимые fetch должны стартовать вместе: сначала запустите promise, await позже (или стримить). Зависимые данные всё равно должны идти последовательно.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Когда загрузка данных должна жить в серверном load, а когда — fetch в onMount?",
    "options": [
      "Серверный load для начальных/SEO-данных, доставляемых с HTML; onMount только для браузерных или крайне динамичных данных",
      "Всегда onMount, чтобы load оставался чистым",
      "Серверный load не может делать fetch",
      "Данные onMount кэшируются автоматически"
    ],
    "correctIndex": 0,
    "explanation": "Fetch в load получает SSR, стриминг и предзагрузку. Fetch в onMount вызывает пустую вспышку и пропускает выгоды предзагрузки ссылок.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Чего избегает инвалидация конкретной зависимости по сравнению с invalidateAll()?",
    "options": [
      "Любого повторного fetch вообще",
      "Полностью серверных round-trip",
      "Ненужных повторных fetch несвязанных load после мутации",
      "Обработки cookies"
    ],
    "correctIndex": 2,
    "explanation": "depends()/invalidate(key) хирургически обновляет затронутые данные. invalidateAll перезагружает всё, что проще, но расточительнее.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Как предзагрузка ссылок ускоряет воспринимаемую навигацию в SvelteKit?",
    "options": [
      "Она префетчит весь сайт",
      "Наведение/касание/близость к viewport запускают load+fetch до клика",
      "Она кэширует HTML в localStorage",
      "Она отключает гидратацию"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit предзагружает связанные маршруты (по умолчанию при наведении), чтобы клики ощущались мгновенными. Управляйте атрибутами data-sveltekit-preload.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Что является частой причиной дублирующихся вызовов API из макетов/страниц-сиблингов?",
    "options": [
      "SvelteKit всегда дедуплицирует глобально",
      "fetch автоматически мемоизируется по URL",
      "Load макетов выполняется один раз за сессию",
      "Каждый уровень независимо запрашивает один и тот же ресурс вместо совместного использования через parent() или locals"
    ],
    "correctIndex": 3,
    "explanation": "Совместно используйте через данные parent или загружайте один раз в макете. Серверный кэш fetch помогает внутри запроса, но проектируйте с расчётом на совместное использование.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Как клиентский компонент должен повторно запрашивать данные после мутации, если данные живут в load страницы?",
    "options": [
      "Мутировать DOM вручную",
      "Вызвать invalidate (или invalidateAll) из $app/navigation после успеха мутации",
      "Вызвать load() напрямую как функцию",
      "Ждать только следующего жёсткого обновления"
    ],
    "correctIndex": 1,
    "explanation": "Инвалидация помечает данные load устаревшими и повторно запускает затронутые load. Это идиоматичное обновление после мутации.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Что происходит с данными load при клиентской навигации между двумя страницами с общим load макета?",
    "options": [
      "Результат load макета переиспользуется, если его зависимости/параметры неизменны",
      "Каждый load повторно выполняется при каждой навигации без исключения",
      "Данные макета отбрасываются",
      "Повторно выполняются только load страниц"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit переиспользует закэшированные результаты load, когда ничего, от чего они зависят, не изменилось. Изменения параметров или инвалидации запускают повторные выполнения.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "layouts-and-pages"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Почему стоит передавать AbortSignal в fetch в load, где поддерживается?",
    "options": [
      "Он шифрует запрос",
      "Он повторяет неудавшиеся вызовы",
      "Уход с навигации отменяет устаревшие запросы, освобождая серверную работу",
      "Он принуждает семантику POST"
    ],
    "correctIndex": 2,
    "explanation": "Load получает сигнал, привязанный к времени жизни навигации в современном SvelteKit. Проброс его в fetch избегает напрасной работы по вытесненным навигациям.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Какой шаблон возвращает данные из эндпоинта в серверный load без HTTP-хопа?",
    "options": [
      "Чтение locals, установленных эндпоинтом",
      "Вызов эндпоинта через window.fetch на сервере",
      "Копипаст кода обработчика",
      "Прямой импорт общей серверной функции или использование внутреннего fetch к маршруту эндпоинта"
    ],
    "correctIndex": 3,
    "explanation": "Серверный код может импортировать помощники $lib/server напрямую. Внутренний fetch к собственным эндпоинтам работает, но добавляет round-trip через маршрутизацию.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "data-fetching",
      "api-endpoints"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "За что отвечает адаптер SvelteKit?",
    "options": [
      "Превращать вывод сборки (.svelte-kit/output) в деплоябельный сервер или статичный сайт",
      "Писать файлы +page.svelte",
      "Запрашивать данные API",
      "Линтить компоненты"
    ],
    "correctIndex": 0,
    "explanation": "Адаптеры (Node, Vercel, static, Cloudflare...) упаковывают артефакты сборки для целевой платформы. Без него сборка предупреждает, что продакшен-вывод не настроен.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Какой адаптер даёт автономный сервер Node.js?",
    "options": [
      "adapter-static",
      "adapter-auto везде",
      "adapter-node (вывод в ./build, запуск node build)",
      "adapter-cloudflare только для Node"
    ],
    "correctIndex": 2,
    "explanation": "adapter-node выдаёт запускаемый сервер Node с учётом env PORT/HOST. Это выбор по умолчанию для деплоев в контейнеры/VM.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Какой адаптер выдаёт простые статичные файлы для любого статичного хоста?",
    "options": [
      "adapter-node",
      "adapter-static",
      "adapter-vercel",
      "adapter-cloudflare"
    ],
    "correctIndex": 1,
    "explanation": "Статичный вывод — это просто ассеты HTML/JS/CSS. Все маршруты должны быть пререндерабельными или покрытыми fallback для SPA.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Что делает adapter-auto?",
    "options": [
      "Автоматически пререндерит каждую страницу",
      "Генерирует документацию API",
      "Устанавливает зависимости npm",
      "Обнаруживает среду деплоя (Vercel, Netlify и т. д.) и применяет соответствующий адаптер"
    ],
    "correctIndex": 3,
    "explanation": "adapter-auto проверяет env-переменные платформы во время сборки. Для предсказуемых деплоев вместо этого закрепите конкретный адаптер.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Где настраивается адаптер?",
    "options": [
      "В скриптах package.json",
      "В svelte.config.js в kit.adapter",
      "В src/hooks.server.js",
      "В .env"
    ],
    "correctIndex": 1,
    "explanation": "svelte.config.js выбирает адаптер и его опции (например, статичный fallback/pages). Смена платформы обычно означает правку именно этого поля.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "sveltekit-config"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Что adapter-static требует в отношении действий и серверных эндпоинтов?",
    "options": [
      "Они не могут работать в чисто статичной сборке; пререндерьте или перенесите логику во внешний API",
      "Они автоматически работают через fallback",
      "Статичный адаптер эмулирует POST",
      "Действия становятся клиентскими функциями"
    ],
    "correctIndex": 0,
    "explanation": "У статичных файлов нет сервера для выполнения действий. Формы вместо этого должны поститься во внешний сервис/AJAX-эндпоинт.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "form-actions"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Какие файлы обычно даёт продакшен-сборка до адаптации?",
    "options": [
      "Только один index.html",
      "Zip dist напрямую для GitHub Pages",
      ".svelte-kit/output с серверным и клиентским бандлами",
      "Снимок node_modules"
    ],
    "correctIndex": 2,
    "explanation": "Промежуточный вывод содержит серверную точку входа и клиентские ассеты. Адаптер затем форматирует его для целевого рантайма.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Почему выводу adapter-node в контейнере может понадобиться PORT?",
    "options": [
      "PORT включает пререндеринг",
      "Без PORT он всегда использует 8080",
      "HOST игнорируется при установленном PORT",
      "Чтобы автономный сервер привязался к порту, ожидаемому платформой (по умолчанию 3000)"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node читает PORT/HOST/ORIGIN из env. Платформы их внедряют; локально они имеют разумные значения по умолчанию.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Какова дополнительная ценность adapter-cloudflare/vercel/netlify сверх adapter-node?",
    "options": [
      "Платформенно-специфичные функции, edge-рантайм и соглашения маршрутизации/файловой системы",
      "Требуются для TypeScript",
      "Они автоматически пререндерят",
      "Они заменяют vite build"
    ],
    "correctIndex": 0,
    "explanation": "Платформенные адаптеры нацелены на serverless/edge рантаймы со своими ограничениями (например, без долгоживущего процесса Node). Выбирайте по цели.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Какое предупреждение появляется при сборке без настроенного адаптера?",
    "options": [
      "Всегда ошибка сборки",
      "Автоматический fallback на adapter-static",
      "SvelteKit предупреждает, что не смог обнаружить продакшен-окружение / адаптер не применён",
      "Конфигурация деплоя Pages"
    ],
    "correctIndex": 2,
    "explanation": "adapter-auto без обнаруженной платформы оставляет вывод неадаптированным. Явная конфигурация снимает неоднозначность в CI.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Код: export async function handle({ event, resolve }) { event.locals.user = await getUser(event.cookies); return resolve(event); } в hooks.server.js. Затем серверный load страницы читает...",
    "options": [
      "document.cookie",
      "event.locals.user, установленный хуком",
      "params.user",
      "Свойство form"
    ],
    "correctIndex": 1,
    "explanation": "handle выполняется до маршрутизации и load, поэтому locals заполнен для каждого серверного обработчика. Это стандартная механика аутентификации.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session",
      "load-functions"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Фрагмент: export const handle = sequence(requireAuth, attachTheme); Порядок выполнения в потоке запроса...",
    "options": [
      "Оба выполняются параллельно",
      "attachTheme всегда оказывается внешним",
      "Порядок в sequence алфавитный",
      "Сначала выполняется requireAuth и должен вызвать resolve, чтобы дойти до attachTheme/рендеринга"
    ],
    "correctIndex": 3,
    "explanation": "sequence компонует хуки снаружи внутрь в порядке аргументов. Каждый хук ожидает вызов resolve(event) для перехода к следующему.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Код: if (event.url.pathname.startsWith('/admin') && !locals.user) return new Response('Login', { status: 302, headers: { location: '/login' } }); Для анонимного пользователя на /admin это...",
    "options": [
      "Рендерит админку, а затем скрывает её",
      "Прерывает обработку до загрузки или рендеринга любого маршрута",
      "Выбрасывает страницу error(302)",
      "Ставит запрос в очередь"
    ],
    "correctIndex": 1,
    "explanation": "Возврат Response из handle полностью обходит маршрутизацию. Такое централизованное ограничение недорого защищает целые поддеревья маршрутов.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Код handleError: export function handleError({ error, event }) { report(error); return { message: 'Oops', code: event.route?.id }; } Неожиданный throw в load показывается пользователям как...",
    "options": [
      "Страница ошибки с message/code вместо сырых внутренностей",
      "Сырой стек вызовов в продакшене",
      "Ничего; ошибка молча проглатывается",
      "Пустая страница"
    ],
    "correctIndex": 0,
    "explanation": "handleError определяет, что показывает +error.svelte, и сохраняет внутренности в тайне в продакшене. Всегда логируйте/отправляйте ошибку перед возвратом.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Фрагмент в hooks.server.js: export async function handleFetch({ request, fetch }) { request.headers.set('x-internal', KEY); return fetch(request); } Эффект?",
    "options": [
      "Автоматически добавляет заголовок к fetch в браузере",
      "Блокирует весь внешний fetch",
      "Внутренние fetch из load передают заголовок вашему API",
      "Устанавливает cookie"
    ],
    "correctIndex": 2,
    "explanation": "handleFetch перехватывает вызовы fetch при SSR. Используйте его для заголовков аутентификации между сервисами, но никогда — чтобы утекать ключи в браузер.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "data-fetching",
      "environment-variables"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Код: export function reroute({ url }) { if (url.pathname === '/old') return '/new'; } При посещении /old рендерится...",
    "options": [
      "Редирект 301 на /new",
      "404, потому что для /old нет папки",
      "Страница /old без изменений",
      "Маршрут /new, а в адресной строке остаётся исходный URL"
    ],
    "correctIndex": 3,
    "explanation": "reroute меняет разрешение маршрута без редиректа. В адресной строке сохраняется /old, а выполняются страница и load маршрута /new.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "hooks.client.js: export function handleError({ error }) { capture(error); } Ошибка гидратации в браузере будет...",
    "options": [
      "Отправлена в ваш логгер, а затем продолжит работу стандартный сценарий показа ошибки",
      "Молча уронит только тот компонент",
      "Отправлена в hooks.server.js",
      "Заблокирует все будущие навигации"
    ],
    "correctIndex": 0,
    "explanation": "Клиентский handleError зеркалит серверный хук для ошибок в браузере. Используйте оба для полного покрытия.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Код: export async function init() { await warmCache(); } в hooks.server.js выполняется...",
    "options": [
      "На каждый запрос, как handle",
      "В браузере при загрузке",
      "Один раз при запуске сервера, до обработки первого запроса",
      "Только во время предрендеринга при сборке"
    ],
    "correctIndex": 2,
    "explanation": "init — это одноразовый хук инициализации при старте. Работу на каждый запрос помещайте вместо него в handle.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Хук handle делает: const res = await resolve(event); res.headers.set('x-frame-options','DENY'); return res; Каждый ответ страницы получает...",
    "options": [
      "Запрет фреймов только в dev",
      "Заголовок DENY, потому что handle оборачивает все ответы",
      "Заголовок только на страницах ошибок",
      "Ничего; заголовки неизменяемы"
    ],
    "correctIndex": 1,
    "explanation": "Постобработка разрешённого Response добавляет сквозные заголовки на весь сайт. Это канонический хук для заголовков безопасности.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Ошибка в последовательности: hookA никогда не вызывает resolve(event) и возвращает undefined. Запросы...",
    "options": [
      "Пропускают hookA и рендерятся нормально",
      "Рендерятся без хуков",
      "Автоматически повторяются",
      "Зависают/падают, потому что цепочка никогда не доходит до рендеринга"
    ],
    "correctIndex": 3,
    "explanation": "Каждый хук должен возвращать resolve(event) (или собственный Response). Забыв это, вы сломаете каждый запрос.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Корневой +layout.js: export const prerender = true; Дочерняя страница в load запрашивает данные, зависящие от сессии. Поведение при сборке?",
    "options": [
      "Cookie персонализируют статичный HTML для каждого посетителя",
      "Предрендеринг завершится ошибкой или предупреждением, потому что страница не может быть статичной, — сделайте её динамической или уберите персонализацию",
      "Всё предрендерится нормально с пользователем-заглушкой",
      "adapter-static подставляет сессии"
    ],
    "correctIndex": 1,
    "explanation": "Предрендеренный HTML — это один файл для всех. Персонализированные маршруты должны отказаться от него (prerender false/auto) и рендериться на каждый запрос.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options",
      "cookies-and-session"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Код: export const ssr = false; в корневом +layout.js. Первый визит на / с отключённым JS показывает...",
    "options": [
      "По сути ничего интерактивного — пустую оболочку, пока не запустится JS",
      "Полностью отрендеренную сервером статью",
      "Ближайший +error.svelte",
      "Предрендеренный снимок"
    ],
    "correctIndex": 0,
    "explanation": "ssr=false отдаёт JS-оболочку; без JS контента нет. Оставьте это для авторизованных поверхностей приложения.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Страница с csr=false и ssr=true (по умолчанию), отдаваемая краулеру: краулер получает...",
    "options": [
      "Только JS-бандл",
      "Редирект 308 в режим SPA",
      "Полностью отрендеренный HTML (хорошо для SEO), но клики выполняют обычные навигации",
      "Страницу ошибки"
    ],
    "correctIndex": 2,
    "explanation": "Серверный HTML полон; отсутствует только гидратация. Идеально для read-only контента и маркетинговых страниц.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "В логе предрендеринга видны /blog, /blog/a, /blog/b, а затем процесс останавливается. /blog/c связан только из клиентского JS после монтирования — он...",
    "options": [
      "Всё равно предрендерится по умолчанию entries",
      "Отдаётся из кэша адаптера",
      "Автоматически попадает в sitemap",
      "Не обнаруживается: краулер следует по отрендеренным ссылкам при сборке, а не по клиентскому контенту после гидратации"
    ],
    "correctIndex": 3,
    "explanation": "Обнаружение идёт по ссылкам в предрендеренном HTML. Добавьте entries() или серверно отрендеренные ссылки для маршрутов, известных только динамически.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Фрагмент: export function entries() { return [{ slug: 'hello' }, { slug: 'world' }]; } в /blog/[slug]/+page.server.js при prerender=true. Сборка создаёт...",
    "options": [
      "Статичные страницы для /blog/hello и /blog/world",
      "Одну страницу на каждую папку на диске",
      "Ничего до первого запроса",
      "Entries только в dev"
    ],
    "correctIndex": 0,
    "explanation": "entries() перечисляет динамические параметры для предрендеринга. Каждая комбинация становится построенным HTML-файлом.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Маршрут экспортирует prerender=true, но его load выбрасывает error(404) для slug 'gone', указанного в entries(). Сборка...",
    "options": [
      "Молча пропускает gone",
      "Генерирует для него кастомный HTML 404",
      "Падает/предупреждает при предрендеринге, потому что запись нельзя сгенерировать",
      "Выполняет страницу ошибки только в рантайме"
    ],
    "correctIndex": 2,
    "explanation": "В entries() следует указывать только генерируемые страницы. Относитесь к сбою как к багу данных, который нужно исправить до деплоя.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Корневой layout задаёт trailingSlash='always'; предрендеренный /about создаёт структуру файлов вида...",
    "options": [
      "about.html, отдаваемый на /about",
      "about/index.html (папка с индексом), отдаваемый на /about/",
      "about.json",
      "Один index.html для всех маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Статичный вывод со слэшем в конце отображается на файлы папка/index, которые статические хосты разрешают естественным образом.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "deployment",
      "adapters"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Код: export const prerender = 'auto'; на странице без серверных зависимостей, связанной с главной. Обычный результат?",
    "options": [
      "Никогда не предрендерится",
      "Предрендерится только в продакшене с adapter-node",
      "Всегда требует entries()",
      "Предрендерится при сборке как часть обхода"
    ],
    "correctIndex": 3,
    "explanation": "'auto' предрендерит статически известные страницы, а динамические оставляет для SSR. Явный true строже и падает, если страница не подходит.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Конфигурация SPA: корневой ssr=false, adapter-static fallback='200.html'. Глубокая ссылка /settings/42 на статичном хосте отдаёт...",
    "options": [
      "Страницу ошибки 404.html",
      "Сначала оболочку 200.html, затем клиентский роутер рендерит settings/42",
      "Серверно отрендеренный HTML settings",
      "Пустой ответ"
    ],
    "correctIndex": 1,
    "explanation": "Фолбэк-хостинг — это контракт SPA: хост отдаёт оболочку для неизвестных путей. Клиентская маршрутизация разрешает остальное.",
    "docUrl": "https://svelte.dev/docs/kit/single-page-apps",
    "topics": [
      "ssr-prerendering",
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Страница предрендерена; позже её load добавляет зависящее от даты приветствие с new Date(). Пересборки меняют вывод, потому что...",
    "options": [
      "Предрендеринг запекает Date на момент сборки — приветствия устаревают до следующей сборки",
      "Date всё равно обновляется для каждого посетителя",
      "Предрендерер отклоняет использование Date",
      "adapter-node переписывает его в рантайме"
    ],
    "correctIndex": 0,
    "explanation": "Всё, зависящее от времени, замораживается при сборке. Держите часы/токены вне предрендерящихся load или миритесь с устареванием.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Layout экспортирует ssr=false; дочерняя страница +page.js экспортирует ssr=true. При посещении дочерней страницы получается...",
    "options": [
      "Ошибка из-за конфликта",
      "Только клиентская оболочка",
      "Серверно отрендеренный HTML с гидратацией (побеждает ближайшая опция)",
      "Предрендеренный файл"
    ],
    "correctIndex": 2,
    "explanation": "Опции разрешаются по близости к маршруту. Собственный экспорт страницы переопределяет значение по умолчанию из layout.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Проверка фрагмента: у маршрута есть export const trailingSlash = 'never'; пользователь заходит на /docs/. Результат?",
    "options": [
      "404",
      "Оба URL отдают разные страницы",
      "Слэш в конце сохраняется в canonical-тегах",
      "Редирект/нормализация на /docs (канонический URL без слэша)"
    ],
    "correctIndex": 3,
    "explanation": "'never' принудительно задаёт URL без слэша через редиректы. Приведите canonical-ссылки в соответствие.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Опция экспортируется из script в +page.svelte вместо +page.js: export const prerender = true; Эффект?",
    "options": [
      "Игнорируется — опция не действует, и страница из-за неё не становится принудительно предрендеренной",
      "Всё равно работает; Svelte читает любой export",
      "Предупреждение сборки только в dev",
      "Предрендерится, но без load"
    ],
    "correctIndex": 0,
    "explanation": "Опции страницы должны жить в JS-модулях, а не в компонентах. Это тихий баг-«невидимка», за которым нужно следить при ревью.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Корень: prerender=true. Одной админской странице нужны данные по пользователю: она экспортирует prerender=false. Итог?",
    "options": [
      "Весь сайт становится динамическим",
      "Сборка падает на исключении",
      "Админская страница рендерится по запросу через SSR; соседние остаются статичными",
      "Админская страница всё равно наследует true"
    ],
    "correctIndex": 2,
    "explanation": "Победа ближайшей опции позволяет статичным маркетинговым страницам и динамическим зонам приложения сосуществовать в одной сборке.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "csr=false на layout, но в компоненте дочерней страницы есть onMount с fetch. Эта дочерняя страница...",
    "options": [
      "onMount выполняется на сервере",
      "onMount никогда не выполняется без JS гидратации — данные должны приходить из load",
      "csr=false переопределяется наличием onMount",
      "Fetch автоматически переносится в load"
    ],
    "correctIndex": 1,
    "explanation": "Нет клиентского JS — нет браузерных эффектов жизненного цикла. Запрашивайте данные в load и рендерите их на сервере.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "data-fetching"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Код: export const ssr = false; export const prerender = true; вместе на одной странице. Что это значит?",
    "options": [
      "Противоречивые флаги; сборка ломается",
      "Полностью статичная интерактивная страница",
      "Сервер рендерит каждый раз",
      "Предрендеренный HTML-оболочка, созданный при сборке; контент рендерится на клиенте после загрузки JS"
    ],
    "correctIndex": 3,
    "explanation": "Эта комбинация — паттерн SPA-страницы: статичная отдача оболочки плюс клиентский рендеринг. Подходит для маршрутов приложения, плохо — для SEO-контента.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "trailingSlash='ignore' плюс adapter-static без fallback: /about и /about/ оба...",
    "options": [
      "Всегда работают одинаково",
      "Отдаются непоследовательно в зависимости от разрешения файлов хостом — задайте вместо этого явную каноническую политику",
      "Хост везде нормализует автоматически",
      "SvelteKit делает редирект одной формы"
    ],
    "correctIndex": 1,
    "explanation": "'ignore' перекладывает канонизацию на хост. Явные 'always'/'never' дают детерминированное поведение на разных хостах.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "deployment"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Эндпоинт в +server.js экспортирует prerender=true и читает request.headers для языкового варианта. Поведение при сборке/в рантайме?",
    "options": [
      "Предрендеринг игнорирует заголовки конкретного запроса; всем отдаётся один замороженный ответ",
      "Варианты по заголовкам предрендерятся отдельно",
      "Сборка падает, если читаются заголовки",
      "Рантайм всё равно варьируется по заголовку"
    ],
    "correctIndex": 0,
    "explanation": "Статичные эндпоинты не могут варьироваться по запросу. Перенесите логику, зависящую от заголовков, в SSR-эндпоинты.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "page-options",
      "api-endpoints",
      "ssr-prerendering"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Тест наследования опций: корневой layout prerender='auto', layout секции prerender=false, страница молчит. Поведение страницы?",
    "options": [
      "Предрендерится через root auto",
      "Ошибка сборки",
      "Рендерится по запросу (false из layout секции — ближайший)",
      "Наследует значение по умолчанию страницы true"
    ],
    "correctIndex": 2,
    "explanation": "Побеждает экспорт ближайшего предка. Молчание делегирует работу ближайшему layout, который что-то задаёт.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Фрагмент: export const trailingSlash = 'always'; в +layout.js. Предрендеренная ссылка href='/about' в разметке будет...",
    "options": [
      "Останется без слэша и отдаст 200 с другим canonical",
      "Сломает обход при предрендеринге",
      "Станет /about/index.html в адресной строке",
      "Будет нормализована/перенаправлена на /about/ при разрешении"
    ],
    "correctIndex": 3,
    "explanation": "Опции каскадируют: настройка layout применяется к потомкам. Держите внутренние ссылки в соответствии с канонической формой.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Код: export async function load({ fetch }) { const [a, b] = await Promise.all([fetch('/api/a'), fetch('/api/b')]); } Вызовы выполняются...",
    "options": [
      "Параллельно — оба стартуют до завершения любого из них",
      "Последовательно: сначала a, затем b",
      "Только a; b дедуплицируется",
      "Только в браузере"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all немедленно запускает оба fetch. Последовательные await создали бы водопад суммарной задержки.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Баг во фрагменте: const user = await fetch('/api/me').then(r=>r.json()); const posts = await fetch('/api/posts'); Независимые, но медленные, потому что...",
    "options": [
      "fetch синхронный",
      "SvelteKit принуждает к водопадам",
      "Await сериализуют: posts стартует только после разрешения me",
      "Cookie блокируют параллельность"
    ],
    "correctIndex": 2,
    "explanation": "Сначала запускайте независимые промисы, затем ждите их. Последовательные await оставьте для истинных зависимостей.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Load возвращает { promised: fetch('/api/slow').then(r=>r.json()) } без await; страница мгновенно показывает оболочку, а затем данные по готовности. Это...",
    "options": [
      "Сломанный load",
      "Стриминг данных из load",
      "Предрендеринг",
      "Запрос только на клиенте"
    ],
    "correctIndex": 1,
    "explanation": "Отложенное разрешение через возвращённый промис позволяет SvelteKit стримить остальную часть страницы. Оберните потребителя в подходящий UI состояния ожидания.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "После успешного POST action вы вызываете goto('/items') без invalidate. Load списка items...",
    "options": [
      "Всегда заново запрашивает свежие данные при goto",
      "Падает, потому что POST изменил load",
      "Автоматически использует результат action",
      "Может показать устаревший кэшированный результат, если его зависимости не были инвалидированы"
    ],
    "correctIndex": 3,
    "explanation": "Сама навигация не инвалидирует данные. Action обычно запускают повторный запуск через цикл редирект+load или явные вызовы invalidate.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation",
      "form-actions"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Компонент: onMount(async () => { data = await (await fetch('/api/x')).json(); }); плюс load в +page.js, возвращающий то же самое. Результат?",
    "options": [
      "Данные load игнорируются в пользу onMount",
      "Двойной fetch и вспышка пустого UI — предпочтите load и читайте свойство data",
      "SvelteKit автоматически дедуплицирует onMount",
      "Ошибка: нельзя запрашивать в обоих местах"
    ],
    "correctIndex": 1,
    "explanation": "Загрузка в load отдаёт данные к первой отрисовке и включает предзагрузку. Повторный запрос в onMount здесь — лишние расходы.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Код в серверном load: await fetch('https://internal-api/private', { headers: { authorization: `Bearer ${KEY}` } }); KEY берётся из...",
    "options": [
      "$env/dynamic/private или static/private — никогда не из PUBLIC_-переменной",
      "Переменной окружения с префиксом PUBLIC_",
      "document.cookie",
      "Жёстко прописан в +page.js"
    ],
    "correctIndex": 0,
    "explanation": "Секреты должны браться из приватного серверного окружения. PUBLIC_-переменные по замыслу инлайнятся в клиентские бандлы.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "data-fetching",
      "environment-variables"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Предзагрузка по наведению запускает load для /reports; пользователь вместо этого кликает другую ссылку. Работа предзагрузки...",
    "options": [
      "Принудительно выполняет навигацию на /reports",
      "Засоряет историю URL /reports",
      "Отбрасывается; навигации на /reports не происходит",
      "Выполняет action страницы"
    ],
    "correctIndex": 2,
    "explanation": "Предзагрузка спекулятивно прогревает кэш. Клик в другое место просто ведёт туда; прогретые данные позже всё равно можно использовать, если они свежие.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Фрагмент: depends('cart'); export async function load(...) {...}, а затем invalidate('cart') из компонента. Load корзины...",
    "options": [
      "Перезагружает весь документ",
      "Очищает cookie",
      "Выполняется только при следующем жёстком обновлении",
      "Перезапускается и обновляет UI новыми итогами"
    ],
    "correctIndex": 3,
    "explanation": "Целевая инвалидация — это механизм обновления после мутации. UI по умолчанию обновляется на месте.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Два layout оба запрашивают /api/me в своих load для одного запроса. Улучшение?",
    "options": [
      "Запрашивать один раз в серверном load корневого layout; потомки используют parent() или объединённые данные",
      "Отключить один layout",
      "Кэшировать в localStorage",
      "Перенести fetch в onMount"
    ],
    "correctIndex": 0,
    "explanation": "Держите сессию/пользователя в одном источнике в корне, а затем наследуйте. Это также гарантирует согласованность по всему дереву.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "layouts-and-pages",
      "cookies-and-session"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "fetch в универсальном load на '/api/secret' (серверный эндпоинт, требующий cookie). При клиентской навигации он отправляет...",
    "options": [
      "Никаких cookie никогда из универсального load",
      "Только cookie, установленные JS через document.cookie",
      "Cookie того же источника автоматически через обработку credentials обёртки fetch в load",
      "Заголовок Authorization из locals"
    ],
    "correctIndex": 2,
    "explanation": "fetch в SvelteKit пересылает cookie для запросов того же источника в обеих средах. На сервере он использует cookie входящего запроса.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "svelte.config.js: kit: { adapter: adapterNode() }. npm run build, а затем node build выдаёт...",
    "options": [
      "Только статичный HTML",
      "Автономный Node-сервер в ./build, слушающий PORT",
      "Бессерверную функцию Vercel",
      "Ничего до деплоя"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node упаковывает серверный бандл вместе с запускаемой точкой входа. Запускайте его везде, где работает Node.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "CI задаёт PORT=8080; стартует node build. Сервер привязывается к...",
    "options": [
      "3000 в любом случае",
      "Фолбэку 8081",
      "Случайному эфемерному порту",
      "8080 (из PORT окружения), HOST по умолчанию согласно adapter-node"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node учитывает PORT/HOST окружения в рантайме. Платформы подставляют PORT; контейнеры должны его пробрасывать.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Конфиг использует adapter-static без fallback, но у маршрута есть POST action. Сборка...",
    "options": [
      "Деплоит action как статичный JS",
      "Падает/предупреждает: маршрут нельзя статически сгенерировать, ему нужны prerender/fallback/внешняя обработка",
      "Автоматически превращает action в клиентский fetch",
      "Молча игнорирует action"
    ],
    "correctIndex": 1,
    "explanation": "У статичного хостинга нет сервера для action. Проектируйте формы против внешнего API или выбирайте серверный адаптер.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "form-actions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "adapter-auto не выбрал платформу в GitHub Actions (обычный node). Исправление для воспроизводимых деплоев?",
    "options": [
      "Явно настроить adapter-node (или адаптер целевой платформы) в svelte.config.js",
      "Задать prerender=true глобально",
      "Добавить adapter-auto дважды",
      "Сменить порт dev-сервера"
    ],
    "correctIndex": 0,
    "explanation": "Автоматическому обнаружению нужны сигналы платформы. Фиксация адаптера убирает зависящее от окружения поведение.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Фрагмент: adapter: adapter({ pages: 'build', assets: 'build', fallback: '200.html' }) для adapter-static. Fallback...",
    "options": [
      "Это страница ошибки 404",
      "Перенаправляет всё на /",
      "Отдаётся для неподошедших маршрутов, чтобы SPA-роутер мог разрешить их на клиенте",
      "Используется только в dev"
    ],
    "correctIndex": 2,
    "explanation": "Фолбэк-файлы — это контракт SPA на статичном хосте. Без него глубокие ссылки при обновлении дадут 404.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "ssr-prerendering",
      "deployment"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Сборка с Vercel-адаптером локально успешна, но локальный preview через node build падает на пути. Причина?",
    "options": [
      "Vercel-адаптеру нужен только PORT=3000",
      "Отсутствует статичный fallback",
      "Неверная конфигурация TypeScript",
      "Платформенные адаптеры выдают платформенные бандлы, а не обычную точку входа node build/ — делайте preview инструментами платформы или используйте adapter-node для локального сервера"
    ],
    "correctIndex": 3,
    "explanation": "Согласуйте адаптер с тем, как вы его запускаете. adapter-node — переносимый вариант локального продакшена.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "В svelte.config.js вообще отсутствует kit.adapter. Полезен ли вывод npm run build для продакшен-деплоя?",
    "options": [
      "Нет переносимого серверного/статичного вывода — SvelteKit предупреждает, что адаптер не применён",
      "adapter-static по умолчанию",
      "adapter-node по умолчанию",
      "Готовый dist для GitHub Pages"
    ],
    "correctIndex": 0,
    "explanation": "Всегда настраивайте адаптер явно. Предупреждение существует именно чтобы ловить такие случаи.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "adapters",
      "sveltekit-config"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Забота о стоимости токенов: приложение на adapter-cloudflare, развёрнутое в Pages, требует какой смены рантайм-модели?",
    "options": [
      "Просто переименовать папку сборки",
      "Включить prerender глобально",
      "Код должен выполняться в Workers (обработчики в стиле fetch, платформенные биндинги через event.platform), а не в долгоживущих Node API",
      "Доступ к Node fs полностью эмулируется"
    ],
    "correctIndex": 2,
    "explanation": "Edge/worker-адаптеры ограничивают доступные API. Используйте платформенные биндинги (KV, D1) вместо модулей, специфичных для Node.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "После перехода с adapter-node на adapter-static эндпоинт /api/db с SQL-драйвером...",
    "options": [
      "Бандлится как статичный JSON",
      "Перестаёт работать в рантайме — сервера, который выполнил бы его, нет; вынесите данные за внешний API",
      "Автоматически работает в браузере через WASM",
      "Всё равно работает через fallback"
    ],
    "correctIndex": 1,
    "explanation": "Статичный вывод — это только файлы. Серверные эндпоинты должны хоститься в другом месте и вызываться по сети.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "api-endpoints",
      "deployment"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "В логах сборки: 'No adapter specified', но preview работает. Риск для продакшена...",
    "options": [
      "Отсутствует; preview равен продакшену",
      "Только более медленный холодный старт",
      "Отсутствие sourcemap",
      "Preview имитирует нужды продакшена; без адаптера нет деплоябельного набора сервера/статики"
    ],
    "correctIndex": 3,
    "explanation": "vite preview отдаёт промежуточный вывод иначе, чем настоящие адаптеры. Всегда проверяйте именно вывод реального адаптера.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Какой env-модуль предназначен для серверных секретов на этапе сборки?",
    "options": [
      "$env/dynamic/public",
      "$env/static/private",
      "$env/static/public",
      "process.env в клиентском коде"
    ],
    "correctIndex": 1,
    "explanation": "Статичные приватные значения инлайнятся при сборке и импортируются только в серверном коде. Динамические приватные вместо этого читают process.env в рантайме.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Какой префикс делает переменную окружения доступной в браузерном коде в SvelteKit?",
    "options": [
      "PRIVATE_",
      "VITE_ для всего окружения SvelteKit",
      "NEXT_PUBLIC_",
      "PUBLIC_ по умолчанию (настраивается через env.publicPrefix)"
    ],
    "correctIndex": 3,
    "explanation": "Переменные с публичным префиксом раскрываются клиентскому бандлу. Всё остальное остаётся только на сервере — это осознанное разделение ради безопасности.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Чем значения $env/dynamic/private отличаются от статичных?",
    "options": [
      "Инлайнятся при сборке, как статичные",
      "Читаются из process.env в рантайме, поэтому одна сборка может обслуживать несколько окружений",
      "Только строчные имена",
      "Доступны на клиенте"
    ],
    "correctIndex": 1,
    "explanation": "Динамические приватные отражают реальное окружение деплоя без пересборки. Статичные значения запекаются при сборке.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Какие .env-файлы загружает SvelteKit, в типичном порядке приоритета?",
    "options": [
      ".env.production/.env.development плюс .env.local и .env (локальные переопределения побеждают)",
      "Только .env, закоммиченный в git",
      "Только окружение ОС, никогда файлы",
      "Поля package.json"
    ],
    "correctIndex": 0,
    "explanation": "Файлы для режима и .local наслаиваются поверх базового .env. Коммитьте примеры, реальные секреты держите в .gitignore.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Почему секретные ключи API никогда не должны использовать префикс PUBLIC_?",
    "options": [
      "Они медленнее",
      "Они истекают каждый час",
      "PUBLIC_-переменные встраиваются в клиентский JS, читаемый каждым посетителем",
      "Браузер их удаляет"
    ],
    "correctIndex": 2,
    "explanation": "Всё, что отправляется в браузер, является публичным знанием. Держите ключи в приватном окружении и проксируйте через серверный код.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "cookies-and-session"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Какие встроенные значения предоставляет environment модулей типа $env/dynamic/public?",
    "options": [
      "Все ключи process.env",
      "Весь DOM",
      "Серверные секреты",
      "Флагоподобные булевы dev, building, prerendering, version через $app/environment"
    ],
    "correctIndex": 3,
    "explanation": "$app/environment предоставляет булевы dev/building/prerendering. Это отдельная сущность от env-модулей с переменными.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Когда $env/dynamic/public предпочтительнее статичного public?",
    "options": [
      "Когда значения должны меняться по деплоям без пересборки клиентского бандла",
      "Для секретов",
      "Только для констант на этапе сборки",
      "Это единственный публичный вариант"
    ],
    "correctIndex": 0,
    "explanation": "Динамические публичные значения читаются в рантайме на сервере и соответственно отправляются/проставляются, что позволяет деплоиться в разные окружения из одной сборки.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Как серверный модуль должен получать базовый URL для внутренних вызовов API в разных окружениях?",
    "options": [
      "Захардкоженный http://localhost:3000",
      "[window.location] на сервере",
      "Из $env/dynamic/private (рантайм) или платформенного окружения, а не захардкоженный localhost",
      "Хитрость с фолбэком PUBLIC_"
    ],
    "correctIndex": 2,
    "explanation": "Рантайм-окружение адаптирует dev/staging/prod без изменений кода. Захардкоженные origin ломаются, как только меняется цель деплоя.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Идиоматичный способ прервать load/action с результатом «не найдено»?",
    "options": [
      "return fail(404)",
      "throw error(404, 'message') из @sveltejs/kit (или return error(...) в новом стиле)",
      "console.error и return null",
      "redirect(404)"
    ],
    "correctIndex": 1,
    "explanation": "error() выбрасывает/возвращает ошибку фреймворка, которая рендерит +error.svelte с этим статусом. fail() нужен для валидации форм, а не для ошибок страниц.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Какой компонент рендерится, когда load страницы выбрасывает неожиданное исключение?",
    "options": [
      "Один layout с пустым контентом",
      "Страница ошибки из svelte.config.js",
      "Страница с сырым стеком вызовов в продакшене",
      "Ближайшая граница +error.svelte с фолбэком на корневую страницу ошибки"
    ],
    "correctIndex": 3,
    "explanation": "Границы ошибок следуют дереву маршрутов. Корневой +error.svelte ловит всё без более близкой границы.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Какие props получает +error.svelte?",
    "options": [
      "params и form",
      "status и error (message) для выброшенной ошибки",
      "data и children",
      "Только status"
    ],
    "correctIndex": 1,
    "explanation": "Компоненты ошибок читают status/error, чтобы показать подходящий UI (например, дружелюбный текст для 404 вместо 500). Полные данные туда не передаются.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Разница между fail() и error() в action?",
    "options": [
      "fail возвращает данные валидации в форму; error прерывает обработку переходом на страницу ошибки",
      "Это синонимы",
      "fail выбрасывает, error возвращает",
      "error только для клиента"
    ],
    "correctIndex": 0,
    "explanation": "fail(400, data) — путь ожидаемо невалидного ввода. error(500) означает, что реально что-то сломано.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Какие коды статусов может использовать error()?",
    "options": [
      "200-299",
      "Любое целое включая 302",
      "400-599 (диапазон HTTP-ошибок)",
      "Только 404 и 500"
    ],
    "correctIndex": 2,
    "explanation": "error() утверждает ошибочный статус; для редиректов вместо этого используют redirect(). Невалидные статусы приводят к ошибке фреймворка.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Что неожиданная серверная ошибка по умолчанию показывает посетителям в продакшене?",
    "options": [
      "Полный стек вызовов",
      "JSON объекта ошибки",
      "Учётные данные БД в сообщении",
      "Общее сообщение 500 — внутренности скрыты"
    ],
    "correctIndex": 3,
    "explanation": "Продакшен скрывает внутренности. Логируйте на сервере через handleError; пользователям показывайте безопасное сообщение.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Как всплывают ошибки клиентской навигации (например, сбой загрузки чанка)?",
    "options": [
      "Через ближайший +error.svelte / клиентский handleError",
      "Всегда как alert браузера",
      "Они проглатываются",
      "Только при жёстком обновлении"
    ],
    "correctIndex": 0,
    "explanation": "Ошибки роутера тоже рендерят границы ошибок. handleError в hooks.client.js — это хук для репортинга.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks",
      "navigation"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Зачем держать корневой +error.svelte, даже если у большинства секций есть свои?",
    "options": [
      "Юридическое требование",
      "Он заменяет handleError",
      "Как catch-all границу для маршрутов/ошибок без более близкого +error.svelte",
      "Он одинаково обрабатывает JSON-ошибки API"
    ],
    "correctIndex": 2,
    "explanation": "Корневая граница — последняя инстанция. Границы секций кастомизируют частые случаи (403 админки, 404 документации).",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Что такое прогрессивное улучшение с формами SvelteKit?",
    "options": [
      "Формы требуют JS для отправки",
      "Формы работают обычным HTML POST, а JS улучшает их, чтобы избежать полных перезагрузок",
      "Enhance обязателен",
      "Без JS форм нет"
    ],
    "correctIndex": 1,
    "explanation": "Базовый вариант — обычная <form method=POST>. Затем use:enhance перехватывает отправку ради SPA-ощущений, не ломая пользователей без JS.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Что use:enhance из $app/forms делает по умолчанию?",
    "options": [
      "Отключает action формы",
      "Только анимирует кнопку",
      "Превращает POST в GET",
      "Перехватывает отправку, отправляет через fetch, затем применяет результат action/обновление к странице"
    ],
    "correctIndex": 3,
    "explanation": "Колбэк по умолчанию у enhance вызывает applyAction, обновляя свойство form, данные страницы и редиректы так, как предписал сервер, — но без перезагрузки.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Как кастомизировать поведение enhance при отправке/результате?",
    "options": [
      "Переопределить только атрибут onsubmit формы",
      "Передать колбэк в use:enhance, получающий хелперы жизненного цикла",
      "Отредактировать +page.server.js",
      "Добавить service worker"
    ],
    "correctIndex": 1,
    "explanation": "enhance(({ formData, submitter, action }) => async ({ result, update }) => {...}) цепляет обе фазы. update() применяет результат сервера.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Что такое submitter в колбэке enhance?",
    "options": [
      "Кнопка/инпут, запустившие отправку, с их name/value",
      "Объект серверного action",
      "Сам FormData",
      "Результат load страницы"
    ],
    "correctIndex": 0,
    "explanation": "Несколько кнопок отправки могут выбирать разные action; submitter определяет, какая именно. Его значение включается в FormData, если у него есть имя.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Почему дефолтный applyAction у enhance считается надёжным?",
    "options": [
      "Он игнорирует редиректы",
      "Он обновляет только при успехе",
      "Он зеркалит то, что сделала бы полная POST-навигация (редиректы, данные формы, ошибки, инвалидации)",
      "Он требует ручной перезагрузки"
    ],
    "correctIndex": 2,
    "explanation": "applyAction обрабатывает редиректы и сбои именно так, как задумал сервер. Кастомные колбэки должны вызывать update(), если действительно не отклоняются от этого.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Что происходит с формой с use:enhance, когда JS отключён?",
    "options": [
      "Она падает без JS",
      "Она отправляется через GET",
      "Action пропускается",
      "Она откатывается к стандартному POST и серверно отрендеренному ответу (улучшение аддитивно)"
    ],
    "correctIndex": 3,
    "explanation": "Директива use: без JS инертна, оставляя валидную HTML-форму. Серверные action должны работать в этом базовом варианте.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Какой паттерн гарантирует, что форма продолжит работать, если код enhance выбросит ошибку?",
    "options": [
      "Держите базовую <form method='POST' action='?/x'> валидной; enhance лишь наслаивается поверх",
      "Обернуть форму в {#if js}",
      "Полагаться на таймер фолбэка fetch",
      "Отключить кнопку"
    ],
    "correctIndex": 0,
    "explanation": "Сбои улучшения должны деградировать до обычной отправки. Никогда не делайте интерактивность единственным путём отправки.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Чем помогает deserialize() из $app/forms в кастомных обработчиках enhance?",
    "options": [
      "Сериализовать FormData",
      "Шифровать поля",
      "Парсить поток результата action при ручной отправке через fetch",
      "Валидировать ввод"
    ],
    "correctIndex": 2,
    "explanation": "Кастомные сценарии enhance/fetch используют deserialize, чтобы превратить стриминговый результат в тот же объект, который использовал бы applyAction.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Где в SvelteKit можно вызывать cookies.set?",
    "options": [
      "В универсальном +page.js в браузере",
      "В серверных load, action, эндпоинтах и хуках (через API cookies у event)",
      "Внутри компонентов +page.svelte",
      "Везде, где доступен localStorage"
    ],
    "correctIndex": 1,
    "explanation": "Cookie — это забота HTTP-заголовков, поэтому их устанавливает только серверный код. Клиентский JS при необходимости использует document.cookie для своих не-Api cookie.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Что обычно хранят в event.locals после идентификации пользователя в handle?",
    "options": [
      "CSRF-токен для форм",
      "Клиентские ID аналитики",
      "Предрендеренный HTML",
      "Объект аутентифицированного пользователя/сессии для последующего серверного кода"
    ],
    "correctIndex": 3,
    "explanation": "locals.user, заполненный в handle, читают load/action/эндпоинты. Он никогда не попадает в браузер, если вы его не вернёте.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "hooks"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Зачем задавать сессионным cookie флаг httpOnly?",
    "options": [
      "Более быстрая передача cookie",
      "Чтобы клиентские скрипты не могли их прочитать, снижая кражу токенов через XSS",
      "Требуется для флага secure",
      "Иначе cookie истекают"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly держит ID сессии вне document.cookie. JS всё равно работает; он просто не может напрямую выкрасть учётные данные.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Что требуется cookies.delete, чтобы реально удалить ранее установленную cookie?",
    "options": [
      "Те же имя и путь, что использовались при установке",
      "Только имя",
      "Новый срок в прошлом с любым путём",
      "Очистка locals"
    ],
    "correctIndex": 0,
    "explanation": "Идентичность cookie — это имя+путь (домен). Несовпадающий путь оставляет старую cookie живой — классический баг логаута.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Типичный сценарий логина с cookie SvelteKit?",
    "options": [
      "Хранить пароль в cookie",
      "Клиент устанавливает locals.user",
      "Action проверяет учётные данные, устанавливает httpOnly сессионную cookie (часто подписанный/непрозрачный ID) и делает редирект",
      "Сначала редирект, затем cookie на следующей странице"
    ],
    "correctIndex": 2,
    "explanation": "Серверные action/обработчики выдают cookie с учётными данными; последующие запросы идентифицируются по ней. Пароли хешируются/проверяются на сервере.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Как серверный load определяет текущего пользователя из запроса?",
    "options": [
      "По params.userId, доверяя вслепую",
      "По document.cookie в load",
      "По свойству form",
      "По cookies.get('session') с последующим поиском сессии или по locals.user из handle"
    ],
    "correctIndex": 3,
    "explanation": "Доверие исходит от серверной cookie, разрешённой на сервере. Параметры URL контролируются пользователем и сами по себе никогда не достаточны.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "cookies-and-session",
      "load-functions"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Какие флаги cookie важны для продакшен-сессий?",
    "options": [
      "httpOnly, secure (HTTPS), sameSite (lax/strict по ситуации), path=/",
      "Только maxAge",
      "Приоритетные cookie",
      "Всегда partitioned"
    ],
    "correctIndex": 0,
    "explanation": "Эти флаги укрепляют сессионные cookie против кражи и векторов CSRF. Настраивайте sameSite под ваши кросс-сайтовые нужды.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Как сами сессионные данные (роли, срок) следует хранить по сравнению с cookie?",
    "options": [
      "Все клеймы в cookie открытым текстом",
      "Всегда localStorage",
      "На сервере (БД/хранилище сессий); cookie хранит только непрозрачный ID",
      "В query-строке URL"
    ],
    "correctIndex": 2,
    "explanation": "Непрозрачные серверные сессии позволяют отзыв и держат клеймы приватными. Альтернатива самодостаточным токенам — JWT — всё равно в httpOnly cookie, если используются.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Какая команда создаёт продакшен-сборку приложения SvelteKit?",
    "options": [
      "npm run dev --prod",
      "npm run build",
      "npx svelte-kit build --release",
      "Только npm start"
    ],
    "correctIndex": 1,
    "explanation": "build запускает Vite и настроенный адаптер. preview локально отдаёт этот вывод для проверки.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Что делает npm run preview?",
    "options": [
      "Стартует dev-сервер с HMR",
      "Запускает тесты",
      "Деплоит в Pages",
      "Локально отдаёт продакшен-сборку для проверки вывода адаптера"
    ],
    "correctIndex": 3,
    "explanation": "preview — ближайший локальный двойник продакшена. Он не заменяет проверку реального вывода адаптера.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Как настраивается базовый путь для деплоев в подкаталог (например, /my-app/)?",
    "options": [
      "Достаточно тега <base>",
      "kit.paths.base в svelte.config.js",
      "Vite server.port",
      "Опция pages у адаптера"
    ],
    "correctIndex": 1,
    "explanation": "paths.base префиксирует сгенерированные URL ассетов/ссылок. Внутренние ссылки должны при необходимости использовать осознающие базу хелперы/resolve.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Какая проблема с ORIGIN у adapter-node за прокси?",
    "options": [
      "Задавайте ORIGIN (или доверяйте заголовкам прокси), чтобы проверки CSRF-origin у form action проходили",
      "ORIGIN только для предрендеринга",
      "Заголовкам прокси безопасно доверяют автоматически",
      "Отключите csrf.checkOrigin, чтобы проигнорировать"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit сверяет origin запроса с Host для POST форм. Правильный ORIGIN за TLS-терминаторами избегает ложных 403.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Какая практика деплоя, дружелюбная к health-check, у adapter-node?",
    "options": [
      "Захардкодить порт 3000",
      "Полагаться на команду preview",
      "Биндить HOST/PORT из окружения и открыть простой эндпоинт вроде /health через +server.js",
      "Отключить логирование"
    ],
    "correctIndex": 2,
    "explanation": "Платформы зондируют известный порт/путь. Биндинг из окружения плюс тривиальный эндпоинт делают выкатки разумными.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "api-endpoints"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Зачем фиксировать версию Node (engines/.nvmrc) для деплоев SvelteKit?",
    "options": [
      "Это меняет вывод предрендеринга",
      "Требуется только GitHub Pages",
      "Это задаёт PORT",
      "Воспроизводимые сборки и совместимость адаптера/рантайма между машинами и CI"
    ],
    "correctIndex": 3,
    "explanation": "Дрейф тулинга вызывает загадочные сбои сборки. Фиксация приводит в соответствие локальное, CI и деплой-окружения.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Что CI должен выполнить перед деплоем приложения SvelteKit?",
    "options": [
      "Установку (npm ci), тесты/проверки, затем npm run build с зафиксированным адаптером",
      "Фолбэк npm install",
      "Только vite build",
      "Смоук-тест dev-сервера"
    ],
    "correctIndex": 0,
    "explanation": "Громкий провал при дрейфе lockfile и проверка типов/тестов ловят поломки до деплоя.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Правильная позиция svelte.config.js для проектных сайтов GitHub Pages?",
    "options": [
      "Папка сборки adapter-node",
      "Вывод adapter-auto по умолчанию",
      "base совпадает с подкаталогом репозитория или './' с adapter-static и предрендеренными маршрутами",
      "Серверные action на Pages"
    ],
    "correctIndex": 2,
    "explanation": "Pages раздаёт статичные файлы под /<repo>/. Статичный адаптер и относительная база (или явная база) — подходящая комбинация.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "adapters",
      "sveltekit-config"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Какой инструмент обычно является раннером юнит-тестов для логики load/action в SvelteKit?",
    "options": [
      "Только Jest (обязательно)",
      "Vitest",
      "Компонентный режим Playwright",
      "Node --test запрещён"
    ],
    "correctIndex": 1,
    "explanation": "Vitest интегрируется с Vite и обрабатывает трансформации TS/Svelte. Playwright покрывает браузерные e2e; load-функции тестируются юнит-тестами вызовом с фейковыми event.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Что Playwright тестирует в проекте SvelteKit?",
    "options": [
      "Чистые юнит-тесты load-функций",
      "Только снимки предрендеринга при сборке",
      "Проверку типов",
      "Сквозные сценарии в реальном браузере (навигация, формы, аутентификация) против dev/preview-сервера"
    ],
    "correctIndex": 3,
    "explanation": "E2E доказывает пользовательские путешествия в браузере. Держите юнит-тесты для логики и используйте Playwright экономно для критических путей.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Как юнит-тестировать load-функцию из +page.server.js?",
    "options": [
      "Только рендерить страницу в jsdom",
      "Импортировать её и вызвать с фабрикованным event ({ params, fetch: stub, cookies, url })",
      "Кликать по UI",
      "Замокать драйвер БД глобально"
    ],
    "correctIndex": 1,
    "explanation": "Load — это обычные функции от event. Подменённые fetch/event изолируют логику без браузера.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Как обычно интерактивно тестируют компоненты Svelte?",
    "options": [
      "Vitest + DOM-окружение (jsdom/happy-dom) и Svelte Testing Library",
      "Только Playwright",
      "Снимок вывода сборки",
      "Ручные клики в dev"
    ],
    "correctIndex": 0,
    "explanation": "Компонентные тесты рендерят в jsdom и стреляют событиями/проверяют DOM. Браузерно-специфичное поведение всё равно принадлежит Playwright.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Для чего нужен svelte-check (npm run check)?",
    "options": [
      "Только линтинг",
      "Запуск e2e",
      "Проверка типов компонентов Svelte и TS по проекту (включая $types)",
      "Валидация предрендеринга"
    ],
    "correctIndex": 2,
    "explanation": "svelte-check диагностирует ошибки типов в .svelte-файлах, которые обычный tsc пропускает. Запускайте его в CI вместе с юнит-тестами.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Что генерирует $types по каждому маршруту и когда их следует перегенерировать?",
    "options": [
      "Вручную в +page.svelte",
      "Адаптер при деплое",
      "Только в продакшене",
      "svelte-kit sync (автоматически при dev/build/check или вручную после изменений маршрутов)"
    ],
    "correctIndex": 3,
    "explanation": "Изменения маршрутов/load требуют свежих сгенерированных типов. Запуск sync избегает загадочных падений устаревших импортов PageData.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Где живут сгенерированные типы SvelteKit для маршрута, импортируемые как?",
    "options": [
      "./$types рядом с маршрутом (например, import type { PageData } from './$types')",
      "Только глобально $lib/types",
      "@sveltejs/kit/types",
      "svelte.config.js"
    ],
    "correctIndex": 0,
    "explanation": "Каждая папка маршрута получает $types с PageData, PageServerLoad, ActionData и т.д. в соответствии с формами возвратов её load/action.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Как тип возврата load-функции автоматически отражается в props страницы?",
    "options": [
      "Требуется ручной интерфейс на каждую страницу",
      "Только через JSDoc",
      "PageData выводится из возврата экспортированного load в +page.server.js/+page.js",
      "Он не типизирован"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированные типы текут load→компонент, поэтому props с данными остаются синхронизированы. Аннотируйте load типом PageServerLoad для проверки в обратную сторону.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Что даёт satisfies PageServerLoad на экспорте серверного load?",
    "options": [
      "Рантайм-валидацию",
      "Контекстную проверку типов params/event без потери выведения точного типа возврата",
      "Превращает в JS",
      "Принудительно задаёт предрендеринг"
    ],
    "correctIndex": 1,
    "explanation": "satisfies проверяет аннотацию, сохраняя точный выведенный тип возврата для PageData.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Какой сгенерированный тип описывает event обработчика эндпоинта в TS?",
    "options": [
      "Только Response",
      "PageData",
      "FormData",
      "RequestEvent из @sveltejs/kit (специализируется по маршруту через $types)"
    ],
    "correctIndex": 3,
    "explanation": "RequestEvent<params> типизирует params/request/cookies/platform для обработчиков в +server.js. Маршрутные $types уточняют имена параметров.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Код: import { API_KEY } from '$env/static/private'; в +page.svelte. Результат?",
    "options": [
      "Работает, ключ скрыт от DOM",
      "Ошибка сборки — static private можно импортировать только в серверный код",
      "Ключ доступен, но обфусцирован",
      "Падает только в продакшене"
    ],
    "correctIndex": 1,
    "explanation": "Приватные env-модули по конструкции только серверные. Их клиентский импорт падает сразу, защищая секреты.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Фрагмент: import { env } from '$env/dynamic/private'; const u = env.DATABASE_URL; в серверном load в рантайме читает...",
    "options": [
      "process.env.DATABASE_URL из окружения деплоя",
      "Значение, запечённое при сборке",
      "Клиентское PUBLIC_-значение",
      "Всегда undefined на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Динамический приватный читает рантайм-окружение, поэтому staging/prod различаются без пересборок. Статичный заморозил бы значение машины сборки.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "load-functions"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": ".env содержит PUBLIC_API_URL=https://x и SECRET_KEY=abc. Клиентский бандл содержит...",
    "options": [
      "Оба значения",
      "SECRET_KEY в обфускации",
      "Только PUBLIC_API_URL (и только если импортирован); SECRET_KEY вырезается",
      "Ни одно, если не импортировано на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Приватность — по префиксу+модулю: публичные переменные могут отправляться; приватные никогда не попадают в клиентские импорты. Неиспользуемые переменные никуда не отправляются.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Код: import { PUBLIC_THEME } from '$env/dynamic/public'; Значение меняют в панели хостинга, редеплоят без пересборки. Тема страницы...",
    "options": [
      "Остаётся замороженной до пересборки",
      "Ломается, потому что динамическому импорту нужен JS",
      "Требует изменения кода для переимпорта",
      "Обновляется (динамический public разрешается по деплою/запросу на сервере)"
    ],
    "correctIndex": 3,
    "explanation": "Динамический public отделяет клиентскую конфигурацию от артефактов сборки. Статичный public запекал бы старое значение.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Разработчик хардкодит const KEY = 'sk-live-...' в +page.server.js и коммитит его. Правильное исправление?",
    "options": [
      "Перенести в приватное окружение (.env локально, секреты хоста в продакшене) и ротировать скомпрометированный ключ",
      "Переименовать в PUBLIC_KEY ради ясности",
      "Закодировать литерал в Base64",
      "Перенести в комментарий"
    ],
    "correctIndex": 0,
    "explanation": "Закоммиченные секреты скомпрометированы. Исправление — окружение + ротация; кодирование — не секретность.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Фрагмент: if (building) return placeholder; с building из $app/environment во время предрендеринга. building равен...",
    "options": [
      "True на dev-сервере",
      "True для всех SSR-запросов",
      "True только пока SvelteKit производит сборку (фаза предрендеринга/сборки)",
      "False, когда prerender=true"
    ],
    "correctIndex": 2,
    "explanation": "building отличает выполнение на этапе сборки от рантайма. У dev свой флаг; у prerendering — свой.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Приоритет env-файлов: .env.local задаёт MODE=x, .env задаёт MODE=y. Сервер видит MODE = ...?",
    "options": [
      "'y' — база всегда побеждает",
      "'x' — .local переопределяет базовый .env в слоях разработки",
      "Оба сливаются в массив",
      "Ошибка на дублирующихся ключах"
    ],
    "correctIndex": 1,
    "explanation": "Локальные переопределения существуют именно для машинно-специфичных настроек без редактирования общего файла. (Продакшен-файлы наслаиваются аналогично.)",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Фрагмент: import { PUBLIC_API } from '$env/static/public'; при сборке с PUBLIC_API=https://a, затем окружение хоста меняется на https://b без пересборки. Клиент вызывает...",
    "options": [
      "https://b в рантайме",
      "Не может разрешить",
      "Вместо этого относительный /api",
      "https://a — статичные значения инлайнятся при сборке"
    ],
    "correctIndex": 3,
    "explanation": "Статичный public замораживает значения в бандле. Изменение окружения хоста требует пересборки, чтобы подействовать.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Код: throw error(404, 'No such post'); в load блога [slug] для неизвестного slug. Пользователь видит...",
    "options": [
      "Пустую страницу",
      "Ближайший +error.svelte со статусом 404 и сообщением 'No such post'",
      "JSON { message } в качестве страницы",
      "Редирект на /blog"
    ],
    "correctIndex": 1,
    "explanation": "error() рендерит границу с вашим статусом/сообщением. Если у секции нет своей, применяется фолбэк корневой границы.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Load непреднамеренно выбрасывает new Error('db conn refused password=...'). В продакшене посетитель видит...",
    "options": [
      "Общую страницу 500; детали уходят в серверные логи/handleError, а не в HTML",
      "Пароль в баннере",
      "Модалку со стеком вызовов",
      "Пустую страницу 200"
    ],
    "correctIndex": 0,
    "explanation": "Продакшен вырезает внутренности. handleError — место, где вы безопасно логируете/репортите реальную ошибку.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "У секции /admin есть +error.svelte; у /other нет. Ошибка, выброшенная в load /other/settings, рендерит...",
    "options": [
      "Страницу ошибки админки",
      "Главную страницу",
      "Корневой +error.svelte (нет более близкой границы)",
      "Всегда обычный текст 500"
    ],
    "correctIndex": 2,
    "explanation": "Границы ограничены поддеревом папки. Без локальной её ловит корневая граница.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "API-клиент запрашивает эндпоинт +server.js, который выбрасывает error(500). Клиент получает...",
    "options": [
      "HTML +error.svelte",
      "200 с ошибкой в теле",
      "Редирект на /error",
      "Response 500 (тело ошибки JSON/текст), а не рендер HTML-страницы ошибки"
    ],
    "correctIndex": 3,
    "explanation": "Эндпоинты возвращают Response; error() там становится HTTP-ошибочным ответом. HTML-границы обслуживают навигации страниц.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "error-handling",
      "api-endpoints"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Фрагмент: return fail(403, { error: 'Not owner' }); в action удаления. Поведение страницы?",
    "options": [
      "Перерендеривается с form.error='Not owner'; граница ошибки не срабатывает",
      "Показывается страница ошибки 403",
      "Бросок к корневой границе",
      "Action молча успешен"
    ],
    "correctIndex": 0,
    "explanation": "fail нужен для ожидаемых исходов формы, включая авторизационные сбои в этом контексте формы. error() эскалировал бы до страницы.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Клиентская навигация на чанк, удалённый после деплоя (устаревшая вкладка), обычно вызывает...",
    "options": [
      "Вечную молчаливую пустоту",
      "Всегда автоматическую жёсткую перезагрузку",
      "Ошибку роутера через +error.svelte/клиентский handleError; перезагрузка чинит её",
      "Серверный 500"
    ],
    "correctIndex": 2,
    "explanation": "Устаревшие деплои вызывают сбои импорта при навигации. Версионирование ассетов/выкаток минимизирует это; граница ошибок — страховочная сетка.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "navigation",
      "deployment"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Код: try { await risky(); } catch (e) { throw error(502, 'Upstream unavailable'); } Сбой load становится...",
    "options": [
      "Обратите внимание: исходная ошибка распространяется без изменений",
      "Страницей ошибки 502 с вашим безопасным сообщением; исходная e залогирована, если вы сначала её залогировали",
      "Данными формы fail(502)",
      "Автоматическим редиректом на статусную страницу"
    ],
    "correctIndex": 1,
    "explanation": "Обёртка позволяет перевести внутренние сбои в осознанную HTTP-семантику. Логируйте e перед повторным выбросом через error().",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Фрагмент +error.svelte (Svelte 5): let { status, error } = $props(); Он показывает...",
    "options": [
      "params.slug",
      "Ошибки формы",
      "Контент children",
      "Дружелюбный заголовок с использованием status и безопасного error.message"
    ],
    "correctIndex": 3,
    "explanation": "Компоненты ошибок получают props status/error. Используйте их для статус-осведомлённого текста; children неприменимы.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Разметка: <form method='POST' action='?/save' use:enhance> При включённом JS успешный редирект action...",
    "options": [
      "Игнорируется; пользователь остаётся на форме",
      "Применяется enhance без полной перезагрузки документа (applyAction следует ему на клиенте)",
      "Принудительно перезагружает через window.location",
      "Двойная отправка как GET"
    ],
    "correctIndex": 1,
    "explanation": "Дефолтный enhance зеркалит намерение сервера: редиректы навигируют на клиенте. Ручные колбэки должны вызывать update(), чтобы согласиться на это.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions",
      "navigation"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Кастомный enhance: use:enhance={({ formData }) => { formData.set('source','enhanced'); return async ({ result, update }) => { if (result.type==='success') await update(); }; }} Эффект?",
    "options": [
      "Подставляет значение скрытого поля перед отправкой и применяет успешные результаты",
      "Полностью блокирует отправку",
      "Меняет метод на GET",
      "Запускает action дважды"
    ],
    "correctIndex": 0,
    "explanation": "Первый колбэк мутирует исходящий FormData; второй решает обработку результата. update() синхронизирует состояние страницы.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Форма с use:enhance, но action возвращает fail(400). Дефолтное поведение обновляет...",
    "options": [
      "Показывает корневой +error.svelte 400",
      "Перезагружает документ",
      "Свойство form с ошибками и держит пользователя на странице (без границы ошибки)",
      "Автоматически очищает все инпуты"
    ],
    "correctIndex": 2,
    "explanation": "applyAction показывает сбои как данные формы. Инпуты сохраняют значения, если только ваша разметка их не сбрасывает.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "error-handling"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Фрагмент: <input type='checkbox' bind:group={tags} value='a'> Переключения обновляют...",
    "options": [
      "Только при отправке через FormData",
      "tags как строку 'a'",
      "Ничего без формы",
      "Массив tags реактивно при установке/снятии флажка"
    ],
    "correctIndex": 3,
    "explanation": "bind:group синхронизирует несколько чекбоксов/радиокнопок в один массив/значение. Именованные инпуты всё равно отправляются через FormData обычным образом.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Код: let email = $state(''); <input bind:value={email} type='email'> Печать вызывает...",
    "options": [
      "Обновление email на каждый удар клавиши (Svelte 5 $state); сервер всё равно валидирует при отправке",
      "Только при blur",
      "Значение задаётся один раз при монтировании",
      "Утечку в PUBLIC-окружение"
    ],
    "correctIndex": 0,
    "explanation": "bind:value — живая двусторонняя привязка. Клиентская привязка никогда не заменяет серверную валидацию в action.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Несколько кнопок отправки: <button formaction='?/draft'>Save draft</button> <button formaction='?/publish'>Publish</button> Каждая запускает...",
    "options": [
      "Всегда action первой кнопки",
      "Action по умолчанию",
      "Свой именованный action (draft или publish соответственно)",
      "GET-загрузку поиска"
    ],
    "correctIndex": 2,
    "explanation": "formaction переопределяет action формы для каждой кнопки отдельно. Сочетайте с различными ключами в объекте actions.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Колбэк enhance читает имя submitter 'delete' и после подтверждения возвращает async () => { await update(); } Поток?",
    "options": [
      "Подтверждение выполняется на сервере",
      "Гейт подтверждения работает до/без отправки, пока не одобрено; одобренные отправки продолжаются",
      "Удаление выполняется при рендере",
      "update() только для ошибок"
    ],
    "correctIndex": 1,
    "explanation": "Жизненный цикл enhance позволяет перехватить до отправки запросов. Диалоги подтверждения принадлежат ему (кастомная логика, сервер всё равно авторизует).",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Пользователь без JS отправляет улучшенную форму. URL/результат по сравнению с пользователем с JS?",
    "options": [
      "Без JS получает JSON-тело",
      "Форма без JS отключена",
      "Используется другой ключ action",
      "Тот же POST и серверный ответ, но результат полной навигации страницы вместо обновления на месте"
    ],
    "correctIndex": 3,
    "explanation": "Улучшение меняет механику доставки, а не семантику. Action, валидация и редиректы идентичны.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Action логина: cookies.set('session', id, { path: '/', httpOnly: true, secure: true, sameSite: 'lax' }); Ответ — это...",
    "options": [
      "Рендер страницы с cookie только в locals",
      "Редирект 303 в приложение с прикреплённым Set-Cookie",
      "document.cookie из браузера",
      "Cookie, сохранённая в $env"
    ],
    "correctIndex": 1,
    "explanation": "Серверная cookie + редирект — каноническое завершение логина. Последующие запросы автоматически несут ID сессии.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Логаут: cookies.delete('session', { path: '/' }), но логин задал path '/app'. Результат в браузере?",
    "options": [
      "Старая cookie на /app выживает; защищённые страницы всё ещё видят сессию — исправьте совпадением путей",
      "Cookie удаляется независимо от пути",
      "Очищаются все cookie",
      "Хранилище сессий инвалидируется автоматически"
    ],
    "correctIndex": 0,
    "explanation": "Удаление должно зеркалить путь создания. Для настоящего отзыва также нужно серверное уничтожение сессии.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "handle читает cookies.get('session'); load читает event.locals.user (установленный handle). Новый эндпоинт забывает, что handle отработал, и снова читает cookie напрямую — итог?",
    "options": [
      "Падает; эндпоинты не могут читать cookie",
      "Locals очищается после load",
      "Всё равно работает (та же cookie), просто дублирует логику — ради согласованности предпочитайте locals",
      "Cookie истекает после handle"
    ],
    "correctIndex": 2,
    "explanation": "Оба источника валидны на сервере. Централизация в handle избегает расхождений в логике парсинга/валидации.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "hooks",
      "api-endpoints"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Деплой: adapter-node за прокси https://example.com выбрасывает 403 'Cross-site POST form submissions are forbidden' на action. Первое исправление?",
    "options": [
      "Глобально отключить CSRF-проверки",
      "Задать ssr=false в корне",
      "Переключиться на adapter-static",
      "Настроить ORIGIN=https://example.com для Node-сервера (соответствующий публичному origin)"
    ],
    "correctIndex": 3,
    "explanation": "Проверка origin сравнивает заголовок Origin с origin приложения. Правильный ORIGIN на краю чинит ложные несовпадения без ослабления безопасности.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "form-actions",
      "sveltekit-config"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Dockerfile: ENV PORT=8080 EXPOSE 8080 CMD ['node','build'] с adapter-node. Задеплоенный сервер...",
    "options": [
      "Биндится на 8080 внутри контейнера, как ожидает платформа",
      "Биндится на 3000 и ломает мэппинг",
      "Вместо этого требует npm run dev",
      "Игнорирует EXPOSE без preview"
    ],
    "correctIndex": 0,
    "explanation": "adapter-node читает PORT в рантайме. Окружение контейнера + EXPOSE + CMD — стандартный переносимый деплой.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "adapters"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Проектный репозиторий GitHub Pages с именем 'quiz-game' использует adapter-static и предрендерит всё. Какая конфигурация заставит ассеты грузиться под /quiz-game/?",
    "options": [
      "Папка сборки adapter-node",
      "Опция trailing slash",
      "kit.paths.base = '/quiz-game' (или base './', если ссылки полностью относительны)",
      "Публичная переменная окружения"
    ],
    "correctIndex": 2,
    "explanation": "Деплоям в подкаталог нужны учитывающие базу URL ассетов. Несовпадающая база даёт 404 для JS/CSS под подкаталогом.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Сессионная cookie задана без secure в продакшене по HTTPS. Риск/эффект?",
    "options": [
      "Ничего не меняется",
      "Cookie может путешествовать по обычному HTTP, если его когда-нибудь запросят, ослабляя защиту сессии — в продакшене задавайте secure:true",
      "Браузер отклоняет все cookie",
      "SvelteKit автоматически принуждает secure по пути"
    ],
    "correctIndex": 1,
    "explanation": "secure ограничивает передачу HTTPS. Продакшен-сессии всегда должны его включать (и httpOnly).",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Предрендеренная маркетинговая страница ссылается на /app (динамический SSR за аутентификацией). Маршрут приложения перенесён в группу (app) с собственным layout. Маркетинговая страница...",
    "options": [
      "Весь сайт становится динамическим",
      "Страница приложения тоже становится статичной",
      "Ссылка ломается из-за группы",
      "Остаётся предрендеренной; ссылка в рантайме ведёт на SSR-страницу приложения"
    ],
    "correctIndex": 3,
    "explanation": "Предрендеринг идёт по-маршрутно. Статичные страницы могут свободно ссылаться на динамические секции.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "deployment",
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Тест Vitest: const data = await load({ params: { id: '1' }, fetch: vi.fn(async () => ({ ok: true, json: async () => ({ t: 'x' }) })), url: new URL('http://x/'), parent: async () => ({}) }); Он проверяет...",
    "options": [
      "Вывод SSR HTML",
      "Логику маппинга load без браузера/сети",
      "Поведение enhance формы",
      "Селекторы Playwright"
    ],
    "correctIndex": 1,
    "explanation": "Прямой вызов с подменёнными event/fetch — паттерн юнит-теста load-функции. Типизацию держите свободной кастами, где нужно.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Спецификация Playwright заходит на /login, заполняет форму, отправляет, ожидает URL /dashboard. Роль этого теста?",
    "options": [
      "Сквозное доказательство, что реальный браузерный сценарий (cookie+action+redirect) работает",
      "Юнит-тест обработчика action",
      "Проверка $types",
      "Измерение числа предрендеренных файлов"
    ],
    "correctIndex": 0,
    "explanation": "E2E ловит интеграционные поломки между браузером, сервером, cookie и маршрутизацией. Оставьте для критических путешествий.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Компонентный тест с Testing Library: render(Page, { props: { data } }), затем screen.getByRole('button', { name: 'Save' }).click() утверждает...",
    "options": [
      "Продакшен SSR HTML",
      "Выполнение серверного load",
      "Отрендеренный DOM/поведение в jsdom для этого компонента в изоляции",
      "Вывод адаптера"
    ],
    "correctIndex": 2,
    "explanation": "Компонентные тесты монтируют Svelte в DOM-шин. Серверная логика остаётся в юнит-тестах Vitest.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "npm run check падает: Property 'email' does not exist on type PageData в +page.svelte. Вероятная причина?",
    "options": [
      "Неверно настроен адаптер",
      "Неверная опция prerender",
      "Несовпадение пути cookie",
      "Load больше не возвращает email или $types устарели — почините возврат load и/или запустите svelte-kit sync"
    ],
    "correctIndex": 3,
    "explanation": "Сгенерированные типы зеркалят возвраты load. Дрейф между load и props компонента всплывает именно здесь.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Тест вызывает action с фейковым запросом: new Request(url, { method: 'POST', body: formData }). Отсутствие заглушки cookies вызывает...",
    "options": [
      "Бросок, если action вызывает cookies.* — предоставьте объект-заглушку cookies в event",
      "Action автоматически предоставляет cookies",
      "Тестовая обвязка подставляет настоящие заголовки",
      "Только Playwright может фейкать cookie"
    ],
    "correctIndex": 0,
    "explanation": "Серверные обработчики ожидают полную поверхность event, которую используют. Подменяйте cookies/locals/fetch, чтобы юниты были герметичны.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "testing",
      "form-actions",
      "cookies-and-session"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Тест Playwright флачит на клике по кнопке, появляющейся после разрешения стримингового load. Исправление?",
    "options": [
      "Только увеличить таймаут теста",
      "Отключить стриминг",
      "Дожидаться locator/ожидания (авто-ожидающие ассерты) вместо немедленных ассертов/sleep",
      "Использовать снимки-скриншоты"
    ],
    "correctIndex": 2,
    "explanation": "Стриминг делает готовность асинхронной. Web-first ассерты ждут условия, а не гоняются с ним.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "data-fetching"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Конфиг Vitest для серверных тестов SvelteKit обычно включает окружение node для load и jsdom/happy-dom где?",
    "options": [
      "Идеально одно jsdom-окружение для всего",
      "Настройки по файлу/окружению отделяют серверные тесты от DOM-тестов компонентов",
      "Playwright заменяет конфиг Vitest",
      "Для TS конфиг не нужен"
    ],
    "correctIndex": 1,
    "explanation": "Серверные юниты предпочитают node-окружение (без причуд фейкового window); компонентам нужен DOM. Разделяйте по файлу или конфигу проектов.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "CI запускает npm run check, юнит-тесты, сборку — но без Playwright. Сломанный редирект логина уходит в прод, потому что...",
    "options": [
      "Check должен ловить редиректы",
      "Предрендеринг сборки покрывает аутентификацию",
      "Юнит-тесты полностью мокают браузер",
      "Только e2e прогонял цепочку cookie+action+redirect в реальном браузере"
    ],
    "correctIndex": 3,
    "explanation": "Слои покрытия: типы, юниты, сборка и браузерный смоук для критических сценариев. Ни один слой не поглощает остальные.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Фрагмент-ассерт: await expect(page.getByLabel('Email')).toBeVisible(); в Playwright полагается на...",
    "options": [
      "Совпадение плейсхолдера",
      "Наличие у инпута связанного <label> (доступность), а не текста плейсхолдера",
      "Конвенцию CSS-класса",
      "Только атрибут id"
    ],
    "correctIndex": 1,
    "explanation": "getByLabel разрешает по связи с label — хорошая a11y и робастные тесты совпадают. Всегда помечайте поля формы.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Код: import type { PageServerLoad, Actions } from './$types'; export const load = (async ({ locals }) => ({ user: locals.user })) satisfies PageServerLoad; Тип PageData.user такой...",
    "options": [
      "Выводится из объявленного типа locals.user в возврате load",
      "Всегда string",
      "unknown, требующий каста на странице",
      "Any (satisfies его стирает)"
    ],
    "correctIndex": 0,
    "explanation": "satisfies валидирует против PageServerLoad, сохраняя конкретный возврат для PageData. Объявляйте типизацию locals в app.d.ts ради точности.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions",
      "hooks"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "app.d.ts: declare global { namespace App { interface Locals { user: User | null } } } Цель?",
    "options": [
      "Рантайм-значение по умолчанию для locals",
      "Только клиентская типизация",
      "Типизирует event.locals.user в хуках/load/action/эндпоинтах",
      "Схема переменных окружения"
    ],
    "correctIndex": 2,
    "explanation": "Аугментация App.Locals даёт всему серверному кодбейзу одну типизированную форму locals. Рантайм всё равно заполняет её в handle.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "hooks"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "TS эндпоинта: export const GET = (async ({ params }) => json({ id: params.id })) satisfies RequestHandler; params.id типизирован как...",
    "options": [
      "number",
      "any без каста",
      "unknown",
      "string из сгенерированных $types маршрута, где доступно"
    ],
    "correctIndex": 3,
    "explanation": "RequestHandler с маршрутными типами держит params точными. Превращение строки в число остаётся вашей работой.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Код: if (form?.errors?.email) — выведение ActionData из fail(400, { errors: { email: '…' } }) даёт form типизированным как...",
    "options": [
      "Форма пейлоада fail, объединённая с успешным возвратом, безопасно с optional chaining",
      "any",
      "PageData",
      "FormData"
    ],
    "correctIndex": 0,
    "explanation": "Сгенерированный ActionData отражает как возвраты fail(), так и успешные. Optional chaining обрабатывает начальное состояние без формы.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "form-actions"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Код навигации: await goto('/dashboard', { invalidateAll: true }); после логина. Эффект?",
    "options": [
      "Жёсткая перезагрузка документа",
      "Очистка cookie",
      "Навигация и помечает все данные load устаревшими, чтобы загрузились свежие данные сессии",
      "Отключение предзагрузки"
    ],
    "correctIndex": 2,
    "explanation": "Опции goto могут инвалидировать. Пост-логин — классический случай: кэшированные анонимные данные layout должны уйти.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "cookies-and-session",
      "data-fetching"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Фрагмент: beforeNavigate(({ cancel }) => { if (dirty) cancel(); }); из $app/navigation. Навигация с несохранёнными изменениями...",
    "options": [
      "Выбрасывает 500",
      "Отменяется гардом; страница остаётся на месте",
      "Выполняется после навигации",
      "Редиректит на /unsaved"
    ],
    "correctIndex": 1,
    "explanation": "beforeNavigate — это SPA-гард-хук (грязные формы, подтверждения ухода). cancel() отклоняет переход.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Конфиг: kit: { csrf: { checkOrigin: true } } по умолчанию защищает form action тем, что...",
    "options": [
      "Шифрует тела форм",
      "Требует токены в разметке",
      "Блокирует все POST",
      "Отклоняет кросс-ориджинные POST-отправки форм (несоответствие Origin vs Host)"
    ],
    "correctIndex": 3,
    "explanation": "Проверка origin — дефолтная CSRF-защита для action. Отключайте только за столь же сильными токен-проверками.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "form-actions"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Код: await invalidate('app:me'); в контексте корневого layout перезапускает load, объявившие depends('app:me') — шапка профиля...",
    "options": [
      "Перезагружает весь документ",
      "Обновляется на месте без перезагрузки после, например, мутации обновления аватара",
      "Очищает сессию",
      "Перезапрашивает только эндпоинты"
    ],
    "correctIndex": 1,
    "explanation": "Ключованная инвалидация — целевой примитив обновления. Сочетайте depends() в load с invalidate(key) после мутаций.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Конфиг алиасов: kit.alias { $components: 'src/components' } позволяет импортам вроде import X from '$components/Card.svelte' разрешаться в...",
    "options": [
      "src/components/Card.svelte в dev/build/тулинге, учитывающем конфиг",
      "Пакет в node_modules",
      "Только в тестах",
      "Ассеты публичной папки"
    ],
    "correctIndex": 0,
    "explanation": "Алиасы стандартизуют пути импортов сверх $lib. Держите их согласованными в путях tsconfig, чтобы редакторы/типы сходились.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "typescript"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Что происходит при сборке, если две группы маршрутов определяют страницу для одного URL, например (a)/pricing/+page.svelte и (b)/pricing/+page.svelte?",
    "options": [
      "Обе страницы объединяются в одну составную страницу",
      "Первая группа в алфавитном порядке всегда молча выигрывает",
      "Сборка падает, потому что оба маршрута разрешаются в /pricing и конфликтуют",
      "SvelteKit отдаёт их поочерёдно по запросам"
    ],
    "correctIndex": 2,
    "explanation": "Группы маршрутов не влияют на URL, поэтому две группы не могут одновременно владеть одним путём. SvelteKit сообщает о конфликте, а не угадывает.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Что представляет собой id маршрута, например /blog/[slug], в SvelteKit?",
    "options": [
      "Стабильный идентификатор шаблона маршрута, независимый от конкретного URL, например /blog/hello",
      "Точный URL браузера вместе со строкой запроса",
      "Само значение slug в базе данных",
      "Только имя сгенерированного HTML-файла"
    ],
    "correctIndex": 0,
    "explanation": "В id маршрута сохраняются квадратные скобки для динамических сегментов, и он остаётся одинаковым для каждого slug. page.route.id его открывает, тогда как page.url содержит конкретный адрес.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Как ограничить сегмент [param] значениями, принимаемыми кастомным матчером?",
    "options": [
      "Добавить регулярное выражение прямо в имя папки",
      "Перечислить разрешённые значения в разметке +page.svelte",
      "Задать разрешённые значения в svelte.config.js kit.params",
      "Экспортировать функцию match из src/params/<matcher>.js и назвать сегмент маршрута [param=<matcher>]"
    ],
    "correctIndex": 3,
    "explanation": "Именованный модуль матчера экспортирует match(value), возвращающую логическое значение. Только подходящие значения используют этот маршрут; остальные переходят к соседним маршрутам или к 404.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Какой тип имеет params.rest для rest-параметра [...path], когда URL равен /docs/a/b?",
    "options": [
      "Массив ['a', 'b']",
      "Строка 'a/b', а не массив сегментов",
      "Объект, ключами которого являются позиции сегментов",
      "undefined, потому что rest-параметры необязательны"
    ],
    "correctIndex": 1,
    "explanation": "Rest-параметры объединяют оставшиеся сегменты в одну строку с разделителями-слэшами. Разделите её сами, если нужны отдельные части.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Какое утверждение о файлах, имена которых начинаются с '+', верно?",
    "options": [
      "Любой файл, начинающийся с +, автоматически публичен и доступен для скачивания",
      "Это зарезервированные файлы маршрутов, например +page.svelte или +server.js, а не обычные переиспользуемые компоненты",
      "Файлы с префиксом + разрешены только в корневом маршруте",
      "Они игнорируются, пока на них нет ссылки из разметки"
    ],
    "correctIndex": 1,
    "explanation": "Префикс + помечает файлы, которые SvelteKit сканирует для маршрутизации, данных и эндпоинтов. Если назвать так обычный компонент, он станет файлом маршрута.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Как +layout.svelte получает данные, возвращаемые его соседним load из +layout.server.js?",
    "options": [
      "Импортируя модуль load напрямую в разметке",
      "Через глобальный объект window, заданный сервером",
      "Только через fetch('/__data.json') в onMount",
      "Через prop data, рядом с prop сниппета children в Svelte 5"
    ],
    "correctIndex": 3,
    "explanation": "Компоненты layout получают prop data с объединёнными данными load из layout. Импорт серверного load в компонент также нарушил бы границу клиент/сервер.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Когда load дочерней страницы выбрасывает ошибку, что происходит с layout над ближайшим +error.svelte?",
    "options": [
      "Этот layout всё равно рендерится вокруг компонента ошибки; ошибка заменяет содержимое неудавшейся страницы",
      "Отбрасывается каждый layout, и рендерится только +error.svelte",
      "Браузер показывает пустую страницу",
      "Layout повторно выполняет свой load, чтобы восстановить страницу"
    ],
    "correctIndex": 0,
    "explanation": "Границы ошибок заменяют неудавшийся сегмент, а родительские layout остаются смонтированными, поэтому навигация и оформление сохраняются. Поэтому корневая страница ошибки может находиться внутри оболочки корневого layout.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "layouts-and-pages",
      "error-handling"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Что делает data-sveltekit-preload-data='off' на ссылке?",
    "options": [
      "Полностью отключает клиентскую навигацию для этой ссылки",
      "Принудительно выполняет полную перезагрузку страницы по клику",
      "Отключает предзагрузку данных этой ссылки, даже если приложение включает предзагрузку глобально",
      "Предзагружает только JavaScript, но не данные load"
    ],
    "correctIndex": 2,
    "explanation": "Атрибут выводит один якорь из предзагрузки данных. Навигация всё равно происходит на клиенте; она просто не начинает заранее запрашивать данные маршрута.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Какие атрибуты ссылки меняют то, как SvelteKit обрабатывает обычный элемент <a>?",
    "options": [
      "type='module' и defer",
      "target='_self', всегда принудительно перезагружающий страницу",
      "data-sveltekit-noscroll сохраняет позицию прокрутки, а data-sveltekit-reload принудительно выполняет полную перезагрузку вместо клиентской маршрутизации",
      "rel='preload', останавливающий роутер"
    ],
    "correctIndex": 2,
    "explanation": "Атрибуты данных роутера включают особое поведение якорей. Без них внутренние ссылки перехватываются для клиентской маршрутизации и прокручиваются к началу.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Что открывает объект навигации, передаваемый в beforeNavigate?",
    "options": [
      "Его тип (link, goto или popstate), URL from и to, а также функцию cancel()",
      "Данные load целевой страницы до их загрузки",
      "Cookie пользователя и locals",
      "Промис, разрешающийся в HTTP-статус"
    ],
    "correctIndex": 0,
    "explanation": "beforeNavigate позволяет блокировать или наблюдать навигации, включая различение назад/вперёд и кликов по ссылкам. Он не может открыть данные, которые ещё не загружены.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "В серверном load что делает предоставленный fetch с cookie при вызове собственного эндпоинта во время SSR?",
    "options": [
      "Удаляет все cookie, поэтому эндпоинты всегда видят анонимные запросы",
      "Требует вручную копировать cookie в заголовок",
      "Работает только для внешних URL, но не для внутренних",
      "Автоматически передаёт cookie входящего запроса эндпоинтам того же origin"
    ],
    "correctIndex": 3,
    "explanation": "Fetch из load в SvelteKit выполняет внутренние запросы внутри процесса и наследует cookie. Ручное копирование заголовков — распространённый способ сломать работу с сессией.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Почему возврат неawait-нутого Promise из load страницы может включить стриминг?",
    "options": [
      "Промисы выполняются браузером из сериализованного HTML",
      "Оболочка может отрендериться первой, а промис разрешится позже в компоненте, например с {#await}",
      "Сервер кэширует промис для следующего посетителя",
      "Необработанные промисы отбрасываются и рендерят пустые данные"
    ],
    "correctIndex": 1,
    "explanation": "Load может возвращать находящиеся в ожидании промисы, чтобы не блокировать рендеринг, а компоненты будут их ждать. Ожидание той же работы в load layout вместо этого задерживает всё нижестоящее.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Что возвращает parent() внутри load страницы?",
    "options": [
      "Данные собственного эндпоинта страницы +server.js",
      "Объединённые данные load из layout над страницей",
      "Только locals, заданные хуками",
      "Сырой Response запроса документа"
    ],
    "correctIndex": 1,
    "explanation": "parent() разрешает накопленную цепочку данных layout. У соседних маршрутов отдельные цепочки load, поэтому их данные никогда не видны через parent().",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Когда load вызывает fetch(url), какую зависимость SvelteKit регистрирует автоматически?",
    "options": [
      "Только кастомные ключи depends(), но не URL",
      "Имя таблицы базы данных эндпоинта",
      "Никакую зависимость, пока не вызван depends()",
      "Запрошенный URL, чтобы invalidate(url) мог повторно выполнить этот load"
    ],
    "correctIndex": 3,
    "explanation": "Запрошенные URL автоматически становятся отслеживаемыми зависимостями. depends('custom') добавляет дополнительные ключи сверху; он не заменяет отслеживание URL.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Что происходит с выполняющимся fetch в load, когда пользователь уходит до его разрешения?",
    "options": [
      "Он отменяется через AbortSignal навигации, если вы передали signal в fetch",
      "Он всегда завершается и перезаписывает новую страницу",
      "Он ставится в очередь и воспроизводится при следующей навигации",
      "Он роняет вкладку необработанным отклонением"
    ],
    "correctIndex": 0,
    "explanation": "Load получают signal, привязанный к текущей навигации. Его передача в fetch предотвращает лишнюю работу и устаревшие результаты, когда более новая навигация вытесняет старую.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Какие значения может возвращать серверный load и передавать при сериализации клиенту?",
    "options": [
      "Живые подключения к базе данных по ссылке",
      "Функции, которые затем выполняет клиент",
      "Обычные сериализуемые данные, например объекты, массивы, Dates и примитивы",
      "DOM-узлы, созданные при серверном рендеринге"
    ],
    "correctIndex": 2,
    "explanation": "Результаты серверного load пересекают границу в виде сериализованных данных. Держите дескрипторы запросов и секреты на сервере и возвращайте только обычные формы данных.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Чем invalidate() отличается от invalidateAll() после мутации?",
    "options": [
      "invalidate() перезагружает весь документ с сервера",
      "invalidateAll() повторно выполняет только load текущей страницы",
      "invalidate(keyOrUrl) повторно выполняет только load, зависящие от этого ключа или URL; invalidateAll() повторно выполняет каждый активный load",
      "Они идентичны, и аргумент игнорируется"
    ],
    "correctIndex": 2,
    "explanation": "Точечная инвалидация — эффективный примитив обновления после мутации. invalidateAll() — грубый запасной вариант, когда зависимости неизвестны, ценой повторного запроса всего.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Какой fetch должен использовать универсальный load для собственных API-эндпоинтов на сервере и клиенте?",
    "options": [
      "Fetch, переданный в load, который передаёт cookie и разрешает внутренние эндпоинты без сетевого перехода на сервере",
      "Глобальный fetch с жёстко заданным абсолютным origin",
      "XMLHttpRequest внутри onMount",
      "Прямой импорт базы данных, общий с +page.js"
    ],
    "correctIndex": 0,
    "explanation": "Единый fetch работает во время SSR, предрендеринга и клиентской навигации. Глобальный fetch не может принять относительный URL на сервере, а импорты базы данных не могут попасть в браузер.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "api-endpoints"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "В чём главная польза запроса данных в load во время SSR, а не в onMount?",
    "options": [
      "Запрос в onMount невозможен в SvelteKit",
      "Данные load автоматически хранятся в localStorage",
      "Функции load кэшируют результаты навсегда для всех пользователей",
      "Данные присутствуют в серверно отрендеренном HTML, улучшая первую отрисовку и избегая вспышки загрузки на клиенте"
    ],
    "correctIndex": 3,
    "explanation": "Load при SSR рендерят содержимое в исходный HTML. onMount выполняется только после гидратации, поэтому посетители и краулеры тем временем видят пустую оболочку.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Что позволяет callback cancel() в enhance сделать обработчику формы до отправки?",
    "options": [
      "Принудительно выполнить полную перезагрузку страницы вместо AJAX",
      "Полностью отменить отправку, например после неудачного диалога подтверждения",
      "Пропустить серверный action, но всё равно перейти",
      "Преобразовать тип результата в success"
    ],
    "correctIndex": 1,
    "explanation": "Вызов cancel() в callback отправки enhance останавливает отправку запроса. Без него возврат обработчика результата лишь настраивает то, что происходит после выполнения action.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Какие типы результата может дать action усиленной формы для callback результата?",
    "options": [
      "Только success и failure",
      "success, failure, redirect и error",
      "Только HTTP 200 и 500",
      "pending, loading и complete"
    ],
    "correctIndex": 1,
    "explanation": "Объект результата различает выброшенный error() от возвращённого fail() и от redirect. Обработка только success делает ошибки валидации и редиректы неожиданными.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Почему input должен иметь атрибут name, чтобы отправка формы без JS достигла form action?",
    "options": [
      "SvelteKit читает значения из id элементов, а не из имён",
      "Enhance встраивает безымянные поля перед отправкой",
      "Action получает все input независимо от имени",
      "Безымянные контролы не включаются в отправляемые данные формы, когда браузер выполняет нативный POST"
    ],
    "correctIndex": 3,
    "explanation": "Нативная отправка формы отправляет только успешные именованные контролы. Actions в SvelteKit читают request.formData(), поэтому атрибуты name — часть контракта.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Почему форме, отправляющейся в action, обычно нужен method='POST' даже с use:enhance?",
    "options": [
      "Actions отвечают только на POST; отправки GET обрабатываются как обычная навигация по странице с параметрами запроса",
      "Enhance автоматически преобразует GET в POST",
      "POST требуется только для input-ов файлов",
      "Actions на GET существуют, но устарели"
    ],
    "correctIndex": 0,
    "explanation": "Form actions в SvelteKit — это эндпоинты POST. Форма GET вместо этого управляет load через url.searchParams, что подходит страницам поиска, но не может выполнить actions.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Что происходит, если клиентская валидация проходит, но серверный action возвращает fail(400, { error }) для того же поля?",
    "options": [
      "Это игнорируется, потому что клиент уже выполнил валидацию",
      "Это выбрасывает ошибку и показывает корневой +error.svelte",
      "Неудача применяется к prop form страницы, как любая другая неудача, поскольку серверная валидация является авторитетной",
      "Это перенаправляет на страницу ошибки со статусом 400"
    ],
    "correctIndex": 2,
    "explanation": "fail() предназначен для ожидаемых проблем валидации и обновляет состояние form без границы ошибок. Клиентские проверки — только UX; сервер должен повторно валидировать всё, что получает.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling",
      "forms"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Почему redirect() в action или load нужно выбрасывать, а не возвращать как значение?",
    "options": [
      "Возврат работал бы, но логировал бы предупреждение",
      "Редиректы — это HTTP-ответы, за которыми браузер следует из JS",
      "Он выбрасывает специальный управляющий объект Redirect, который SvelteKit перехватывает, чтобы изменить ответ/навигацию",
      "Выброс запускает +error.svelte с URL редиректа"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit использует выброшенный сентинел Redirect, чтобы прервать рендеринг. Перехват его широким try/catch без повторного выброса ломает обработку редиректов.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Какие методы может экспортировать эндпоинт +server.js помимо GET и POST?",
    "options": [
      "PUT, PATCH, DELETE, OPTIONS и HEAD обработчики, каждый соответствует своему HTTP-методу",
      "Только GET и POST; для остальных нужен переписчик фреймворка",
      "Только GET, POST и общий обработчик",
      "Методы выводятся из request.method внутри GET"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit диспетчеризует по имени экспортированного метода. Экспорт только GET означает, что остальные методы не получают обработчика и возвращают ошибочный ответ.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Что делает helper json() из @sveltejs/kit в эндпоинте?",
    "options": [
      "Анализирует JSON-тело запроса за вас",
      "Валидирует полезную нагрузку по схеме",
      "Автоматически задаёт заголовки CORS",
      "Возвращает Response с JSON-телом и типом содержимого application/json"
    ],
    "correctIndex": 3,
    "explanation": "json(data, init) — удобный способ для обычного API-ответа. Анализ request.json() и добавление заголовков CORS остаются вашей ответственностью.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Почему SvelteKit не добавляет заголовки CORS к ответам эндпоинтов автоматически?",
    "options": [
      "Потому что браузеры игнорируют CORS в приложениях SvelteKit",
      "Политика cross-origin зависит от приложения, поэтому эндпоинты (или хук handle) должны явно задавать Access-Control-Allow-Origin",
      "Эндпоинты по умолчанию всегда разрешают каждый origin",
      "CORS настраивается только в настройках адаптера"
    ],
    "correctIndex": 1,
    "explanation": "Без явных заголовков браузер блокирует чтения cross-origin, даже если эндпоинт существует. Разрешительный список origin следует задавать для каждого эндпоинта при ограничивающих origin.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "hooks"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Что должен возвращать обработчик эндпоинта?",
    "options": [
      "Любой обычный объект, который автоматически сериализуется",
      "Объект Response (напрямую или через helper-ы, например json(), text() или redirect())",
      "undefined для сигнала пустого 200",
      "Только строку, которая становится HTML"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики должны порождать Response; возврат обычных данных — задача функций load. Возврат ничего проявляется как серверная ошибка.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Чем resolve(event, { transformPageChunk }) в handle отличается от обычного resolve(event)?",
    "options": [
      "Меняет маршрут до сопоставления",
      "Раньше запрашивает внешние ресурсы",
      "Отключает SSR для этого запроса",
      "Позволяет handle перезаписывать потоковые чанки отрендеренного HTML перед отправкой, например вставляя nonce или комментарий"
    ],
    "correctIndex": 3,
    "explanation": "transformPageChunk обрабатывает HTML по мере его потоковой отправки. Границы чанков — детали реализации, поэтому замены должны выдерживать текст, разделённый между чанками.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Почему event.locals безопасно хранить текущего пользователя в handle?",
    "options": [
      "Locals живут в объекте event на запрос, поэтому параллельные пользователи никогда их не разделяют",
      "Locals хранятся в глобальной переменной, общей для всех запросов",
      "Locals автоматически сохраняются в базу данных",
      "Locals отправляются в браузер как cookie"
    ],
    "correctIndex": 0,
    "explanation": "Каждый запрос получает собственный объект event и locals. Эта изоляция — ровно то, почему загрузка сессии принадлежит handle, а не переменным уровня модуля.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Что означает возврат undefined из reroute при вызове для URL?",
    "options": [
      "Запрос отклоняется с 404",
      "Вместо этого рендерится корневая страница",
      "Перезаписи не происходит, и для этого URL продолжается обычное сопоставление маршрутов",
      "Сопоставление начинается заново только с первого маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Возврат строки перезаписывает pathname для сопоставления; возврат ничего оставляет его без изменений. Это делает условные перезаписи простым охранным условием.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Какой файл хуков экспортирует handleError для ошибок при гидратации и клиентской навигации?",
    "options": [
      "src/hooks.server.js",
      "src/error.client.js",
      "src/hooks.client.js",
      "Модульный скрипт +error.svelte"
    ],
    "correctIndex": 2,
    "explanation": "Клиентские ошибки происходят в браузере, поэтому их хук reporting находится на клиенте. Серверный handleError покрывает сбои load и эндпоинтов на сервере.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Что должен делать handle с результатами resolve(event) при добавлении заголовков безопасности?",
    "options": [
      "Await resolve, задать заголовки на возвращённом Response и вернуть тот же Response",
      "Создать совершенно новый Response, копируя только тело",
      "Задать заголовки на event.request вместо этого",
      "Вызвать resolve дважды, по разу на заголовок"
    ],
    "correctIndex": 0,
    "explanation": "Заголовки должны добавляться к фактическому ответу, который будет отправлен. Пересборка Response рискует потерять статус, cookie и поведение потокового тела.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Почему хуки sequence() должны вызывать предоставленный resolve, а не оригинальный handle напрямую?",
    "options": [
      "Чтобы выполнять хуки параллельно, а не по порядку",
      "Потому что прямые вызовы игнорируются после init",
      "Это автоматически добавляет заголовки CORS",
      "Чтобы последующие хуки в цепочке (и их изменения locals/заголовков) всегда оборачивали eventual ответ"
    ],
    "correctIndex": 3,
    "explanation": "sequence компонует функции handle, где каждая оборачивает следующую. Пропуск переданного resolve ломает порядок, locals и оформление заголовков.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "На что влияет конфигурация kit.prerender.entries (например, entries, перечисляющие шаблон маршрута)?",
    "options": [
      "Какие файлы копируются в клиентский бандл",
      "Какие шаблоны маршрутов предрендерер посещает обходом ссылок и явными entries при сборке",
      "Кэширование SSR в рантайме для каждой страницы",
      "Какие эндпоинты принимают CORS preflight"
    ],
    "correctIndex": 1,
    "explanation": "Entries предрендеринга засевают обход при сборке. Динамические маршруты по-прежнему нуждаются в обнаруживаемых ссылках или экспорте entries(), чтобы перечислить их конкретные страницы.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "ssr-prerendering",
      "sveltekit-config"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Чем entries() в +page.server.js динамического маршрута отличается от обхода ссылок при предрендеринге?",
    "options": [
      "Перечисляет URL sitemap только для поисковых движков",
      "Явно перечисляет конкретные значения параметров для предрендеринга, даже если ни одна страница на них не ссылается",
      "Вызывается в рантайме на каждый запрос",
      "Заменяет потребность в prerender=true везде"
    ],
    "correctIndex": 1,
    "explanation": "entries() — детерминированный способ предрендерить динамические маршруты, URL которых нельзя обнаружить обходом. Обход ссылок и entries() дополняют друг друга.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Каков эффект export const prerender = 'auto' на странице, на которую при обходе сборки ничего не ссылается?",
    "options": [
      "Принудительно вызывает сбой сборки, пока на неё не сошлются",
      "Всегда предрендерится как prerender=true",
      "Отключает SSR для этой страницы",
      "Может остаться непредрендеренной и вместо этого отдаваться серверным адаптером в рантайме, а не падать при сборке"
    ],
    "correctIndex": 3,
    "explanation": "При 'auto' предрендеринг предпринимается, когда страница достижима, но недостижимость не фатальна. Обычный true строже и делает недостижимые динамические страницы проблемой сборки.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Какая опция страницы принадлежит только универсальным файлам load (+page.js/+layout.js) или +server.js, а не +page.svelte?",
    "options": [
      "prerender, ssr и csr (и trailingSlash) должны экспортироваться из JS/серверных файлов маршрута",
      "Настройки handleError",
      "Props компонента",
      "Результаты form action"
    ],
    "correctIndex": 0,
    "explanation": "Опции страницы читает роутер до рендеринга, поэтому они живут в .js-файлах рядом с компонентом. Экспорт их из +page.svelte не имеет эффекта.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Что контролирует опция strict в adapter-static?",
    "options": [
      "Принудительно ли соблюдаются слэши в конце",
      "Сжатие статических ресурсов",
      "Падает ли сборка, когда динамические маршруты не предрендерены и fallback не настроен",
      "Порт для preview"
    ],
    "correctIndex": 2,
    "explanation": "strict рано показывает ошибки деплоя: динамический маршрут без предрендеринга или fallback даст 404 на статичном хосте. Отключение позволяет сознательно поставлять оболочку SPA.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Что меняет опция files в конфигурации kit (kit.files)?",
    "options": [
      "Только файлы, копируемые в dist",
      "Обнаружение тестовых файлов для Vitest",
      "Места, которые SvelteKit сканирует для маршрутов, кода lib, хуков и файлов service worker",
      "Шаблоны включения при публикации пакетов"
    ],
    "correctIndex": 2,
    "explanation": "kit.files настраивает саму структуру проекта, например перемещение маршрутов из src/routes. Значения по умолчанию следуют стандартной шаблонной разметке.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Что контролирует kit.env.publicPrefix (по умолчанию PUBLIC_)?",
    "options": [
      "Какие переменные окружения открываются клиентскому коду через модули $env",
      "Какие переменные загружает Vitest",
      "Префикс для CSS custom properties",
      "Имена session cookie"
    ],
    "correctIndex": 0,
    "explanation": "Смена префикса меняет разделение переменных окружения между клиентом и сервером. Секреты никогда не должны ему соответствовать, каково бы ни было его значение.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "В чём разница между $env/dynamic/public (импорт объекта) и $env/static/public в рантайме?",
    "options": [
      "Статические public значения обновляются без пересборки",
      "Dynamic public значения только клиентские, а static только серверные",
      "Разницы нет; оба уровня времени сборки",
      "Dynamic public значения читаются из окружения при выполнении серверного кода, а static public значения встраиваются при сборке"
    ],
    "correctIndex": 3,
    "explanation": "Статические импорты запекают значения в бандл; динамические импорты читают process.env в рантайме, поэтому одну сборку можно продвигать между окружениями. Оба открывают только имена с public-префиксом.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Почему предрендеренная страница может встроить секрет времени сборки, хотя секрет остаётся на сервере в рантайме?",
    "options": [
      "Предрендеренные страницы шифруются этим секретом",
      "Предрендеринг выполняет серверные load при сборке, поэтому всё, что они возвращают, записывается в статичный HTML/JSON",
      "Сборка автоматически удаляет секреты из вывода",
      "Статичный хостинг скрывает исходный код страниц от посетителей"
    ],
    "correctIndex": 1,
    "explanation": "Выполнение во время сборки означает, что данные времени сборки становятся публичным выводом. Относитесь к предрендеренному содержимому как к опубликованному, включая секреты.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Какой класс кодов статуса принимает error(status, body) в SvelteKit?",
    "options": [
      "Любой статус, включая 200 для мягких ошибок",
      "Статусы ошибок от 400 до 599; значения 2xx/3xx отклоняются",
      "Только 404 и 500",
      "Только серверные ошибки 5xx"
    ],
    "correctIndex": 1,
    "explanation": "error() моделирует HTTP-ошибки, рендеримые +error.svelte. Успешные исходы принадлежат обычным возвратам, а редиректы — выброшенному redirect().",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Как action должен обрабатывать выброшенный Redirect внутри try/catch вокруг вызова базы данных?",
    "options": [
      "Проглотить его и вернуть fail(500)",
      "Вручную преобразовать в JSON-ответ",
      "Дать ему всплыть в +error.svelte как странице ошибки",
      "Повторно выбросить объекты Redirect (или проверить instanceof), чтобы SvelteKit мог выполнить редирект"
    ],
    "correctIndex": 3,
    "explanation": "Широкие блоки catch — классический способ сломать редиректы. Повторный выброс управляющих объектов из @sveltejs/kit сохраняет работу навигации.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Что разрешает SameSite=Lax по сравнению с SameSite=Strict для session cookie?",
    "options": [
      "Lax разрешает cookie при top-level cross-site GET навигациях (например, переход по ссылке на ваш сайт), Strict никогда не отправляет её cross-site",
      "Lax отправляет её также при каждом cross-site POST",
      "Strict только для разработки на localhost",
      "SameSite не влияет на cookie"
    ],
    "correctIndex": 0,
    "explanation": "Выбор Lax/Strict обменивает подверженность CSRF на удобство входа по ссылке. Session cookie для POST форм полагаются на то, что Lax по-прежнему отправляет их при same-site запросах.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Почему нужно ротировать id сессии после входа или смены привилегий?",
    "options": [
      "Потому что cookie истекают после одного чтения",
      "Чтобы изменить атрибут SameSite cookie",
      "Чтобы аннулировать любой до-входной (возможно закреплённый) id сессии и принудительно задать свежий аутентифицированный идентификатор",
      "Чтобы locals.user обновился без перезагрузки"
    ],
    "correctIndex": 2,
    "explanation": "Атаки закрепления сессии подсаживают известный id до входа; ротация при аутентификации это побеждает. Выдайте новый id и аннулируйте старую серверную сессию.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "hooks"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Что возвращает goto() и почему это важно после входа?",
    "options": [
      "Немедленно, со строкой целевого URL",
      "Ничего; он блокирует поток до load",
      "Промис, разрешающийся, когда навигация завершается, чтобы вызывающие могли await новую страницу перед продолжением",
      "HTTP Response новой страницы"
    ],
    "correctIndex": 2,
    "explanation": "Ожидание goto позволяет коду упорядочить обновления UI после завершения маршрутизации. Goto без ожидания подходит для кликов, но конкурирует с программной последующей логикой.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "cookies-and-session"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Что делает data-sveltekit-preload-code='viewport' на ссылке иначе, чем предзагрузка данных при наведении по умолчанию?",
    "options": [
      "Предзагружает JavaScript-код маршрута, когда ссылка входит в область просмотра, а не ждёт наведения",
      "Предзагружает данные для каждой ссылки на странице",
      "Отключает code splitting для этой страницы",
      "Запрашивает HTML страницы для краулеров"
    ],
    "correctIndex": 0,
    "explanation": "Предзагрузка кода прогревает кэш чанков; предзагрузка данных дополнительно выполняет функции load. Предзагрузка кода по viewport подходит меню навигации, видимым сразу.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Код: маршрут src/routes/docs/<matcher> буквально — src/routes/docs/[page=positive]/+page.svelte, а src/params/positive.js экспортирует match = (p) => /^\\d+$/.test(p). Посещение /docs/abc делает что?",
    "options": [
      "Совпадает с params.page='abc', потому что матчеры влияют только на типы",
      "Совпадает и выбрасывает ошибку валидации",
      "Перенаправляет на /docs/1",
      "Не совпадает с этим маршрутом, поэтому переходит к другим маршрутам или к 404"
    ],
    "correctIndex": 3,
    "explanation": "Матчер ограничивает совпадение в рантайме. Нечисловые сегменты просто не являются этим маршрутом — так одна форма может диспетчеризоваться на разные страницы.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Файлы: src/routes/(shop)/cart/+page.svelte и src/routes/(shop)/+layout.svelte, плюс корневой +layout.svelte. Посещение /cart рендерит layout магазина внутри корневого layout, при этом URL...",
    "options": [
      "'/ (shop)/cart'",
      "pathname '/cart' (имя группы никогда не появляется)",
      "'/shop/cart'",
      "'/cart' только после редиректа"
    ],
    "correctIndex": 1,
    "explanation": "Группы организуют файлы, не входя в URL. Вложенные layout по-прежнему применяются по родословной каталогов, включая папку группы.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Фрагмент в +page.svelte (Svelte 5): let { data } = $props(); используется data.user.name, но +page.server.js возвращает { user: null } для анонимных посетителей. Рендеринг анонимной страницы...",
    "options": [
      "Data prop равен undefined, поэтому компонент никогда не рендерится",
      "Выбрасывает в рантайме при чтении name у null, если не защищено",
      "SvelteKit подставляет пустой объект user",
      "TypeScript удаляет доступ при сборке"
    ],
    "correctIndex": 1,
    "explanation": "Данные load сериализуются точно как возвращены; null остаётся null. Защищайте nullable поля в разметке или нормализуйте их в load.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit-config"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Код: export async function load({ parent, fetch }) { const { token } = await parent(); return fetch('/api/me', { headers: { authorization: token } }).then(r => r.json()); } где layout load возвращает { token }. Load страницы получает token, потому что...",
    "options": [
      "fetch автоматически вставляет данные parent",
      "locals объединяются в parent()",
      "Load страницы импортирует файл load layout",
      "parent() объединяет load layout над страницей"
    ],
    "correctIndex": 3,
    "explanation": "parent() — явный канал данных layout в load страниц. Пересылка авторизации здесь остаётся серверной, потому что этот load — серверный load.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages",
      "cookies-and-session"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Код: <a href='/reports' data-sveltekit-preload-data='tap'>. Когда начинается предзагрузка данных reports?",
    "options": [
      "При тапе/клике по ссылке, до завершения навигации",
      "При загрузке страницы для каждой такой ссылки",
      "Когда ссылка входит в область просмотра",
      "Никогда; tap отключает предзагрузку"
    ],
    "correctIndex": 0,
    "explanation": "preload-data='tap' предназначен для сенсорных сценариев, где наведения не существует. Предзагрузка по наведению по умолчанию никогда не сработала бы на таких устройствах.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Код: let { data } = $props(); в +layout.svelte, а соседний +layout.server.js возвращает { title: 'Admin' }. Заголовок layout, использующий data.title, рендерит...",
    "options": [
      "'undefined', потому что data течёт только в страницы",
      "Вместо этого title страницы",
      "'Admin', из load layout, объединённого в data prop layout",
      "Только после клиентской навигации"
    ],
    "correctIndex": 2,
    "explanation": "Load layout питают напрямую собственный компонент layout. Дочерние страницы также наследуют те же значения через объединённую цепочку данных.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Фрагмент: export const actions = { delete: async ({ request, cookies }) => { const d = await request.formData(); const id = d.get('id'); /* ... */ } }, и форма отправляется на ?/delete со скрытым input name='id' value='7'. Action видит id как...",
    "options": [
      "7 (число), автоматически распознанное",
      "undefined, потому что скрытые input не отправляются",
      "'7' (строка из FormData)",
      "Объект File"
    ],
    "correctIndex": 2,
    "explanation": "Значения FormData — строки или файлы; разбор чисел — ваша задача. Скрытые именованные input отправляются как любой другой успешный контрол.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Код: use:enhance={({ cancel, formData }) => { if (!confirm('Delete?')) { cancel(); return; } }} на форме удаления. Пользователь нажимает Cancel в confirm; action...",
    "options": [
      "Никогда не выполняется; запрос не отправляется",
      "Выполняется, но его результат отбрасывается",
      "Выполняется с пустым formData",
      "Выполняется и перенаправляет на ту же страницу"
    ],
    "correctIndex": 0,
    "explanation": "cancel() прерывает отправку до любого fetch или навигации. Это поддерживаемое место для диалогов подтверждения в усиленных формах.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Фрагмент: <form method='POST' action='?/save' use:enhance>, где save возвращает { saved: true }, а страница читает form?.saved. Без JavaScript отправка показывает saved, потому что...",
    "options": [
      "Enhance полифиллится браузером",
      "Action выполняется дважды, по разу на каждый режим",
      "SvelteKit отдаёт кэшированную страницу успеха",
      "Браузер выполняет обычный POST и получает перерендеренную страницу с данными form"
    ],
    "correctIndex": 3,
    "explanation": "Прогрессивное улучшение означает, что обычный путь POST должен работать сам по себе. Enhance лишь перехватывает ту же отправку, чтобы избежать полной перезагрузки.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Код в +server.js: export async function DELETE({ params }) { return new Response(null, { status: 204 }); } по адресу /api/items/[id]. Клиентский DELETE-запрос получает...",
    "options": [
      "200 с JSON { deleted: true }",
      "204 No Content с пустым телом",
      "405, потому что DELETE нужен form action",
      "Редирект на страницу items"
    ],
    "correctIndex": 1,
    "explanation": "Эндпоинты могут возвращать любой Response, включая пустой 204. Статус и тело полностью на выбор обработчика.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Код: export function GET() { return json({ ok: true }, { headers: { 'x-app': 'v1' } }); } в +server.js. Каждый GET-ответ несёт...",
    "options": [
      "заголовок только при серверном рендере",
      "JSON-тело плюс заголовок x-app: v1",
      "дополнительно автоматически заголовки CORS",
      "Set-Cookie для x-app"
    ],
    "correctIndex": 1,
    "explanation": "Аргумент init у json() передаётся в конструктор Response. CORS не добавляется, пока вы сами не зададите эти заголовки.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Фрагмент в hooks.server.js: export async function handle({ event, resolve }) { const res = await resolve(event); res.headers.append('set-cookie', 'seen=1; Path=/'); return res; } Эффект на ответы...",
    "options": [
      "Падает, потому что эндпоинты не могут задавать cookie в handle",
      "Задаёт cookie только на редиректах",
      "Заменяет любой Set-Cookie от cookies.set",
      "Добавляет заголовок cookie seen=1 к ответам страниц (вручную, минуя API cookies)"
    ],
    "correctIndex": 3,
    "explanation": "Добавление сырых заголовков Set-Cookie работает, но обходит сериализацию cookie в SvelteKit. Предпочитайте event.cookies.set в load/actions/эндпоинтах ради правильных атрибутов.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Код: export function reroute({ url }) { if (url.pathname.startsWith('/legacy/')) return '/modern' + url.pathname.slice(8); } Посещение /legacy/blog/hello совпадает с маршрутом...",
    "options": [
      "/modern/blog/hello",
      "/legacy/blog/hello (без изменений)",
      "/modern (перезапись корня в стиле запроса)",
      "404, потому что reroute не может сохранять суффиксы"
    ],
    "correctIndex": 0,
    "explanation": "reroute возвращает pathname, используемый для сопоставления, вместе с суффиксом. Видимый URL в адресной строке остаётся /legacy/blog/hello, пока его не изменит навигация.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Фрагмент: const res = await resolve(event, { transformPageChunk: ({ html }) => html.replace('<!--app-->', '<!--app v2-->') }); в handle. Посетители получают...",
    "options": [
      "Ошибку сборки, потому что чанки запечатаны",
      "Замену только в view-source после гидратации",
      "HTML с заменённым плейсхолдером, применённым к каждому потоковому чанку",
      "Двойную замену для каждого чанка"
    ],
    "correctIndex": 2,
    "explanation": "transformPageChunk перезаписывает чанки отрендеренного HTML; плейсхолдер, присутствующий в одном чанке, заменяется один раз. Шаблоны, склонные к разделению, требуют осторожности.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Код: export const prerender = true; в src/routes/api/feed/+server.js GET-обработчике, возвращающем fetch('https://news.example/rss').text(). При сборке эндпоинт...",
    "options": [
      "Выполняется на каждый запрос как обычный SSR",
      "Падает, потому что эндпоинты не могут предрендериться",
      "Запрашивается один раз и записывается как статичный файл; запросы в рантайме отдают этот снимок",
      "Вызывается краулерами во время обхода"
    ],
    "correctIndex": 2,
    "explanation": "Предрендеряемые GET-эндпоинты становятся статичными ответами. Свежесть ленты тогда зависит от частоты пересборки, а не от времени запроса.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "api-endpoints",
      "ssr-prerendering"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Конфигурация: kit: { prerender: { entries: ['/about', '/blog/[slug]'] } } со страницей [slug], у которой отсутствует экспорт entries(). Динамические страницы slug...",
    "options": [
      "Нельзя обнаружить для этих slug, если на них не сослаться при обходе, поэтому предрендерер может предупредить/упасть для них",
      "Генерируются автоматически для slug 1..100",
      "Копируют запись /about на каждый slug",
      "В рантайме на статичном хостинге откатываются к CSR"
    ],
    "correctIndex": 0,
    "explanation": "Явные entries и экспорты entries() — это то, как перечисляются конкретные динамические URL. Одни скобочные шаблоны не изобретают значения параметров.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "ssr-prerendering"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Код: import { PUBLIC_API_URL } from '$env/static/public'; при unset PUBLIC_API_URL в production-сборке. Значение импорта...",
    "options": [
      "Поиск в process.env в рантайме на каждый запрос",
      "Ошибка сборки во всех конфигурациях",
      "Строка 'PUBLIC_API_URL'",
      "undefined при сборке (и страница должна это обрабатывать)"
    ],
    "correctIndex": 3,
    "explanation": "Статические public значения встраиваются из окружения сборки; отсутствующие — undefined, а не перечитываются позже. Валидируйте обязательные env рано или используйте динамические модули для значений рантайма.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Фрагмент: export const ssr = false; export const prerender = 'auto'; на странице, связанной с главной. При сборке предрендерер...",
    "options": [
      "Падает сборку, потому что ssr=false запрещает предрендеринг",
      "Может предрендерить для неё пустую оболочку SPA, которая гидратируется на клиенте",
      "Обходит и рендерит полный HTML без JS",
      "Отдаёт её только через адаптер Node"
    ],
    "correctIndex": 1,
    "explanation": "ssr=false плюс предрендеринг даёт статичную оболочку; содержимое рендерится после загрузки JS. Это классическая настройка SPA с её компромиссом для SEO.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Код: try { await db.save(x); } catch (e) { throw error(502, 'Save failed'); } в action, затем страница перехватывает через +error.svelte. Результат action, видимый use:enhance, —...",
    "options": [
      "result.type === 'failure', как у fail()",
      "result.type === 'error' со статусом 502",
      "Успешный результат с null данными",
      "Клиентское исключение"
    ],
    "correctIndex": 1,
    "explanation": "error() создаёт результат ошибки (и страницу ошибки без enhance), отличный от результата неудачи валидации у fail(). Видимость сообщения следует обычным правилам ошибок.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Фрагмент: export async function load({ cookies }) { const id = cookies.get('prefs'); return { prefs: id ? JSON.parse(id) : {} }; } cookies.get возвращает...",
    "options": [
      "Автоматически разобранный объект",
      "Все cookie как массив",
      "Сырой заголовок Set-Cookie",
      "Декодированную строковое значение cookie, или undefined при отсутствии"
    ],
    "correctIndex": 3,
    "explanation": "cookies.get возвращает одну декодированную строку. Разбор и валидация её содержимого — ответственность приложения.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "load-functions"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Конфигурация: adapter-static с fallback 'index.html' и strict false; пользователь по глубокой ссылке заходит на /users/42, где users/[id] — динамический SSR. На статичном хосте запрос...",
    "options": [
      "Отдаёт fallback-оболочку, затем управление берёт клиентская маршрутизация",
      "Возвращает жёсткий 404 от хоста",
      "Автоматически выполняет серверный load на edge",
      "Перенаправляет на /users"
    ],
    "correctIndex": 0,
    "explanation": "Fallback превращает неизвестные пути в оболочку SPA. Поэтому данные load после гидратации должны работать на клиенте или против внешнего API.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "ssr-prerendering"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Фрагмент Vitest: import { load } from './+page.server.js'; vi.mock('$env/dynamic/private', () => ({ env: { KEY: 'test' } })); Что глушится и почему?",
    "options": [
      "Драйвер базы данных, чтобы избежать сети в CI",
      "Браузер Playwright",
      "Модуль env SvelteKit, потому что модульные тесты не выполняются внутри серверного контекста SvelteKit",
      "Fetch, используемый только браузером"
    ],
    "correctIndex": 2,
    "explanation": "Модули env разрешают плагины SvelteKit/Vite. Их мокание изолирует чистую логику load от конфигурации деплоя.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "environment-variables"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Фрагмент конфигурации Playwright: use: { baseURL: 'http://localhost:4173' } с командой webServer 'npm run build && npm run preview'. Тесты, вызывающие page.goto('/login'), попадают в...",
    "options": [
      "Dev-сервер Vite на порту 5173",
      "Задеплойный staging URL",
      "Production preview-сервер на порту 4173",
      "Сервер сборки adapter-node"
    ],
    "correctIndex": 2,
    "explanation": "Preview отдаёт построенное приложение, ближе к production, чем dev. baseURL обеспечивает работу вызовов goto относительно маршрута против него.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Код: type Params = import('./$types').RouteParams; в src/routes/blog/[slug]/+page.server.js, используемый для load({ params }: { params: Params }). params.slug типизирован как...",
    "options": [
      "string, выведенный из имени сегмента [slug]",
      "number, потому что slug кажутся числовыми",
      "{ slug: string } — вложенный объект",
      "unknown, требующий приведения"
    ],
    "correctIndex": 0,
    "explanation": "Сгенерированный RouteParams отражает имена сегментов маршрута. Он не сужает значения дальше string (матчеры не меняют тип TS).",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "app.d.ts: interface Error { message: string; code: string } внутри declare namespace App. Где появляется этот тип?",
    "options": [
      "Только в документации типа возврата handleError",
      "В типе возврата cookies.get",
      "Нигде; App.Error игнорируется",
      "В $page.error и props +error.svelte, поэтому error.code типизирован"
    ],
    "correctIndex": 3,
    "explanation": "Настройка App.Error формирует контракт тела ошибки в load, эндпоинтах и страницах ошибок. Держите его в синхронности с тем, что возвращает handleError.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Код: await goto('/dashboard', { replaceState: true }) после отправки входа. URL входа в истории...",
    "options": [
      "Сохраняется под dashboard в истории",
      "Заменяется на /dashboard, поэтому Back не возвращает к форме входа",
      "Удаляется из серверной сессии",
      "Используется как цель редиректа при обновлении"
    ],
    "correctIndex": 1,
    "explanation": "replaceState меняет текущую запись истории вместо добавления новой. Это стандартный выбор навигации после входа/отправки.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Фрагмент: <a href='/slow' data-sveltekit-preload-code='off'> на ссылке задерживаются курсором на десктопе. SvelteKit всё равно будет...",
    "options": [
      "Никогда не загружать JS-чанк маршрута",
      "Выполнять load медленного маршрута при навигации по клику, просто без предзагрузки кода по наведению",
      "Запрашивать HTML страницы с полной перезагрузкой",
      "Полностью пропускать его функции load"
    ],
    "correctIndex": 1,
    "explanation": "preload-code='off' отключает только предзагрузку JS-чанка. Клик по-прежнему выполняет обычную клиентскую навигацию и загрузку данных.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Код: export async function load({ fetch, signal }) { const r = await fetch('/api/x', { signal }); return { x: await r.json() }; } Пользователь уходит посреди fetch. Исход r.json()...",
    "options": [
      "Возвращает частичный JSON для старой страницы",
      "Автоматически повторяется на новой странице",
      "Выбрасывает error(404) в +error.svelte",
      "Fetch отклоняется с AbortError, который SvelteKit обрабатывает как отменённую навигацию"
    ],
    "correctIndex": 3,
    "explanation": "Пропуск signal load дальше позволяет отмене распространяться. SvelteKit тихо обрабатывает прерванные load вытесненных навигаций.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Код: depends('app:theme'); export const load = () => ({ theme: 'dark' }); в корневом +layout.js, и компонент вызывает invalidate('app:theme'). Эффект...",
    "options": [
      "Load корневого layout повторно выполняется, и обновление theme распространяется на страницы",
      "Повторно выполняются только load страниц",
      "Перезагружается весь документ",
      "Ничего, depends работает только в load страниц"
    ],
    "correctIndex": 0,
    "explanation": "depends() работает и в load layout. Точечная инвалидация повторно выполняет ровно те load, которые объявили этот ключ.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Фрагмент: const { data } = await parent(); в +layout.server.js в корневом маршруте. parent() разрешается в...",
    "options": [
      "Данные load страницы (дочерний над родителем)",
      "locals, объединённые с cookie",
      "Пустой объект, поскольку над корневым layout нет layout",
      "Выброшенную ошибку, требующую try/catch"
    ],
    "correctIndex": 2,
    "explanation": "У корня нет предков, поэтому данные parent пусты. Вызов parent() там безвреден, но бессмыслен.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Код: <form method='GET' action='/search'><input name='q'></form>, отправленная с q=hats в браузере без JS. Load страницы поиска видит...",
    "options": [
      "request.formData().get('q')",
      "Отсутствие q, потому что GET-формам нужен enhance",
      "url.searchParams.get('q') === 'hats'",
      "Prop form от action"
    ],
    "correctIndex": 2,
    "explanation": "GET-формы выполняют навигацию со строками запроса; load читают их из url. Actions только POST, поэтому GET-поиск принадлежит load, а не actions.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Код: const tags = data.getAll('tag'); data — FormData от чекбоксов с именем 'tag', ни один не отмечен. tags равен...",
    "options": [
      "Пустому массиву",
      "[null]",
      "undefined",
      "[''] с одной пустой строкой"
    ],
    "correctIndex": 0,
    "explanation": "getAll возвращает [] при отсутствии совпадений. Защищайтесь проверками длины, а не предположениями о истинности.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Фрагмент: if (result.type === 'redirect') await goto(result.location); внутри кастомного обработчика результата enhance, который также вызывает update(). Лучшая практика...",
    "options": [
      "Всегда вызывать update() перед goto",
      "Преобразовывать редирект в результат неудачи",
      "Вызывать applyAction дважды для надёжности",
      "Дать обработке по умолчанию выполнить редирект; вызывать update() только для результатов success/failure, которые вы обрабатываете"
    ],
    "correctIndex": 3,
    "explanation": "applyAction уже реализует навигацию редиректа. Кастомные обработчики не должны бороться с ним ручным goto после update().",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Код: export const actions = { default: async () => { redirect(303, '/done'); } }, но выбрасывающая строка внутри try { ... } catch { return fail(400, { error: 'x' }); }. Пользователь отправляет валидные данные...",
    "options": [
      "Редирект выигрывает, потому что выбрасывается первым",
      "Редирект также попадает в catch и становится неудачей, пока Redirect не будет повторно выброшен",
      "SvelteKit разворачивает его до выполнения catch",
      "Блок try пропускается для редиректов"
    ],
    "correctIndex": 1,
    "explanation": "Redirect — выбрасываемый управляющий объект; небрежные catch его глотают. Повторно выбрасывайте instanceof Redirect (или давайте helper-ам kit проходить насквозь).",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Фрагмент эндпоинта: export function GET({ request }) { return text(request.headers.get('accept-language') ?? 'en'); } с импортом text из '@sveltejs/kit'. Тип содержимого ответа...",
    "options": [
      "application/json автоматически",
      "text/plain (если вы не переопределите заголовки)",
      "text/html как у страницы",
      "На основе заголовка Accept"
    ],
    "correctIndex": 1,
    "explanation": "text() задаёт тип содержимого обычного текста. Выбор ответов HTML или JSON явен через helper-ы или ручные заголовки.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Код: export async function PUT({ request }) { const b = await request.json(); ... } Клиент отправляет PUT на маршрут, экспортирующий только GET и POST. SvelteKit отвечает...",
    "options": [
      "404, потому что маршрут не существует",
      "Выполняет POST как запасной вариант",
      "501 Not Implemented",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "Отсутствующие обработчики методов дают 405 для известных маршрутов. 404 зарезервирован за несовпавшими путями.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Фрагмент в load +page.server.js: setHeaders({ 'cache-control': 'public, max-age=60' }). Это задаёт заголовки на...",
    "options": [
      "Ответ документа для рендера этой страницы",
      "Каждый статичный ресурс навсегда",
      "Только подзапросы fetch()",
      "Кэш клиентского роутера"
    ],
    "correctIndex": 0,
    "explanation": "setHeaders помечает текущий ответ. Кэширование CDN затем применяется к этому ответу при соблюдении правил адаптера/хоста.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Код: cookies.set('theme', 'dark', { path: '/', maxAge: 60 * 60 * 24, sameSite: 'lax' }); в серверном load. Браузер хранит theme для...",
    "options": [
      "Пока браузер не закроется (session cookie)",
      "Навсегда, пока не удалят",
      "Одного дня, для путей под /, отправляется при top-level cross-site GET",
      "Только на страницах https, потому что secure по умолчанию включён"
    ],
    "correctIndex": 2,
    "explanation": "maxAge (в секундах) делает её постоянной; без secure она может путешествовать и по http. Path и SameSite определяют, где она отправляется.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Код: const session = cookies.get('session'); const user = session ? await db.userBySession(session) : null; event.locals.user = user; в handle, затем load читает locals.user. Для анонимных посетителей locals.user равен...",
    "options": [
      "undefined, потому что handle возвращается рано",
      "Выброшенной ошибке от поиска в db",
      "null, явно заданному для каждого запроса",
      "Кэшированному пользователю предыдущего посетителя"
    ],
    "correctIndex": 2,
    "explanation": "Задание locals на каждом пути кода избегает утечки устаревшей идентичности. Кэши уровня модуля без ключей — опасность утечки между пользователями.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Конфигурация: kit: { csrf: { checkOrigin: true } } и cross-site POST-форма в action. SvelteKit отвечает...",
    "options": [
      "403 Forbidden, потому что Origin не совпадает с Host",
      "Выполняет action с предупреждением",
      "Перенаправляет на /403",
      "Требует только заголовок Referer"
    ],
    "correctIndex": 0,
    "explanation": "Проверка Origin по умолчанию блокирует классические CSRF POST-формы. Легитимные cross-origin POST-формы нуждаются в явной конфигурации origin/доверенного прокси.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "form-actions"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Фрагмент: kit: { files: { hooks: { server: 'src/server/hooks.server.js' } } } Эффект...",
    "options": [
      "Перемещает все маршруты под src/server",
      "Отключает хуки по умолчанию",
      "Меняет обнаружение тестов",
      "Хуки загружаются с кастомного пути вместо src/hooks.server.js"
    ],
    "correctIndex": 3,
    "explanation": "kit.files перенацеливает входные файлы фреймворка. Все, кто импортирует хуки относительно, должны согласованно использовать новое место.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "hooks"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Код: import { env } from '$env/dynamic/public'; console.log(Object.keys(env)) в серверном load при заданных PUBLIC_X=1 и SECRET=2. В залогированных ключах есть...",
    "options": [
      "И PUBLIC_X, и SECRET",
      "Только PUBLIC_X (плюс любые другие переменные PUBLIC_)",
      "Все ключи process.env",
      "Ни одного; dynamic public только клиентский"
    ],
    "correctIndex": 1,
    "explanation": "Dynamic public открывает только переменные с public-префиксом в рантайме, даже серверному коду. Приватные значения принадлежат $env/dynamic/private.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Фрагмент сборки: export const prerender = true; в +layout.js в корне, и дочерний load +page.server.js возвращает { secret: process.env.TOKEN }, используемый только для вызова внутреннего API. Предрендеренные файлы содержат...",
    "options": [
      "Никакого секрета, потому что предрендеринг удаляет серверные возвраты",
      "То, что возвращает load, потому что вывод предрендеринга — опубликованное статичное содержимое",
      "Только хэш TOKEN",
      "Секрет только внутри __data.json, никогда в HTML"
    ],
    "correctIndex": 1,
    "explanation": "Запросы данных предрендеринга — статичные файлы, как любой ресурс страницы. Возвращайте только публично безопасные данные из предрендерящихся load.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Код: throw error(418, { message: 'Teapot', hint: 'try coffee' }) в load, при этом +error.svelte делает let { status, error } = $props(). error.hint доступен...",
    "options": [
      "Удаляется; выживает только message",
      "Как отдельный prop с именем hint",
      "Только виден в разработке",
      "Доступен (кастомное тело проходит насквозь), типизирован по App.Error при настройке"
    ],
    "correctIndex": 3,
    "explanation": "Тела error() передают кастомные поля компоненту ошибки. Production очищает неожиданные сообщения исключений, а не намеренные тела error().",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "typescript"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Фрагмент: <input id='email' type='email' required bind:value={email}> без окружающего label в форме. Проблема доступности...",
    "options": [
      "Контрол не имеет доступного имени от label, поэтому вспомогательные технологии объявляют его плохо",
      "Bind:value падает без label",
      "Форма не может отправиться в SvelteKit",
      "type=email недействителен без onMount"
    ],
    "correctIndex": 0,
    "explanation": "Label (с for/id или обёрткой) дают доступное имя. На это же полагается Playwright getByLabel.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "testing"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Код: adapter: adapter({ fallback: '200.html', strict: false }) из adapter-static, приложение использует страницу [id], полагающуюся на запрос к DB в серверном load. Глубокая ссылка /items/9 на статичном хосте...",
    "options": [
      "Выполняет серверный load в мини-рантайме Node",
      "Возвращает 500 от статичного хоста",
      "Отдаёт оболочку; серверный load с DB не может выполниться, поэтому данные должны приходить после гидратации или внешнего API",
      "Автоматически предрендерит id 9 при сборке"
    ],
    "correctIndex": 2,
    "explanation": "Статичный хостинг не имеет серверного рантайма. Адаптеры web-worker/edge — отдельные выборы с собственными ограничениями API.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Фрагмент CI: npm run check && npx vitest run && npm run build && npx playwright test. Сбой в svelte-check блокирует...",
    "options": [
      "Только шаг Playwright",
      "Ничего; check в CI лишь рекомендательный",
      "Пайплайн до выполнения шагов тестов/деплоя",
      "Деплой, но не тесты"
    ],
    "correctIndex": 2,
    "explanation": "Цепочечные команды останавливаются при сбое. Ошибки типов трактуются как сбои гейта сборки по месту в цепочке.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Код: const data = await load({ params, fetch: fetched, url, parent: async () => ({}) } satisfies PageServerLoad event shape...) при vi.fn fetch, разрешающемся в { ok: false, status: 500, json: async () => ({}) }. Load, вызывающий error(502) при !ok...",
    "options": [
      "Выбрасывает 502 HttpError, который тест может проверить через rejects.toThrow / проверку статуса",
      "Возвращает JSON-тело как данные",
      "Глотается моком",
      "Становится состоянием формы fail(502)"
    ],
    "correctIndex": 0,
    "explanation": "error() выбрасывает; модульные тесты проверяют выброс. fail() существует только в actions и вместо этого возвращает состояние формы.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "error-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Фрагмент: import type { Actions } from './$types'; const actions = { default: async () => fail(400, { e: 1 }) } satisfies Actions; Тип prop form страницы включает...",
    "options": [
      "Только тип успеха default action",
      "PageData плюс locals",
      "string, потому что payload-ы fail нетипизированы",
      "Объединение возвратов успеха и payload-ов fail() от всех actions"
    ],
    "correctIndex": 3,
    "explanation": "Вывод ActionData объединяет формы возвратов actions, делая form?.error типизированным. satisfies Actions проверяет форму, не расширяя её.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "form-actions"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Код: const { page } = await import('$app/state'); $effect(() => { document.title = page.url.pathname; }); в Svelte 5. При навигации эффект title...",
    "options": [
      "Выполняется только один раз, как onMount",
      "Повторно выполняется, потому что page.url — реактивное состояние из $app/state",
      "Повторно выполняется только при полной перезагрузке",
      "Выбрасывает, потому что $app/state нужны сторы Svelte 4"
    ],
    "correctIndex": 1,
    "explanation": "Приложения Svelte 5 могут читать реактивный объект page из $app/state. Эффекты, отслеживающие pathname, повторно выполняются при сменах маршрута.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "typescript"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Что в конфигурации контролирует регистрацию service worker SvelteKit?",
    "options": [
      "Тег <link rel='serviceworker'>",
      "Только плагин PWA",
      "kit.serviceWorker.register (по умолчанию true), при этом worker находится в src/service-worker.js",
      "Только заголовки деплоя"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit собирает и регистрирует src/service-worker.js при его наличии. Его жизненный цикл (install/activate/fetch) — стандартное поведение веб-платформы.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Что настраивают kit.version.name и kit.version.pollInterval?",
    "options": [
      "Маркер версии, встроенный в вывод сборки, и как часто клиент опрашивает более новый деплой",
      "Диапазон версии движка Node",
      "Версионирование session cookie",
      "Cache-Control для статичных ресурсов"
    ],
    "correctIndex": 0,
    "explanation": "Опрос версии позволяет долгоживущим вкладкам обнаруживать новые деплои и безопасно перезагружать чанки. Интервал опроса обменивает свежесть на объём запросов.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Что настраивает kit.csp?",
    "options": [
      "Значения по умолчанию SameSite для cookie",
      "Разрешённые origin для CORS",
      "Флаги строгости TypeScript",
      "Директивы Content-Security-Policy (и режим report-only), вставляемые в ответы"
    ],
    "correctIndex": 3,
    "explanation": "CSP выставляется на каждый ответ, если не настроено иное, с nonce для инлайн-скриптов. Ограничивающие политики должны разрешать ваши скрипты и стили.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Какая конфигурация задаёт внешне видимый origin, которому adapter-node доверяет для проверок origin форм за прокси?",
    "options": [
      "Только kit.csrf.checkOrigin = false",
      "Переменная окружения ORIGIN (и обработка forwarded-заголовков), соответствующая публичному URL",
      "Одного заголовка Host достаточно",
      "Префикс env PUBLIC_ORIGIN"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node реконструирует origin запроса; ORIGIN его закрепляет, чтобы сравнения checkOrigin проходили за TLS-терминирующими прокси.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "sveltekit-config",
      "form-actions",
      "deployment"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Что настраивает paths.assets, но не paths.base?",
    "options": [
      "Базовый путь роутера",
      "Префикс CDN/базового URL для неизменяемых статичных ресурсов, отдельный от URL-пути приложения",
      "Префикс API-эндпоинтов",
      "Каталог вывода сборки"
    ],
    "correctIndex": 1,
    "explanation": "assets разделяет доставку статики и маршрутизацию страниц, что полезно с CDN. base по-прежнему контролирует, где само приложение отдаётся.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "В чём назначение плейсхолдеров %sveltekit.head% и %sveltekit.body% в src/app.html?",
    "options": [
      "Плейсхолдеры, заменяемые только в production-сборках",
      "Слоты для регистрации service worker",
      "Директивы для обхода предрендеринга",
      "Точки вставки, куда SvelteKit помещает отрендеренное содержимое head и разметку тела приложения"
    ],
    "correctIndex": 3,
    "explanation": "Каждое приложение SvelteKit разделяет эту HTML-оболочку. Скрипты инициализации темы и шрифты обычно помещаются в её head.",
    "docUrl": "https://svelte.dev/docs/kit/project-structure",
    "topics": [
      "sveltekit-config",
      "layouts-and-pages"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Какие файлы перегенерирует `svelte-kit sync`?",
    "options": [
      "Сгенерированные типы маршрутов ($types) и ambient-объявления в .svelte-kit",
      "Лицензии node_modules",
      "Папку production-сборки",
      "package-lock.json"
    ],
    "correctIndex": 0,
    "explanation": "sync выполняется при prepare/dev/build и после изменений маршрутов. Устаревшие $types — обычная причина фантомных ошибок свойств PageData.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Что объединяет сгенерированный тип LayoutData из цепочки layout маршрута?",
    "options": [
      "Только возврат ближайшего layout",
      "Также возвраты load страницы",
      "Последовательные возвраты load layout от корневого layout вниз до текущего layout",
      "Автоматически поля locals"
    ],
    "correctIndex": 2,
    "explanation": "LayoutData накапливает load предков точно как объединение данных в рантайме. PageData дополнительно объединяет load страницы сверху.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "layouts-and-pages"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Почему аннотирование load только PageServerLoad теряет вывод типа возврата для PageData?",
    "options": [
      "PageServerLoad запрещает возвраты объектов",
      "Вывод работает только в файлах .svelte",
      "Аннотация расширяет тип функции; satisfies проверяет форму, сохраняя выведенный литеральный возврат",
      "Типы генерируются на переменную, а не на функцию"
    ],
    "correctIndex": 2,
    "explanation": "satisfies PageServerLoad даёт проверку плюс вывод. Обычная аннотация — классическая причина, почему новое поле load «не существует» на странице.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Что получает матчер маршрута в качестве аргумента в match(param)?",
    "options": [
      "Сырое строковое значение сегмента этого параметра",
      "Все params как объект",
      "Полный объект URL",
      "Значения, приведённые к Boolean"
    ],
    "correctIndex": 0,
    "explanation": "Матчеры решают чисто по строке сегмента. Они — рантайм-компаньон одноимённого синтаксиса сегмента маршрута.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Может ли необязательный параметр [[lang]] находиться между обязательными сегментами, например [[lang]]/about/[id]?",
    "options": [
      "Необязательные параметры разрешены только как финальный сегмент",
      "Только один необязательный параметр на маршрут, в конце",
      "Это делает также [id] необязательным",
      "Да; необязательные сегменты могут находиться где угодно, а отсутствующие оставляют params.lang равным undefined"
    ],
    "correctIndex": 3,
    "explanation": "Необязательные сегменты где угодно поддерживаются; отсутствие даёт undefined параметры. Вложенные необязательные — способ моделирования локализованных префиксов.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Что происходит, когда в остальном валидный URL не совпадает ни с одним маршрутом?",
    "options": [
      "Всегда показывается встроенный 404 браузера",
      "SvelteKit рендерит ближайший +error.svelte со статусом 404 (корневой запасной, если ближе нет)",
      "Пустая страница со статусом 200",
      "Автоматически перенаправляет на главную"
    ],
    "correctIndex": 1,
    "explanation": "Несовпавшие пути — ошибки, обрабатываемые ближайшей границей. Корневой +error.svelte — catch-all последнего резерва.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Как сбросы layout с помощью @ взаимодействуют с границами ошибок?",
    "options": [
      "@ сбрасывает только CSS, а не рендеринг ошибок",
      "Сброс layout-ов (+layout@root.svelte или +page@segment.svelte) также меняет, какие layout оборачивают ошибки для этой ветки",
      "Страницы ошибок всегда используют корневой layout",
      "@ отключает наследование +error.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Сброс @ выбирает нового layout-предка, и рендеринг ошибок следует получившемуся дереву. Это структурный выбор, а не стилистический.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "error-handling"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Что получает в качестве data +page.svelte внутри папки только с +layout.svelte (без +page.js)?",
    "options": [
      "Undefined, вызывая ошибку рантайма",
      "Вместо этого prop error",
      "Сниппет children layout как data",
      "Только объединённые данные load layout (пустой объект, если layout ничего не возвращают)"
    ],
    "correctIndex": 3,
    "explanation": "Страница без собственного load по-прежнему получает унаследованные данные layout. Дочерние маршруты рендерятся внутри children layout как обычно.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Какая пара файлов load гарантирует запрос данных на сервере для первоначального рендера и после клиентских мутаций через инвалидацию?",
    "options": [
      "Load +page.server.js, возвращающий данные, обновляемый invalidate()/invalidateAll() после мутаций",
      "Универсальный load, напрямую запрашивающий приватную базу данных",
      "Запрос в onMount через глобальный fetch",
      "Layout +layout.js, возвращающий секреты"
    ],
    "correctIndex": 0,
    "explanation": "Серверные load повторно выполняются на сервере и при клиентских навигациях (через запросы данных). Приватный доступ к базе данных остаётся только серверным по построению.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Что возвращается браузеру для серверного load при клиентской навигации?",
    "options": [
      "Полный отрендеренный HTML-документ",
      "Только JS-чанк страницы",
      "Сериализованный ответ данных (в стиле __data.json), потребляемый роутером, а не полный HTML",
      "Редирект для принудительного SSR"
    ],
    "correctIndex": 2,
    "explanation": "Клиентская маршрутизация запрашивает payload-ы данных для серверных load. Поэтому серверные секреты/функции никогда не достигают браузера, хотя данные достигают.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "navigation"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Когда следует предпочитать depends() неявной зависимости от запрошенного URL?",
    "options": [
      "depends заменяет отслеживание URL fetch",
      "Только в эндпоинтах",
      "Когда свежесть load привязана к логическому событию (например, 'cart'), а не к одному URL, или когда несколько URL разделяют триггер",
      "Когда вы хотите отключить инвалидацию"
    ],
    "correctIndex": 2,
    "explanation": "Именованные зависимости отвязывают триггеры обновления от отдельных URL запросов. Запрошенные URL по-прежнему отслеживаются независимо.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Что содержит prop form сразу после успешного default action, возвращающего { ok: true } без редиректа?",
    "options": [
      "{ ok: true } из возврата action, применённый к странице через applyAction",
      "null; form задают только неудачи",
      "Отправленный FormData",
      "Строка места редиректа"
    ],
    "correctIndex": 0,
    "explanation": "Успешные возвраты также заполняют form. Редирект после POST остаётся лучшим паттерном для мутаций (PRG), но возвращаемые значения — легитимное состояние.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Почему валидации только в браузере недостаточно для form action?",
    "options": [
      "Браузеры отключают валидацию на POST",
      "SvelteKit удаляет клиентски валидированные поля",
      "Состояние валидации не сериализуется",
      "Любой может отправить POST напрямую на URL action, полностью обойдя клиентский код"
    ],
    "correctIndex": 3,
    "explanation": "Серверные actions — публичные HTTP-эндпоинты. Относитесь к FormData как к недоверенному входу и повторно валидируйте на сервере.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Что возвращает request.formData() в action, когда клиент не отправляет multipart-полей?",
    "options": [
      "null, требующий проверки на null перед get",
      "Пустой FormData (поля отсутствуют), если тип содержимого вообще не является данными формы",
      "Всегда выбрасывает TypeError",
      "Только именованные ключи action"
    ],
    "correctIndex": 1,
    "explanation": "FormData.get отсутствующих ключей даёт null; getAll даёт []. Случаи, которые выбрасывают, — несоответствия типа содержимого.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Как эндпоинт идиоматично сигнализирует 'ресурс создан'?",
    "options": [
      "Всегда 200 с { created: true }",
      "Вернуть Response со статусом 201 и созданным ресурсом (например, json(data, { status: 201 }))",
      "302 редирект на страницу списка",
      "Выбросить error(201), потому что error() принимает любой код"
    ],
    "correctIndex": 1,
    "explanation": "REST-семантику вам предстоит реализовать в обработчиках. error() только для настоящих HTTP-ошибок (4xx/5xx).",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Что делает возврат redirect() из обработчика эндпоинта?",
    "options": [
      "Выбрасывает Redirect, как в load",
      "Рендерит страницу ошибки",
      "Недопустимо; эндпоинты не могут перенаправлять",
      "Создаёт redirect Response, за которым следует клиент, полезно после POST-эндпоинтов"
    ],
    "correctIndex": 3,
    "explanation": "redirect() для эндпоинта — это helper Response, отличный от выброса в load/actions. Оба в итоге становятся HTTP-редиректами.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "navigation"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Почему эндпоинту могут понадобиться явные заголовки кэша для публичного GET-ресурса?",
    "options": [
      "SvelteKit не добавляет семантику кэширования; без заголовков промежуточные слои/браузеры применяют эвристику или ничего",
      "Эндпоинты по умолчанию кэшируются навсегда",
      "Адаптеры всегда задают кэширование CDN",
      "json() автоматически добавляет max-age"
    ],
    "correctIndex": 0,
    "explanation": "Публичным GET-эндпоинтам за CDN нужен продуманный Cache-Control. Аутентифицированные ответы обычно должны быть private/no-store.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "deployment"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Что получает handleFetch, позволяющее ему отличать внутренние вызовы SSR от внешних?",
    "options": [
      "Только ответ",
      "Объект event.locals",
      "Запрашиваемый запрос (с его URL и заголовками) плюс fetch для делегирования",
      "Id маршрута вызывающего"
    ],
    "correctIndex": 2,
    "explanation": "handleFetch осматривает/перезаписывает исходящие fetch из load. Это серверная точка перехвата исходящих запросов.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "data-fetching"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Какова узкая задача handleError в src/hooks.client.js против серверного handleError?",
    "options": [
      "Рендерить компонент +error.svelte",
      "Задавать cookie после клиентских ошибок",
      "Сообщать/логировать ошибки, происходящие в браузере (гидратация, клиентская навигация), вашему трекеру ошибок",
      "Заменять серверное логирование"
    ],
    "correctIndex": 2,
    "explanation": "Оба хука сообщают; ни один не рендерит. Рендеринг — задача +error.svelte, reporting — задача хуков.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Что происходит с выводом SSR, когда страница задаёт csr=false, но сохраняет ssr=true?",
    "options": [
      "Серверно отрендеренный HTML отправляется без гидратации клиентским JavaScript для этой страницы",
      "Гидратация всё равно выполняется, просто медленнее",
      "Страница автоматически становится статичным файлом",
      "Все ссылки по всему сайту становятся полными перезагрузками"
    ],
    "correctIndex": 0,
    "explanation": "csr=false отправляет готовый HTML с нулевой стоимостью JS для этого маршрута. Интерактивность тогда должна исходить от нативного HTML/форм или вложенного маршрута с включённым csr.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Какая комбинация даёт предрендеренную оболочку SPA, отдаваемую через fallback adapter-static?",
    "options": [
      "Только prerender=true с adapter-node",
      "csr=false на каждой странице",
      "trailingSlash='always' при strict true",
      "Корневой ssr=false с prerender=true (или обходом 'auto') плюс настроенный fallback adapter-static"
    ],
    "correctIndex": 3,
    "explanation": "Оболочка предрендерится один раз; роутер загружается на клиенте для глубоких ссылок через fallback. Данные содержимого затем загружаются в браузере или из API.",
    "docUrl": "https://svelte.dev/docs/kit/single-page-apps",
    "topics": [
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Что делает kit.prerender.crawl=false?",
    "options": [
      "Полностью отключает предрендеринг",
      "Останавливает обнаружение страниц обходом ссылок; предрендерятся только явные entries",
      "Запрещает поисковым движкам обход",
      "Заставляет динамические маршруты молча падать"
    ],
    "correctIndex": 1,
    "explanation": "Отключённый обход подходит приложениям, перечисляющим страницы через entries(). Иначе обнаружение по ссылкам — источник целей предрендеринга по умолчанию.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "ssr-prerendering"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Что меняет kit.prerender.handleHttpError='warn' при сборке?",
    "options": [
      "Игнорирует все HTTP-ошибки, включая 500 в load",
      "Ответы 4xx-5xx, обнаруженные/предрендеренные, логируют предупреждения вместо падения сборки",
      "Преобразует ошибки в редиректы",
      "Подавляет ошибки рантайма в production"
    ],
    "correctIndex": 1,
    "explanation": "Это регулятор строгости времени сборки. Сохранение 'fail' ловит битые ссылки и выбрасывающие ошибки предрендеры до деплоя.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "error-handling"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Почему динамические public env требуют осторожности со статичным хостингом?",
    "options": [
      "Статичные хосты автоматически вставляют env в рантайме",
      "Переменные PUBLIC_ читаются хостом на каждый запрос",
      "Адаптер переписывает бандлы под каждое окружение",
      "Статические public значения запекаются при сборке; их изменение требует пересборки и передеплоя сайта"
    ],
    "correctIndex": 3,
    "explanation": "Одна сборка = один набор статических public значений. Публичная конфигурация, меняющаяся в рантайме, нуждается в динамических модулях или эндпоинте конфигурации.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Что отличает $env/dynamic/private от process.env внутри серверного кода SvelteKit?",
    "options": [
      "Предоставляет то же рантайм-окружение через типизированный модуль без бандлинга секретов в клиентский код",
      "process.env включает значения в клиентский бандл",
      "Dynamic private только времени сборки",
      "process.env недоступен в SvelteKit"
    ],
    "correctIndex": 0,
    "explanation": "Оба читаются в рантайме на сервере; модульная форма — документированный, дружественный к линтеру путь доступа. Ни один никогда не отправляется в браузер.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Какой интерфейс App формирует $page.error в компоненте?",
    "options": [
      "Директивы kit.csp",
      "Сгенерированные типы PageData",
      "App.Error, объявленный в src/app.d.ts (message плюс ваши кастомные поля)",
      "Типизация locals в App.Locals"
    ],
    "correctIndex": 2,
    "explanation": "Типизация тела ошибки течёт из App.Error в компоненты ошибок. Держите сообщение, возвращаемое handleError, с ним согласованным.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "typescript"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Что должен возвращать production handleError для неожиданного исключения, содержащего стек-трейс?",
    "options": [
      "Сырой error.message в помощь отладки посетителям",
      "error.message плюс тело со стек-трейсом",
      "Общее сообщение вида { message: 'Internal Error' }, логируя детали на сервере вместо этого",
      "Статус 200 со скрытым сообщением"
    ],
    "correctIndex": 2,
    "explanation": "Неожиданные ошибки могут утечь внутренности (пути, SQL, секреты). Намеренные тела error() — безопасный способ показывать конкретные сообщения.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Что по умолчанию делает use:enhance, когда action выбрасывает redirect()?",
    "options": [
      "Применяет редирект через навигацию applyAction без полной перезагрузки страницы",
      "Показывает URL редиректа в +error.svelte",
      "Преобразует его в result.type 'failure'",
      "Перезагружает документ с сервера"
    ],
    "correctIndex": 0,
    "explanation": "Результаты редиректа — первоклассные результаты enhance. Обработка по умолчанию выполняет навигацию на клиенте как обычный успешный POST-редирект.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Когда deserialize() из $app/forms нужен в кастомном обработчике enhance?",
    "options": [
      "Для каждой отправки enhance по умолчанию",
      "Чтобы сериализовать FormData перед отправкой",
      "В серверных actions, возвращающих fail()",
      "Когда вы сами запрашиваете action и должны разобрать специальный конверт ответа action в результат"
    ],
    "correctIndex": 3,
    "explanation": "Кастомные отправки через fetch обходят разбор applyAction; deserialize возвращает их к типизированным результатам.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Какой атрибут cookie предотвращает отправку session cookie при cross-site POST-отправках форм?",
    "options": [
      "Только httpOnly",
      "SameSite=Lax (или Strict) вместе с проверкой origin",
      "maxAge=0",
      "Только ограничение Path=/app"
    ],
    "correctIndex": 1,
    "explanation": "SameSite=Lax удерживает cookie при cross-site POST, притупляя CSRF. httpOnly адресован доступу скриптов, другой угрозе.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Что возвращает cookies.getAll(), чего не возвращает get()?",
    "options": [
      "Сырые заголовки Set-Cookie",
      "Каждую cookie как пары name/value (декодированные) против одного именованного значения",
      "Только cookie httpOnly",
      "Только cookie, заданные в этом ответе"
    ],
    "correctIndex": 1,
    "explanation": "getAll подходит для отладки/пересылки; get(name) — обычное чтение сессии. Оба видят cookie запроса, а не только что заданные вами.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Каков правильный стиль утверждения Playwright для заголовка, появляющегося после навигации?",
    "options": [
      "assert(page.content().includes('Dashboard')) немедленно",
      "sleep(100ms), затем проверить один раз",
      "page.waitForTimeout(5000), затем assert",
      "await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible() (с авто-повторами)"
    ],
    "correctIndex": 3,
    "explanation": "Утверждения web-first повторяются до тайм-аута, поглощая тайминги стриминга/load. Фиксированные сны — классический запах флаки-тестов.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Что даёт окружение Vitest 'jsdom' (или happy-dom), чего не даёт 'node', для компонентных тестов?",
    "options": [
      "Реализацию DOM, чтобы компоненты Svelte могли монтироваться, а Testing Library — запрашивать",
      "Настоящий браузер с сетью",
      "Рабочие потоки Node",
      "SSR-рендеринг"
    ],
    "correctIndex": 0,
    "explanation": "Подбирайте окружение под вид теста: node для load/actions, DOM-окружение для компонентов, Playwright для настоящих браузеров.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Зачем мокать goto из $app/navigation в модульном тесте компонента?",
    "options": [
      "goto недоступен в Vitest по замыслу Node",
      "Компоненты никогда не могут импортировать модули $app в тестах",
      "goto выполняет настоящую маршрутизацию против рантайма SvelteKit, которого не существует вне приложения",
      "Моки лишь ускоряют навигацию"
    ],
    "correctIndex": 2,
    "explanation": "Изоляция роутера оставляет компонентные тесты о компонентах. Мок записывает вызовы вместо навигации.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "navigation"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Что гарантирует npm run preview относительно вывода адаптера?",
    "options": [
      "Выполняет start adapter-node точно как production",
      "Пересобирается на каждый запрос",
      "Отдаёт production-сборку как настроено, но не заменяет настоящий сервер адаптера в production",
      "Работает только с adapter-static"
    ],
    "correctIndex": 2,
    "explanation": "Preview — локальный дымовой тест вывода сборки. Production-отдача происходит через адаптер (node build, рантайм платформы или статичный хост).",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Что меняет adapter-cloudflare (Workers) в API, доступных в серверном коде?",
    "options": [
      "Серверный код выполняется с ограничениями рантайма Workers вместо API Node",
      "Автоматически предрендерит всё",
      "Добавляет базу данных",
      "Устраняет потребность в env-переменных"
    ],
    "correctIndex": 0,
    "explanation": "Платформенные адаптеры ограничивают API рантайма (без предположений о Node streams/fs). Переносимый код избегает только-Node модулей на универсальных/серверных путях.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Для чего нужна опция precompress в adapter-static?",
    "options": [
      "Сжатие данных серверного load",
      "Минификация JS компонентов",
      "Запаковка всей папки сборки в zip",
      "Создание сжатых копий .gz/.br для отдачи статичными хостами"
    ],
    "correctIndex": 3,
    "explanation": "Предсжатые ресурсы позволяют простым статичным хостам отдавать gzip/brotli без сжатия в рантайме. Включайте, когда хост не может сжимать на лету.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Какую env-переменную читает adapter-node для порта, если HOST/PORT не переопределены в коде?",
    "options": [
      "PUBLIC_PORT",
      "PORT из окружения процесса",
      "ADAPTER_PORT",
      "NODE_PORT"
    ],
    "correctIndex": 1,
    "explanation": "Контейнерные платформы вставляют PORT. Жёсткий 3000 ломается на таких хостах; значение по умолчанию существует для локального удобства.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Что получает afterNavigate, на что не может повлиять cancel в beforeNavigate?",
    "options": [
      "Способность блокировать навигацию",
      "Уведомление после завершения навигации с type/from/to для аналитики или обработки прокрутки",
      "Данные load цели до запроса",
      "Cookie для задания"
    ],
    "correctIndex": 1,
    "explanation": "afterNavigate наблюдает; beforeNavigate охраняет. Хуки аналитики/восстановления прокрутки принадлежат первому.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Как SvelteKit обрабатывает ссылку на внешний origin при клиентской навигации?",
    "options": [
      "Запрашивает и меняет внешнюю страницу внутрь",
      "Переписывает её в same-origin прокси",
      "По умолчанию блокирует внешние ссылки",
      "Оставляет её обычной навигацией браузера; роутер перехватывает только ссылки того же приложения"
    ],
    "correctIndex": 3,
    "explanation": "Внешние URL находятся вне роутера приложения. data-sveltekit-reload существует для same-origin ссылок, которые вы хотите трактовать как внешние.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Какое поведение прокрутки следует за обычной клиентской навигацией по умолчанию?",
    "options": [
      "Прокрутка сбрасывается к началу, если не применяются data-sveltekit-noscroll или восстановление popstate",
      "Позиция прокрутки всегда сохраняется",
      "Браузер помнит по записям истории только при перезагрузке",
      "scrollTo(0,0) нужно вызывать вручную"
    ],
    "correctIndex": 0,
    "explanation": "Сброс к началу соответствует ожиданиям документных страниц; назад/вперёд восстанавливает позицию. Noscroll явно выводит ссылку из этого.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Чего НЕ делает invalidateAll()?",
    "options": [
      "Повторно выполнять зависимые active load при клиентской навигации",
      "Обновлять данные layout и страницы",
      "Не перезагружает документ и не повторно выполняет серверный код вне активных load",
      "Запускать повторный запрос запрошенных URL"
    ],
    "correctIndex": 2,
    "explanation": "Он повторно выполняет граф load текущего маршрута. Код вне функций load (запросы в onMount) не затрагивается.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Почему следует предпочитать именованные actions одному default action, обрабатывающему много кнопок?",
    "options": [
      "Default actions не могут читать formData",
      "Именованные actions пропускают проверки CSRF",
      "Имя action в ?/delete выбирает обработчик на сервере, сохраняя каждую мутацию независимо тестируемой",
      "Иначе несколько кнопок не могут отправить одну форму"
    ],
    "correctIndex": 2,
    "explanation": "Несколько кнопок formaction плюс именованные actions — чистый паттерн диспетчеризации. Default подходит формам одного назначения.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Во что обойдётся GET-эндпоинту цепочка редиректов на статичном хосте?",
    "options": [
      "Редиректы должны кодироваться статичными страницами/правилами хоста; SvelteKit не может выполнять логику обработчика",
      "Ни во что; хосты выполняют +server.js",
      "Предрендерит каждую цель редиректа",
      "Адаптеры автоматически генерируют правила редиректов хоста"
    ],
    "correctIndex": 0,
    "explanation": "Статичный хостинг полностью убирает сервер. Динамическая логика (редиректы, auth) нуждается в серверном/edge адаптере или правилах хоста.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "api-endpoints"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Код: src/routes/[[lang]]/about/+page.svelte, посещённый как /about. params.lang равен...",
    "options": [
      "'about', потреблённое как lang",
      "'' пустой строке",
      "404, потому что слот lang пуст",
      "undefined; необязательный сегмент совпадает с пустым"
    ],
    "correctIndex": 3,
    "explanation": "Необязательные сегменты схлопываются при отсутствии. /en/about вместо этого задал бы lang='en'.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Файлы: (auth)/login/+page.svelte оборачивает содержимое в (auth)/+layout.svelte; корневой +layout.svelte имеет заголовок сайта. /login показывает...",
    "options": [
      "Только layout auth, корневой layout пропущен",
      "Заголовок корня плюс оформление layout auth вокруг входа",
      "Только заголовок корня",
      "404, потому что группам нужна страница в корне группы"
    ],
    "correctIndex": 1,
    "explanation": "Layout группы складываются с layout предков. Группы убирают сегмент URL, а не вложенность layout.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Фрагмент: export const load = async ({ params }) => { const res = await fetch('/api/posts/' + params.slug); if (res.status === 404) error(404, 'No post'); return { post: await res.json() }; } в +page.js. Неизвестный slug на клиенте показывает...",
    "options": [
      "Пустую страницу, потому что универсальные load не могут выбрасывать",
      "Ближайший +error.svelte со статусом 404",
      "JSON API, отрендеренный как страница",
      "Состояние неудачи формы"
    ],
    "correctIndex": 1,
    "explanation": "error() работает и в универсальных load и рендерит границу ошибок. fail() здесь был бы неверен: это данные навигации, а не результат формы.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Код: let { form } = $props(); <p>{form?.error}</p> после fail(400, { error: 'Bad qty' }). Сообщение показывает...",
    "options": [
      "Вместо него сообщение +error.svelte",
      "undefined, потому что успешные возвраты очищают form",
      "Поле error из formData",
      "'Bad qty' из сериализованного payload fail"
    ],
    "correctIndex": 3,
    "explanation": "Payload-ы fail дословно попадают в prop form. Это канал для инлайн-сообщений валидации.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Фрагмент: export const POST = async ({ request }) => { const { name } = await request.json().catch(() => error(400, 'Bad JSON')); ... } Клиент отправляет 'not json'. Обработчик...",
    "options": [
      "Выбрасывает error(400), поэтому клиент получает ошибочный ответ 400",
      "Возвращает name=undefined и продолжает",
      "Глотает в пустое тело 200",
      "Перенаправляет на страницу формы"
    ],
    "correctIndex": 0,
    "explanation": "Разбору недоверенных тел нужен путь неудачи. error() даёт эндпоинтам ту же семантику контролируемой ошибки, что и load.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Код: export async function handle({ event, resolve }) { event.locals.start = Date.now(); const res = await resolve(event); res.headers.set('x-response-ms', String(Date.now() - event.locals.start)); return res; } Каждый ответ получает...",
    "options": [
      "locals, отправленные клиенту",
      "Автоматически cookie",
      "Заголовок тайминга x-response-ms",
      "Только ответы эндпоинтов"
    ],
    "correctIndex": 2,
    "explanation": "Оформление разрешённого Response в handle применяется одинаково к страницам и эндпоинтам. Locals на всём пути остаются только серверными.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Фрагмент: export const prerender = true; в src/routes/+layout.js, дочерний маршрут экспортирует prerender=false, внук молчит. Внук предрендерится...",
    "options": [
      "Да: root true переопределяет child false",
      "Да: молчание сбрасывает к true",
      "Нет: побеждает ближайшая явная настройка предка (false) для его поддерева",
      "Падает сборку из-за конфликтующих опций"
    ],
    "correctIndex": 2,
    "explanation": "Опции страницы разрешаются от ближайшей вниз по цепочке layout. Секция может сознательно отказаться от предрендеренного корня.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Код: import { building } from '$app/environment'; export const load = () => building ? { posts: [] } : fetchPosts(); используется только при предрендерящихся сборках. building равен...",
    "options": [
      "true, пока выполняется предрендеринг/сборка, false в обычном рантайме",
      "true только в разработке",
      "true на клиенте после гидратации",
      "Всегда false в SvelteKit"
    ],
    "correctIndex": 0,
    "explanation": "Флаг building отличает выполнение во время сборки от отдачи. Защита им работы только сборки предотвращает сюрпризы dev/prod.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Баг во фрагменте: export const prerender = true; внутри модульного <script> +page.svelte вместо +page.js. Поведение маршрута...",
    "options": [
      "Ошибка сборки из-за неверно помещённого экспорта",
      "Предрендерится без JS-данных",
      "Полностью отключает страницу",
      "Опция игнорируется; применяется поведение предрендеринга по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Опции читает роутер из файлов load/server. Экспорты компонента невидимы для этого механизма, молча.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Код: await invalidateAll(); после успешного POST без enhance, который перенаправил на /items. Load items...",
    "options": [
      "Отдаёт устаревшие кэшированные items",
      "Свеже повторно выполняется по прибытии, показывая новый элемент",
      "Выполняется только в компонентах onMount",
      "Падает, потому что invalidateAll нужен ключ"
    ],
    "correctIndex": 1,
    "explanation": "Полная инвалидация после мутаций безопасна (хотя тяжелее). Редирект-затем-инвалидация — стандартное обновление PRG.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Код: const res = await fetch('/api/me'); в универсальном load при клиентской навигации отправляет credentials...",
    "options": [
      "Без cookie; эндпоинты видят анонимного пользователя",
      "Same-origin cookie по умолчанию с fetch SvelteKit",
      "Cookie только с вручную добавленным заголовком",
      "Basic auth из locals"
    ],
    "correctIndex": 1,
    "explanation": "Fetch SvelteKit пересылает credentials для same-origin вызовов в обоих окружениях. Ручное копирование cookie — место, где прокрадываются баги.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Фрагмент: depends('me'); const user = await fetch('/api/me').then(...) в load корневого layout; страница настроек вызывает invalidate('me') после правки профиля. Заголовок (корневой layout) показывает...",
    "options": [
      "Устаревшего пользователя до жёсткой перезагрузки",
      "Обновление только страницы настроек",
      "Полную перезагрузку документа",
      "Повторно запрошенного пользователя в следующем цикле load, обновляя заголовок"
    ],
    "correctIndex": 3,
    "explanation": "Именованные зависимости уровня layout — ровно то, как обновляется общее оформление. Локальный для страницы invalidate(url) это пропустил бы.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Код: <button formaction='?/publish' formmethod='post'>Publish</button>, переопределяющий action формы. Отправка выполняет...",
    "options": [
      "Именованный action publish",
      "Default action формы",
      "Оба action последовательно",
      "GET-эндпоинт"
    ],
    "correctIndex": 0,
    "explanation": "Per-button formaction выбирает именованный action для этой отправки. Одна форма может так размещать несколько намерений.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Код: export async function GET({ cookies }) { return json({ theme: cookies.get('theme') ?? 'light' }); } Анонимный запрос возвращает...",
    "options": [
      "{ theme: undefined } — сериализованную ошибку",
      "401, потому что cookie отсутствует",
      "{ theme: 'light' }",
      "Удаление Set-Cookie"
    ],
    "correctIndex": 2,
    "explanation": "Задание отсутствующим cookie значения по умолчанию в обработчике повторяет паттерны load. Эндпоинты получают тот же helper cookies через event.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Фрагмент: await goto('/search?q=hats') из компонента, целевой load читает url.searchParams.get('q'). Он получает...",
    "options": [
      "undefined; goto удаляет строки запроса",
      "formData q",
      "'hats'",
      "Фрагмент хэша"
    ],
    "correctIndex": 2,
    "explanation": "Навигации goto несут полные URL включая параметры поиска. Load читают их из аргумента url как обычно.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "load-functions"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Код: export const config = { trailingSlash: 'always' } ошибочно помещён в +page.js вместо экспорта page-option. Эффект...",
    "options": [
      "Игнорируется; trailingSlash должен быть собственным export const trailingSlash = 'always'",
      "Применяет trailing slash на страницу",
      "Только предупреждение сборки, всё равно применяется",
      "Переопределяет настройку layout"
    ],
    "correctIndex": 0,
    "explanation": "Опции страницы — отдельные именованные экспорты, а не объект конфигурации. Неверное размещение падает молча, отсюда тщательные ревью.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "sveltekit-config"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Фрагмент: const { data } = $props(); {#if data.session}...{/if} на странице, чей серверный load возвращает { session: undefined } при выходе. Рендер для вышедшего...",
    "options": [
      "Выбрасывает при чтении undefined.session",
      "Показывает ветку вошедшего",
      "Серверный load должен вместо этого выбрасывать редирект",
      "Рендерится falsy-ветка (session undefined сериализуется как отсутствующая)"
    ],
    "correctIndex": 3,
    "explanation": "Возврат undefined-полей — обычная форма вышедшего состояния. Ветвитесь по ним, а не предполагайте наличие.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "cookies-and-session"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Код: export function GET() { return new Response('ok', { headers: { 'content-type': 'text/plain', 'cache-control': 'public, max-age=3600' } }); } по адресу /health. CDN кэширует...",
    "options": [
      "Ничего; эндпоинты игнорируют заголовки кэша",
      "Ответ проверки здоровья на один час по заголовкам",
      "Только в разработке",
      "Адаптер переопределяет в no-store"
    ],
    "correctIndex": 1,
    "explanation": "Явные заголовки кэша на публичных эндпоинтах соблюдаются промежуточными слоями. Health-эндпоинты — классический кэшируемый случай.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "deployment"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Фрагмент: page.goto('/login'); await page.getByLabel('Email').fill('a@b.c'); await page.getByRole('button', { name: 'Sign in' }).click(); await expect(page).toHaveURL(/dashboard/); Это покрывает...",
    "options": [
      "Модульный тест функции load",
      "Сквозной сценарий входа в настоящем браузере",
      "Рендеринг компонента в jsdom",
      "Проверку типов PageData"
    ],
    "correctIndex": 1,
    "explanation": "Playwright управляет построенным браузерным приложением включая cookie и actions. Модульные/компонентные тесты находятся ниже этого уровня.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Код: import { render, screen } from '@testing-library/svelte'; render(Page, { props: { data: { items: [] } } }); screen.getByText('No items') проходит, когда...",
    "options": [
      "Сначала выполнился серверный load",
      "Playwright запустил браузер",
      "svelte-check одобрил props",
      "Компонент рендерит своё пустое состояние для пустых данных"
    ],
    "correctIndex": 3,
    "explanation": "Компонентные тесты подают props напрямую. Они проверяют ветки разметки, а не маршрутизацию/сантехнику данных.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Фрагмент: const res = await load({ params: { slug: 'x' }, parent: async () => ({}), fetch, url, cookies: fakeCookies, isDataRequest: false, request, setHeaders, depends, untrack } as any); Зачем 'as any' в тестах?...",
    "options": [
      "Ручная сборка полного event многословна, поэтому тесты приводят минимальную заглушку в форме того, что читает load",
      "Потому что load требует any в production",
      "TypeScript отключён в файлах Vitest",
      "Event в рантайме — строка"
    ],
    "correctIndex": 0,
    "explanation": "Частичные заглушки event прагматичны в тестах; приведение держит фокус на поведении. Production-код должен использовать satisfies-типизированные сигнатуры.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Код: export const GET: RequestHandler = async ({ params }) => json({ id: params.id }); Маршрут — /api/items/[id]. TS-тип params.id равен...",
    "options": [
      "number",
      "Кастомный тип матчера RouteParams['id']",
      "string (из сгенерированных параметров маршрута)",
      "any, пока не утверждён"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированные типы обработчиков выводят params из имён сегментов как строки. Разбирайте/валидируйте численно в обработчике при необходимости.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Фрагмент конфига: paths: { base: '/app', assets: 'https://cdn.example.com/app' } с adapter-node. URL ресурсов в HTML указывают...",
    "options": [
      "Всё на CDN включая страницы",
      "Base игнорируется для ресурсов",
      "Статичные ресурсы на префикс CDN; URL страниц остаются под /app",
      "Ресурсы относительные без префикса"
    ],
    "correctIndex": 2,
    "explanation": "Разделение assets/base предназначено для деплоев с поддержкой CDN. Забывание assets оставляет неизменяемые ресурсы на origin.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Код: <a href='/settings#profile' data-sveltekit-noscroll> кликнут, уже находясь внизу прокрутки. Навигация...",
    "options": [
      "Меняет маршрут/хэш без прокрутки к началу",
      "Перезагружает документ",
      "Удаляет хэш",
      "Игнорирует ссылку"
    ],
    "correctIndex": 0,
    "explanation": "noscroll выводит из сброса к началу для внутристраничных прыжков. Хэш-якоря иначе сочетаются с правилами восстановления прокрутки.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Фрагмент: const userId = data.get('userId')?.toString(); if (!userId) return fail(400, { error: 'Missing userId' }); в delete action. Отсутствующее поле даёт...",
    "options": [
      "Страницу ошибки 404",
      "Пустой успешный результат",
      "Выброшенный TypeError",
      "Неудачу формы 400, которую страница рендерит инлайн"
    ],
    "correctIndex": 3,
    "explanation": "FormData.get возвращал null для отсутствующих полей; ?.toString() это защищает. fail() представляет это как ожидаемую валидацию, а не крэш.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Код: throw redirect(307, '/login?next=' + url.pathname) в корневом +layout.server.js для анонимного /settings. Браузер попадает на...",
    "options": [
      "/settings после входа автоматически",
      "/login?next=/settings с сохранённой семантикой метода",
      "Страницу ошибки с деталями 307",
      "Страница входа с prop form"
    ],
    "correctIndex": 1,
    "explanation": "Редиректы 307 сохраняют метод, а next несёт предполагаемое назначение для goto после входа. Защита layout охраняет всё поддерево.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "cookies-and-session",
      "navigation"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Фрагмент: export async function load({ fetch }) { const [me, posts] = await Promise.all([fetch('/api/me').then(r=>r.json()), fetch('/api/posts').then(r=>r.json())]); return { me, posts }; } Оба fetch...",
    "options": [
      "Выполняются последовательно в порядке массива",
      "Выполняются параллельно; общее время ~max(не sum) из двух",
      "Второй ждёт навигации",
      "Автоматически дедуплицируются в один запрос"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all распараллеливает независимые load. Последовательные await — распространённый баг водопада в рукописных load.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Код: <form method='POST' use:enhance={submitUpdate}>, где submitUpdate возвращает async ({ result, update }) => { if (result.type === 'success') { toast('Saved'); await update(); } } При успехе...",
    "options": [
      "Страница полностью перезагружается",
      "Action выполняется дважды",
      "Результат отбрасывается",
      "Показывается toast и обновляется состояние формы без навигации"
    ],
    "correctIndex": 3,
    "explanation": "Кастомная обработка результата плюс update() — золотая середина enhance: уведомления плюс свежие данные формы/layout.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Фрагмент: data.get('avatar') — это File размером 0 и именем '' от нетронутого file input (на стороне сервера enctype multipart не нужен для проверки). Надёжная проверка на пустоту...",
    "options": [
      "file instanceof File && file.size > 0 / file.name !== ''",
      "file === undefined",
      "file === null всегда",
      "data.has('avatar') === false"
    ],
    "correctIndex": 0,
    "explanation": "Нетронутые file input отправляют пустой File. Проверки размера/имени отличают 'файл не выбран' от настоящего upload.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Код: export function GET({ url }) { return json({ q: url.searchParams.get('q') }); } по адресу /api/search. GET /api/search (без q) возвращает...",
    "options": [
      "{ q: '' } пустую строку",
      "404 от фреймворка",
      "{ q: null }",
      "{ q: undefined } — опущенный ключ"
    ],
    "correctIndex": 2,
    "explanation": "URLSearchParams.get возвращает null при отсутствии. Нормализуйте в обработчике, если ваш API-контракт хочет '' или 400.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Фрагмент в hooks.server.js: export const handle = sequence(logRequests, requireAuth); requireAuth сам вызывает resolve(event) для публичных путей. Запрос к /protected проходит...",
    "options": [
      "requireAuth перед logRequests",
      "Оба параллельно",
      "logRequests, затем защиту requireAuth, затем resolve",
      "Только requireAuth (logRequests пропущен)"
    ],
    "correctIndex": 2,
    "explanation": "Порядок sequence — порядок объявления, каждый оборачивает следующий resolve. Логирование вне защиты видит и отклонённые ответы.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Код: export const ssr = false; в +page.js для /editor, связанной с предрендеренной главной. Первая отрисовка /editor (JS включён) показывает...",
    "options": [
      "Сначала оболочку SPA, затем редактор после гидратации",
      "Полный серверный HTML мгновенно",
      "404, пока не запустится адаптер",
      "Переиспользованное содержимое главной страницы"
    ],
    "correctIndex": 0,
    "explanation": "Страницы с ssr=false рендерятся на клиенте. Сочетайте с prerender=true для статичной оболочки, если хост статичен.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Фрагмент: import.meta.env.PUBLIC_X читается в универсальном load +page.js при PUBLIC_X=from-dotenv. Соглашение SvelteKit...",
    "options": [
      "import.meta.env.PUBLIC_ работает одинаково везде",
      "import.meta.env предпочтительнее модулей $env",
      "Оба открывают секреты клиенту",
      "Используйте модули $env; import.meta.env — поверхность Vite, и переменным PUBLIC_ по-прежнему нужно соблюдать правила экспозиции SvelteKit"
    ],
    "correctIndex": 3,
    "explanation": "Документированные модули $env обеспечивают разделение сервер/клиент. Смешивание чтений Vite env приглашает случайную утечку секретов.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Код: catch (e) { console.error(e); throw error(503, 'Service unavailable'); } вокруг платёжного вызова в load. Пользователи видят...",
    "options": [
      "Сырое сообщение исключения провайдера",
      "Страницу ошибки 503 с безопасным сообщением; детали только в логах",
      "Пустую страницу 200",
      "Состояние неудачи формы 503"
    ],
    "correctIndex": 1,
    "explanation": "Оборачивание ошибок апстрима в error() очищает сообщения, сохраняя семантику статуса. Логируйте причину на сервере.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Фрагмент: <label>Email <input name='email' type='email'></label> внутри усиленной формы, Playwright getByLabel('Email') работает, потому что...",
    "options": [
      "Svelte автоматически добавляет id к input",
      "Обёртка ассоциирует label с контролом для доступного именования",
      "Playwright читает текст placeholder",
      "Сам атрибут name создаёт label"
    ],
    "correctIndex": 1,
    "explanation": "Явная или неявная ассоциация label движет и a11y, и запросы role/label. Держите её в разметке, а не в title-атрибутах.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "testing"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Код: adapter: adapterNode({ out: 'server' }) и Dockerfile COPY server ./server. Старт контейнера выполняет...",
    "options": [
      "npm run dev",
      "npm run preview в production",
      "Только отдачу статичных файлов",
      "node server (по вашему CMD), слушая env HOST/PORT"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node выдаёт запускаемый каталог Node-сервера. Docker нужны лишь правильная команда старта и env PORT/HOST.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Фрагмент: await expect(page.getByRole('button', { name: 'Delete' })).toBeDisabled() сразу после goto('/items/1'), где delete только для владельца. Это утверждает...",
    "options": [
      "Сквозное видимое авторизации состояние UI",
      "Модульное поведение обработчика action",
      "Типизацию возврата load",
      "Атрибуты cookie"
    ],
    "correctIndex": 0,
    "explanation": "E2E-утверждения покрывают composed-приложение: auth cookie, load и разметку. Модульные тесты вызывали бы load/action напрямую.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Код: type PageData = import('./$types').PageData; const d: PageData = await parent(); в заглушке теста load страницы. PageData здесь включает...",
    "options": [
      "Только locals",
      "Тип Response эндпоинта",
      "Объединённые возвраты load layout + страницы для этого маршрута",
      "По умолчанию нетипизированный any"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированный PageData — контракт данных компонента страницы. Тесты, заглушающие parent(), должны уважать формы layout предков.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Фрагмент: export const actions = { default: async ({ locals }) => { if (!locals.user) error(401, 'Sign in'); ... } } усиленной формы. Результат анонимной отправки result.type равен...",
    "options": [
      "'failure' с payload 401",
      "success с null пользователем",
      "'error' со статусом 401",
      "Редирект на /login без нужной конфигурации error()"
    ],
    "correctIndex": 2,
    "explanation": "error() в actions даёт результаты ошибки, отличные от fail(). Защиты auth в actions по-прежнему должны быть явными для каждого action.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "cookies-and-session",
      "error-handling"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Код: const res = await fetch('/api/private', { headers: { cookie: `session=${id}` } }) внутри fetch серверного load к собственному эндпоинту. Более простой правильный подход...",
    "options": [
      "Полагаться на то, что fetch SvelteKit автоматически пересылает cookie для same-origin внутренних вызовов",
      "Жёстко задать заголовок cookie как написано",
      "Отправить сессию в JSON-теле",
      "Использовать глобальный fetch с origin localhost"
    ],
    "correctIndex": 0,
    "explanation": "Ручная пересылка дублирует поведение фреймворка и ломает ротацию. Доверяйте предоставленному fetch внутренние credentials.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Фрагмент: export const trailingSlash = 'never'; + посещение /docs/ в браузере с клиентской маршрутизацией по ссылке href='/docs'. Роутер...",
    "options": [
      "Даёт 404, потому что папка — docs/",
      "Всегда перенаправляет на сервере",
      "Сохраняет слэш в отображаемой копии URL",
      "Совпадает с маршрутом /docs и нормализует без trailing slash по опции"
    ],
    "correctIndex": 3,
    "explanation": "trailingSlash управляет нормализацией URL для набора маршрутов. Ссылки по-прежнему следует писать согласованно по слэшу, чтобы избегать прыжков.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Код: if (event.locals.user?.role !== 'admin') return new Response('Forbidden', { status: 403 }); в handle для путей /admin. Не-админ GET /admin/users получает...",
    "options": [
      "Страницу ошибки с 403 +error.svelte",
      "Обычный ответ 403 до маршрутизации",
      "Всегда редирект на /login",
      "Страница load выполняется и затем выбрасывает"
    ],
    "correctIndex": 1,
    "explanation": "Возврат Response из handle прерывает цепочку. Рендеринг styled-ошибок там означает самостоятельное построение Response.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Фрагмент: kit: { serviceWorker: { register: false } } при присутствующем src/service-worker.js. Свежие посетители...",
    "options": [
      "По-прежнему регистрируются через скрипт app.html",
      "Не получают зарегистрированного service worker",
      "Получают SW только в production preview",
      "SW выполняется, но обработчик fetch игнорируется"
    ],
    "correctIndex": 1,
    "explanation": "Отказ держит файл worker бездействующим. Включите его обратно явно для офлайн/PWA-кэширования.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Код: await goto('/dashboard', { keepFocus: true, noScroll: true }) после фоновой навигации обновления. Focus/прокрутка...",
    "options": [
      "Сбрасываются к началу и фокусу body",
      "Фокусируют <h1> страницы",
      "Оба применяются только к ссылкам <a>",
      "Остаются там, где были, вместо сброса к началу"
    ],
    "correctIndex": 3,
    "explanation": "Опции goto программно повторяют атрибуты ссылок. keepFocus/noScroll подходят обновлениям на месте, которые не должны дезориентировать.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Фрагмент: return { stream: getSlowData() } из +page.server.js (без await), и страница использует {#await data.stream}...{/await}. Исходный HTML содержит...",
    "options": [
      "Оболочку с веткой ожидания, разрешающую потоковые данные после",
      "Полные данные инлайн (неявно await-нутые)",
      "404, потому что промисы не могут сериализоваться",
      "Ничего до повторного запроса клиентом"
    ],
    "correctIndex": 0,
    "explanation": "Потоковые промисы сериализуются как плейсхолдеры, разрешающиеся позже. Ожидание вместо этого заблокировало бы весь ответ.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Код: export const DELETE = async ({ params, cookies }) => { if (!cookies.get('session')) error(401); ... } неаутентифицированный DELETE получает...",
    "options": [
      "204, потому что DELETE идемпотентен",
      "405 Method Not Allowed",
      "Ошибочный ответ 401 JSON/обычный по обработке ошибок, логика обработчика после защиты пропущена",
      "Редирект на страницу входа"
    ],
    "correctIndex": 2,
    "explanation": "Охранные условия с error() единообразно работают в эндпоинтах. REST-клиенты обрабатывают 401 JSON, а не HTML-страницы.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Фрагмент теста: vi.spyOn(console, 'error').mockImplementation(() => {}) вокруг load, который логирует сбои. Цель...",
    "options": [
      "Подавить выброшенную грязь",
      "Сделать так, чтобы error() возвращал успех",
      "Заглушить ожидаемое логирование ошибок, чтобы вывод теста остался чистым при проверке поведения",
      "Отключить handleError"
    ],
    "correctIndex": 2,
    "explanation": "Шпионы изолируют шумные побочные эффекты в модульных тестах. Утверждайте по возврату/выбросу, а не по выводу console.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "error-handling"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Код: const version = import('$env/dynamic/public').then(m => m.env.PUBLIC_VERSION) в серверном load после деплоя без пересборки (dynamic). Значение...",
    "options": [
      "Отражает новый рантайм PUBLIC_VERSION",
      "Устаревшее значение времени сборки запечено",
      "undefined, потому что dynamic только серверный",
      "Требует очистки кэша перезагрузкой клиента"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic public читает рантайм-env, позволяя менять конфигурацию без пересборки. Static public потребовал бы свежую сборку.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Фрагмент: <a href='/external' data-sveltekit-reload> same-origin специальной страницы. Клик...",
    "options": [
      "Выполняет клиентскую маршрутизацию, но пропускает предзагрузку",
      "Открывает в новой вкладке",
      "Блокирует навигацию с помощью beforeNavigate",
      "Выполняет полную загрузку документа (без клиентской маршрутизации)"
    ],
    "correctIndex": 3,
    "explanation": "reload принудительно задаёт документные семантики для same-origin URL, например сознательный выход из оболочки SPA. Внешние origin ведут себя так по умолчанию.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Код: export async function load({ cookies, fetch }) { const t = cookies.get('token'); const r = await fetch('https://api.example.com/me', { headers: { authorization: `Bearer ${t}` } }); ... } token, достигающий внешнего API, — это...",
    "options": [
      "Автоматически удалённое CORS",
      "Значение cookie, пересланное как Bearer-заголовок (выбор вашего кода)",
      "Отправленное как cookie по same-origin правилам",
      "Никогда не отправляемое cross-origin через fetch"
    ],
    "correctIndex": 1,
    "explanation": "Cross-origin вызовы явны: вы выбираете заголовки. Держите абсолютные URL и секреты только в серверных load.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching",
      "cookies-and-session"
    ]
  }
];
