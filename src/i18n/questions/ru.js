// SvelteKit questions (ru), from the standalone question bank.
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "sveltekit-config",
      "typescript"
    ]
  }
];
