// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quel fichier dans src/routes crée une page accessible à /about ?",
    "options": [
      "src/routes/about/page.svelte",
      "src/routes/+about.svelte",
      "src/routes/about/+page.svelte",
      "src/server/routes/about.js"
    ],
    "correctIndex": 2,
    "explanation": "Un fichier +page.svelte affiche une page dont l'URL correspond à son dossier de route. Le nom du fichier et le dossier parent définissent le chemin.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "À quoi sert le fichier src/routes/+page.svelte ?",
    "options": [
      "Une redirection vers /home",
      "Uniquement une réponse d'API",
      "La page 404",
      "La page d'accueil à /"
    ],
    "correctIndex": 3,
    "explanation": "Le fichier +page.svelte racine correspond à la route racine, il sert donc la page d'accueil à /.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Comment déclare-t-on un segment de route dynamique pour une valeur telle qu'un slug de blog ?",
    "options": [
      "Un dossier nommé [slug]",
      "Un dossier nommé {slug}",
      "Un dossier nommé $slug",
      "Une chaîne de requête ?slug="
    ],
    "correctIndex": 0,
    "explanation": "Les crochets dans le nom d'un dossier déclarent un paramètre dynamique, accessible ensuite via params.slug. Les accolades et le préfixe $ ne font pas partie de la syntaxe des paramètres de route.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Quel type de segment est [...path] dans le nom d'un dossier de route ?",
    "options": [
      "Un segment unique optionnel",
      "Un segment à motif regex",
      "Un paramètre rest capturant zéro ou plusieurs segments de chemin",
      "Un segment littéral statique"
    ],
    "correctIndex": 2,
    "explanation": "Un paramètre rest capture tous les segments restants sous forme d'une seule chaîne. Il sert pour les routes fourre-tout telles que les chemins de fichiers ou les pages de documentation.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Comment déclare-t-on un paramètre de route optionnel dans SvelteKit ?",
    "options": [
      "Avec des parenthèses, par ex. (lang)",
      "Avec des doubles crochets, par ex. [[lang]]",
      "Avec un point d'interrogation final, par ex. lang?",
      "Avec un deux-points initial, par ex. :lang"
    ],
    "correctIndex": 1,
    "explanation": "Les segments entre doubles crochets sont optionnels : [[lang]] correspond aux routes avec ou sans ce segment. Les parenthèses déclarent quant à elles des groupes de routes.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Quel est l'effet d'un dossier de groupe de routes tel que (marketing) sur l'URL ?",
    "options": [
      "Il ajoute /marketing à chaque URL",
      "Il rend les routes privées",
      "Il désactive le prerendering pour ses enfants",
      "Il organise les fichiers sans ajouter de segment d'URL"
    ],
    "correctIndex": 3,
    "explanation": "Un dossier entre parenthèses est un groupe de routes : son nom n'apparaît pas dans l'URL. Les groupes permettent d'appliquer des layouts différents à des espaces d'URL qui se recouvrent.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Quel fichier définit un endpoint serveur pour la route /api/items ?",
    "options": [
      "src/routes/api/items/+page.server.js",
      "src/routes/api/items/+server.js exportant des handlers de requête",
      "src/routes/api/items.js",
      "src/server/api/items.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers +server.js exportent des handlers tels que GET ou POST qui renvoient des objets Response. Les fichiers serveur de page fournissent quant à eux des données et des actions à +page.svelte.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "api-endpoints"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Quand deux routes peuvent correspondre à une URL, laquelle l'emporte : un segment statique ou un segment dynamique [param] ?",
    "options": [
      "Le segment statique",
      "Le segment dynamique",
      "[param] uniquement si son load s'exécute en premier",
      "Elles sont ambiguës et les deux s'affichent"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit trie les routes par spécificité, si bien qu'une correspondance statique exacte a priorité sur un paramètre dynamique au même niveau.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Quel fichier est nécessaire pour qu'une route soit une page feuille plutôt qu'un simple niveau de layout ?",
    "options": [
      "Un fichier +layout.svelte seul",
      "Une entrée dans svelte.config.js",
      "Un fichier +page.svelte (ou un endpoint +server.js) dans le dossier de la route",
      "Un index.html à la racine du projet"
    ],
    "correctIndex": 2,
    "explanation": "Les layouts enveloppent les routes enfants mais ne créent pas eux-mêmes de page. Une page feuille a besoin de +page.svelte, tandis qu'un endpoint feuille a besoin de +server.js.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Comment peut-on limiter un paramètre dynamique à des valeurs connues, telles que 'new' ou 'edit' ?",
    "options": [
      "Avec une classe CSS sur le dossier",
      "Avec une entrée dans package.json",
      "Avec des chaînes de requête uniquement",
      "Avec un param matcher exporté depuis un fichier de matchers"
    ],
    "correctIndex": 3,
    "explanation": "Un module matcher sous src/params valide les valeurs des paramètres lors de la correspondance des routes. Les valeurs qui ne correspondent pas sont dirigées vers d'autres routes ou vers une 404.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Que rend un composant +layout.svelte ?",
    "options": [
      "Une interface partagée telle qu'un en-tête, les pages enfants étant rendues dans son slot",
      "Uniquement la page d'erreur",
      "Le contenu de svelte.config.js",
      "Une réponse API en JSON"
    ],
    "correctIndex": 0,
    "explanation": "Un layout enveloppe les pages et layouts imbriqués et rend le contenu enfant via {@render children()}. Les modifications du layout persistent donc d'une navigation à l'autre dans son sous-arbre.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Comment les layouts sont-ils imbriqués dans SvelteKit ?",
    "options": [
      "Les layouts sont remplacés par le layout le plus profond uniquement",
      "L'imbrication requiert des imports explicites dans chaque page",
      "Un layout enfant ou une page se rend à l'intérieur de chaque layout ancêtre jusqu'au layout racine",
      "Les layouts s'imbriquent sur un seul niveau"
    ],
    "correctIndex": 2,
    "explanation": "L'héritage des layouts suit l'arborescence des dossiers : le layout racine enveloppe tout et chaque layout imbriqué enveloppe ses descendants. Les routes plus profondes peuvent réinitialiser cette chaîne.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Comment une page peut-elle échapper à son layout parent et se rendre directement sous le layout racine ?",
    "options": [
      "En ajoutant layout={false} dans le markup",
      "En réinitialisant la chaîne de layouts, par ex. un fichier nommé +page@.svelte au niveau souhaité",
      "En n'important aucun layout dans la page",
      "En enveloppant la page dans un groupe de routes"
    ],
    "correctIndex": 1,
    "explanation": "La syntaxe de réinitialisation @ rompt l'héritage des layouts à partir d'un ancêtre choisi. +page@.svelte rend la page sous le seul layout racine.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Où apparaissent les données de layout chargées par un +layout.server.js parent dans une page enfant ?",
    "options": [
      "Uniquement dans le composant layout parent",
      "Uniquement dans +error.svelte",
      "Nulle part, sauf import explicite",
      "Fusionnées dans les données disponibles pour la page enfant et ses layouts"
    ],
    "correctIndex": 3,
    "explanation": "Les données de load des layouts et de la page sont fusionnées, les fonctions de load les plus profondes pouvant remplacer les clés de même nom. Les composants enfants reçoivent aussi les données de leurs ancêtres.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Quel est le rôle d'un +layout.svelte racine dans une application SvelteKit typique ?",
    "options": [
      "Définir des endpoints API",
      "Fournir la coquille du document, les styles globaux et la structure partagée pour toutes les routes",
      "Remplacer svelte.config.js",
      "Stocker des secrets serveur"
    ],
    "correctIndex": 1,
    "explanation": "Le layout racine est l'enveloppe la plus externe et fournit habituellement les repères sémantiques, le CSS global et le chargement des meta ou des polices. Chaque route se rend à l'intérieur de lui, sauf réinitialisation.",
    "docUrl": "https://svelte.dev/docs/kit/project-structure",
    "topics": [
      "layouts-and-pages",
      "sveltekit-config"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Dans Svelte 5, comment un composant layout accède-t-il au contenu enfant rendu via les props ?",
    "options": [
      "Une prop children appelée via {@render children()}",
      "Via <slot /> uniquement",
      "Via export let children sous forme de chaîne",
      "Via une clé de contexte nommée children"
    ],
    "correctIndex": 0,
    "explanation": "Dans Svelte 5, les layouts reçoivent une prop children qui est un snippet. La rendre avec {@render children()} insère le contenu de la page imbriquée.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Que devient un layout racine partagé lors d'une navigation côté client entre pages sœurs ?",
    "options": [
      "Il recharge tout le document",
      "Il est démonté puis remonté à chaque fois",
      "Il reste monté sans être recréé",
      "Il est remplacé par +error.svelte"
    ],
    "correctIndex": 2,
    "explanation": "La navigation côté client réutilise les layouts persistants, ce qui explique pourquoi les en-têtes et l'état survivent aux changements de page. Seul le contenu interne qui change est remplacé.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "navigation"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Quels fichiers peuvent réinitialiser l'héritage des layouts avec la syntaxe @ ?",
    "options": [
      "Uniquement les fichiers +server.js",
      "Uniquement les fichiers de src/lib",
      "Uniquement les entrées de svelte.config.js",
      "Les fichiers de layout et de page, par ex. +layout@.svelte ou +page@root.svelte"
    ],
    "correctIndex": 3,
    "explanation": "Tout fichier de layout ou de page peut nommer l'ancêtre jusqu'auquel il se réinitialise avec @. +page@root.svelte se rend sous le seul layout racine.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Que permet un groupe de routes qu'un seul layout racine ne permet pas ?",
    "options": [
      "Appliquer des layouts différents à des espaces d'URL sœurs, tels qu'un site marketing et une coquille d'application",
      "Créer des URL avec des parenthèses",
      "Ignorer le layout racine dans tous les cas",
      "Rendre des pages privées par nom de groupe"
    ],
    "correctIndex": 0,
    "explanation": "Les groupes partitionnent les routes sans affecter les URL, de sorte que chaque partition peut avoir son propre layout. Cela permet par ex. des coquilles (app) et (marketing) côte à côte.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Comment SvelteKit décide-t-il quels layouts s'appliquent à une page donnée ?",
    "options": [
      "Par les imports déclarés dans le fichier de page",
      "Par l'ordre des liens dans le pied de page",
      "En parcourant les dossiers de routes de la racine jusqu'au dossier de la page",
      "Par des entrées dans un tableau layouts de app.html"
    ],
    "correctIndex": 2,
    "explanation": "L'application des layouts dépend entièrement du système de fichiers : chaque +layout.svelte ancêtre enveloppe la route jusqu'à une frontière de réinitialisation. Aucun import dans la page n'est nécessaire.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Quel est le rôle principal d'une fonction load dans SvelteKit ?",
    "options": [
      "Styler les composants",
      "Récupérer ou calculer des données pour une page ou un layout avant son rendu",
      "Définir des animations",
      "Remplacer les actions de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "Les fonctions load renvoient des données transmises en props à +page.svelte et +layout.svelte. Elles peuvent appeler des API, interroger des bases de données côté serveur et lever des redirections ou des erreurs.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Quel fichier load ne s'exécute que sur le serveur ?",
    "options": [
      "+page.js",
      "Tout load à l'intérieur d'un fichier .svelte",
      "+page.svelte lui-même",
      "+page.server.js (ou +layout.server.js)"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers load serveur ne s'exécutent que sur le serveur, où ils peuvent accéder aux secrets et aux bases de données. Les loads universels +page.js s'exécutent sur le serveur lors de la requête initiale puis dans le navigateur ensuite.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Quel argument une fonction load serveur reçoit-elle et qui inclut cookies, url et params ?",
    "options": [
      "Un store spécial $load",
      "Un objet event transmis à la fonction load",
      "Des variables globales window",
      "La chaîne HTML rendue"
    ],
    "correctIndex": 1,
    "explanation": "Les fonctions load reçoivent un event contenant params, url, fetch, platform, cookies (serveur uniquement) et plus encore. Déstructurer les champs nécessaires est l'usage habituel.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "cookies-and-session"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Quand un load universel +page.js s'exécute-t-il ?",
    "options": [
      "Sur le serveur lors du chargement initial, puis dans le navigateur lors des navigations client ultérieures",
      "Uniquement dans le navigateur, toujours",
      "Uniquement au moment du build",
      "Uniquement lorsqu'un composant l'importe explicitement"
    ],
    "correctIndex": 0,
    "explanation": "Les loads universels s'exécutent là où a lieu la navigation : sur le serveur pour la première requête, puis dans le navigateur pour les transitions côté client. Les loads serveur s'exécutent toujours sur le serveur.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Comment rendre les données d'un layout enfant disponibles dans un load de page sans les récupérer à nouveau ?",
    "options": [
      "En important le fichier de layout",
      "En lisant un store $page",
      "En appelant await parent() dans la fonction load",
      "En passant des props entre fichiers load"
    ],
    "correctIndex": 2,
    "explanation": "parent() renvoie les données des loads de layouts ancêtres. Cela permet à un load de page de dépendre de données de session ou d'utilisateur chargées une seule fois dans le layout racine.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'une fonction load lève redirect(302, '/login') ?",
    "options": [
      "La page s'affiche avec une bannière d'avertissement",
      "La page d'erreur affiche 302",
      "Le load est ignoré silencieusement",
      "Le routeur navigue vers /login au lieu d'afficher la page"
    ],
    "correctIndex": 3,
    "explanation": "Lever une redirection depuis load court-circuite le rendu et envoie l'utilisateur vers la cible. Utilisez-la pour les portes d'authentification et les déplacements permanents.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Quelle affirmation sur les valeurs renvoyées par load est correcte ?",
    "options": [
      "Les résultats d'un load serveur doivent être sérialisables lorsqu'ils sont envoyés au client (devalue gère Date, Map, etc.)",
      "Load peut renvoyer des fonctions et des instances de classe au navigateur",
      "Load ne peut renvoyer que des chaînes",
      "Les retours de load sont ignorés dans les layouts"
    ],
    "correctIndex": 0,
    "explanation": "Les données traversant du serveur au client sont sérialisées avec devalue, qui prend en charge des types riches mais pas les fonctions. Les loads universels côté client conservent les valeurs en mémoire.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Comment load accède-t-il aux paramètres de recherche de l'URL actuelle ?",
    "options": [
      "Via window.location uniquement",
      "Via params.q implicitement",
      "Via l'argument url, par ex. url.searchParams.get('q')",
      "Via la prop form"
    ],
    "correctIndex": 2,
    "explanation": "L'url de l'event est un objet URL, searchParams expose donc les valeurs de requête. Cela fonctionne dans les loads serveur comme universels.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quelle est une raison clé de placer la récupération de données dans un load serveur plutôt que dans un load universel ?",
    "options": [
      "Il est toujours plus rapide",
      "Il peut utiliser des secrets, des bases de données et des clés API privées qui ne doivent jamais atteindre le navigateur",
      "Il évite la sérialisation",
      "Il désactive la navigation côté client"
    ],
    "correctIndex": 1,
    "explanation": "Les loads serveur s'exécutent dans un environnement de confiance, les identifiants et l'accès direct aux bases de données y sont donc sûrs. Les loads universels doivent considérer toute clé intégrée comme publique.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "environment-variables"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Comment une fonction load peut-elle garder ses données fraîches après une mutation, plutôt que de tout recharger ?",
    "options": [
      "En appelant location.reload()",
      "En utilisant toujours invalidateAll()",
      "Les données de load ne peuvent jamais être rafraîchies",
      "En déclarant des dépendances avec depends() et en invalidant cette clé spécifique"
    ],
    "correctIndex": 3,
    "explanation": "depends('app:data') étiquette les données de load ; invalidate('app:data') réexécute uniquement les loads qui l'ont déclaré. invalidateAll() est l'option plus brutale, qui recharge tout.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Quel rôle joue l'action par défaut d'une action de formulaire ?",
    "options": [
      "Elle gère toutes les requêtes GET",
      "Elle gère un POST simple vers l'URL de la page lorsqu'aucune action nommée n'est spécifiée dans ?/",
      "Elle remplace les fonctions load",
      "Elle ne s'exécute que dans le navigateur"
    ],
    "correctIndex": 1,
    "explanation": "Une action default exportée reçoit les soumissions de formulaire vers la route de la page elle-même. Les actions nommées sont sélectionnées avec ?/name dans l'attribut action du formulaire.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Où les actions de formulaire doivent-elles être définies dans SvelteKit ?",
    "options": [
      "Dans un fichier +page.server.js exportant un objet actions",
      "Dans +page.js",
      "À l'intérieur du composant +page.svelte",
      "Dans les handlers GET de +server.js"
    ],
    "correctIndex": 0,
    "explanation": "Les actions sont des handlers réservés au serveur rattachés à une route de page. Elles reçoivent l'event de requête et peuvent lire FormData, définir des cookies et renvoyer fail() ou redirect().",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Comment invoque-t-on une action de formulaire nommée depuis le markup ?",
    "options": [
      "Avec action='/login' sur la page",
      "En appelant la fonction depuis onsubmit uniquement",
      "Avec une URL d'action de formulaire telle que ?/login",
      "Avec un attribut data sur le bouton"
    ],
    "correctIndex": 2,
    "explanation": "Les actions nommées sont adressées en ajoutant ?/name à l'URL de la page dans l'action du formulaire. La clé correspondante de l'objet actions exporté gère le POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Que fait le renvoi de fail(400, { error: '...' }) depuis une action ?",
    "options": [
      "Lève une page d'erreur 400",
      "Redirige vers /error",
      "Stocke silencieusement l'objet",
      "Réaffiche la page avec ces données disponibles via la prop form, avec le statut donné"
    ],
    "correctIndex": 3,
    "explanation": "fail() est le chemin d'échec de validation : il renvoie les erreurs et la saisie renvoyée en écho afin que la page puisse les afficher sans perdre son état. Il ne lève pas d'exception.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Pourquoi une action de formulaire mutante réussie doit-elle normalement rediriger après le POST ?",
    "options": [
      "Le motif Post/Redirect/Get empêche les soumissions en double au rafraîchissement et donne une URL propre et partageable",
      "Les redirections sont requises par la spécification HTTP pour POST",
      "Cela évite de réexécuter load",
      "Cela rend l'action déclarative"
    ],
    "correctIndex": 0,
    "explanation": "Rediriger après une mutation empêche un rafraîchissement du navigateur de resoumettre le formulaire. Le GET suivant exécute ensuite load avec des données fraîches.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Comment un composant page reçoit-il les données renvoyées par une action réussie ?",
    "options": [
      "Via la prop data uniquement",
      "Via un store d'état $app uniquement",
      "Via la prop form (les données de formulaire renvoyées par l'action)",
      "Elles sont automatiquement écartées"
    ],
    "correctIndex": 2,
    "explanation": "Les actions renvoient des valeurs qui apparaissent comme la prop form dans +page.svelte. Les erreurs de validation de fail() arrivent de la même façon, distinguées par leur forme.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Comment une action lit-elle les champs soumis depuis un formulaire ?",
    "options": [
      "Via event.params.form",
      "Via await request.formData(), puis formData.get('fieldName')",
      "Via url.searchParams pour les corps POST",
      "Via un store global FormData"
    ],
    "correctIndex": 1,
    "explanation": "L'event de requête expose le corps analysé via request.formData(). Chaque champ nommé devient une entrée récupérable avec get().",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "À quelle méthode HTTP les actions de formulaire SvelteKit répondent-elles ?",
    "options": [
      "GET et POST de façon égale",
      "PUT",
      "DELETE",
      "POST"
    ],
    "correctIndex": 3,
    "explanation": "Les actions gèrent les soumissions POST ; un GET vers la même URL exécute load à la place. Cette répartition permet aux formulaires de recherche d'utiliser GET tandis que les mutations utilisent des actions POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "data-fetching"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Quel problème la validation côté serveur dans une action résout-elle ?",
    "options": [
      "Elle rend les formulaires accessibles",
      "La validation côté client peut être contournée, le serveur doit donc revérifier types, plages et permissions",
      "Elle supprime le besoin d'étiquettes",
      "Elle désactive l'amélioration progressive"
    ],
    "correctIndex": 1,
    "explanation": "Tout ce qui n'est appliqué que dans le navigateur peut être ignoré avec curl ou des scripts désactivés. Les actions doivent valider et nettoyer comme si la saisie était hostile.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Que se passe-t-il si un formulaire POST vers une page dont le +page.server.js n'exporte aucune action ?",
    "options": [
      "SvelteKit répond par une erreur (gestion 405/action inconnue) au lieu d'exécuter l'action",
      "Le load du layout le plus proche s'exécute comme action",
      "Le formulaire réussit silencieusement",
      "Une action par défaut est inventée"
    ],
    "correctIndex": 0,
    "explanation": "Sans objet actions exporté, il n'existe aucun handler pour le POST. Veillez à ce que le fichier serveur de la page cible exporte l'action nommée par le formulaire.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Que permet le renvoi d'une Response avec un type de contenu JSON dans un endpoint ?",
    "options": [
      "Il affiche une page avec un style JSON",
      "Il redirige vers une page de documentation API",
      "Il sert une réponse API lisible par machine à cette route",
      "Il stocke des données dans la session"
    ],
    "correctIndex": 2,
    "explanation": "Les endpoints renvoient des objets Response standard ; json() de @sveltejs/kit définit le corps et le type de contenu. Les clients le récupèrent comme toute autre API.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Pour quelles méthodes un endpoint +server.js peut-il exporter des handlers ?",
    "options": [
      "GET uniquement",
      "POST et GET uniquement",
      "N'importe quel nom ; le routeur le déduit",
      "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS (sous forme de fonctions exportées)"
    ],
    "correctIndex": 3,
    "explanation": "Chaque fonction exportée en majuscules correspond à cette méthode HTTP pour la route. Les méthodes non prises en charge reçoivent automatiquement une réponse 405.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Quel argument un handler d'endpoint reçoit-il ?",
    "options": [
      "Un event de requête avec params, request, url, cookies, locals et platform",
      "Uniquement les objets bruts req/res de Node",
      "Aucun argument ; on utilise des globales",
      "Un objet props comme les composants"
    ],
    "correctIndex": 0,
    "explanation": "Les handlers reçoivent le même event de requête que les loads et les actions. Déstructurez ce dont vous avez besoin, par ex. ({ params, request, cookies }).",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Comment un endpoint doit-il répondre lorsqu'une ressource demandée n'existe pas ?",
    "options": [
      "Renvoyer 200 avec un corps de chaîne d'erreur",
      "Rediriger vers la page d'accueil",
      "Renvoyer une Response avec le statut 404 (ou lever error(404, ...))",
      "Renvoyer 500 pour tous les échecs"
    ],
    "correctIndex": 2,
    "explanation": "Un statut 404 approprié signale l'absence aux clients et à la supervision. error() produit une page d'erreur stylée pour les navigations et un corps quasi JSON pour les appels API.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Que faut-il pour qu'un endpoint GET soit pré-rendu au moment du build ?",
    "options": [
      "Il utilise adapter-node",
      "Il exporte prerender = true et ne renvoie que des données sérialisables et explorables",
      "Il définit ssr = false",
      "Il est nommé +server.js dans src/lib"
    ],
    "correctIndex": 1,
    "explanation": "Les endpoints pré-rendus sont récupérés pendant le build et écrits sur disque. Leurs réponses doivent être assez déterministes pour être figées et ne pas dépendre d'un état propre à chaque requête.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "ssr-prerendering"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Quel fichier doit contenir la logique partagée par plusieurs endpoints, telle que les vérifications d'authentification ?",
    "options": [
      "Un composant +page.svelte",
      "src/lib/public.js importé partout",
      "Le +layout.svelte racine",
      "Un module réservé au serveur dans src/lib/server importé par les handlers"
    ],
    "correctIndex": 3,
    "explanation": "Le code sous src/lib/server ne peut être importé que par du code serveur, ce qui garde les secrets hors du bundle client. Les helpers d'endpoint partagés y ont leur place.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "environment-variables"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Comment, dans SvelteKit, un endpoint peut-il définir un cookie sur sa réponse ?",
    "options": [
      "En ajoutant uniquement un en-tête Set-Cookie manuellement",
      "Via cookies.set(...) depuis l'event de requête avant de renvoyer la Response",
      "Les cookies ne peuvent être définis que dans les hooks",
      "Via document.cookie dans le handler"
    ],
    "correctIndex": 1,
    "explanation": "L'API cookies de l'event définit correctement les en-têtes pour vous, y compris la gestion du path. Les en-têtes manuels fonctionnent aussi mais contournent ses garde-fous.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Que fournit l'argument url dans un handler d'endpoint ?",
    "options": [
      "Un objet URL pour la requête actuelle, y compris les paramètres de recherche et l'origine",
      "Les données de la page référente",
      "Uniquement la chaîne pathname",
      "Un store Svelte"
    ],
    "correctIndex": 0,
    "explanation": "url.searchParams et url.pathname donnent un accès structuré à la cible de la requête. Les fetch relatifs côté serveur se résolvent aussi automatiquement sur cette origine.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Pourquoi est-il généralement incorrect d'implémenter une mutation comme endpoint GET ?",
    "options": [
      "GET ne peut pas renvoyer du JSON",
      "Les handlers GET ne peuvent pas accéder aux cookies",
      "GET doit être sûr/idempotent ; robots, préchargeurs et réessais peuvent le déclencher involontairement",
      "GET est toujours plus lent"
    ],
    "correctIndex": 2,
    "explanation": "La sémantique HTTP promet que GET n'a aucun effet de bord. Les mutations appartiennent aux endpoints POST (ou PUT/PATCH/DELETE) ou aux actions de formulaire.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "form-actions"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Quel statut SvelteKit renvoie-t-il pour une méthode d'endpoint sans handler exporté ?",
    "options": [
      "404 Not Found",
      "200 avec un corps vide",
      "500 Internal Server Error",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "Si un fichier +server.js existe mais ne contient pas par ex. DELETE, les requêtes utilisant cette méthode reçoivent 405. Une route entièrement absente donnerait plutôt 404.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Étant donné src/routes/blog/[slug]/+page.svelte, la visite de /blog/hello-world définit params.slug à quoi ?",
    "options": [
      "'hello-world'",
      "'blog'",
      "undefined",
      "'hello-world/' fragment"
    ],
    "correctIndex": 0,
    "explanation": "Le dossier [slug] capture ce segment d'URL. Les fonctions load et les pages le lisent via params.slug.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Code : fetch('/about') preload s'exécute, puis l'utilisateur clique un lien href='/pricing?utm=1'. Quelle route correspond ?",
    "options": [
      "404 à cause de la chaîne de requête",
      "La page de groupe /(pricing)",
      "La page /pricing avec url.searchParams utm=1",
      "La page /about à nouveau"
    ],
    "correctIndex": 2,
    "explanation": "Les chaînes de requête ne participent pas à la correspondance des routes. Le dossier /pricing correspond et la requête est lisible via url.searchParams dans load.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Fichiers : src/routes/(app)/dashboard/+page.svelte et src/routes/(marketing)/pricing/+page.svelte. Quelles URL servent-ils ?",
    "options": [
      "/app/dashboard et /marketing/pricing",
      "/dashboard et /pricing (les groupes n'ajoutent aucun segment)",
      "/(app)/dashboard et /(marketing)/pricing",
      "Un seul des deux ; les groupes entrent en conflit"
    ],
    "correctIndex": 1,
    "explanation": "Les dossiers entre parenthèses sont invisibles dans les URL. Les deux pages coexistent car leurs chemins réels diffèrent.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Snippet : export async function load({ params }) { return { post: posts[params.id] }; } avec la route /posts/[id]. Pour /posts/42, posts reçoit quelle clé ?",
    "options": [
      "Le nombre 42",
      "undefined sans matcher",
      "'posts/42'",
      "La chaîne '42'"
    ],
    "correctIndex": 3,
    "explanation": "Les paramètres de route sont toujours des chaînes issues de l'URL. Convertissez explicitement si une comparaison numérique est nécessaire.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Fichiers de route : src/routes/[[lang]]/+page.svelte. / correspond-il à cette page ?",
    "options": [
      "Non, [[lang]] requiert une redirection par défaut",
      "Oui, le segment optionnel peut être omis",
      "Uniquement si lang est défini dans les cookies",
      "Non, la racine a besoin de son propre +page.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Les doubles crochets rendent le segment optionnel, / correspond donc avec lang undefined. /en correspondrait avec lang='en'.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "src/routes/docs/[...rest]/+page.svelte. Pour /docs/a/b/c, que vaut params.rest ?",
    "options": [
      "'a/b/c'",
      "['a','b','c'] sous forme de tableau",
      "'a' uniquement",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres rest joignent les segments restants en une seule chaîne séparée par des '/'. Découpez sur '/' si vous avez besoin des parties individuelles.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Un lien pointe vers /products/new et les deux fichiers products/new/+page.svelte et products/[id]/+page.svelte existent. Lequel s'affiche ?",
    "options": [
      "La page [id] avec id='new'",
      "Une erreur 500 d'ambiguïté",
      "La page statique new",
      "Le layout racine seul"
    ],
    "correctIndex": 2,
    "explanation": "Les segments statiques priment sur les segments dynamiques lors de la correspondance. La page [id] servirait toujours /products/123.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Code dans +page.server.js : if (!event.locals.user) throw redirect(307, '/login'); Que se passe-t-il pour un visiteur anonyme ?",
    "options": [
      "La page s'affiche sans données utilisateur",
      "Une page d'erreur 307 s'affiche",
      "Load s'exécute deux fois",
      "La navigation redirige vers /login avant le rendu"
    ],
    "correctIndex": 3,
    "explanation": "Une redirection levée depuis load/actions court-circuite vers la cible avec le statut donné. 307 préserve la méthode ; 302/303 sont courants pour les flux GET.",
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
    "question": "Fichiers existants : src/routes/+layout@.svelte au niveau du seul groupe (admin). Que permet @. pour les pages de ce groupe ?",
    "options": [
      "Les pages ignorent les layouts intermédiaires et se rendent sous le layout racine",
      "Il supprime le layout racine pour tout le monde",
      "Il fait apparaître le segment d'URL du groupe",
      "Il désactive l'hydratation"
    ],
    "correctIndex": 0,
    "explanation": "Un @. final réinitialise vers l'ancêtre le plus proche au-dessus de la chaîne de dossiers du fichier tel que spécifié — en l'occurrence le layout racine. Les layouts intermédiaires sont contournés.",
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
    "question": "Route : src/routes/shop/[category]/[item]/+page.svelte. La visite de /shop/shoes/runner donne params... ?",
    "options": [
      "{ category: 'shop/runner' }",
      "{ id: 'shoes/runner' }",
      "{ category: 'shoes', item: 'runner' }",
      "Seul item est défini"
    ],
    "correctIndex": 2,
    "explanation": "Chaque dossier entre crochets contribue un paramètre nommé. Plusieurs segments dynamiques s'imbriquent naturellement par profondeur.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Snippet dans +layout.svelte (Svelte 5) : let { children } = $props(); Que doit inclure le markup pour afficher la page ?",
    "options": [
      "<slot />",
      "{@render children()}",
      "{children} comme texte",
      "Rien ; children se rend automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 transmet le contenu enfant comme prop snippet. La rendre avec {@render children()} place la page imbriquée.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Le +layout.server.js racine renvoie { user }. Le +page.svelte enfant reçoit data avec...",
    "options": [
      "Uniquement le résultat de son propre load de page",
      "Rien ; les layouts gardent leurs données privées",
      "user uniquement après un rafraîchissement",
      "user fusionné, sauf si le load de page remplace la même clé"
    ],
    "correctIndex": 3,
    "explanation": "Les données de layout descendent et se fusionnent dans les données de page. Un load plus profond renvoyant sa propre clé user l'emporte pour cette page.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Fichiers : src/routes/+layout.svelte (en-tête A), src/routes/admin/+layout.svelte (barre latérale), page admin. La visite de /admin rend...",
    "options": [
      "Uniquement le layout/la page admin",
      "L'en-tête A, puis le layout de barre latérale, puis la page admin à l'intérieur des deux",
      "L'en-tête A remplacé par la barre latérale",
      "La page admin d'abord, les layouts ensuite"
    ],
    "correctIndex": 1,
    "explanation": "Les layouts s'imbriquent de la racine vers l'intérieur en suivant les dossiers. La page est au centre.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Snippet : <main>{@render children()}</main> dans +layout.svelte, mais le nom de fichier est +page.svelte à la place. Résultat pour les routes enfants ?",
    "options": [
      "C'est une page, pas un layout : les routes enfants ne se rendent pas à l'intérieur",
      "Il enveloppe toujours les enfants automatiquement",
      "Les enfants se rendent deux fois",
      "SvelteKit échoue au build"
    ],
    "correctIndex": 0,
    "explanation": "Seuls les fichiers +layout.svelte servent d'enveloppes. Un +page.svelte mal nommé crée sa propre route feuille.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Une page utilise +page@root.svelte dans src/routes/app/settings/. Quels layouts l'enveloppent ?",
    "options": [
      "Les layouts racine et app",
      "Aucun layout du tout",
      "Uniquement le +layout.svelte racine",
      "Uniquement le layout app"
    ],
    "correctIndex": 2,
    "explanation": "La réinitialisation @root ignore tous les layouts intermédiaires entre la racine et la page. Le layout racine s'applique toujours.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Code : export async function load({ parent }) { const { session } = await parent(); ... } dans un load de page. Où session doit-elle être chargée ?",
    "options": [
      "Dans le même load de page",
      "Dans +error.svelte",
      "Dans svelte.config.js",
      "Dans une fonction load de layout ancêtre"
    ],
    "correctIndex": 3,
    "explanation": "parent() lit les données renvoyées par les loads de layouts ancêtres. Le load serveur du layout racine est l'endroit typique pour les données de session.",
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
    "question": "Deux groupes sœurs (shop) et (blog) ont chacun un +layout.svelte avec des en-têtes différents. La visite de /about à la racine utilise...",
    "options": [
      "Le layout racine uniquement ; aucun layout de groupe ne s'applique",
      "Les deux layouts de groupe",
      "Le layout shop par défaut",
      "Un en-tête fusionné"
    ],
    "correctIndex": 0,
    "explanation": "Les layouts de groupe ne s'appliquent qu'aux routes de leur dossier. Une page racine se situe hors des deux groupes.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Snippet dans un layout : {#if $page.url.pathname.startsWith('/admin')} navigation admin {/if} (style store Svelte 4). Lors de la navigation vers /admin/users, cela se met à jour car...",
    "options": [
      "Les layouts ne se réaffichent jamais lors de la navigation",
      "Cela ne se met à jour qu'au rechargement complet",
      "Le store page réagit aux changements d'URL et réévalue le markup du layout",
      "Le layout doit être remonté"
    ],
    "correctIndex": 2,
    "explanation": "Les layouts persistants restent montés mais les déclarations réactives se réexécutent quand même. La structure conditionnelle au chemin se met donc à jour sans remontage.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "navigation"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Conflit de données de layout : le load du layout racine renvoie { theme: 'dark' }, le load de page renvoie { theme: 'light' }. data.theme de la page vaut... ?",
    "options": [
      "'dark' — la racine l'emporte toujours",
      "'light' — le load plus profond l'emporte en cas de collision de clé",
      "Un tableau contenant les deux",
      "Une erreur 500 de fusion"
    ],
    "correctIndex": 1,
    "explanation": "Les résultats de load se fusionnent superficiellement, les sources plus proches (plus profondes) remplaçant les ancêtres pour les clés en double.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Le fichier src/routes/+layout.svelte ne contient que {@render children()} et un import de CSS global. Une route sans +page.svelte en dessous sert...",
    "options": [
      "Une page vide à cette URL",
      "Le layout comme page autonome",
      "Une redirection vers /",
      "Une 404 pour cette route feuille (le layout seul ne crée aucune page)"
    ],
    "correctIndex": 3,
    "explanation": "Les layouts ont besoin d'une page feuille ou d'un endpoint en dessous d'eux. Sans cela, l'URL n'a rien à rendre comme feuille.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Snippet : export const load = async ({ fetch }) => { const r = await fetch('/api/items'); return { items: await r.json() }; } dans +page.js. Sur le serveur, ce fetch...",
    "options": [
      "Échoue ; le fetch relatif n'existe que dans le navigateur",
      "Fonctionne avec une URL relative car SvelteKit la résout par rapport à l'origine de la requête",
      "Requiert toujours une URL https absolue",
      "Contourne les cookies par conception"
    ],
    "correctIndex": 1,
    "explanation": "L'enveloppe fetch de load gère les URL relatives côté serveur et transmet les cookies. Le fetch relatif côté serveur se résout par rapport à l'origine de la requête.",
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
    "question": "Code : export async function load({ params, fetch }) { const res = await fetch(`/api/posts/${params.slug}`); if (!res.ok) error(404); return { post: await res.json() }; } Pour un slug manquant, l'utilisateur voit...",
    "options": [
      "Le +error.svelte le plus proche avec le statut 404",
      "Une page vide",
      "Un corps JSON 404 dans la page",
      "Le layout racine seul sans interface d'erreur"
    ],
    "correctIndex": 0,
    "explanation": "Lever error(404) dans load rend la frontière d'erreur la plus proche. Un JSON de type API n'apparaît que lorsque la requête elle-même cible un endpoint.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Un load universel renvoie une Promise sans await : return { stream: fetchData() } dans +page.server.js. Effet ?",
    "options": [
      "Le build échoue",
      "La promesse devient undefined",
      "La page se rend pendant que les données arrivent en streaming ; le composant attend la promesse là où elle est utilisée",
      "Un load serveur doit toujours attendre"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer des promesses non attendues permet le streaming : la coquille se rend immédiatement et les données se résolvent plus tard. Les composants doivent gérer l'état en attente.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Code : const { data } = await parent(); à l'intérieur du load propre d'un +layout.svelte. Que se passe-t-il ?",
    "options": [
      "Il lève une erreur ; parent() n'existe que dans les pages",
      "Il renvoie les futures données de la page",
      "Il déclenche une boucle de rechargement",
      "parent() dans un load de layout renvoie les données de ses layouts ancêtres (racine)"
    ],
    "correctIndex": 3,
    "explanation": "parent() est disponible dans tout load et remonte les ancêtres. Dans le layout racine, il n'y a aucun ancêtre, l'appeler y est donc inutile.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Un load +page.server.js utilise cookies.get('session') et une recherche en base de données. Migré tel quel dans +page.js (universel), l'import de la base de données casse car...",
    "options": [
      "Le load universel s'exécute aussi dans le navigateur, où les modules réservés au serveur et les secrets sont indisponibles",
      "Le load universel interdit fetch",
      "L'API cookies ne diffère que par le nom de fichier",
      "Le code de base de données s'exécute plus lentement côté client"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers universels sont regroupés pour les deux environnements. Importer $lib/server ou des secrets d'environnement y fait échouer le build ou fuit des données.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "environment-variables"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Snippet : depends('app:cart'); dans load, puis invalidate('app:cart') après un ajout au panier. Quels loads se réexécutent ?",
    "options": [
      "Chaque load de la page",
      "Aucun load ; depends n'est qu'indicatif",
      "Uniquement les loads ayant déclaré la dépendance app:cart",
      "Uniquement le load du layout racine"
    ],
    "correctIndex": 2,
    "explanation": "L'invalidation ciblée réexécute les dépendants correspondants. N'utilisez invalidateAll() que lorsque tout doit vraiment être rafraîchi.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Load : return { now: new Date() } dans +page.server.js ; un composant l'affiche. Après une navigation client aller-retour avec mise en cache, les données sont...",
    "options": [
      "Figées depuis la toute première requête, pour toujours",
      "Re-récupérées en réexécutant load (sous réserve d'invalidation), affichant l'heure de cette navigation",
      "Toujours undefined côté client",
      "Mises à jour uniquement au rafraîchissement complet"
    ],
    "correctIndex": 1,
    "explanation": "Les loads se réexécutent lors de la navigation sauf si SvelteKit peut les réutiliser ; invalidate explicite contrôle la péremption. Les dates sont sérialisées et revivent en Date côté client.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Code : export async function load({ url }) { return { q: url.searchParams.get('q') ?? '' }; } La visite de /search (sans q) donne q = ... ?",
    "options": [
      "null",
      "undefined (plante au rendu)",
      "'q'",
      "'' (chaîne vide, via le fallback ??)"
    ],
    "correctIndex": 3,
    "explanation": "get() renvoie null lorsqu'absent, ?? '' fournit donc le fallback. Les données résultantes sont { q: '' }.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Load serveur : const session = await getSession(cookies); if (!session) redirect(303, '/login?next=' + url.pathname); Un GET anonyme sur /settings aboutit à...",
    "options": [
      "Une page d'erreur 404",
      "/login?next=/settings",
      "/settings avec des données vides",
      "Une boucle de retour vers /settings"
    ],
    "correctIndex": 1,
    "explanation": "Lever redirect dans load envoie le navigateur vers la cible. Conserver next permet à la connexion de renvoyer l'utilisateur ensuite.",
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
    "question": "Deux loads : le load du layout racine attend une récupération lente de session ; le load de page attend parent(). La navigation attend...",
    "options": [
      "D'abord la session (parent bloque le load de page) — dépendance séquentielle",
      "Les deux en parallèle automatiquement",
      "Le load de page l'emporte et ignore la session",
      "Rien ; parent() est instantané"
    ],
    "correctIndex": 0,
    "explanation": "await parent() crée une cascade : le load de page ne peut pas avancer tant que les données du layout ne sont pas résolues. Évitez-le lorsque les données ne sont pas vraiment nécessaires.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Code : export const actions = { default: async ({ request }) => { const d = await request.formData(); return { name: d.get('name') }; } }; Le markup du formulaire poste vers '.' Que se met à jour ?",
    "options": [
      "Un champ d'un store $page",
      "Rien sans enhance JS",
      "La prop form de la page devient { name: <valeur> }",
      "Seule l'URL change"
    ],
    "correctIndex": 2,
    "explanation": "Sans enhance, le POST est une soumission complète de formulaire ; le résultat de l'action arrive via la prop form au réaffichage. Avec enhance, il se met à jour sans rechargement.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Action nommée : <form method='POST' action='?/subscribe'> et actions = { subscribe: ... }. Cliquer sur envoyer exécute...",
    "options": [
      "L'action par défaut",
      "Un endpoint GET",
      "/subscribe comme nouvelle route",
      "L'action subscribe dans +page.server.js"
    ],
    "correctIndex": 3,
    "explanation": "?/subscribe sélectionne la clé nommée. Cela ne crée pas de segment d'URL /subscribe.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "routing"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Code d'action : const email = data.get('email'); if (!email?.includes('@')) return fail(400, { error: 'Invalid email', email }); En cas de saisie invalide, la page peut...",
    "options": [
      "Lire form.error et form.email pour afficher le message et remplir à nouveau le champ",
      "Attraper uniquement une page 400 levée",
      "Le lire automatiquement depuis la prop data",
      "C'est perdu sauf stockage dans un cookie"
    ],
    "correctIndex": 0,
    "explanation": "Les données de fail() se fusionnent dans la prop form. Renvoyer les champs en écho permet de repeupler les champs après un envoi échoué.",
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
    "question": "Snippet : if (success) redirect(303, '/thanks'); — pourquoi 303 plutôt que 302 ici ?",
    "options": [
      "303 est requis pour les cookies",
      "302 afficherait la page de remerciement en ligne",
      "303 force la requête suivante en GET, complétant proprement le Post/Redirect/Get",
      "303 désactive l'action"
    ],
    "correctIndex": 2,
    "explanation": "Après un POST, 303 convertit la redirection en GET afin qu'un rafraîchissement refasse un GET sur la cible au lieu de resoumettre. Les 302 peuvent préserver un comportement navigateur bizarre.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Formulaire : <form method='POST' use:enhance> avec une action renvoyant fail(400,...). Avec JS activé, en cas d'échec...",
    "options": [
      "Une navigation pleine page a toujours lieu",
      "La page se met à jour via la sémantique applyAction : la prop form reçoit les données d'échec sans rechargement complet",
      "L'échec est avalé",
      "Le navigateur affiche du JSON brut"
    ],
    "correctIndex": 1,
    "explanation": "enhance intercepte l'envoi, poste via fetch, puis applique le résultat (y compris les échecs) à l'état de la page par défaut. Sans JS, on retombe sur un POST normal.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Code : const file = data.get('avatar'); file est un File dans une action avec enctype='multipart/form-data'. Pour le stocker, on fait typiquement...",
    "options": [
      "Insérer l'objet File directement en SQL",
      "Il est déjà enregistré par SvelteKit",
      "Y accéder via url.searchParams",
      "Lire son arrayBuffer()/stream côté serveur et l'écrire dans un stockage/une base"
    ],
    "correctIndex": 3,
    "explanation": "Les entrées de type fichier arrivent en Blob/File dans FormData. Le code serveur les diffuse ou les met en tampon vers le stockage de votre choix.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Une action lit data.getAll('tag') depuis des cases nommées tag. Avec deux cases cochées, on obtient...",
    "options": [
      "Uniquement la première valeur, toujours",
      "Un tableau des deux valeurs (FormData.getAll)",
      "Une chaîne jointe par des virgules",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Les noms répétés se collectent en plusieurs entrées ; getAll les renvoie toutes. get() seul ne renvoie que la première.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Un formulaire utilise method='GET' action='/search'. Quel code SvelteKit voit q=shoes ?",
    "options": [
      "Le load de la page via url.searchParams.get('q')",
      "Une action de formulaire",
      "Uniquement le callback d'envoi de enhance",
      "params.q"
    ],
    "correctIndex": 0,
    "explanation": "Les formulaires GET naviguent avec des chaînes de requête ; load les lit depuis url. Les actions sont réservées au POST et ne sont pas invoquées.",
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
    "question": "Code d'action : await db.insert(...); redirect(303, '/items'); Un utilisateur double-clique rapidement sur envoyer. SvelteKit garantit...",
    "options": [
      "Une exécution exactement une fois",
      "Le second clic est mis en file comme GET",
      "Rien d'automatique — les deux POST peuvent s'exécuter sauf ajout d'idempotence/de contrôles désactivés",
      "enhance anti-rebond par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Les actions s'exécutent par requête reçue. Prévenez les doublons avec un état désactivé, des clés d'idempotence ou des contraintes d'unicité.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Snippet : export const actions = { login: async (...) => {...} } mais l'action du formulaire est '?/logout'. Résultat ?",
    "options": [
      "L'action login s'exécute en repli",
      "Le comportement par défaut redirige vers /",
      "SvelteKit devine le nom le plus proche",
      "Erreur d'action inconnue pour ce POST (aucun handler correspondant)"
    ],
    "correctIndex": 3,
    "explanation": "Les actions nommées se répartissent strictement par clé. Un ?/name non correspondant ne retombe sur aucune autre action.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Code : export function GET({ params }) { return json({ id: params.id }); } à /api/items/[id]. GET /api/items/7 renvoie...",
    "options": [
      "200 JSON { id: '7' }",
      "200 avec id 7 sous forme de nombre",
      "Une page HTML pour l'article 7",
      "404 car [id] n'existe que pour les pages"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres issus du nom de dossier alimentent aussi les handlers d'endpoint, sous forme de chaînes. json() sérialise l'objet.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "routing"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Endpoint : export async function POST({ request }) { const body = await request.json(); ... } Le client envoie du JSON invalide. request.json()...",
    "options": [
      "Renvoie null silencieusement",
      "Renvoie { error: 'bad json' }",
      "Lève une SyntaxError — attrapez-la pour renvoyer une Response 400",
      "SvelteKit répond automatiquement 400 au handler"
    ],
    "correctIndex": 2,
    "explanation": "L'analyse est celle de la plateforme ; un corps malformé rejette la promesse. Attrapez et répondez 400 avec un message utile.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Code : return new Response('ok', { status: 201, headers: { 'x-id': id } }); Le client observe...",
    "options": [
      "Le statut 200 ; les en-têtes personnalisés sont supprimés",
      "Le statut 201, le corps 'ok', et l'en-tête x-id",
      "Une redirection vers la même URL",
      "La page +page.svelte voisine"
    ],
    "correctIndex": 1,
    "explanation": "Les endpoints renvoient les objets Response bruts tels quels. Le statut et les en-têtes sont exactement ceux que vous définissez.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Le fichier d'endpoint n'exporte que GET. Un client envoie DELETE à la même URL. La réponse est...",
    "options": [
      "404 Not Found",
      "501 depuis le serveur",
      "Elle tombe sur une page",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "La route existe mais le handler de méthode non, d'où 405. Ajoutez un export DELETE pour la prendre en charge.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Snippet : export const prerender = true; export function GET() { return json({ builtAt: NOW }); } avec adapter-static. L'endpoint...",
    "options": [
      "Met NOW à jour à chaque requête",
      "Est récupéré au moment du build et servi comme fichier statique avec le corps du build",
      "Requiert adapter-node pour fonctionner",
      "Ne s'exécute qu'en dev"
    ],
    "correctIndex": 1,
    "explanation": "Les endpoints GET pré-rendus se figent au build. NOW est ce qu'il valait pendant le build, pas au moment de la requête.",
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
    "question": "Handler : export function GET({ cookies }) { cookies.set('seen', '1', { path: '/' }); return new Response('ok'); } Le navigateur stocke le cookie car...",
    "options": [
      "SvelteKit ajoute Set-Cookie à la Response",
      "document.cookie s'exécute implicitement côté serveur",
      "Les cookies sont stockés dans locals",
      "Seules les actions peuvent définir des cookies"
    ],
    "correctIndex": 0,
    "explanation": "L'API cookies de l'event fonctionne dans les endpoints, loads, actions et hooks. Elle ajoute l'en-tête approprié à votre Response.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Code : const r = await fetch('/api/cart', { method: 'POST', body: JSON.stringify(item) }); dans une action. Le handler POST reçoit...",
    "options": [
      "Des entrées request.formData() automatiquement",
      "params.item depuis l'URL",
      "request.json() analysant le corps stringifié",
      "Rien ; un POST par fetch a besoin d'une page"
    ],
    "correctIndex": 2,
    "explanation": "fetch envoie le corps tel quel ; les handlers l'analysent selon le type de contenu. Cela est indépendant des actions de formulaire.",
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
    "question": "Endpoint à /api/search/[q]/+server.js avec un GET renvoyant des résultats pour params.q. Ajouter +page.svelte dans le même dossier rend /api/search/cats...",
    "options": [
      "Affiche la page et ignore l'endpoint pour toutes les requêtes",
      "L'endpoint remplace toujours la page",
      "Le build échoue avec une erreur claire de route en double dans toutes les versions",
      "Ambigu : la route a à la fois une page feuille et un endpoint pour GET — préférez des dossiers séparés pour l'API et la page"
    ],
    "correctIndex": 3,
    "explanation": "Un dossier doit exposer un comportement GET principal. Séparer page et API en routes distinctes évite confusion et surprises de négociation.",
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
    "question": "Snippet : if (!locals.user?.isAdmin) return json({ error: 'Forbidden' }, { status: 403 }); Un appelant anonyme reçoit...",
    "options": [
      "403 JSON, la logique du handler s'arrête là",
      "Une redirection vers /login",
      "401 toujours pour tout échec d'authentification",
      "Il continue vers le chemin de succès"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer tôt avec 403 est la porte d'autorisation standard dans les endpoints. Utilisez 401 pour non authentifié, 403 pour authentifié mais non autorisé.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Un GET d'endpoint pré-rendu renvoie des données incluant un jeton fraîchement généré à chaque appel. À l'exécution, les utilisateurs voient...",
    "options": [
      "Un jeton unique par requête",
      "Aucun jeton ; le prerender le supprime",
      "Le jeton figé au moment du build, identique pour tous les visiteurs (une odeur de sécurité)",
      "Une rotation de jetons par l'adaptateur"
    ],
    "correctIndex": 2,
    "explanation": "Le prerendering fige les réponses. Les secrets propres à chaque requête ne doivent jamais être cuits dans la sortie statique.",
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
    "question": "Quel est le hook serveur principal dans SvelteKit et où vit-il ?",
    "options": [
      "handle dans src/hooks.server.js, enveloppant chaque requête",
      "load dans +page.js",
      "onMount dans le layout racine",
      "Un export middleware dans svelte.config.js"
    ],
    "correctIndex": 0,
    "explanation": "handle({ event, resolve }) s'exécute à chaque requête et peut authentifier, définir locals et court-circuiter les réponses. sequence() compose plusieurs handle.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Comment composer plusieurs hooks serveur dans l'ordre ?",
    "options": [
      "En exportant un tableau",
      "En imbriquant manuellement les imports dans chaque fichier",
      "Avec sequence(hookA, hookB) depuis @sveltejs/kit/hooks",
      "resolve() s'enchaîne automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "sequence enveloppe les handlers de sorte que chacun appelle resolve pour passer le contrôle vers l'intérieur. Le premier de la liste est le plus externe.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Que peut faire handle() avec event.locals ?",
    "options": [
      "Persister des données pour tous les utilisateurs comme une base de données",
      "Attacher des données par requête (par ex. user, db) que loads, actions et endpoints lisent",
      "Exposer automatiquement des secrets au client",
      "Remplacer entièrement les cookies"
    ],
    "correctIndex": 1,
    "explanation": "locals est un espace temporaire par requête sur le serveur. Tout ce qui y est sensible reste côté serveur sauf renvoi explicite depuis load.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Quel hook personnalise la réponse serveur pour les erreurs inattendues ?",
    "options": [
      "+error.svelte seul",
      "Les appels error() dans load",
      "Le catch dans le layout",
      "handleError dans hooks.server.js / hooks.client.js"
    ],
    "correctIndex": 3,
    "explanation": "handleError reçoit { error, event } et peut journaliser, signaler et façonner l'objet d'erreur renvoyé. La version client couvre les échecs côté navigateur.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Que permet reroute (dans les hooks) ?",
    "options": [
      "Renommer des dossiers au moment du build",
      "Réécrire un chemin demandé vers une autre route avant la correspondance",
      "Rediriger chaque GET vers POST",
      "Changer la sortie de l'adaptateur"
    ],
    "correctIndex": 1,
    "explanation": "Le hook reroute fait correspondre les URL entrantes aux identifiants de route, permettant la prise en charge d'anciennes URL sans redirections. Il s'exécute avant la résolution de route.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "À quoi sert handleFetch ?",
    "options": [
      "Intercepter les appels fetch effectués dans load/endpoints pour ajouter des en-têtes ou réécrire des URL",
      "Récupérer des fichiers au moment du build",
      "Charger des composants à la demande",
      "Améliorer les formulaires"
    ],
    "correctIndex": 0,
    "explanation": "handleFetch enveloppe le fetch interne utilisé pendant le SSR, par ex. pour attacher des en-têtes d'authentification aux appels API internes ou proxyfier des requêtes.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "data-fetching"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Où vivent les hooks client et que s'y exécute-t-il ?",
    "options": [
      "Dans onMount d'un +page.svelte",
      "Uniquement dans les tests",
      "src/hooks.client.js — par ex. handleError pour les erreurs d'hydratation/navigateur",
      "Ils n'existent pas dans SvelteKit"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks client gèrent le signalement d'erreurs côté navigateur et des préoccupations similaires. Les hooks serveur ne s'exécutent jamais dans le navigateur.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "À quoi sert la fonction init dans hooks.server.js ?",
    "options": [
      "L'authentification par requête",
      "La configuration de l'hydratation client",
      "L'amélioration des formulaires",
      "Le travail unique de démarrage serveur avant la gestion des requêtes"
    ],
    "correctIndex": 3,
    "explanation": "init s'exécute une fois à l'initialisation du module serveur, adapté pour réchauffer des caches ou connecter des pools. Contrairement à handle, il n'est pas par requête.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Comment handle produit-il typiquement la réponse ?",
    "options": [
      "En renvoyant await resolve(event, options)",
      "En écrivant directement dans un objet res",
      "En renvoyant void ; SvelteKit rend quand même",
      "Via event.respond()"
    ],
    "correctIndex": 0,
    "explanation": "resolve(event) exécute le rendu/routage et renvoie la Response. Les options peuvent transformer des morceaux ou définir une gestion respondWith personnalisée.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Pourquoi placer le chargement de session dans handle plutôt que dans chaque load ?",
    "options": [
      "Load ne peut pas lire les cookies",
      "C'est plus rapide à écrire",
      "handle s'exécute une fois par requête et remplit locals pour tout le code serveur en aval",
      "Les hooks s'exécutent aussi dans le navigateur"
    ],
    "correctIndex": 2,
    "explanation": "Un seul handle remplit event.locals.user ; loads/actions/endpoints le partagent ensuite sans répéter l'analyse des cookies.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Que permet le pré-rendu d'une page avec export const prerender = true ?",
    "options": [
      "Il désactive le SSR en production",
      "Le HTML de la page est généré au moment du build et servi statiquement",
      "Il met la page en cache 60 secondes",
      "Il n'affecte que le mode dev"
    ],
    "correctIndex": 1,
    "explanation": "Les routes pré-rendues sont rendues pendant le build (exploration depuis les entrées) et stockées comme fichiers statiques. Aucun rendu serveur par visiteur n'est nécessaire.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Qu'est-ce qui permet un site entièrement statique dans SvelteKit ?",
    "options": [
      "ssr = false seul avec adapter-node",
      "prerender = true sans adaptateur",
      "csr = false partout",
      "Le pré-rendu de toutes les routes plus adapter-static"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static n'émet que des fichiers ; chaque route doit être pré-rendable (ou gérée par un fallback SPA). Les endpoints/actions serveur ne peuvent pas être statiques.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Comment SvelteKit découvre-t-il les pages pré-rendables à construire ?",
    "options": [
      "Uniquement les dossiers contenant +page.server.js",
      "En explorant les liens depuis les entrées de prerender (les entrées par défaut incluent /)",
      "Listées manuellement dans svelte.config.js",
      "Chaque route dynamique automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Le pré-rendeur part des entrées, suit les liens et fige les routes atteignables. Les pages à entrées dynamiques ont besoin de entries() pour énumérer les paramètres.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Que fait export const ssr = false pour une route ?",
    "options": [
      "Ignore le rendu serveur ; la page se rend uniquement dans le navigateur (style SPA)",
      "Désactive entièrement JavaScript",
      "Pré-rend au moment du build",
      "Cache la page aux robots"
    ],
    "correctIndex": 0,
    "explanation": "Avec ssr désactivé, le serveur envoie une coquille et le client rend. Utile pour des routes d'application derrière authentification n'ayant jamais besoin de SEO.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Que fait export const csr = false ?",
    "options": [
      "Désactive le rendu serveur",
      "Empêche la navigation côté client globalement",
      "Rend le HTML sur le serveur sans JavaScript d'hydratation client pour cette route",
      "Force le prerendering"
    ],
    "correctIndex": 2,
    "explanation": "csr=false expédie un instantané HTML statique sans interactivité. Bon pour les pages de contenu en lecture seule.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Qu'est-ce que l'hydratation en termes SvelteKit ?",
    "options": [
      "Écrire le HTML sur disque",
      "Récupérer des données API",
      "Enregistrer un service worker",
      "Le JS du navigateur attachant l'interactivité au HTML rendu côté serveur"
    ],
    "correctIndex": 3,
    "explanation": "Après le premier affichage, SvelteKit hydrate les composants afin que boutons et champs fonctionnent, puis gère les navigations de style SPA.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Pourquoi une page peut-elle légitimement échouer au prerendering ?",
    "options": [
      "Son load récupère des données par requête (auth, heure actuelle) impossibles à figer au build",
      "Elle contient un élément <form>",
      "Elle utilise un layout",
      "Elle a un import dynamique"
    ],
    "correctIndex": 0,
    "explanation": "Tout ce qui dépend de la requête ou de l'horloge murale produit une sortie différente à chaque visite. Déplacez ces pages en SSR ou marquez prerender en auto.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Quel est le réglage prerender par défaut lorsqu'il n'est pas spécifié ?",
    "options": [
      "true toujours",
      "false toujours",
      "'auto' — prerender uniquement si la page est statiquement atteignable/éligible",
      "Cela dépend de l'adaptateur"
    ],
    "correctIndex": 2,
    "explanation": "Avec 'auto', les pages statiques connues sont pré-rendues tandis que les dynamiques se rendent à la demande. true explicite force les vérifications d'éligibilité.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Comment une route dynamique [slug] peut-elle être pré-rendue pour des slugs connus ?",
    "options": [
      "Lister les slugs dans svelte.config.js",
      "Exporter entries() renvoyant [{ slug: 'a' }, { slug: 'b' }]",
      "Les ajouter comme chaînes de requête",
      "Définir ssr = false"
    ],
    "correctIndex": 1,
    "explanation": "entries() dans le module serveur de la route énumère les combinaisons de paramètres pour le robot du build. Les slugs inconnus donnent 404 ou sont rendus à la demande selon la configuration.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Dans une SPA avec le fallback adapter-static, qu'est-ce qui sert les liens profonds inconnus ?",
    "options": [
      "Une page 404 serveur générée par requête",
      "Le +error.svelte le plus proche depuis le serveur",
      "Rien ; les liens profonds cassent",
      "La coquille HTML de fallback, puis le routage client prend le relais"
    ],
    "correctIndex": 3,
    "explanation": "Le fallback SPA expédie un seul fichier coquille (par ex. 200.html/index.html) que l'hôte sert pour tous les chemins. Le routeur client résout ensuite la vraie route.",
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
    "question": "Quelle option de page contrôle le comportement de barre oblique finale des URL ?",
    "options": [
      "prerender",
      "trailingSlash ('always' | 'never' | 'ignore')",
      "csr",
      "ssr"
    ],
    "correctIndex": 1,
    "explanation": "trailingSlash normalise les redirections entre /path et /path/. Choisissez une forme canonique pour éviter les problèmes de contenu dupliqué.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Où les options de page telles que ssr et prerender peuvent-elles être exportées ?",
    "options": [
      "Depuis les fichiers +page.js/+layout.js/+page.server.js/+server.js (pas depuis les composants .svelte)",
      "Depuis les balises script de +page.svelte",
      "Uniquement svelte.config.js",
      "Depuis les meta tags de app.html"
    ],
    "correctIndex": 0,
    "explanation": "Les options vivent dans les modules JS de la route afin que l'outillage serveur comme client puisse les lire. Les exporter depuis .svelte n'a aucun effet.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Comment les options de page héritent-elles via les layouts jusqu'aux pages ?",
    "options": [
      "La racine remplace toujours les enfants",
      "Les options n'héritent jamais",
      "L'export le plus proche de la route l'emporte ; les layouts fournissent des valeurs par défaut aux enfants",
      "Les enfants fusionnent les booléens en OU"
    ],
    "correctIndex": 2,
    "explanation": "Les options se propagent en cascade dans l'arbre et la définition la plus proche s'applique. Une page peut réactiver ssr sous un layout qui l'avait désactivé.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Que fait trailingSlash = 'always' pour la route /about ?",
    "options": [
      "Crée une route dossier /about/",
      "Ajoute le slash uniquement en dev",
      "Désactive la route /about",
      "Redirige/normalise vers /about/ et pré-rend ou sert avec le slash"
    ],
    "correctIndex": 3,
    "explanation": "L'option canonise la forme de l'URL. Les hôtes statiques gèrent la forme finale comme un index de dossier lorsqu'elle est pré-rendue.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "deployment"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "prerender peut-il valoir true sur une page dont le load lit des cookies pour la personnalisation ?",
    "options": [
      "Non — le HTML pré-rendu est identique pour tous ; les pages personnalisées ne doivent pas requérir le prerender",
      "Oui, les cookies sont cuits par utilisateur au build",
      "Uniquement avec adapter-node",
      "Oui si ssr vaut aussi true"
    ],
    "correctIndex": 0,
    "explanation": "Les loads dépendants des cookies ne peuvent pas être figés. Ces routes ont besoin du SSR (rendu serveur par requête) ou d'une récupération côté client.",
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
    "question": "Que se passe-t-il si un layout définit ssr = false mais qu'une page enfant définit ssr = true ?",
    "options": [
      "Erreur de build : options contradictoires",
      "Le SSR reste désactivé pour l'enfant",
      "La route enfant est rendue côté serveur ; l'option la plus proche l'emporte",
      "500 à l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "Les options de page se résolvent par route selon la définition la plus proche. Les mélanger est légal et résolu par proximité.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Quelle paire d'options produit une coquille SPA classique pour une application entière ?",
    "options": [
      "prerender = true + csr = false",
      "Layout racine : ssr = false avec fallback adapter-static",
      "trailingSlash = 'always' + entries",
      "ssr = false en dev uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Désactiver le SSR à la racine et expédier une coquille de fallback rend chaque route côté client. Les données doivent alors se charger côté client ou depuis une API externe.",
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
    "question": "Définir csr = false supprime-t-il la navigation côté client pour cette page ?",
    "options": [
      "Non, goto() fonctionne toujours parfaitement",
      "Cela casse tous les liens",
      "Seul enhance casse",
      "Les liens deviennent des navigations pleine page car aucun JS d'hydratation ne s'y exécute"
    ],
    "correctIndex": 3,
    "explanation": "Sans hydratation, il n'y a pas de routeur SPA sur cette page, les ancres font donc des chargements de document normaux. Ce compromis convient aux pages purement informatives.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "navigation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Quel est le risque de prerender = true combiné à un load serveur appelant une API privée avec des secrets ?",
    "options": [
      "Aucun ; les secrets sont automatiquement supprimés",
      "La sortie du build pourrait intégrer des données dérivées de secrets si le load les renvoie à la page",
      "Le build échoue si un fetch a lieu",
      "Prerender interdit les loads serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les pages pré-rendues sont des fichiers statiques publics. Ne renvoyez jamais de secrets depuis des loads alimentant des routes pré-rendues.",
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
    "question": "Comment trailingSlash = 'ignore' se comporte-t-il ?",
    "options": [
      "/path et /path/ servent tous deux sans redirection vers une forme canonique",
      "Redirige toujours vers sans slash",
      "404 pour les URL avec slash",
      "Fonctionne uniquement avec adapter-static"
    ],
    "correctIndex": 0,
    "explanation": "'ignore' laisse l'URL telle que demandée. Beaucoup d'applications choisissent 'never' pour des URL canoniques propres.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Pourquoi SvelteKit fournit-il un fetch personnalisé dans load au lieu du fetch global ?",
    "options": [
      "Il polyfille fetch pour les anciens navigateurs",
      "Il désactive la mise en cache",
      "Il résout les URL relatives sur le serveur, transmet les cookies et déduplique/met en cache de façon appropriée",
      "Il n'est requis que pour JSON"
    ],
    "correctIndex": 2,
    "explanation": "Le fetch enveloppé comprend les routes internes, transmet le contexte de requête et alimente la découverte du prerender. Préférez-le dans load/endpoints.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "En quoi le chargement séquentiel et parallèle diffèrent-ils dans les fonctions load ?",
    "options": [
      "Load parallélise toujours pour vous",
      "Les await séquentiels sont requis pour la correction",
      "Le fetch parallèle est dangereux avec les cookies",
      "Attendre les fetch un par un crée des cascades ; Promise.all ou des promesses non attendues les exécutent concurremment"
    ],
    "correctIndex": 3,
    "explanation": "Les fetch indépendants doivent démarrer ensemble : lancez les promesses d'abord, attendez ensuite (ou diffusez). Les données dépendantes doivent toujours se séquencer.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Quand la récupération de données doit-elle vivre dans un load serveur plutôt que dans onMount ?",
    "options": [
      "Load serveur pour les données initiales/SEO livrées avec le HTML ; onMount uniquement pour les données navigateur seul ou très dynamiques",
      "Toujours onMount pour garder load pur",
      "Un load serveur ne peut pas récupérer de données",
      "Les données onMount sont mises en cache automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "Récupérer dans load offre SSR, streaming et préchargement. Un fetch dans onMount cause un flash vide et saute les bénéfices du préchargement des liens.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Qu'est-ce que l'invalidation d'une dépendance spécifique évite par rapport à invalidateAll() ?",
    "options": [
      "Toute re-récupération",
      "Entièrement les allers-retours serveur",
      "Les re-récupérations inutiles de loads sans rapport après une mutation",
      "La gestion des cookies"
    ],
    "correctIndex": 2,
    "explanation": "depends()/invalidate(key) rafraîchit chirurgicalement les données affectées. invalidateAll recharge tout, ce qui est plus simple mais gaspille.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Comment le préchargement des liens accélère-t-il la navigation perçue dans SvelteKit ?",
    "options": [
      "Il précharge tout le site",
      "Le survol/tap/la proximité dans le viewport déclenchent load+fetch avant le clic",
      "Il met le HTML en cache dans localStorage",
      "Il désactive l'hydratation"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit précharge les routes liées (par défaut au survol) afin que les clics paraissent instantanés. Contrôlez-le avec les attributs data-sveltekit-preload.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Quelle est une cause fréquente d'appels API en double depuis des layouts/pages sœurs ?",
    "options": [
      "SvelteKit déduplique toujours globalement",
      "fetch est mémoïsé par URL automatiquement",
      "Les loads de layout s'exécutent une fois par session",
      "Chaque niveau récupère la même ressource indépendamment au lieu de la partager via parent() ou locals"
    ],
    "correctIndex": 3,
    "explanation": "Partagez via les données parent ou chargez une fois dans un layout. Le cache fetch serveur aide dans une requête, mais concevez pour le partage.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Comment un composant client doit-il re-récupérer après une mutation si les données vivent dans un load de page ?",
    "options": [
      "Muter le DOM manuellement",
      "Appeler invalidate (ou invalidateAll) depuis $app/navigation après le succès de la mutation",
      "Appeler load() directement comme fonction",
      "Attendre uniquement le prochain rechargement complet"
    ],
    "correctIndex": 1,
    "explanation": "L'invalidation marque les données de load comme périmées et réexécute les loads affectés. C'est le rafraîchissement idiomatique après mutation.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Que deviennent les données de load lors d'une navigation client entre deux pages partageant un load de layout ?",
    "options": [
      "Le résultat du load de layout est réutilisé si ses dépendances/paramètres sont inchangés",
      "Chaque load se réexécute à chaque navigation sans exception",
      "Les données de layout sont écartées",
      "Seuls les loads de page se réexécutent"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit réutilise les résultats de load en cache lorsque rien de ce dont ils dépendent n'a changé. Les changements de paramètres ou invalidations déclenchent des réexécutions.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "layouts-and-pages"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Pourquoi passer un AbortSignal à fetch dans load lorsque c'est pris en charge ?",
    "options": [
      "Il chiffre la requête",
      "Il réessaie les appels échoués",
      "La navigation ultérieure annule les requêtes obsolètes, libérant le travail serveur",
      "Il force la sémantique POST"
    ],
    "correctIndex": 2,
    "explanation": "Load reçoit un signal lié à la durée de vie de la navigation dans SvelteKit moderne. L'injecter dans fetch évite le travail gaspillé sur les navigations remplacées.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quel motif renvoie des données d'un endpoint à un load serveur sans saut HTTP ?",
    "options": [
      "Lire les locals définis par l'endpoint",
      "Appeler l'endpoint via window.fetch sur le serveur",
      "Copier-coller le code du handler",
      "Importer directement la fonction serveur partagée, ou utiliser le fetch interne vers la route d'endpoint"
    ],
    "correctIndex": 3,
    "explanation": "Le code serveur peut importer directement les helpers $lib/server. Le fetch interne vers vos propres endpoints fonctionne mais ajoute un aller-retour via le routage.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "data-fetching",
      "api-endpoints"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "De quoi un adaptateur SvelteKit est-il responsable ?",
    "options": [
      "Transformer la sortie du build (.svelte-kit/output) en serveur déployable ou site statique",
      "Écrire des fichiers +page.svelte",
      "Récupérer des données API",
      "Linting des composants"
    ],
    "correctIndex": 0,
    "explanation": "Les adaptateurs (Node, Vercel, statique, Cloudflare...) empaquettent les artefacts du build pour une plateforme cible. Sans adaptateur, le build avertit qu'aucune sortie de production n'est configurée.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quel adaptateur produit un serveur Node.js autonome ?",
    "options": [
      "adapter-static",
      "adapter-auto partout",
      "adapter-node (sortie dans ./build, lancé avec node build)",
      "adapter-cloudflare uniquement pour Node"
    ],
    "correctIndex": 2,
    "explanation": "adapter-node émet un serveur Node exécutable respectant les variables PORT/HOST. C'est le choix par défaut pour les déploiements en conteneur/VM.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Quel adaptateur émet des fichiers statiques simples pour tout hébergeur statique ?",
    "options": [
      "adapter-node",
      "adapter-static",
      "adapter-vercel",
      "adapter-cloudflare"
    ],
    "correctIndex": 1,
    "explanation": "La sortie statique n'est que des assets HTML/JS/CSS. Toutes les routes doivent être pré-rendables ou couvertes par un fallback SPA.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Que fait adapter-auto ?",
    "options": [
      "Pré-rend automatiquement chaque page",
      "Génère la documentation API",
      "Installe les dépendances npm",
      "Détecte l'environnement de déploiement (Vercel, Netlify, etc.) et applique l'adaptateur correspondant"
    ],
    "correctIndex": 3,
    "explanation": "adapter-auto inspecte les variables d'environnement de la plateforme au moment du build. Pour des déploiements prévisibles, épinglez plutôt un adaptateur concret.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Où l'adaptateur est-il configuré ?",
    "options": [
      "Dans les scripts de package.json",
      "Dans svelte.config.js sous kit.adapter",
      "Dans src/hooks.server.js",
      "Dans .env"
    ],
    "correctIndex": 1,
    "explanation": "svelte.config.js sélectionne l'adaptateur et ses options (par ex. fallback/pages statiques). Changer de plateforme signifie habituellement modifier ce seul champ.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "sveltekit-config"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Qu'exige adapter-static concernant les actions et les endpoints serveur ?",
    "options": [
      "Ils ne peuvent pas fonctionner dans un build purement statique ; pré-rendez ou déplacez la logique vers une API externe",
      "Ils s'exécutent via le fallback automatiquement",
      "L'adaptateur statique émule POST",
      "Les actions deviennent des fonctions client"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers statiques n'ont aucun serveur pour exécuter les actions. Les formulaires doivent poster vers un service externe/endpoint AJAX à la place.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "form-actions"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Quels fichiers un build de production typique produit-il avant l'adaptation ?",
    "options": [
      "Un seul index.html uniquement",
      "Un zip dist pour GitHub Pages directement",
      ".svelte-kit/output avec les bundles serveur et client",
      "Un instantané node_modules"
    ],
    "correctIndex": 2,
    "explanation": "La sortie intermédiaire contient l'entrée serveur et les assets client. L'adaptateur la formate ensuite pour le runtime cible.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Pourquoi la sortie adapter-node peut-elle avoir besoin de PORT défini dans un conteneur ?",
    "options": [
      "PORT active le prerendering",
      "Sans PORT, il utilise toujours 8080",
      "HOST est ignoré lorsque PORT est défini",
      "Pour que le serveur autonome se lie au port attendu par la plateforme (3000 par défaut)"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node lit PORT/HOST/ORIGIN depuis l'environnement. Les plateformes les injectent ; en local, ils ont des valeurs par défaut sensées.",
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
    "question": "Quelle est la valeur ajoutée d'adapter-cloudflare/vercel/netlify au-delà d'adapter-node ?",
    "options": [
      "Fonctions spécifiques à la plateforme, runtime edge et conventions de routage/de système de fichiers",
      "Requis pour TypeScript",
      "Ils pré-rendent automatiquement",
      "Ils remplacent le build vite"
    ],
    "correctIndex": 0,
    "explanation": "Les adaptateurs de plateforme ciblent les runtimes serverless/edge avec leurs propres contraintes (par ex. aucun processus Node durable). Choisissez selon la cible.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Quel avertissement apparaît lors d'un build sans adaptateur configuré ?",
    "options": [
      "Une erreur de build toujours",
      "Un fallback automatique adapter-static",
      "SvelteKit avertit qu'il n'a pas pu détecter d'environnement de production / aucun adaptateur appliqué",
      "La configuration de déploiement Pages"
    ],
    "correctIndex": 2,
    "explanation": "adapter-auto sans plateforme détectée laisse la sortie non adaptée. Une configuration explicite supprime l'ambiguïté en CI.",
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
    "question": "Code : export async function handle({ event, resolve }) { event.locals.user = await getUser(event.cookies); return resolve(event); } dans hooks.server.js. Un load serveur de page lit ensuite...",
    "options": [
      "document.cookie",
      "event.locals.user défini par le hook",
      "params.user",
      "La prop form"
    ],
    "correctIndex": 1,
    "explanation": "handle s'exécute avant le routage et les loads, donc locals est rempli pour chaque gestionnaire serveur. C'est la plomberie d'authentification standard.",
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
    "question": "Snippet : export const handle = sequence(requireAuth, attachTheme); L'ordre du flux de requête est...",
    "options": [
      "Les deux s'exécutent en parallèle",
      "attachTheme est toujours le plus externe",
      "L'ordre de sequence est alphabétique",
      "requireAuth s'exécute en premier et doit appeler resolve pour atteindre attachTheme/le rendu"
    ],
    "correctIndex": 3,
    "explanation": "sequence compose de l'extérieur vers l'intérieur dans l'ordre des arguments. Chaque hook attend resolve(event) pour invoquer le suivant.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Code : if (event.url.pathname.startsWith('/admin') && !locals.user) return new Response('Login', { status: 302, headers: { location: '/login' } }); Pour un visiteur anonyme sur /admin, cela...",
    "options": [
      "Rend l'administration puis la masque",
      "Court-circuite avant tout load ou rendu de route",
      "Lance une page d'erreur error(302)",
      "Met la requête en file d'attente"
    ],
    "correctIndex": 1,
    "explanation": "Retourner une Response depuis handle contourne entièrement le routage. Un contrôle central comme celui-ci protège des sous-arborescences entières à moindre coût.",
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
    "question": "Code handleError : export function handleError({ error, event }) { report(error); return { message: 'Oops', code: event.route?.id }; } Une erreur inattendue dans un load apparaît aux utilisateurs sous la forme...",
    "options": [
      "Une page d'erreur affichant message/code au lieu de données internes brutes",
      "La pile d'appels brute en production",
      "Rien ; l'erreur est avalée silencieusement",
      "Une page blanche"
    ],
    "correctIndex": 0,
    "explanation": "handleError définit ce que +error.svelte affiche et garde les informations internes privées en production. Toujours journaliser/signaler avant de retourner.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Snippet dans hooks.server.js : export async function handleFetch({ request, fetch }) { request.headers.set('x-internal', KEY); return fetch(request); } Effet ?",
    "options": [
      "Ajoute automatiquement l'en-tête aux fetchs du navigateur",
      "Bloque tous les fetchs externes",
      "Les fetchs internes des loads portent l'en-tête vers votre API",
      "Définit un cookie"
    ],
    "correctIndex": 2,
    "explanation": "handleFetch intercepte les appels fetch côté SSR. Utilisez-le pour des en-têtes d'authentification service à service, jamais pour fuiter des clés vers le navigateur.",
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
    "question": "Code : export function reroute({ url }) { if (url.pathname === '/old') return '/new'; } Visiter /old rend...",
    "options": [
      "Une redirection 301 vers /new",
      "Un 404 car /old n'a pas de dossier",
      "La page /old inchangée",
      "La route /new avec l'URL d'origine dans la barre d'adresse"
    ],
    "correctIndex": 3,
    "explanation": "reroute modifie la résolution sans rediriger. La barre d'URL conserve /old pendant que la page/le load de /new s'exécutent.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "hooks.client.js : export function handleError({ error }) { capture(error); } Une erreur d'hydratation dans le navigateur sera...",
    "options": [
      "Signalée à votre journaliseur, puis le flux d'interface d'erreur par défaut continue",
      "Planter ce seul composant silencieusement",
      "Envoyée à hooks.server.js",
      "Empêcher toutes les navigations futures"
    ],
    "correctIndex": 0,
    "explanation": "Le handleError client reflète le hook serveur pour les échecs du navigateur. Combinez les deux pour une couverture complète.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Code : export async function init() { await warmCache(); } dans hooks.server.js s'exécute...",
    "options": [
      "À chaque requête comme handle",
      "Dans le navigateur au chargement",
      "Une fois au démarrage du serveur, avant que la première requête soit traitée",
      "Uniquement pendant le prérendu du build"
    ],
    "correctIndex": 2,
    "explanation": "init est le hook de démarrage unique. Gardez le travail par requête dans handle à la place.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Un hook handle fait : const res = await resolve(event); res.headers.set('x-frame-options','DENY'); return res; Chaque réponse de page gagne...",
    "options": [
      "Le refus d'encadrement uniquement en dev",
      "L'en-tête DENY, car handle enveloppe toutes les réponses",
      "L'en-tête uniquement sur les pages d'erreur",
      "Rien ; les en-têtes sont immuables"
    ],
    "correctIndex": 1,
    "explanation": "Le post-traitement de la Response résolue ajoute des en-têtes transversaux à tout le site. C'est le hook canonique des en-têtes de sécurité.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Bug de séquence : hookA n'appelle jamais resolve(event) et retourne undefined. Les requêtes...",
    "options": [
      "Ignorent hookA et rendent normalement",
      "Rendent sans hooks",
      "Réessaient automatiquement",
      "Bloquent/échouent car la chaîne n'atteint jamais le rendu"
    ],
    "correctIndex": 3,
    "explanation": "Chaque hook doit retourner resolve(event) (ou sa propre Response). L'oublier casse chaque requête.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Racine +layout.js : export const prerender = true; Le load d'une page enfant récupère des données propres à la session. Comportement au build ?",
    "options": [
      "Les cookies personnalisent le HTML statique par visiteur",
      "Le prérendu échoue ou avertit car la page ne peut pas être statique — rendez-la dynamique ou supprimez la personnalisation",
      "Il se prérend correctement avec un utilisateur fictif",
      "adapter-static injecte les sessions"
    ],
    "correctIndex": 1,
    "explanation": "Le HTML prérendu est un seul fichier pour tout le monde. Les routes personnalisées doivent y renoncer (prerender false/auto) et se rendre par requête.",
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
    "question": "Code : export const ssr = false; dans le +layout.js racine. Une première visite sur / avec JavaScript désactivé affiche...",
    "options": [
      "Essentiellement rien d'interactif — une coquille vide jusqu'à l'exécution de JS",
      "L'article complet rendu côté serveur",
      "Le +error.svelte le plus proche",
      "Un instantané prérendu"
    ],
    "correctIndex": 0,
    "explanation": "ssr=false livre une coquille JS ; sans JS, il n'y a aucun contenu. Réservez-le aux surfaces d'application authentifiées.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Page avec csr=false et ssr=true (valeurs par défaut) servie à un robot d'exploration : le robot reçoit...",
    "options": [
      "Uniquement un bundle JS",
      "Une redirection 308 vers le mode SPA",
      "Un HTML entièrement rendu (bon pour le SEO) mais les clics font des navigations classiques",
      "Une page d'erreur"
    ],
    "correctIndex": 2,
    "explanation": "Le HTML serveur est complet ; il n'y a simplement pas d'hydratation. Idéal pour le contenu en lecture seule ou les pages marketing.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Le journal de prérendu montre l'exploration de /blog, /blog/a, /blog/b puis s'arrête. /blog/c, lié uniquement depuis du JS client après montage — il est...",
    "options": [
      "Prérendu quand même via la valeur par défaut d'entries",
      "Servi depuis le cache de l'adaptateur",
      "Lié automatiquement depuis le sitemap",
      "Non découvert : le robot suit les liens rendus au build, pas le contenu client après hydratation"
    ],
    "correctIndex": 3,
    "explanation": "La découverte est pilotée par les liens sur le HTML prérendu. Ajoutez entries() ou des liens rendus côté serveur pour les routes connues uniquement dynamiquement.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Snippet : export function entries() { return [{ slug: 'hello' }, { slug: 'world' }]; } dans /blog/[slug]/+page.server.js avec prerender=true. Le build émet...",
    "options": [
      "Des pages statiques pour /blog/hello et /blog/world",
      "Une page par dossier sur le disque",
      "Rien avant la première requête",
      "Des entrées uniquement en dev"
    ],
    "correctIndex": 0,
    "explanation": "entries() énumère les paramètres dynamiques pour le prérendu. Chaque combinaison devient un fichier HTML construit.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Une route exporte prerender=true mais son load lance error(404) pour le slug 'gone' listé dans entries(). Au build...",
    "options": [
      "Il ignore silencieusement gone",
      "Il génère un HTML 404 personnalisé pour elle",
      "Il échoue/avertit pendant le prérendu car l'entrée est impossible à générer",
      "Il exécute la page d'erreur uniquement à l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "entries() ne doit lister que des pages générables. Traitez l'échec comme un bogue de données à corriger avant le déploiement.",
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
    "question": "Le layout racine définit trailingSlash='always' ; /about prérendu produit une structure de fichiers comme...",
    "options": [
      "about.html servi à /about",
      "about/index.html (dossier avec index), servi à /about/",
      "about.json",
      "Un seul index.html pour toutes les routes"
    ],
    "correctIndex": 1,
    "explanation": "La sortie statique avec slash final correspond à des fichiers dossier/index, que les hébergeurs statiques résolvent naturellement.",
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
    "question": "Code : export const prerender = 'auto'; sur une page sans dépendances serveur liée depuis l'accueil. Résultat par défaut ?",
    "options": [
      "Jamais prérendue",
      "Prérendue uniquement en production avec adapter-node",
      "Requiert toujours entries()",
      "Prérendue au build dans le cadre de l'exploration"
    ],
    "correctIndex": 3,
    "explanation": "'auto' prérend les pages connues statiquement et laisse les dynamiques au SSR. Le true explicite est plus strict et échoue si la page est inéligible.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Configuration SPA : ssr=false à la racine, fallback adapter-static='200.html'. Un lien profond /settings/42 sur un hébergeur statique sert...",
    "options": [
      "La page d'erreur 404.html",
      "D'abord la coquille 200.html, puis le routeur client rend settings/42",
      "Le HTML settings rendu côté serveur",
      "Une réponse vide"
    ],
    "correctIndex": 1,
    "explanation": "L'hébergement avec fallback est le contrat SPA : l'hébergeur sert la coquille pour les chemins inconnus. Le routage client résout le reste.",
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
    "question": "Une page est prérendue ; ensuite son load ajoute un message de bienvenue basé sur la date avec new Date(). Les rebuilds changent la sortie parce que...",
    "options": [
      "Le prérendu fige la Date au moment du build — les messages deviennent obsolètes jusqu'au prochain build",
      "Date se rafraîchit de toute façon par visiteur",
      "Le prérendeur rejette l'usage de Date",
      "adapter-node le réécrit à l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "Tout ce qui varie avec le temps se fige au build. Gardez horloges/jetons hors des loads prérendus ou acceptez l'obsolescence.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Le layout exporte ssr=false ; un +page.js enfant exporte ssr=true. Visiter l'enfant donne...",
    "options": [
      "Une erreur due au conflit",
      "Une coquille uniquement cliente",
      "Un HTML rendu côté serveur avec hydratation (l'option la plus proche gagne)",
      "Un fichier prérendu"
    ],
    "correctIndex": 2,
    "explanation": "Les options se résolvent par proximité avec la route. L'export propre de la page l'emporte sur la valeur par défaut du layout.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Vérification de snippet : la route a export const trailingSlash = 'never'; l'utilisateur visite /docs/. Résultat ?",
    "options": [
      "404",
      "Les deux URL servent des pages distinctes",
      "Le slash final est conservé dans les balises canoniques",
      "Redirection/normalisation vers /docs (URL canonique sans slash)"
    ],
    "correctIndex": 3,
    "explanation": "'never' impose des URL sans slash avec redirections. Alignez les liens canoniques en conséquence.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Option exportée depuis le script de +page.svelte au lieu de +page.js : export const prerender = true; Effet ?",
    "options": [
      "Ignorée — l'option n'a aucun effet et la page n'est pas forcée à être prérendue par elle",
      "Fonctionne quand même ; Svelte lit n'importe quel export",
      "Avertissement de build uniquement en dev",
      "Prérendue mais sans load"
    ],
    "correctIndex": 0,
    "explanation": "Les options de page doivent vivre dans des modules JS, pas dans les composants. C'est un bogue silencieux sans effet à surveiller en revue.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Racine : prerender=true. Une page admin a besoin de données par utilisateur : elle exporte prerender=false. Résultat ?",
    "options": [
      "Tout le site devient dynamique",
      "Le build échoue sur l'exception",
      "La page admin se rend à la demande via SSR ; les voisines restent statiques",
      "L'admin hérite de toute façon de true"
    ],
    "correctIndex": 2,
    "explanation": "La règle de l'option la plus proche permet à des zones marketing statiques et à des zones d'application dynamiques de coexister dans un même build.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "csr=false sur un layout, mais un composant de page enfant utilise onMount pour récupérer des données. Cet enfant...",
    "options": [
      "onMount s'exécute côté serveur",
      "onMount ne s'exécute jamais sans JS d'hydratation — les données doivent venir de load à la place",
      "csr=false est remplacé par onMount",
      "Le fetch passe automatiquement dans load"
    ],
    "correctIndex": 1,
    "explanation": "Sans JS côté client, aucun effet de cycle de vie navigateur ne se produit. Récupérez les données dans load et rendez-les côté serveur.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "data-fetching"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Code : export const ssr = false; export const prerender = true; ensemble sur une page. Signification ?",
    "options": [
      "Des drapeaux contradictoires ; le build casse",
      "Une page interactive entièrement statique",
      "Le serveur rend à chaque fois",
      "Un HTML coquille prérendu généré au build ; le contenu se rend côté client après le chargement de JS"
    ],
    "correctIndex": 3,
    "explanation": "Cette combinaison est le modèle de page SPA : livraison d'une coquille statique plus rendu client. Bien pour les routes d'application, mauvais pour le contenu SEO.",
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
    "question": "trailingSlash='ignore' plus adapter-static sans fallback : /about et /about/ tous deux...",
    "options": [
      "Fonctionnent toujours à l'identique",
      "Se servent de façon incohérente selon la résolution de fichiers de l'hébergeur — fixez plutôt une politique canonique explicite",
      "L'hébergeur normalise automatiquement partout",
      "SvelteKit redirige l'une des formes"
    ],
    "correctIndex": 1,
    "explanation": "'ignore' délègue la canonisation à l'hébergeur. Des valeurs explicites 'always'/'never' donnent un comportement déterministe selon les hébergeurs.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "deployment"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Un endpoint +server.js exporte prerender=true et lit request.headers pour une variante de langue. Comportement au build/à l'exécution ?",
    "options": [
      "Le prérendu ignore les en-têtes par requête ; une seule réponse figée est servie à tous",
      "Les variantes basées sur les en-têtes sont prérendues séparément",
      "Le build échoue si des en-têtes sont lus",
      "L'exécution varie toujours selon l'en-tête"
    ],
    "correctIndex": 0,
    "explanation": "Les endpoints statiques ne peuvent pas varier selon la requête. Déplacez la logique dépendante des en-têtes vers des endpoints SSR.",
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
    "question": "Test d'héritage d'option : layout racine prerender='auto', layout de section prerender=false, page silencieuse. Comportement de la page ?",
    "options": [
      "Prérendue via le auto de la racine",
      "Erreur de build",
      "Rendue à la demande (le false du layout de section est le plus proche)",
      "Hérite de la valeur par défaut true au niveau page"
    ],
    "correctIndex": 2,
    "explanation": "L'export de l'ancêtre le plus proche gagne. Le silence délègue au layout le plus proche qui se prononce.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Snippet : export const trailingSlash = 'always'; dans +layout.js. Un lien prérendu href='/about' dans le markup sera...",
    "options": [
      "Conservé sans slash et répondra 200 avec un canonique différent",
      "Cassera l'exploration du prérendu",
      "Deviendra /about/index.html dans la barre d'URL",
      "Normalisé/redirigé vers /about/ lors de sa résolution"
    ],
    "correctIndex": 3,
    "explanation": "Les options se propagent en cascade : le réglage du layout s'applique aux enfants. Gardez les liens internes cohérents avec la forme canonique.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Code : export async function load({ fetch }) { const [a, b] = await Promise.all([fetch('/api/a'), fetch('/api/b')]); } Les appels s'exécutent...",
    "options": [
      "En parallèle — les deux démarrent avant que l'un ou l'autre se termine",
      "En séquentiel a puis b",
      "Seul a ; b est dédupliqué",
      "Dans le navigateur uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all démarre les deux fetchs immédiatement. Des awaits séquentiels créeraient une cascade de latence totale.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Bug de snippet : const user = await fetch('/api/me').then(r=>r.json()); const posts = await fetch('/api/posts'); Indépendants mais lents parce que...",
    "options": [
      "fetch est synchrone",
      "SvelteKit force des cascades",
      "Les awaits sérialisent : posts ne démarre qu'après la résolution de me",
      "Les cookies bloquent le parallélisme"
    ],
    "correctIndex": 2,
    "explanation": "Démarrez d'abord les promesses indépendantes, puis attendez. Réservez les awaits séquentiels aux vraies dépendances.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Le load retourne { promised: fetch('/api/slow').then(r=>r.json()) } sans await ; la page affiche la coquille instantanément, puis les données à leur résolution. C'est...",
    "options": [
      "Un load cassé",
      "Du streaming de données depuis load",
      "Du prérendu",
      "Une récupération uniquement côté client"
    ],
    "correctIndex": 1,
    "explanation": "Suspendre via une promesse retournée permet à SvelteKit de streamer le reste de la page. Enveloppez le consommateur dans une interface d'attente appropriée.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Après le succès d'une action POST, vous appelez goto('/items') sans invalidate. Le load des items...",
    "options": [
      "Récupère toujours des données fraîches à goto",
      "Échoue car le POST a muté le load",
      "Utilise automatiquement le résultat de l'action",
      "Peut afficher des données en cache obsolètes si ses dépendances n'ont pas été invalidées"
    ],
    "correctIndex": 3,
    "explanation": "La navigation seule n'invalide pas. Les actions déclenchent typiquement une réexécution via le cycle redirection+load ou des appels explicites invalidate.",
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
    "question": "Composant : onMount(async () => { data = await (await fetch('/api/x')).json(); }); plus un load +page.js retournant la même chose. Résultat ?",
    "options": [
      "Les données du load sont ignorées au profit de onMount",
      "Double fetch et un flash d'UI vide — préférez load et lisez la prop data",
      "SvelteKit déduplique automatiquement onMount",
      "Erreur : impossible de fetch aux deux endroits"
    ],
    "correctIndex": 1,
    "explanation": "Charger dans load livre les données dès le premier affichage et permet le préchargement. Re-récupérer dans onMount est ici une surcharge redondante.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Code dans un load serveur : await fetch('https://internal-api/private', { headers: { authorization: `Bearer ${KEY}` } }); KEY vient de...",
    "options": [
      "$env/dynamic/private ou static/private — jamais une variable PUBLIC_",
      "Une variable d'environnement préfixée PUBLIC_",
      "document.cookie",
      "Codée en dur dans +page.js"
    ],
    "correctIndex": 0,
    "explanation": "Les secrets doivent venir de l'environnement privé du serveur. Les variables PUBLIC_ sont intégrées aux bundles clients par conception.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "data-fetching",
      "environment-variables"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Le préchargement au survol déclenche le load de /reports ; l'utilisateur clique plutôt un autre lien. Le travail de préchargement...",
    "options": [
      "Force une navigation vers /reports",
      "Pollue l'historique avec /reports",
      "Est jeté ; aucune navigation vers /reports ne se produit",
      "Exécute l'action de la page"
    ],
    "correctIndex": 2,
    "explanation": "Le préchargement réchauffe le cache de façon spéculative. Cliquer ailleurs navigue simplement là-bas ; les données réchauffées peuvent encore être réutilisées plus tard si elles sont fraîches.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Snippet : depends('cart'); export async function load(...) {...} puis invalidate('cart') depuis un composant. Les loads du panier...",
    "options": [
      "Rechargent tout le document",
      "Effacent les cookies",
      "Ne s'exécutent qu'au prochain rechargement complet",
      "Se réexécutent et rafraîchissent l'UI avec les nouveaux totaux"
    ],
    "correctIndex": 3,
    "explanation": "L'invalidation ciblée est le mécanisme de rafraîchissement après mutation. L'UI se met à jour sur place par défaut.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Deux layouts récupèrent chacun /api/me dans leurs loads pour la même requête. Amélioration ?",
    "options": [
      "Récupérer une fois dans le load serveur du layout racine ; les enfants utilisent parent() ou les données fusionnées",
      "Désactiver un layout",
      "Mettre en cache dans localStorage",
      "Déplacer le fetch dans onMount"
    ],
    "correctIndex": 0,
    "explanation": "Source unique de la session/de l'utilisateur à la racine, puis héritage. Cela garantit aussi la cohérence dans tout l'arbre.",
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
    "question": "fetch dans un load universel vers '/api/secret' (endpoint serveur exigeant un cookie). Lors d'une navigation cliente, il envoie...",
    "options": [
      "Jamais aucun cookie depuis un load universel",
      "Uniquement les cookies définis par le JS document.cookie",
      "Automatiquement les cookies same-origin via la gestion des credentials du wrapper fetch du load",
      "L'en-tête Authorization depuis locals"
    ],
    "correctIndex": 2,
    "explanation": "Le fetch de SvelteKit transfère les cookies pour les requêtes same-origin dans les deux environnements. Sur le serveur, il utilise les cookies de la requête entrante.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "svelte.config.js : kit: { adapter: adapterNode() }. npm run build puis node build produisent...",
    "options": [
      "Uniquement du HTML statique",
      "Un serveur Node autonome dans ./build écoutant sur PORT",
      "Une fonction serverless Vercel",
      "Rien avant le déploiement"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node package le bundle serveur plus un point d'entrée exécutable. Exécutez-le partout où Node tourne.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "La CI définit PORT=8080 ; node build démarre. Le serveur se lie à...",
    "options": [
      "3000 quoi qu'il arrive",
      "8081 en repli",
      "Un port éphémère aléatoire",
      "8080 (depuis l'environnement PORT), HOST par défaut selon adapter-node"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node respecte les variables d'environnement PORT/HOST à l'exécution. Les plateformes injectent PORT ; les conteneurs doivent le mapper.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "La configuration utilise adapter-static sans fallback, mais une route a une action POST. Au build...",
    "options": [
      "Il déploie l'action en JS statique",
      "Il échoue/avertit : la route ne peut pas être générée statiquement et exige prérendu/fallback/gestion externe",
      "Il convertit automatiquement l'action en fetch client",
      "Il ignore silencieusement l'action"
    ],
    "correctIndex": 1,
    "explanation": "L'hébergement statique n'a pas de serveur pour les actions. Concevez les formulaires contre une API externe ou choisissez un adaptateur serveur.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "form-actions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "adapter-auto n'a choisi aucune plateforme dans GitHub Actions (node simple). Correction pour des déploiements reproductibles ?",
    "options": [
      "Configurer explicitement adapter-node (ou l'adaptateur de la plateforme cible) dans svelte.config.js",
      "Définir prerender=true globalement",
      "Ajouter adapter-auto deux fois",
      "Changer le port du serveur dev"
    ],
    "correctIndex": 0,
    "explanation": "La détection automatique exige des signaux de plateforme. Épingler l'adaptateur supprime le comportement dépendant de l'environnement.",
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
    "question": "Snippet : adapter: adapter({ pages: 'build', assets: 'build', fallback: '200.html' }) pour adapter-static. Le fallback...",
    "options": [
      "Est une page d'erreur 404",
      "Redirige tout vers /",
      "Est servi pour les routes non appariées afin que le routeur SPA puisse résoudre côté client",
      "N'est utilisé qu'en dev"
    ],
    "correctIndex": 2,
    "explanation": "Les fichiers fallback sont le contrat SPA de l'hébergeur statique. Sans lui, les liens profonds donnent un 404 au rafraîchissement.",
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
    "question": "Un build avec l'adaptateur Vercel réussit en local mais l'aperçu local avec node build échoue sur un chemin. Cause ?",
    "options": [
      "L'adaptateur Vercel n'exige que PORT=3000",
      "Fallback statique manquant",
      "Mauvaise configuration TypeScript",
      "Les adaptateurs de plateforme émettent des bundles de plateforme, pas une entrée build/ Node générique — prévisualisez via les outils de la plateforme ou utilisez adapter-node pour un serveur local"
    ],
    "correctIndex": 3,
    "explanation": "Adaptez l'adaptateur à la façon dont vous l'exécutez. adapter-node est l'option portable de production locale.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "svelte.config.js sans kit.adapter du tout. La sortie de npm run build est-elle utile pour un déploiement production ?",
    "options": [
      "Non — aucune sortie portable serveur/statique ; SvelteKit avertit qu'aucun adaptateur n'a été appliqué",
      "adapter-static par défaut",
      "adapter-node par défaut",
      "Un dist prêt pour GitHub Pages"
    ],
    "correctIndex": 0,
    "explanation": "Configurez toujours un adaptateur explicitement. L'avertissement existe précisément pour détecter ce cas.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "adapters",
      "sveltekit-config"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Préoccupation de coût en jetons : une app adapter-cloudflare déployée sur Pages exige quel changement de modèle d'exécution ?",
    "options": [
      "Renommer simplement le dossier build",
      "Activer le prérendu globalement",
      "Le code doit s'exécuter dans Workers (gestionnaires style fetch, liaisons de plateforme via event.platform), pas dans des API Node durables",
      "L'accès au système de fichiers Node est entièrement émulé"
    ],
    "correctIndex": 2,
    "explanation": "Les adaptateurs edge/worker contraignent les API disponibles. Utilisez les liaisons de plateforme (KV, D1) au lieu de modules uniquement Node.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Après passage d'adapter-node à adapter-static, un endpoint /api/db utilisant un pilote SQL...",
    "options": [
      "Est packagé en JSON statique",
      "Cesse de fonctionner à l'exécution — aucun serveur ne l'exécute ; déplacez les données derrière une API externe",
      "S'exécute dans le navigateur via WASM automatiquement",
      "Fonctionne toujours via le fallback"
    ],
    "correctIndex": 1,
    "explanation": "La sortie statique ne contient que des fichiers. Les endpoints serveur doivent être hébergés ailleurs et appelés via le réseau.",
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
    "question": "Journaux de build : 'No adapter specified' alors que l'aperçu fonctionne. Risque en production...",
    "options": [
      "Aucun ; l'aperçu égale la production",
      "Seulement des démarrages à froid plus lents",
      "Des sourcemaps manquantes",
      "L'aperçu simule les besoins de production ; sans adaptateur, il n'y a aucun ensemble déployable serveur/statique"
    ],
    "correctIndex": 3,
    "explanation": "vite preview sert la sortie intermédiaire différemment des vrais adaptateurs. Vérifiez toujours avec la sortie de l'adaptateur réel.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Quel module d'environnement sert aux secrets serveur au moment du build ?",
    "options": [
      "$env/dynamic/public",
      "$env/static/private",
      "$env/static/public",
      "process.env dans le code client"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs privées statiques sont intégrées au build et importables uniquement dans le code serveur. Les privées dynamiques lisent process.env à l'exécution à la place.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quel préfixe rend une variable d'environnement disponible dans le code navigateur dans SvelteKit ?",
    "options": [
      "PRIVATE_",
      "VITE_ pour tout l'environnement SvelteKit",
      "NEXT_PUBLIC_",
      "PUBLIC_ par défaut (configurable via env.publicPrefix)"
    ],
    "correctIndex": 3,
    "explanation": "Les variables préfixées PUBLIC_ sont exposées au bundle client. Tout le reste reste côté serveur uniquement — une séparation de sécurité délibérée.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "En quoi les valeurs $env/dynamic/private diffèrent-elles des valeurs statiques ?",
    "options": [
      "Intégrées au moment du build comme les statiques",
      "Lues depuis process.env à l'exécution, donc un seul build peut servir plusieurs environnements",
      "Noms en minuscules uniquement",
      "Accessibles côté client"
    ],
    "correctIndex": 1,
    "explanation": "Le privé dynamique reflète l'environnement de déploiement réel sans rebuild. Les valeurs statiques sont figées pendant le build.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Quels fichiers .env SvelteKit charge-t-il, dans la priorité typique ?",
    "options": [
      ".env.production/.env.development plus .env.local et .env (les remplacements locaux gagnent)",
      "Uniquement .env commité dans git",
      "Uniquement l'environnement OS, jamais de fichiers",
      "Les champs de package.json"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers spécifiques au mode et .local se superposent au .env de base. Commitez des exemples, ignorez les vrais secrets par gitignore.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Pourquoi les clés secrètes d'API ne doivent-elles jamais utiliser le préfixe PUBLIC_ ?",
    "options": [
      "Elles sont plus lentes",
      "Elles expirent toutes les heures",
      "Les variables PUBLIC_ sont intégrées au JS client lisible par chaque visiteur",
      "Le navigateur les supprime"
    ],
    "correctIndex": 2,
    "explanation": "Tout ce qui est livré au navigateur est du domaine public. Gardez les clés dans l'environnement privé et passez par le code serveur.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "cookies-and-session"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Quelles valeurs intégrées les modules d'environnement de type $env/dynamic/public exposent-ils ?",
    "options": [
      "Toutes les clés de process.env",
      "Tout le DOM",
      "Les secrets serveur",
      "Des booléens de type dev, building, prerendering, version via $app/environment"
    ],
    "correctIndex": 3,
    "explanation": "$app/environment fournit les booléens dev/building/prerendering. Il est distinct des modules de variables d'environnement.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Quand $env/dynamic/public est-il préférable au public statique ?",
    "options": [
      "Quand les valeurs doivent changer par déploiement sans reconstruire le bundle client",
      "Pour les secrets",
      "Pour les constantes de build uniquement",
      "C'est la seule option publique"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs publiques dynamiques sont lues à l'exécution sur le serveur et envoyées/apposées en conséquence, permettant des déploiements propres à chaque environnement depuis un seul build.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Comment un module uniquement serveur doit-il obtenir une URL de base pour les appels d'API internes selon les environnements ?",
    "options": [
      "Codée en dur http://localhost:3000",
      "[window.location] côté serveur",
      "Depuis $env/dynamic/private (exécution) ou l'environnement de la plateforme, pas localhost codé en dur",
      "Astuce de repli PUBLIC_"
    ],
    "correctIndex": 2,
    "explanation": "L'environnement d'exécution s'adapte au dev/staging/prod sans changement de code. Les origines codées en dur cassent dès que la cible de déploiement change.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Quelle est la façon idiomatique d'abandonner un load/une action avec un résultat introuvable ?",
    "options": [
      "return fail(404)",
      "throw error(404, 'message') depuis @sveltejs/kit (ou return error(...) dans le style récent)",
      "console.error et return null",
      "redirect(404)"
    ],
    "correctIndex": 1,
    "explanation": "error() lance/retourne une erreur du framework qui rend +error.svelte avec ce statut. fail() sert à la validation de formulaire, pas aux erreurs de page.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quel composant se rend lorsqu'un load de page lance une exception inattendue ?",
    "options": [
      "Le layout seul avec un contenu vide",
      "La page d'erreur de svelte.config.js",
      "Une page avec pile d'appels brute en production",
      "La frontière +error.svelte la plus proche, en repli sur la page d'erreur racine"
    ],
    "correctIndex": 3,
    "explanation": "Les frontières d'erreur suivent l'arbre de routes. Le +error.svelte racine attrape tout ce qui n'a pas de frontière plus proche.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Quelles props +error.svelte reçoit-il ?",
    "options": [
      "params et form",
      "status et error (message) pour l'erreur lancée",
      "data et children",
      "Uniquement status"
    ],
    "correctIndex": 1,
    "explanation": "Les composants d'erreur lisent status/error pour afficher une UI appropriée (par ex. un message 404 convivial contre un 500). Les données complètes n'y sont pas passées.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Différence entre fail() et error() dans une action ?",
    "options": [
      "fail retourne des données de validation au formulaire ; error avorte vers une page d'erreur",
      "Ce sont des synonymes",
      "fail lance, error retourne",
      "error est uniquement côté client"
    ],
    "correctIndex": 0,
    "explanation": "fail(400, data) est le chemin attendu pour une saisie invalide. error(500) signifie que quelque chose est réellement cassé.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Quels codes de statut error() peut-il utiliser ?",
    "options": [
      "200-299",
      "N'importe quel entier y compris 302",
      "400-599 (plage d'erreurs HTTP)",
      "Uniquement 404 et 500"
    ],
    "correctIndex": 2,
    "explanation": "error() affirme un statut d'erreur ; les redirections utilisent redirect() à la place. Les statuts invalides lancent une erreur du framework.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Qu'affiche par défaut une erreur serveur inattendue aux visiteurs en production ?",
    "options": [
      "La pile d'appels complète",
      "Le JSON de l'objet erreur",
      "Les identifiants de base de données dans le message",
      "Un message 500 générique — les détails internes sont masqués"
    ],
    "correctIndex": 3,
    "explanation": "La production masque les informations internes. Journalisez côté serveur via handleError ; montrez aux utilisateurs un message sûr.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Comment les erreurs de navigation côté client (par ex. échec de chargement de chunk) remontent-elles ?",
    "options": [
      "Via le +error.svelte le plus proche / le handleError client",
      "Via une alerte du navigateur toujours",
      "Elles sont avalées",
      "Uniquement au rechargement complet"
    ],
    "correctIndex": 0,
    "explanation": "Les échecs du routeur rendent aussi des frontières d'erreur. handleError dans hooks.client.js est le hook de signalement.",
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
    "question": "Pourquoi garder un +error.svelte racine même quand la plupart des sections ont le leur ?",
    "options": [
      "Exigence légale",
      "Il remplace handleError",
      "Comme frontière attrape-tout pour les routes/erreurs sans +error.svelte plus proche",
      "Il gère à l'identique les erreurs JSON d'API"
    ],
    "correctIndex": 2,
    "explanation": "La frontière racine est le dernier recours. Les frontières de section personnalisent les cas courants (403 admin, 404 docs).",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Qu'est-ce que l'amélioration progressive avec les formulaires SvelteKit ?",
    "options": [
      "Les formulaires exigent JavaScript pour se soumettre",
      "Les formulaires fonctionnent en POST HTML simple, et JS les améliore pour éviter les rechargements complets",
      "enhance est obligatoire",
      "Sans JS, pas de formulaires"
    ],
    "correctIndex": 1,
    "explanation": "La base est une balise <form method=POST> normale. use:enhance intercepte ensuite pour des mises à jour façon SPA sans casser les utilisateurs sans JS.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Que fait use:enhance de $app/forms par défaut ?",
    "options": [
      "Désactive l'action du formulaire",
      "Anime seulement le bouton",
      "Convertit le POST en GET",
      "Intercepte la soumission, poste via fetch, puis applique le résultat de l'action/la mise à jour à la page"
    ],
    "correctIndex": 3,
    "explanation": "Le callback par défaut d'enhance appelle applyAction, mettant à jour la prop form, les données de page et les redirections comme dictées par le serveur — sans le rechargement.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Comment personnaliser le comportement d'enhance à la soumission/au résultat ?",
    "options": [
      "Remplacer seulement l'attribut onsubmit du formulaire",
      "Passer un callback à use:enhance recevant les helpers du cycle de vie",
      "Modifier +page.server.js",
      "Ajouter un service worker"
    ],
    "correctIndex": 1,
    "explanation": "enhance(({ formData, submitter, action }) => async ({ result, update }) => {...}) accroche les deux phases. update() applique le résultat du serveur.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Qu'est-ce que le submitter dans un callback enhance ?",
    "options": [
      "Le bouton/l'input qui a déclenché la soumission, avec son name/value",
      "L'objet d'action serveur",
      "Le FormData lui-même",
      "Le résultat du load de la page"
    ],
    "correctIndex": 0,
    "explanation": "Plusieurs boutons de soumission peuvent choisir différentes actions ; submitter identifie lequel. Sa valeur est incluse dans FormData lorsqu'il est nommé.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Pourquoi le applyAction par défaut d'enhance est-il considéré sûr pour s'y fier ?",
    "options": [
      "Il ignore les redirections",
      "Il met à jour uniquement en cas de succès",
      "Il reflète ce qu'une navigation POST complète ferait (redirections, données de formulaire, erreurs, invalidations)",
      "Il exige un rechargement manuel"
    ],
    "correctIndex": 2,
    "explanation": "applyAction gère les redirections et les échecs exactement comme le serveur l'entendait. Les callbacks personnalisés doivent appeler update() sauf divergence réelle.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Que devient un formulaire avec use:enhance lorsque JS est désactivé ?",
    "options": [
      "Il échoue sans JS",
      "Il se soumet via GET",
      "L'action est ignorée",
      "Il retombe sur un POST standard et une réponse rendue côté serveur (l'amélioration est additive)"
    ],
    "correctIndex": 3,
    "explanation": "La directive use: est inerte sans JS, laissant un formulaire HTML valide. Les actions serveur doivent fonctionner dans cette base.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Quel modèle garantit qu'un formulaire fonctionne encore si le code enhance lance une erreur ?",
    "options": [
      "Garder le <form method='POST' action='?/x'> sous-jacent valide ; enhance ne fait que se superposer",
      "Envelopper le formulaire dans {#if js}",
      "S'appuyer sur un minuteur de repli fetch",
      "Désactiver le bouton"
    ],
    "correctIndex": 0,
    "explanation": "Les échecs d'amélioration doivent dégrader vers la soumission native. Ne laissez jamais l'interactivité comme seul chemin de publication.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "À quoi deserialize() de $app/forms aide-t-il dans des gestionnaires enhance personnalisés ?",
    "options": [
      "Sérialiser FormData",
      "Chiffrer les champs",
      "Analyser le flux de résultat de l'action lors d'une soumission fetch manuelle",
      "Valider la saisie"
    ],
    "correctIndex": 2,
    "explanation": "Les flux enhance/fetch personnalisés utilisent deserialize pour transformer le résultat streamé en le même objet qu'utiliserait applyAction.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Où cookies.set peut-il être appelé dans SvelteKit ?",
    "options": [
      "Dans un +page.js universel dans le navigateur",
      "Dans les loads, actions, endpoints et hooks serveur (via l'API cookies de l'événement)",
      "Dans les composants +page.svelte",
      "Partout où localStorage est disponible"
    ],
    "correctIndex": 1,
    "explanation": "Les cookies relèvent des en-têtes HTTP, seul le code serveur les définit donc. Le JS client utilise document.cookie pour ses propres cookies non-API si besoin.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "À quoi event.locals sert-il couramment après l'identification d'un utilisateur dans handle ?",
    "options": [
      "Le jeton CSRF des formulaires",
      "Les identifiants analytiques clients",
      "Le HTML prérendu",
      "L'utilisateur authentifié/l'objet session pour le code serveur en aval"
    ],
    "correctIndex": 3,
    "explanation": "locals.user rempli dans handle est lu par les loads/actions/endpoints. Il n'atteint jamais le navigateur sauf si vous le retournez.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "hooks"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Pourquoi définir les cookies de session en httpOnly ?",
    "options": [
      "Transmission plus rapide des cookies",
      "Pour que les scripts clients ne puissent pas les lire, réduisant le vol de jetons par XSS",
      "Exigé pour le drapeau secure",
      "Les cookies expirent sinon"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly garde l'identifiant de session hors de document.cookie. JavaScript fonctionne toujours ; il ne peut simplement pas exfiltrer directement l'identifiant.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Que cookies.delete exige-t-il pour supprimer réellement un cookie défini précédemment ?",
    "options": [
      "Le même nom et le même path que lors de sa définition",
      "Uniquement le nom",
      "Une nouvelle expiration dans le passé avec n'importe quel path",
      "L'effacement de locals"
    ],
    "correctIndex": 0,
    "explanation": "L'identité d'un cookie est nom+path (domaine). Un path discordant laisse l'ancien cookie vivant — le bogue classique de déconnexion.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Quel est le flux de connexion typique avec les cookies SvelteKit ?",
    "options": [
      "Stocker le mot de passe dans un cookie",
      "Le client définit locals.user",
      "L'action vérifie les identifiants, définit un cookie de session httpOnly (souvent un identifiant signé/opaque), redirige",
      "Rediriger puis définir le cookie sur la page suivante"
    ],
    "correctIndex": 2,
    "explanation": "Les actions/gestionnaires serveur émettent le cookie d'identifiant ; les requêtes suivantes sont identifiées par lui. Les mots de passe sont hachés/vérifiés côté serveur.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Comment un load serveur identifie-t-il l'utilisateur courant à partir d'une requête ?",
    "options": [
      "Via params.userId cru aveuglément",
      "Via document.cookie dans le load",
      "Via la prop form",
      "Via cookies.get('session') puis une recherche de session, ou via locals.user de handle"
    ],
    "correctIndex": 3,
    "explanation": "La confiance vient du cookie émis par le serveur et résolu côté serveur. Les paramètres d'URL sont contrôlés par l'utilisateur et ne suffisent jamais à eux seuls.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "cookies-and-session",
      "load-functions"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Quels drapeaux de cookie comptent pour les sessions de production ?",
    "options": [
      "httpOnly, secure (HTTPS), sameSite (lax/strict selon le cas), path=/",
      "Uniquement maxAge",
      "Les cookies prioritaires",
      "Partitioned toujours"
    ],
    "correctIndex": 0,
    "explanation": "Ces drapeaux durcissent les cookies de session contre le vol et les vecteurs CSRF. Ajustez sameSite à vos besoins intersites.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Comment les données de session elles-mêmes (rôles, expiration) doivent-elles être stockées par rapport au cookie ?",
    "options": [
      "Toutes les revendications dans un cookie en clair",
      "localStorage toujours",
      "Côté serveur (BD/magasin de sessions) ; le cookie ne contient qu'un identifiant opaque",
      "Dans les chaînes de requête d'URL"
    ],
    "correctIndex": 2,
    "explanation": "Les sessions opaques côté serveur permettent la révocation et gardent les revendications privées. Les jetons autonomes sont l'alternative JWT — toujours en cookies httpOnly si utilisés.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Quelle commande produit un build de production d'une application SvelteKit ?",
    "options": [
      "npm run dev --prod",
      "npm run build",
      "npx svelte-kit build --release",
      "npm start seul"
    ],
    "correctIndex": 1,
    "explanation": "build exécute Vite + l'adaptateur configuré. preview sert cette sortie localement pour vérification.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Que fait npm run preview ?",
    "options": [
      "Démarre le serveur de développement HMR",
      "Exécute les tests",
      "Déploie sur Pages",
      "Sert le build de production localement pour vérifier la sortie de l'adaptateur"
    ],
    "correctIndex": 3,
    "explanation": "preview est le substitut local le plus proche de la production. Il ne remplace pas l'exercice de la sortie réelle de l'adaptateur.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Comment le chemin de base pour les déploiements en sous-chemin (par ex. /my-app/) est-il configuré ?",
    "options": [
      "Une balise <base> suffit",
      "kit.paths.base dans svelte.config.js",
      "Vite server.port",
      "L'option pages de l'adaptateur"
    ],
    "correctIndex": 1,
    "explanation": "paths.base préfixe les URL d'assets/liens générés. Les liens internes doivent utiliser des helpers/resolve tenant compte de la base lorsque nécessaire.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Quelle préoccupation ORIGIN adapter-node a-t-il derrière un proxy ?",
    "options": [
      "Définir ORIGIN (ou faire confiance aux en-têtes proxy) pour que les vérifications d'origine CSRF des actions de formulaire passent",
      "ORIGIN ne sert qu'au prérendu",
      "Les en-têtes proxy sont automatiquement fiables en toute sécurité",
      "Désactiver csrf.checkOrigin pour ignorer"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit vérifie l'origine de requête contre Host pour les publications de formulaires. Un ORIGIN correct derrière des terminateurs TLS évite les faux 403.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Quelle pratique de déploiement favorable au contrôle de santé pour adapter-node ?",
    "options": [
      "Coder en dur le port 3000",
      "S'appuyer sur la commande preview",
      "Lier HOST/PORT depuis l'environnement et exposer un endpoint simple comme /health via +server.js",
      "Désactiver la journalisation"
    ],
    "correctIndex": 2,
    "explanation": "Les plateformes sondent un port/chemin connu. Une liaison pilotée par l'environnement plus un endpoint trivial garde des déploiements sains.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "api-endpoints"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Pourquoi épingler la version de Node (engines/.nvmrc) pour les déploiements SvelteKit ?",
    "options": [
      "Cela change la sortie du prérendu",
      "Exigé uniquement par GitHub Pages",
      "Cela définit PORT",
      "Des builds reproductibles et une compatibilité adaptateur/exécution entre machines et CI"
    ],
    "correctIndex": 3,
    "explanation": "La dérive de la chaîne d'outils cause des échecs de build mystérieux. L'épinglage aligne les environnements local, CI et de déploiement.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Que la CI doit-elle exécuter avant de déployer une application SvelteKit ?",
    "options": [
      "Installation (npm ci), tests/vérifications, puis npm run build avec l'adaptateur épinglé",
      "Le repli npm install",
      "Uniquement vite build",
      "Un test fumée du serveur dev"
    ],
    "correctIndex": 0,
    "explanation": "Échouer bruyamment sur la dérive du fichier de verrouillage et vérifier types/tests permet d'attraper les cassures avant déploiement.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quelle est la posture correcte de svelte.config.js pour les sites projet GitHub Pages ?",
    "options": [
      "Le dossier build d'adapter-node",
      "La sortie par défaut adapter-auto",
      "Une base correspondant au sous-chemin du dépôt ou './' avec adapter-static et des routes prérendues",
      "Des actions serveur sur Pages"
    ],
    "correctIndex": 2,
    "explanation": "Pages sert des fichiers statiques sous /<repo>/. L'adaptateur statique + base relative (ou base explicite) est la combinaison adaptée.",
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
    "question": "Quel outil est le lanceur de tests unitaires habituel pour la logique load/action SvelteKit ?",
    "options": [
      "Jest uniquement (exigé)",
      "Vitest",
      "Le mode composant Playwright",
      "Node --test est interdit"
    ],
    "correctIndex": 1,
    "explanation": "Vitest s'intègre à Vite et gère les transformations TS/Svelte. Playwright couvre les e2e navigateur ; les fonctions load sont testées unitairement en les appelant avec de faux événements.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Que Playwright teste-t-il dans un projet SvelteKit ?",
    "options": [
      "Les unités pures de fonctions load",
      "Uniquement les instantanés de prérendu au build",
      "La vérification de types",
      "Les flux de bout en bout dans un vrai navigateur (navigation, formulaires, auth) contre le serveur dev/preview"
    ],
    "correctIndex": 3,
    "explanation": "L'e2e prouve les parcours utilisateurs dans un navigateur. Gardez les tests unitaires pour la logique et utilisez Playwright avec parcimonie pour les chemins critiques.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Comment tester unitairement une fonction load de +page.server.js ?",
    "options": [
      "Rendre la page dans jsdom uniquement",
      "L'importer et l'appeler avec un événement fabriqué ({ params, fetch: stub, cookies, url })",
      "Cliquer dans l'UI",
      "Simuler globalement le pilote de base de données"
    ],
    "correctIndex": 1,
    "explanation": "Les loads sont des fonctions pures de l'événement. Un fetch/événement simulé isole la logique sans navigateur.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Comment les composants Svelte sont-ils couramment testés de façon interactive ?",
    "options": [
      "Avec Vitest + un environnement DOM (jsdom/happy-dom) et Svelte Testing Library",
      "Playwright uniquement",
      "Instantané de la sortie du build",
      "Cliquer manuellement en dev"
    ],
    "correctIndex": 0,
    "explanation": "Les tests de composants rendent dans jsdom et déclenchent des événements/assertions sur le DOM. Le comportement uniquement navigateur reste à Playwright.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "À quoi sert svelte-check (npm run check) ?",
    "options": [
      "Uniquement au linting",
      "À exécuter les e2e",
      "À vérifier les types des composants Svelte et du TS dans tout le projet ($types inclus)",
      "À la validation du prérendu"
    ],
    "correctIndex": 2,
    "explanation": "svelte-check diagnostique les erreurs de type dans les fichiers .svelte que tsc seul manque. Exécutez-le en CI aux côtés des tests unitaires.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Qu'est-ce qui génère les $types par route et quand doivent-ils être régénérés ?",
    "options": [
      "Manuellement dans +page.svelte",
      "Par l'adaptateur au déploiement",
      "Uniquement en production",
      "svelte-kit sync (automatiquement au dev/build/check, ou manuellement après des changements de routes)"
    ],
    "correctIndex": 3,
    "explanation": "Les changements de route/load exigent des types générés frais. Exécuter sync évite que des imports PageData obsolètes échouent mystérieusement.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Où vivent les types SvelteKit générés pour une route, importables sous quelle forme ?",
    "options": [
      "./$types à côté de la route (par ex. import type { PageData } from './$types')",
      "$lib/types global uniquement",
      "@sveltejs/kit/types",
      "svelte.config.js"
    ],
    "correctIndex": 0,
    "explanation": "Chaque dossier de route reçoit des $types avec PageData, PageServerLoad, ActionData etc. correspondant aux formes de retour de ses loads/actions.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Comment le type de retour d'une fonction load se reflète-t-il automatiquement dans les props de page ?",
    "options": [
      "Une interface manuelle par page est exigée",
      "Via JSDoc uniquement",
      "PageData infère du retour du load exporté dans +page.server.js/+page.js",
      "Il n'est pas typé"
    ],
    "correctIndex": 2,
    "explanation": "Les types générés circulent load→composant, donc les props de données restent synchronisées. Annotez le load avec PageServerLoad pour vérifier dans l'autre sens.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Que fournit satisfies PageServerLoad sur un export de load serveur ?",
    "options": [
      "Une validation à l'exécution",
      "Une vérification contextuelle des types de params/event sans élargir l'inférence du retour",
      "Il convertit en JS",
      "Il force le prérendu"
    ],
    "correctIndex": 1,
    "explanation": "satisfies vérifie l'annotation tout en préservant le type de retour inféré précis pour PageData.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Quel type généré décrit l'événement d'un gestionnaire d'endpoint en TS ?",
    "options": [
      "Response uniquement",
      "PageData",
      "FormData",
      "RequestEvent de @sveltejs/kit (spécialisé par route via $types)"
    ],
    "correctIndex": 3,
    "explanation": "RequestEvent<params> type params/request/cookies/platform pour les gestionnaires +server.js. Les $types de la route affinent les noms de paramètres.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Code : import { API_KEY } from '$env/static/private'; dans +page.svelte. Résultat ?",
    "options": [
      "Fonctionne, clé cachée du DOM",
      "Erreur de build — le privé statique ne peut être importé que par le code serveur",
      "Clé disponible mais obfusquée",
      "Échoue uniquement en production"
    ],
    "correctIndex": 1,
    "explanation": "Les modules d'environnement privés sont côté serveur uniquement par construction. Les importer côté client échoue immédiatement, protégeant les secrets.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Snippet : import { env } from '$env/dynamic/private'; const u = env.DATABASE_URL; dans un load serveur à l'exécution lit...",
    "options": [
      "process.env.DATABASE_URL depuis l'environnement de déploiement",
      "La valeur figée au build",
      "Une valeur cliente PUBLIC_",
      "undefined toujours sur le serveur"
    ],
    "correctIndex": 0,
    "explanation": "Le privé dynamique lit l'environnement d'exécution, donc staging/prod diffèrent sans rebuild. Le statique figerait la valeur de la machine de build.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "load-functions"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": ".env contient PUBLIC_API_URL=https://x et SECRET_KEY=abc. Le bundle client contient...",
    "options": [
      "Les deux valeurs",
      "SECRET_KEY obfusquée",
      "Seulement PUBLIC_API_URL (et seulement si importée) ; SECRET_KEY est supprimée",
      "Aucune sauf si importées côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "La confidentialité passe par le préfixe+module : les variables publiques peuvent être livrées ; les privées n'atteignent jamais les imports clients. Les variables inutilisées ne partent nulle part.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Code : import { PUBLIC_THEME } from '$env/dynamic/public'; Changer la valeur dans le tableau de bord d'hébergement, redéployer sans rebuild. Le thème de la page...",
    "options": [
      "Reste figé jusqu'au rebuild",
      "Casse car l'import dynamique exige JS",
      "Exige un changement de code pour réimporter",
      "Se met à jour (le public dynamique est résolu par déploiement/requête sur le serveur)"
    ],
    "correctIndex": 3,
    "explanation": "Le public dynamique découple la configuration cliente des artefacts de build. Le public statique figerait l'ancienne valeur.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Un développeur code en dur const KEY = 'sk-live-...' dans +page.server.js et la commite. Correction appropriée ?",
    "options": [
      "Déplacer vers l'environnement privé (.env en local, secrets de l'hébergeur en prod) et faire tourner la clé exposée",
      "Renommer en PUBLIC_KEY pour plus de clarté",
      "Encoder en base64 le littéral",
      "Déplacer dans un commentaire"
    ],
    "correctIndex": 0,
    "explanation": "Les secrets commités sont compromis. L'environnement + rotation est le remède ; l'encodage n'est pas du secret.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Snippet : if (building) return placeholder; en utilisant building de $app/environment pendant le prérendu. building est...",
    "options": [
      "Vrai dans le serveur dev",
      "Vrai pour toutes les requêtes SSR",
      "Vrai uniquement pendant que SvelteKit produit le build (phase build/prérendu)",
      "Faux dès que prerender=true"
    ],
    "correctIndex": 2,
    "explanation": "building distingue l'exécution au build de l'exécution. dev est un drapeau séparé ; prerendering a le sien.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Priorité des fichiers env : .env.local définit MODE=x, .env définit MODE=y. Le serveur voit MODE = ... ?",
    "options": [
      "'y' — la base gagne toujours",
      "'x' — .local remplace le .env de base dans la stratification de développement",
      "Les deux fusionnées en tableau",
      "Erreur sur les clés dupliquées"
    ],
    "correctIndex": 1,
    "explanation": "Les remplacements locaux existent précisément pour des ajustements propres à la machine sans éditer le fichier partagé. (Les fichiers de production se stratifient de façon analogue.)",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Snippet : import { PUBLIC_API } from '$env/static/public'; au build avec PUBLIC_API=https://a, puis l'environnement de l'hébergeur change en https://b sans rebuild. Le client appelle...",
    "options": [
      "https://b à l'exécution",
      "Ne parvient pas à résoudre",
      "Plutôt /api relatif",
      "https://a — les valeurs statiques sont intégrées au moment du build"
    ],
    "correctIndex": 3,
    "explanation": "Le public statique fige les valeurs dans le bundle. Changer l'environnement de l'hébergeur exige un rebuild pour prendre effet.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Code : throw error(404, 'No such post'); dans le load d'un blog [slug] pour un slug inconnu. L'utilisateur voit...",
    "options": [
      "Une page blanche",
      "Le +error.svelte le plus proche avec le statut 404 et le message 'No such post'",
      "Le JSON { message } comme page",
      "Une redirection vers /blog"
    ],
    "correctIndex": 1,
    "explanation": "error() rend la frontière avec votre statut/message. La frontière racine de repli s'applique si la section n'en a pas.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Un load lance par inadvertance new Error('db conn refused password=...'). En production, le visiteur voit...",
    "options": [
      "Une page 500 générique ; les détails vont aux journaux serveur/handleError, pas au HTML",
      "Le mot de passe dans une bannière",
      "Une modale de pile d'appels",
      "Une page 200 vide"
    ],
    "correctIndex": 0,
    "explanation": "La production supprime les informations internes. handleError est l'endroit où journaliser/signaler l'erreur réelle en sécurité.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "La section /admin a un +error.svelte ; /other n'en a pas. Une erreur lancée dans le load de /other/settings rend...",
    "options": [
      "La page d'erreur admin",
      "La page d'accueil",
      "Le +error.svelte racine (aucune frontière plus proche)",
      "Toujours un texte brut 500"
    ],
    "correctIndex": 2,
    "explanation": "Les frontières sont circonscrites au sous-arbre du dossier. Sans frontière locale, la frontière racine l'attrape.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Un client API récupère un endpoint +server.js qui lance error(500). Le client reçoit...",
    "options": [
      "Le HTML +error.svelte",
      "Un 200 avec l'erreur dans le corps",
      "Une redirection vers /error",
      "Une Response 500 (corps d'erreur JSON/texte), pas un rendu de page d'erreur HTML"
    ],
    "correctIndex": 3,
    "explanation": "Les endpoints retournent des Response ; error() y devient une réponse d'erreur HTTP. Les frontières HTML servent les navigations de pages.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "error-handling",
      "api-endpoints"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Snippet : return fail(403, { error: 'Not owner' }); dans une action de suppression. Comportement de la page ?",
    "options": [
      "Re-rend avec form.error='Not owner' ; aucune frontière d'erreur n'est déclenchée",
      "Affiche la page d'erreur 403",
      "Lance vers la frontière racine",
      "L'action réussit silencieusement"
    ],
    "correctIndex": 0,
    "explanation": "fail sert aux résultats de formulaire attendus, y compris les échecs d'autorisation dans ce contexte de formulaire. error() escaladerait vers une page.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Une navigation cliente vers un chunk supprimé après un déploiement (onglet obsolète) déclenche typiquement...",
    "options": [
      "Une page blanche silencieuse pour toujours",
      "Toujours un rechargement complet automatique",
      "Une erreur du routeur remontant via +error.svelte/handleError client ; un rechargement la corrige",
      "Un 500 serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les déploiements obsolètes causent des échecs d'import à la navigation. La gestion d'assets versionnés/les déploiements progressifs minimisent cela ; la frontière d'erreur est le filet de sécurité.",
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
    "question": "Code : try { await risky(); } catch (e) { throw error(502, 'Upstream unavailable'); } L'échec du load devient...",
    "options": [
      "Remarque : l'erreur d'origine se propage inchangée",
      "Une page d'erreur 502 avec votre message sûr ; e d'origine journalisé si vous le journalisez d'abord",
      "Des données de formulaire fail(502)",
      "Une redirection automatique vers la page de statut"
    ],
    "correctIndex": 1,
    "explanation": "L'enveloppement permet de traduire les échecs internes en sémantique HTTP intentionnelle. Journalisez e avant de le relancer en error().",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Snippet +error.svelte (Svelte 5) : let { status, error } = $props(); Il affiche...",
    "options": [
      "params.slug",
      "Les erreurs de formulaire",
      "Le contenu children",
      "Un titre convivial utilisant status et un error.message sûr"
    ],
    "correctIndex": 3,
    "explanation": "Les composants d'erreur reçoivent les props status/error. Utilisez-les pour un texte tenant compte du statut ; children ne s'applique pas.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Markup : <form method='POST' action='?/save' use:enhance> Avec JS activé, une redirection d'action réussie...",
    "options": [
      "Est ignorée ; l'utilisateur reste sur le formulaire",
      "Est appliquée par enhance sans rechargement complet du document (applyAction la suit côté client)",
      "Force un rechargement window.location",
      "Resoumet en double en GET"
    ],
    "correctIndex": 1,
    "explanation": "enhance par défaut reflète l'intention du serveur : les redirections naviguent côté client. Les callbacks manuels doivent appeler update() pour y adhérer.",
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
    "question": "enhance personnalisé : use:enhance={({ formData }) => { formData.set('source','enhanced'); return async ({ result, update }) => { if (result.type==='success') await update(); }; }} Effet ?",
    "options": [
      "Injecte une valeur de champ caché avant la soumission et applique les résultats réussis",
      "Bloque entièrement la soumission",
      "Change la méthode en GET",
      "Exécute l'action deux fois"
    ],
    "correctIndex": 0,
    "explanation": "Le premier callback mute le FormData sortant ; le second décide de la gestion du résultat. update() synchronise l'état de la page.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Un formulaire avec use:enhance dont l'action retourne fail(400). Le comportement par défaut met à jour...",
    "options": [
      "Affiche le +error.svelte racine 400",
      "Recharge le document",
      "La prop form avec les erreurs et garde l'utilisateur sur la page (aucune frontière d'erreur)",
      "Efface automatiquement toutes les entrées"
    ],
    "correctIndex": 2,
    "explanation": "applyAction fait remonter les échecs comme données de formulaire. Les entrées conservent leurs valeurs sauf si votre markup les réinitialise.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "error-handling"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Snippet : <input type='checkbox' bind:group={tags} value='a'> bascule met à jour...",
    "options": [
      "Uniquement à la soumission via FormData",
      "tags en chaîne 'a'",
      "Rien sans formulaire",
      "Le tableau tags de façon réactive au cochage/décochage"
    ],
    "correctIndex": 3,
    "explanation": "bind:group synchronise plusieurs cases/boutons radio en un tableau/une valeur. Les entrées nommées se soumettent toujours normalement via FormData.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Code : let email = $state(''); <input bind:value={email} type='email'> La saisie déclenche...",
    "options": [
      "La mise à jour d'email à chaque frappe (Svelte 5 $state) ; le serveur valide toujours à la soumission",
      "Uniquement à la perte de focus",
      "La valeur définie une fois au montage",
      "Une fuite vers l'environnement PUBLIC"
    ],
    "correctIndex": 0,
    "explanation": "bind:value est une liaison bidirectionnelle en direct. La liaison cliente ne remplace jamais la validation serveur dans les actions.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Plusieurs boutons de soumission : <button formaction='?/draft'>Save draft</button> <button formaction='?/publish'>Publish</button> Chacun exécute...",
    "options": [
      "Toujours l'action du premier bouton",
      "L'action par défaut",
      "Sa propre action nommée (draft ou publish respectivement)",
      "Un load de recherche GET"
    ],
    "correctIndex": 2,
    "explanation": "formaction remplace l'action du formulaire par bouton. Associez-le à des clés distinctes dans l'objet actions.",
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
    "question": "Le callback enhance lit le nom submitter 'delete' et retourne async () => { await update(); } après confirmation. Flux ?",
    "options": [
      "La confirmation s'exécute côté serveur",
      "La garde de confirmation s'exécute avant/sans poster jusqu'à approbation ; les publications approuvées procèdent",
      "La suppression s'exécute au rendu",
      "update() ne sert qu'aux erreurs"
    ],
    "correctIndex": 1,
    "explanation": "Le cycle de vie enhance permet d'intercepter avant l'envoi des requêtes de soumission. Les dialogues de confirmation y ont leur place (logique personnalisée, le serveur autorise toujours).",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Un utilisateur sans JS soumet un formulaire amélioré. URL/résultat comparés à un utilisateur avec JS ?",
    "options": [
      "Sans JS, il reçoit un corps JSON",
      "Le formulaire sans JS est désactivé",
      "Une autre clé d'action est utilisée",
      "Le même POST et la même réponse serveur, mais un résultat en navigation pleine page au lieu d'une mise à jour sur place"
    ],
    "correctIndex": 3,
    "explanation": "L'amélioration change les mécaniques de livraison, pas la sémantique. L'action, la validation et les redirections sont identiques.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Action de connexion : cookies.set('session', id, { path: '/', httpOnly: true, secure: true, sameSite: 'lax' }); La réponse est...",
    "options": [
      "Un rendu de page avec le cookie dans locals uniquement",
      "Une redirection 303 vers l'application avec Set-Cookie joint",
      "document.cookie depuis le navigateur",
      "Un cookie stocké dans $env"
    ],
    "correctIndex": 1,
    "explanation": "Cookie défini par le serveur + redirection est l'achèvement canonique de la connexion. Les requêtes suivantes portent automatiquement l'identifiant de session.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Déconnexion : cookies.delete('session', { path: '/' }) mais la connexion a défini path '/app'. Résultat dans le navigateur ?",
    "options": [
      "L'ancien cookie sur /app survit ; les pages protégées voient toujours une session — corrigez en faisant correspondre les paths",
      "Le cookie est supprimé quel que soit le path",
      "Tous les cookies sont effacés",
      "Le magasin de sessions est invalidé automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "La suppression doit refléter le path de création. La destruction côté serveur de la session est aussi nécessaire pour une révocation réelle.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "handle lit cookies.get('session') ; le load lit event.locals.user (défini par handle). Un nouvel endpoint oublie que handle a tourné et relit directement le cookie — résultat ?",
    "options": [
      "Échoue ; les endpoints ne peuvent pas lire les cookies",
      "Locals effacés après le load",
      "Fonctionne toujours (même cookie), juste une logique dupliquée — préférez locals pour la cohérence",
      "Cookie expiré après handle"
    ],
    "correctIndex": 2,
    "explanation": "Les deux sources sont valides côté serveur. Centraliser dans handle évite les divergences de logique d'analyse/validation.",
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
    "question": "Déploiement : adapter-node derrière un proxy https://example.com lance 403 'Cross-site POST form submissions are forbidden' sur les actions. Première correction ?",
    "options": [
      "Désactiver globalement les vérifications CSRF",
      "Définir ssr=false à la racine",
      "Passer à adapter-static",
      "Configurer ORIGIN=https://example.com pour le serveur Node (origine publique correspondante)"
    ],
    "correctIndex": 3,
    "explanation": "La vérification d'origine compare l'en-tête Origin à l'origine de l'application. Un ORIGIN correct à la bordure corrige les faux écarts sans affaiblir la sécurité.",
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
    "question": "Dockerfile : ENV PORT=8080 EXPOSE 8080 CMD ['node','build'] avec adapter-node. Le serveur déployé...",
    "options": [
      "Se lie à 8080 dans le conteneur comme attendu par la plateforme",
      "Se lie à 3000 et casse le mappage",
      "Exige plutôt npm run dev",
      "Ignore EXPOSE sans preview"
    ],
    "correctIndex": 0,
    "explanation": "adapter-node lit PORT à l'exécution. Environnement du conteneur + EXPOSE + CMD est le déploiement portable standard.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "adapters"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Un dépôt projet GitHub Pages nommé 'quiz-game' utilise adapter-static et prérend tout. Quelle configuration fait charger les assets sous /quiz-game/ ?",
    "options": [
      "Le dossier build d'adapter-node",
      "L'option de slash final",
      "kit.paths.base = '/quiz-game' (ou base './' si les liens sont entièrement relatifs)",
      "Une variable d'environnement publique"
    ],
    "correctIndex": 2,
    "explanation": "Les déploiements en sous-chemin exigent des URL d'assets tenant compte de la base. Une base discordante donne des 404 pour JS/CSS sous le sous-chemin.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Cookie de session défini sans secure en production sur HTTPS. Risque/effet ?",
    "options": [
      "Rien ne change",
      "Le cookie peut transiter en HTTP clair s'il est jamais demandé, affaiblissant la protection de session — définissez secure:true en prod",
      "Le navigateur refuse tous les cookies",
      "SvelteKit force secure automatiquement selon le path"
    ],
    "correctIndex": 1,
    "explanation": "secure restreint la transmission à HTTPS. Les sessions de production doivent toujours l'activer (et httpOnly).",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Une page marketing prérendue lie vers /app (SSR dynamique derrière auth). Route d'application déplacée dans le groupe (app) avec son propre layout. La page marketing...",
    "options": [
      "Tout le site devient dynamique",
      "La page d'application devient statique aussi",
      "Le lien casse à cause du groupe",
      "Reste prérendue ; le lien navigue vers la page d'application SSR à l'exécution"
    ],
    "correctIndex": 3,
    "explanation": "Le prérendu est par route. Les pages statiques peuvent librement lier vers des sections dynamiques.",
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
    "question": "Test Vitest : const data = await load({ params: { id: '1' }, fetch: vi.fn(async () => ({ ok: true, json: async () => ({ t: 'x' }) })), url: new URL('http://x/'), parent: async () => ({}) }); Il vérifie...",
    "options": [
      "La sortie HTML SSR",
      "La logique de mappage du load sans navigateur/réseau",
      "Le comportement enhance des formulaires",
      "Les sélecteurs Playwright"
    ],
    "correctIndex": 1,
    "explanation": "L'invocation directe avec un événement/fetch simulés est le modèle de test unitaire de fonction load. Gardez les types lâches avec des casts lorsque nécessaire.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Une spec Playwright visite /login, remplit le formulaire, soumet, attend l'URL /dashboard. Rôle de ce test ?",
    "options": [
      "Preuve de bout en bout que le flux réel du navigateur (cookie+action+redirection) fonctionne",
      "Test unitaire du gestionnaire d'action",
      "Vérification des $types",
      "Mesure du nombre de fichiers prérendus"
    ],
    "correctIndex": 0,
    "explanation": "L'e2e attrape les cassures d'intégration entre navigateur, serveur, cookies et routage. Réservez-le aux parcours critiques.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Test de composant avec Testing Library : render(Page, { props: { data } }) puis screen.getByRole('button', { name: 'Save' }).click() affirme...",
    "options": [
      "Le HTML SSR de production",
      "L'exécution du load serveur",
      "Le DOM/le comportement rendu dans jsdom pour ce composant isolé",
      "La sortie de l'adaptateur"
    ],
    "correctIndex": 2,
    "explanation": "Les tests de composants montent Svelte dans un shim DOM. La logique serveur reste dans les tests unitaires Vitest.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "npm run check échoue : Property 'email' does not exist on type PageData dans +page.svelte. Cause probable ?",
    "options": [
      "Adaptateur mal configuré",
      "Mauvaise option prerender",
      "Incohérence de path de cookie",
      "Le load ne retourne plus email, ou $types obsolètes — corrigez le retour du load et/ou exécutez svelte-kit sync"
    ],
    "correctIndex": 3,
    "explanation": "Les types générés reflètent les retours de loads. La dérive entre le load et les props du composant remonte exactement ici.",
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
    "question": "Le test invoque l'action avec une fausse requête : new Request(url, { method: 'POST', body: formData }). L'absence de stub cookies cause...",
    "options": [
      "Une exception si l'action appelle cookies.* — fournissez un objet cookies simulé sur l'événement",
      "L'action fournit automatiquement les cookies",
      "Le harnais de test injecte de vrais en-têtes",
      "Seul Playwright peut simuler les cookies"
    ],
    "correctIndex": 0,
    "explanation": "Les gestionnaires serveur attendent toute la surface d'événement qu'ils utilisent. Simulez cookies/locals/fetch pour rendre les unités hermétiques.",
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
    "question": "Un test Playwright est instable sur le clic d'un bouton qui apparaît après la résolution d'un load streamé. Correction ?",
    "options": [
      "Augmenter seulement le délai du test",
      "Désactiver le streaming",
      "Attendre le locator/l'attente (assertions auto-attendantes) au lieu d'assertions/sommeils immédiats",
      "Utiliser des instantanés d'écran"
    ],
    "correctIndex": 2,
    "explanation": "Le streaming rend la préparation asynchrone. Les assertions web-first attendent la condition au lieu de la devancer.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "data-fetching"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "La configuration Vitest pour les tests serveur SvelteKit inclut typiquement l'environnement node pour les loads et jsdom/happy-dom où ?",
    "options": [
      "Un seul environnement jsdom pour tout est idéal",
      "Des réglages par fichier/environnement séparent les tests de logique serveur des tests DOM de composants",
      "Playwright remplace la configuration Vitest",
      "Aucune configuration requise pour TS"
    ],
    "correctIndex": 1,
    "explanation": "Les unités serveur préfèrent l'environnement node (sans bizarreries de fenêtre simulée) ; les composants exigent un DOM. Séparez par fichier ou par configuration de projet.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "La CI exécute npm run check, les tests unitaires, le build — mais pas Playwright. Une redirection de connexion cassée est livrée parce que...",
    "options": [
      "check devrait attraper les redirections",
      "Le prérendu du build couvre l'auth",
      "Les tests unitaires simulent entièrement le navigateur",
      "Seul l'e2e a exercé la chaîne cookie+action+redirection dans un vrai navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Couvrez en couches : types, unités, build, et un test fumée navigateur pour les flux critiques. Aucune couche ne subsume les autres.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Assertion de snippet : await expect(page.getByLabel('Email')).toBeVisible(); dans Playwright s'appuie sur...",
    "options": [
      "La correspondance du placeholder",
      "Le fait que l'input ait un <label> associé (liaison d'accessibilité), pas le texte du placeholder",
      "La convention de classe CSS",
      "Uniquement l'attribut id"
    ],
    "correctIndex": 1,
    "explanation": "getByLabel résout par association de label — bonne a11y et tests robustes coïncident. Étiquetez toujours les champs de formulaire.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Code : import type { PageServerLoad, Actions } from './$types'; export const load = (async ({ locals }) => ({ user: locals.user })) satisfies PageServerLoad; Le type de PageData.user est...",
    "options": [
      "Inféré du type déclaré de locals.user dans le retour du load",
      "string toujours",
      "unknown exigeant un cast dans la page",
      "Any (satisfies l'efface)"
    ],
    "correctIndex": 0,
    "explanation": "satisfies valide contre PageServerLoad tout en conservant le retour concret pour PageData. Déclarez le typage de locals dans app.d.ts pour la précision.",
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
    "question": "app.d.ts : declare global { namespace App { interface Locals { user: User | null } } } Objectif ?",
    "options": [
      "Valeur par défaut à l'exécution pour locals",
      "Typage côté client uniquement",
      "Type event.locals.user dans hooks/loads/actions/endpoints",
      "Schéma de variables d'environnement"
    ],
    "correctIndex": 2,
    "explanation": "L'augmentation App.Locals donne à tout le code serveur une forme locals typée unique. L'exécution le remplit toujours dans handle.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "hooks"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Endpoint TS : export const GET = (async ({ params }) => json({ id: params.id })) satisfies RequestHandler; params.id est typé comme...",
    "options": [
      "number",
      "any sauf cast",
      "unknown",
      "string depuis les $types générés de la route lorsque disponibles"
    ],
    "correctIndex": 3,
    "explanation": "RequestHandler avec les types de route garde params précis. La conversion chaîne-en-nombre reste à votre charge.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Code : if (form?.errors?.email) — l'inférence ActionData depuis fail(400, { errors: { email: '…' } }) donne à form le type...",
    "options": [
      "La forme du payload fail unionnée au retour de succès, enchaînée optionnellement en sécurité",
      "any",
      "PageData",
      "FormData"
    ],
    "correctIndex": 0,
    "explanation": "L'ActionData généré reflète à la fois les retours fail() et de succès. L'enchaînement optionnel gère l'état initial sans formulaire.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "form-actions"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Code de navigation : await goto('/dashboard', { invalidateAll: true }); après connexion. Effet ?",
    "options": [
      "Rechargement complet du document",
      "Efface les cookies",
      "Navigue et marque toutes les données de load comme obsolètes pour que des données de session fraîches se chargent",
      "Désactive le préchargement"
    ],
    "correctIndex": 2,
    "explanation": "Les options de goto peuvent invalider. Après connexion est le cas classique : les données de layout anonymes en cache doivent partir.",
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
    "question": "Snippet : beforeNavigate(({ cancel }) => { if (dirty) cancel(); }); depuis $app/navigation. Naviguer avec des modifications non enregistrées...",
    "options": [
      "Lance un 500",
      "Est annulé par la garde ; la page reste en place",
      "S'exécute après la navigation",
      "Redirige vers /unsaved"
    ],
    "correctIndex": 1,
    "explanation": "beforeNavigate est le hook garde SPA (formulaires sales, départs confirmés). cancel() oppose un veto à la transition.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Configuration : kit: { csrf: { checkOrigin: true } } par défaut protège les actions de formulaire en...",
    "options": [
      "Chiffrant les corps de formulaire",
      "Exigeant des jetons dans le markup",
      "Bloquant tous les POSTs",
      "Rejetant les soumissions de formulaires POST intersites (incohérence Origin contre Host)"
    ],
    "correctIndex": 3,
    "explanation": "La vérification d'origine est la défense CSRF par défaut pour les actions. Ne la désactivez que derrière des vérifications de jetons tout aussi fortes.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "form-actions"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Code : await invalidate('app:me'); dans un contexte de layout racine réexécute les loads qui ont déclaré depends('app:me') — l'en-tête de profil...",
    "options": [
      "Recharge tout le document",
      "Se rafraîchit sur place sans rechargement après par ex. une mutation de mise à jour d'avatar",
      "Efface la session",
      "Re-récupère uniquement les endpoints"
    ],
    "correctIndex": 1,
    "explanation": "L'invalidation par clé est la primitive de rafraîchissement ciblée. Associez depends() dans le load à invalidate(key) après les mutations.",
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
    "question": "Configuration d'alias : kit.alias { $components: 'src/components' } permet à des imports comme import X from '$components/Card.svelte' de se résoudre vers...",
    "options": [
      "src/components/Card.svelte en dev/build/outillage respectant la configuration",
      "Un package node_modules",
      "Uniquement dans les tests",
      "Des assets du dossier public"
    ],
    "correctIndex": 0,
    "explanation": "Les alias normalisent les chemins d'import au-delà de $lib. Gardez-les cohérents dans les paths tsconfig pour que éditeurs/types s'accordent.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "typescript"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Que se passe-t-il à la compilation si deux groupes de routes définissent chacun une page pour la même URL, par exemple (a)/pricing/+page.svelte et (b)/pricing/+page.svelte ?",
    "options": [
      "Les deux pages fusionnent en une seule page combinée",
      "Le premier groupe par ordre alphabétique l’emporte toujours sans avertissement",
      "La compilation échoue car les deux routes se résolvent vers /pricing et entrent en conflit",
      "SvelteKit sert les pages en alternance d’une requête à l’autre"
    ],
    "correctIndex": 2,
    "explanation": "Les groupes de routes n’affectent pas l’URL, donc deux groupes ne peuvent pas posséder le même chemin. SvelteKit signale le conflit plutôt que de deviner.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Que représente un id de route tel que /blog/[slug] dans SvelteKit ?",
    "options": [
      "Un identifiant stable du motif de route, indépendant d’une URL concrète comme /blog/hello",
      "L’URL exacte du navigateur, chaîne de requête incluse",
      "La valeur du slug en base de données elle-même",
      "Uniquement le nom du fichier HTML généré"
    ],
    "correctIndex": 0,
    "explanation": "L’id de route conserve les crochets pour les segments dynamiques et reste identique pour chaque slug. page.route.id l’expose, tandis que page.url contient l’adresse concrète.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Comment limiter un segment [param] aux valeurs acceptées par un matcher personnalisé ?",
    "options": [
      "Ajouter une expression régulière directement dans le nom du dossier",
      "Lister les valeurs autorisées dans le markup de +page.svelte",
      "Définir les valeurs autorisées dans kit.params de svelte.config.js",
      "Exporter une fonction match depuis src/params/<matcher>.js et nommer le segment de route [param=<matcher>]"
    ],
    "correctIndex": 3,
    "explanation": "Un module matcher nommé exporte match(value) qui renvoie un booléen. Seules les valeurs correspondantes utilisent cette route ; les autres passent aux routes sœurs ou aboutissent à un 404.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Quel est le type de params.rest pour un paramètre restant [...path] lorsque l’URL est /docs/a/b ?",
    "options": [
      "Un tableau ['a', 'b']",
      "La chaîne 'a/b', et non un tableau de segments",
      "Un objet indexé par la position du segment",
      "undefined parce que les paramètres restants sont optionnels"
    ],
    "correctIndex": 1,
    "explanation": "Les paramètres restants joignent les segments restants en une seule chaîne séparée par des barres obliques. Découpez-la vous-même si vous avez besoin des morceaux individuels.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Quelle affirmation sur les fichiers dont le nom commence par '+' est correcte ?",
    "options": [
      "Tout fichier commençant par + est automatiquement public et téléchargeable",
      "Ce sont des fichiers de route réservés tels que +page.svelte ou +server.js, et non des composants réutilisables ordinaires",
      "Les fichiers préfixés par + ne sont légaux que dans la route racine",
      "Ils sont ignorés sauf s’ils sont liés depuis le markup"
    ],
    "correctIndex": 1,
    "explanation": "Le préfixe + marque les fichiers que SvelteKit analyse pour le routage, les données et les endpoints. Nommer ainsi un composant ordinaire en fait un fichier de route.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Comment un +layout.svelte reçoit-il les données renvoyées par le load de son +layout.server.js frère ?",
    "options": [
      "En important directement le module du load dans le markup",
      "Via un objet window global défini par le serveur",
      "Uniquement via fetch('/__data.json') dans onMount",
      "Via sa prop data, à côté de la prop snippet children en Svelte 5"
    ],
    "correctIndex": 3,
    "explanation": "Les composants de layout reçoivent une prop data contenant les données fusionnées des loads de layout. Importer un load serveur dans un composant briserait aussi la frontière client/serveur.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Lorsqu’un load de page enfant lève une erreur, que devient le layout situé au-dessus du +error.svelte le plus proche ?",
    "options": [
      "Ce layout s’affiche toujours autour du composant d’erreur ; l’erreur remplace le contenu de la page en échec",
      "Tous les layouts sont écartés et seul +error.svelte s’affiche",
      "Le navigateur affiche une page blanche",
      "Le layout réexécute son load pour récupérer la page"
    ],
    "correctIndex": 0,
    "explanation": "Les frontières d’erreur remplacent le segment en échec tandis que les layouts parents restent montés, de sorte que la navigation et le cadre persistent. Une page d’erreur racine peut donc se trouver dans la coquille du layout racine.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "layouts-and-pages",
      "error-handling"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Que fait data-sveltekit-preload-data='off' sur un lien ?",
    "options": [
      "Désactive entièrement la navigation côté client pour ce lien",
      "Force un rechargement complet de la page au clic",
      "Désactive le préchargement des données de ce lien même si l’application active globalement les préchargements",
      "Précharge uniquement le JavaScript, jamais les données de load"
    ],
    "correctIndex": 2,
    "explanation": "L’attribut exclut une seule ancre du préchargement des données. La navigation reste côté client ; elle ne commence simplement pas à récupérer les données de route en avance.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Quels attributs de lien modifient le traitement d’un élément <a> ordinaire par SvelteKit ?",
    "options": [
      "type='module' et defer",
      "target='_self' forçant toujours un rechargement",
      "data-sveltekit-noscroll conserve la position de défilement, et data-sveltekit-reload force un rechargement complet au lieu du routage côté client",
      "rel='preload' arrêtant le routeur"
    ],
    "correctIndex": 2,
    "explanation": "Les attributs de données du routeur optent les ancres pour un comportement spécial. Sans eux, les liens internes sont interceptés pour le routage côté client et défilent vers le haut.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Qu’expose l’objet navigation transmis à beforeNavigate ?",
    "options": [
      "Son type (link, goto ou popstate), les URL from et to, et une fonction cancel()",
      "Les données de load de la page cible avant leur chargement",
      "Les cookies et les locals de l’utilisateur",
      "Une promesse se résolvant vers le statut HTTP"
    ],
    "correctIndex": 0,
    "explanation": "beforeNavigate permet de bloquer ou d’observer les navigations, y compris de distinguer retour/avance des clics de liens. Il ne peut pas exposer des données pas encore chargées.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Dans un load serveur, que fait le fetch fourni avec les cookies lorsqu’il appelle votre propre endpoint pendant le SSR ?",
    "options": [
      "Il supprime tous les cookies afin que les endpoints voient toujours des requêtes anonymes",
      "Il exige de copier manuellement les cookies dans un en-tête",
      "Il ne fonctionne que pour les URL externes, jamais internes",
      "Il transmet automatiquement les cookies de la requête entrante aux endpoints de même origine"
    ],
    "correctIndex": 3,
    "explanation": "Le fetch de load de SvelteKit envoie les requêtes internes dans le processus et hérite des cookies. Copier manuellement les en-têtes est un moyen courant de briser la gestion de session.",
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
    "question": "Pourquoi renvoyer une Promise non attendue depuis un load de page peut-il activer le streaming ?",
    "options": [
      "Les promesses sont exécutées par le navigateur à partir du HTML sérialisé",
      "La coquille peut s’afficher d’abord et la promesse se résout ensuite dans le composant, par exemple avec {#await}",
      "Le serveur met la promesse en cache pour le visiteur suivant",
      "Les promesses non gérées sont écartées et affichent des données vides"
    ],
    "correctIndex": 1,
    "explanation": "Un load peut renvoyer des promesses en attente afin de ne pas bloquer le rendu, les composants les attendant. Attendre le même travail dans un load de layout retarde au contraire tout ce qui se trouve en dessous.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Que renvoie parent() dans un load de page ?",
    "options": [
      "Les données du propre endpoint +server.js de la page",
      "Les données fusionnées des loads de layout au-dessus de la page",
      "Uniquement les locals définis par les hooks",
      "La Response brute de la requête du document"
    ],
    "correctIndex": 1,
    "explanation": "parent() résout la chaîne accumulée des données de layout. Les routes sœurs ont des chaînes de load distinctes, leurs données ne sont donc jamais visibles via parent().",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Lorsqu’un load appelle fetch(url), quelle dépendance SvelteKit enregistre-t-il automatiquement ?",
    "options": [
      "Uniquement les clés personnalisées depends(), jamais les URL",
      "Le nom de la table de base de données de l’endpoint",
      "Aucune dépendance sauf si depends() est aussi appelé",
      "L’URL récupérée, afin qu’invalidate(url) puisse réexécuter ce load"
    ],
    "correctIndex": 3,
    "explanation": "Les URL récupérées deviennent automatiquement des dépendances suivies. depends('custom') ajoute des clés supplémentaires par-dessus ; il ne remplace pas le suivi des URL.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Que devient un fetch de load en cours lorsque l’utilisateur navigue ailleurs avant sa résolution ?",
    "options": [
      "Il est annulé via le signal AbortSignal de la navigation, pourvu que vous passiez signal à fetch",
      "Il se termine toujours et écrase la nouvelle page",
      "Il est mis en file et rejoué à la navigation suivante",
      "Il fait planter l’onglet avec un rejet non géré"
    ],
    "correctIndex": 0,
    "explanation": "Les loads reçoivent un signal lié à la navigation en cours. Le passer à fetch évite le travail perdu et les résultats périmés quand une navigation plus récente remplace l’ancienne.",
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
    "question": "Quelles valeurs un load serveur peut-il renvoyer et faire sérialiser vers le client ?",
    "options": [
      "Des connexions de base de données actives par référence",
      "Des fonctions que le client exécute ensuite",
      "Des données simples sérialisables telles que des objets, tableaux, Dates et primitifs",
      "Des nœuds DOM créés pendant le rendu serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les résultats des loads serveur traversent le réseau sous forme de données sérialisées. Gardez les poignées de requête et les secrets sur le serveur et ne renvoyez que des formes de données simples.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "En quoi invalidate() diffère-t-il de invalidateAll() après une mutation ?",
    "options": [
      "invalidate() recharge tout le document depuis le serveur",
      "invalidateAll() ne réexécute que le load de la page courante",
      "invalidate(keyOrUrl) réexécute uniquement les loads dépendant de cette clé ou URL ; invalidateAll() réexécute chaque load actif",
      "Ils sont identiques et l’argument est ignoré"
    ],
    "correctIndex": 2,
    "explanation": "L’invalidation ciblée est la primitive de rafraîchissement efficace après une mutation. invalidateAll() est le repli brutal quand les dépendances sont inconnues, au prix de tout récupérer à nouveau.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Quel fetch un load universel doit-il utiliser pour ses propres endpoints API sur le serveur et le client ?",
    "options": [
      "Le fetch passé au load, qui transmet les cookies et résout les endpoints internes sans saut réseau sur le serveur",
      "Le fetch global avec une origine absolue codée en dur",
      "XMLHttpRequest dans onMount",
      "Un import direct de base de données partagé avec +page.js"
    ],
    "correctIndex": 0,
    "explanation": "Le fetch unifié fonctionne pendant le SSR, le prérendu et la navigation côté client. Le fetch global ne peut pas prendre d’URL relative sur le serveur, et les imports de base de données ne peuvent pas être livrés au navigateur.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "api-endpoints"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Quel est le principal avantage de récupérer des données dans une fonction load pendant le SSR plutôt que dans onMount ?",
    "options": [
      "La récupération dans onMount est impossible dans SvelteKit",
      "Les données de load sont stockées automatiquement dans localStorage",
      "Les fonctions load mettent les résultats en cache pour toujours pour tous les utilisateurs",
      "Les données sont présentes dans le HTML rendu côté serveur, ce qui améliore le premier affichage et évite un flash de chargement côté client"
    ],
    "correctIndex": 3,
    "explanation": "Les loads SSR rendent le contenu dans le HTML initial. onMount ne s’exécute qu’après l’hydratation, donc les visiteurs et les robots voient entre-temps une coquille vide.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Que permet le callback cancel() de enhance de faire à un gestionnaire de formulaire avant l’envoi ?",
    "options": [
      "Forcer un rechargement complet de la page au lieu d’AJAX",
      "Annuler entièrement l’envoi, par exemple après l’échec d’une boîte de dialogue de confirmation",
      "Ignorer l’action serveur mais naviguer quand même",
      "Convertir le type de résultat en success"
    ],
    "correctIndex": 1,
    "explanation": "Appeler cancel() dans le callback de soumission de enhance empêche l’envoi de la requête. Sans cela, renvoyer un gestionnaire de résultat ne personnalise que ce qui se passe après l’exécution de l’action.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Quels types de résultats une action de formulaire améliorée peut-elle produire pour le callback de résultat ?",
    "options": [
      "Uniquement success et failure",
      "success, failure, redirect et error",
      "Uniquement HTTP 200 et 500",
      "pending, loading et complete"
    ],
    "correctIndex": 1,
    "explanation": "L’objet result distingue une erreur levée error() d’un fail() renvoyé et d’une redirection. Ne gérer que success laisse surprendre les échecs de validation et les redirections.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Pourquoi un input doit-il avoir un attribut name pour qu’une soumission de formulaire sans JS atteigne une action de formulaire ?",
    "options": [
      "SvelteKit lit les valeurs à partir des id des éléments plutôt que des noms",
      "Enhance insère les champs sans nom avant l’envoi",
      "L’action reçoit tous les inputs quel que soit leur nom",
      "Les contrôles sans nom ne sont pas inclus dans les données de formulaire soumises lorsque le navigateur effectue un POST natif"
    ],
    "correctIndex": 3,
    "explanation": "La soumission native de formulaire n’envoie que les contrôles nommés réussis. Les actions SvelteKit lisent request.formData(), donc les attributs name font partie du contrat.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Pourquoi un formulaire postant vers une action a-t-il normalement besoin de method='POST' même avec use:enhance ?",
    "options": [
      "Les actions ne répondent qu’au POST ; les soumissions GET sont traitées comme une navigation de page ordinaire avec des paramètres de requête",
      "Enhance convertit automatiquement GET en POST",
      "POST n’est requis que pour les inputs de fichier",
      "Les actions GET existent mais sont dépréciées"
    ],
    "correctIndex": 0,
    "explanation": "Les actions de formulaire SvelteKit sont des endpoints POST. Un formulaire GET pilote au contraire un load via url.searchParams, adapté aux pages de recherche mais incapable d’exécuter des actions.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Que se passe-t-il si la validation côté client réussit mais que l’action serveur renvoie fail(400, { error }) pour le même champ ?",
    "options": [
      "Il est ignoré car le client a déjà validé",
      "Il lève une exception et affiche le +error.svelte racine",
      "L’échec est appliqué à la prop form de la page comme tout autre échec, car la validation serveur fait autorité",
      "Il redirige vers la page d’erreur avec le statut 400"
    ],
    "correctIndex": 2,
    "explanation": "fail() sert pour les problèmes de validation attendus et met à jour l’état du formulaire sans frontière d’erreur. Les contrôles côté client ne servent qu’à l’UX ; le serveur doit revalider tout ce qu’il reçoit.",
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
    "question": "Pourquoi redirect() dans une action ou un load doit-il être levé plutôt que renvoyé comme valeur ?",
    "options": [
      "Le renvoyer fonctionnerait mais journaliserait un avertissement",
      "Les redirections sont des réponses HTTP que le navigateur suit depuis JS",
      "Il lève un objet de contrôle spécial Redirect que SvelteKit intercepte pour modifier la réponse/navigation",
      "Il déclenche +error.svelte avec l’URL de redirection"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit utilise le sentinelle Redirect levé pour court-circuiter le rendu. L’attraper dans un try/catch large sans le relancer brise la gestion des redirections.",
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
    "question": "Quelles méthodes un endpoint +server.js peut-il exporter outre GET et POST ?",
    "options": [
      "Les gestionnaires PUT, PATCH, DELETE, OPTIONS et HEAD, chacun correspondant à sa méthode HTTP",
      "Uniquement GET et POST ; les autres exigent une réécriture du framework",
      "Uniquement GET, POST et un gestionnaire générique",
      "Les méthodes sont déduites de request.method dans GET"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit répartit selon le nom de méthode exporté. N’exporter que GET signifie que les autres méthodes n’ont aucun gestionnaire et renvoient une réponse d’erreur.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Que fait l’helper json() de @sveltejs/kit dans un endpoint ?",
    "options": [
      "Analyse le corps JSON de la requête pour vous",
      "Valide la charge utile contre un schéma",
      "Définit automatiquement les en-têtes CORS",
      "Renvoie une Response avec un corps JSON et un type de contenu application/json"
    ],
    "correctIndex": 3,
    "explanation": "json(data, init) est un raccourci pour la réponse API courante. Analyser request.json() et ajouter les en-têtes CORS restent votre responsabilité.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Pourquoi SvelteKit n’ajoute-t-il pas automatiquement les en-têtes CORS aux réponses d’endpoint ?",
    "options": [
      "Parce que les navigateurs ignorent CORS dans les applications SvelteKit",
      "La politique inter-origines est propre à l’application, donc les endpoints (ou un hook handle) doivent définir explicitement Access-Control-Allow-Origin",
      "Les endpoints autorisent toujours toutes les origines par défaut",
      "CORS se configure uniquement dans les paramètres de l’adaptateur"
    ],
    "correctIndex": 1,
    "explanation": "Sans en-têtes explicites, un navigateur bloque les lectures inter-origines même si l’endpoint existe. Les origines restrictives doivent être autorisées par endpoint.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "hooks"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Que doit renvoyer un gestionnaire d’endpoint ?",
    "options": [
      "N’importe quel objet simple, qui sera sérialisé automatiquement",
      "Un objet Response (directement, ou via des helpers tels que json(), text() ou redirect())",
      "undefined pour signaler un 200 vide",
      "Uniquement une chaîne, qui deviendra du HTML"
    ],
    "correctIndex": 1,
    "explanation": "Les gestionnaires doivent produire une Response ; renvoyer des données simples relève des fonctions load. Ne rien renvoyer se manifeste comme une erreur serveur.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "En quoi resolve(event, { transformPageChunk }) dans handle diffère-t-il du simple resolve(event) ?",
    "options": [
      "Il modifie la route avant la correspondance",
      "Il récupère tôt des assets externes",
      "Il désactive le SSR pour cette requête",
      "Il permet à handle de réécrire en streaming les morceaux du HTML rendu avant l’envoi, par exemple en injectant un nonce ou un commentaire"
    ],
    "correctIndex": 3,
    "explanation": "transformPageChunk traite le HTML à mesure qu’il est diffusé. Les frontières de morceaux sont des détails d’implémentation, donc les remplacements doivent tolérer un texte coupé entre morceaux.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Pourquoi est-il sûr de stocker l’utilisateur courant dans event.locals dans handle ?",
    "options": [
      "Les locals vivent sur l’objet event propre à la requête, donc des utilisateurs concurrents ne les partagent jamais",
      "Les locals sont stockés dans un global partagé par toutes les requêtes",
      "Les locals persistent automatiquement en base de données",
      "Les locals sont envoyés au navigateur sous forme de cookies"
    ],
    "correctIndex": 0,
    "explanation": "Chaque requête reçoit son propre objet event et locals. C’est exactement pourquoi le chargement de session appartient à handle plutôt qu’à des variables au niveau module.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Que signifie le retour de undefined par reroute lorsqu’il est appelé pour une URL ?",
    "options": [
      "La requête est rejetée avec un 404",
      "La page racine est affichée à la place",
      "Aucune réécriture n’a lieu et la correspondance de route normale continue pour cette URL",
      "La correspondance redémarre depuis la première route uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer une chaîne réécrit le pathname pour la correspondance ; ne rien renvoyer le laisse inchangé. Cela fait des réécritures conditionnelles une simple clause garde.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Quel fichier de hook exporte handleError pour les erreurs pendant l’hydratation et la navigation côté client ?",
    "options": [
      "src/hooks.server.js",
      "src/error.client.js",
      "src/hooks.client.js",
      "Le script module de +error.svelte"
    ],
    "correctIndex": 2,
    "explanation": "Les erreurs côté client surviennent dans le navigateur, donc leur hook de signalement vit côté client. Le handleError serveur couvre les échecs de load et d’endpoint sur le serveur.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Que doit faire handle avec les résultats de resolve(event) lorsqu’il ajoute des en-têtes de sécurité ?",
    "options": [
      "Attendre resolve, définir les en-têtes sur la Response renvoyée, et renvoyer cette même Response",
      "Créer une Response toute nouvelle en ne copiant que le corps",
      "Définir les en-têtes sur event.request à la place",
      "Appeler resolve deux fois, une fois par en-tête"
    ],
    "correctIndex": 0,
    "explanation": "Les en-têtes doivent être ajoutés à la réponse réelle qui sera envoyée. Reconstruire une Response risque de perdre le statut, les cookies et le comportement de corps diffusé.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Pourquoi les hooks sequence() doivent-ils appeler le resolve fourni plutôt que le handle d’origine directement ?",
    "options": [
      "Pour exécuter les hooks en parallèle plutôt qu’en ordre",
      "Parce que les appels directs sont ignorés après init",
      "Il ajoute automatiquement les en-têtes CORS",
      "Afin que les hooks ultérieurs de la chaîne (et leurs modifications de locals/en-têtes) enveloppent toujours la réponse éventuelle"
    ],
    "correctIndex": 3,
    "explanation": "sequence compose les fonctions handle où chacune enveloppe la suivante. Ignorer le resolve transmis brise l’ordre, les locals et la décoration des en-têtes.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Qu’affecte la configuration kit.prerender.entries (par exemple des entries listant un motif de route) ?",
    "options": [
      "Quels fichiers sont copiés dans le bundle client",
      "Quels motifs de route le prérendeur visite en suivant les liens et les entries explicites au moment de la compilation",
      "La mise en cache SSR à l’exécution de chaque page",
      "Quels endpoints acceptent la pré-vérification CORS"
    ],
    "correctIndex": 1,
    "explanation": "Les entries de prérendu amorcent l’exploration à la compilation. Les routes dynamiques ont toujours besoin de liens découvrables ou d’un export entries() pour énumérer leurs pages concrètes.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "ssr-prerendering",
      "sveltekit-config"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "En quoi entries() dans le +page.server.js d’une route dynamique diffère-t-il de l’exploration des liens pendant le prérendu ?",
    "options": [
      "Il liste les URL du sitemap pour les moteurs de recherche uniquement",
      "Il énumère explicitement les valeurs de paramètres concrètes à prérendre, même si aucune page ne pointe vers elles",
      "Il est appelé à l’exécution à chaque requête",
      "Il remplace la nécessité de prerender=true partout"
    ],
    "correctIndex": 1,
    "explanation": "entries() est le moyen déterministe de prérendre des routes dynamiques dont les URL ne peuvent pas être découvertes par exploration. L’exploration de liens et entries() se complètent.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Quel est l’effet de export const prerender = 'auto' sur une page à laquelle rien ne pointe pendant l’exploration de compilation ?",
    "options": [
      "Il force un échec de compilation jusqu’à ce qu’elle soit liée",
      "Il prérend toujours comme prerender=true",
      "Il désactive le SSR pour cette page",
      "Il peut rester non prérendu et être servi par l’adaptateur serveur à l’exécution au lieu de faire échouer la compilation"
    ],
    "correctIndex": 3,
    "explanation": "Avec 'auto', le prérendu est tenté lorsqu’elle est atteignable, mais l’impossibilité de l’atteindre n’est pas fatale. Le simple true est plus strict et fait des pages dynamiques inatteignables un problème de compilation.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Quelle option de page n’appartient qu’aux fichiers load universels (+page.js/+layout.js) ou à +server.js, et non à +page.svelte ?",
    "options": [
      "prerender, ssr et csr (et trailingSlash) doivent être exportés depuis les fichiers JS/serveur de la route",
      "Les paramètres handleError",
      "Les props de composant",
      "Les résultats d’action de formulaire"
    ],
    "correctIndex": 0,
    "explanation": "Les options de page sont lues par le routeur avant le rendu, donc elles vivent dans les fichiers .js à côté du composant. Les exporter depuis +page.svelte n’a aucun effet.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Que contrôle l’option strict d’adapter-static ?",
    "options": [
      "Si les barres obliques finales sont imposées",
      "La compression des assets statiques",
      "Si la compilation échoue lorsque des routes dynamiques ne sont pas prérendues et qu’aucun fallback n’est configuré",
      "Le port pour preview"
    ],
    "correctIndex": 2,
    "explanation": "strict fait remonter tôt les erreurs de déploiement : une route dynamique sans prérendu ni fallback renverrait un 404 sur un hébergeur statique. Le désactiver permet de livrer délibérément une coquille SPA.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Que modifie l’option files dans la config kit (kit.files) ?",
    "options": [
      "Uniquement les fichiers copiés dans dist",
      "La découverte des fichiers de test pour Vitest",
      "Les emplacements que SvelteKit analyse pour les routes, le code lib, les hooks et les fichiers de service worker",
      "Les motifs d’inclusion de publication de package"
    ],
    "correctIndex": 2,
    "explanation": "kit.files personnalise la structure du projet elle-même, par exemple en déplaçant les routes hors de src/routes. Les valeurs par défaut suivent la disposition standard du template.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Que contrôle kit.env.publicPrefix (PUBLIC_ par défaut) ?",
    "options": [
      "Quelles variables d’environnement sont exposées au code client via les modules $env",
      "Quelles variables Vitest charge",
      "Le préfixe des propriétés personnalisées CSS",
      "Les noms de cookies de session"
    ],
    "correctIndex": 0,
    "explanation": "Changer le préfixe modifie la séparation client/serveur pour les variables d’environnement. Les secrets ne doivent jamais lui correspondre, quelle que soit sa valeur.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Quelle est la différence à l’exécution entre $env/dynamic/public (import d’objet) et $env/static/public ?",
    "options": [
      "Les valeurs publiques statiques se mettent à jour sans recompilation",
      "Les valeurs publiques dynamiques sont réservées au client et les statiques au serveur",
      "Il n’y a aucune différence ; les deux relèvent de la compilation",
      "Les valeurs publiques dynamiques sont lues depuis l’environnement lorsque le code serveur s’exécute, tandis que les valeurs publiques statiques sont intégrées à la compilation"
    ],
    "correctIndex": 3,
    "explanation": "Les imports statiques intègrent les valeurs au bundle ; les imports dynamiques lisent process.env à l’exécution afin qu’une seule compilation puisse être promue entre environnements. Les deux n’exposent que les noms préfixés public.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Pourquoi une page prérendue peut-elle intégrer un secret de compilation alors que le secret reste sur le serveur à l’exécution ?",
    "options": [
      "Les pages prérendues sont chiffrées avec le secret",
      "Le prérendu exécute les loads serveur pendant la compilation, donc tout ce qu’ils renvoient est écrit dans du HTML/JSON statique",
      "La compilation supprime automatiquement les secrets de la sortie",
      "L’hébergement statique masque le source des pages aux visiteurs"
    ],
    "correctIndex": 1,
    "explanation": "L’exécution à la compilation signifie que les données de compilation deviennent une sortie publique. Traitez le contenu prérendu comme du contenu publié, secrets inclus.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Quelle classe de codes de statut error(status, body) accepte-t-elle dans SvelteKit ?",
    "options": [
      "N’importe quel statut, y compris 200 pour les erreurs douces",
      "Les statuts d’erreur de 400 à 599 ; les valeurs 2xx/3xx sont rejetées",
      "Uniquement 404 et 500",
      "Uniquement les erreurs serveur 5xx"
    ],
    "correctIndex": 1,
    "explanation": "error() modélise les erreurs HTTP rendues par +error.svelte. Les résultats de succès appartiennent aux retours normaux, et les redirections aux redirect() levés.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Comment une action doit-elle gérer un Redirect levé dans un try/catch autour d’un appel de base de données ?",
    "options": [
      "L’avaler et renvoyer fail(500)",
      "Le convertir manuellement en réponse JSON",
      "Le laisser remonter à +error.svelte comme page d’erreur",
      "Relancer les objets Redirect (ou vérifier instanceof) afin que SvelteKit puisse effectuer la redirection"
    ],
    "correctIndex": 3,
    "explanation": "Les blocs catch larges sont un moyen classique de briser les redirections. Relancer les objets de contrôle de flux de @sveltejs/kit maintient la navigation fonctionnelle.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Que permet SameSite=Lax par rapport à SameSite=Strict pour un cookie de session ?",
    "options": [
      "Lax autorise le cookie lors des navigations GET intersites de niveau supérieur (par exemple en suivant un lien vers votre site), Strict ne l’envoie jamais sur un autre site",
      "Lax l’envoie aussi sur chaque POST intersite",
      "Strict ne sert qu’au développement localhost",
      "SameSite n’a aucun effet sur les cookies"
    ],
    "correctIndex": 0,
    "explanation": "Le choix Lax/Strict arbitre entre l’exposition CSRF et la commodité de se connecter via un lien. Les cookies de session pour les POST de formulaires comptent sur Lax pour les envoyer encore sur les requêtes de même site.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Pourquoi faire pivoter l’id de session après connexion ou changement de privilège ?",
    "options": [
      "Parce que les cookies expirent après une lecture",
      "Pour changer l’attribut SameSite du cookie",
      "Pour invalider tout identifiant de session pré-connexion (possiblement fixé) et forcer un identifiant authentifié neuf",
      "Afin que locals.user se mette à jour sans rechargement"
    ],
    "correctIndex": 2,
    "explanation": "Les attaques par fixation de session plantent un identifiant connu avant la connexion ; le faire pivoter à l’authentification les déjoue. Émettez un nouvel id et invalidez l’ancienne session côté serveur.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "hooks"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Que renvoie goto() et pourquoi est-ce important après la connexion ?",
    "options": [
      "Immédiatement avec la chaîne d’URL cible",
      "Rien ; il bloque le fil jusqu’au load",
      "Une Promise qui se résout lorsque la navigation se termine, afin que les appelants puissent attendre la nouvelle page avant de continuer",
      "La Response HTTP de la nouvelle page"
    ],
    "correctIndex": 2,
    "explanation": "Attendre goto permet au code de séquencer les mises à jour d’UI après l’établissement du routage. Un goto en arrière-plan convient aux clics mais entre en course avec la logique de suivi programmatique.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "cookies-and-session"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Que fait data-sveltekit-preload-code='viewport' sur un lien, différemment du préchargement au survol par défaut des données ?",
    "options": [
      "Il précharge le code JavaScript de la route lorsque le lien entre dans la fenêtre d’affichage, plutôt que d’attendre le survol",
      "Il précharge les données de chaque lien de la page",
      "Il désactive la décomposition du code pour cette page",
      "Il récupère le HTML de la page pour les robots"
    ],
    "correctIndex": 0,
    "explanation": "Le préchargement de code réchauffe le cache de morceaux ; le préchargement de données exécute en outre les fonctions load. Le préchargement de code au viewport convient aux menus de navigation immédiatement visibles.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Code : la route src/routes/docs/<matcher> est littéralement src/routes/docs/[page=positive]/+page.svelte avec src/params/positive.js exportant match = (p) => /^\\d+$/.test(p). Visiter /docs/abc fait quoi ?",
    "options": [
      "Correspond avec params.page='abc' car les matchers n’affectent que les types",
      "Correspond et lève une erreur de validation",
      "Redirige vers /docs/1",
      "Ne correspond pas à cette route, donc passe aux autres routes ou à un 404"
    ],
    "correctIndex": 3,
    "explanation": "Le matcher conditionne la correspondance à l’exécution. Les segments non numériques ne sont simplement pas cette route, ce qui permet au même patron de répartir vers différentes pages.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Fichiers : src/routes/(shop)/cart/+page.svelte et src/routes/(shop)/+layout.svelte, plus le +layout.svelte racine. Visiter /cart affiche le layout de la boutique dans le layout racine, avec l’URL...",
    "options": [
      "'/ (shop)/cart'",
      "pathname '/cart' (le nom du groupe n’apparaît jamais)",
      "'/shop/cart'",
      "'/cart' seulement après une redirection"
    ],
    "correctIndex": 1,
    "explanation": "Les groupes organisent les fichiers sans entrer dans l’URL. Les layouts imbriqués s’appliquent toujours par ascendance de dossiers, dossier groupe inclus.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Snippet dans +page.svelte (Svelte 5) : let { data } = $props(); utilisant data.user.name mais +page.server.js renvoie { user: null } pour les visiteurs anonymes. Rendu de la page anonyme...",
    "options": [
      "La prop data est undefined donc le composant ne s’affiche jamais",
      "Lève une erreur à l’exécution en lisant name de null sauf garde",
      "SvelteKit substitue un objet user vide",
      "TypeScript supprime l’accès à la compilation"
    ],
    "correctIndex": 1,
    "explanation": "Les données de load sont sérialisées exactement comme renvoyées ; null reste null. Protégez les champs nullables dans le markup ou normalisez-les dans le load.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit-config"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Code : export async function load({ parent, fetch }) { const { token } = await parent(); return fetch('/api/me', { headers: { authorization: token } }).then(r => r.json()); } où le load de layout renvoie { token }. Le load de page reçoit le token parce que...",
    "options": [
      "fetch injecte automatiquement les données parent",
      "les locals sont fusionnés dans parent()",
      "Le load de page importe le fichier de load du layout",
      "parent() fusionne les loads de layout au-dessus de la page"
    ],
    "correctIndex": 3,
    "explanation": "parent() est le canal explicite des données de layout vers les loads de page. La transmission de l’autorisation reste ici côté serveur car ce load est un load serveur.",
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
    "question": "Code : <a href='/reports' data-sveltekit-preload-data='tap'>. Quand le préchargement des données de reports commence-t-il ?",
    "options": [
      "Au tap/clic du lien, avant la fin de la navigation",
      "Au chargement de la page pour chaque lien de ce type",
      "Lorsque le lien entre dans la fenêtre d’affichage",
      "Jamais ; tap désactive le préchargement"
    ],
    "correctIndex": 0,
    "explanation": "preload-data='tap' sert aux flux tactiles d’abord où le survol n’existe pas. Le préchargement par survol par défaut ne se déclencherait jamais sur de tels appareils.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Code : let { data } = $props(); dans +layout.svelte, et le +layout.server.js frère renvoie { title: 'Admin' }. L’en-tête du layout utilisant data.title affiche...",
    "options": [
      "'undefined' car data ne va qu’aux pages",
      "Le titre de la page à la place",
      "'Admin', depuis le load du layout fusionné dans la prop data du layout",
      "Seulement après une navigation côté client"
    ],
    "correctIndex": 2,
    "explanation": "Les loads de layout alimentent directement leur propre composant de layout. Les pages enfants héritent aussi des mêmes valeurs via la chaîne de données fusionnées.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Snippet : export const actions = { delete: async ({ request, cookies }) => { const d = await request.formData(); const id = d.get('id'); /* ... */ } } et le formulaire poste vers ?/delete avec un input caché name='id' value='7'. L’action voit id comme...",
    "options": [
      "7 (nombre) analysé automatiquement",
      "undefined car les inputs cachés ne sont pas soumis",
      "'7' (une chaîne depuis FormData)",
      "Un objet File"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs FormData sont des chaînes ou des Files ; analyser les nombres vous incombe. Les inputs nommés cachés sont soumis comme tout autre contrôle réussi.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Code : use:enhance={({ cancel, formData }) => { if (!confirm('Delete?')) { cancel(); return; } }} sur un formulaire de suppression. L’utilisateur clique Cancel dans confirm ; l’action...",
    "options": [
      "Ne s’exécute jamais ; aucune requête n’est envoyée",
      "S’exécute mais son résultat est écarté",
      "S’exécute avec un formData vide",
      "S’exécute et redirige vers la même page"
    ],
    "correctIndex": 0,
    "explanation": "cancel() annule la soumission avant tout fetch ou navigation. C’est l’endroit pris en charge pour les boîtes de dialogue de confirmation dans les formulaires améliorés.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Snippet : <form method='POST' action='?/save' use:enhance> où save renvoie { saved: true } et la page lit form?.saved. Sans JavaScript, la soumission affiche saved parce que...",
    "options": [
      "Enhance est polyfillé par le navigateur",
      "L’action s’exécute deux fois, une fois par mode",
      "SvelteKit sert une page de succès en cache",
      "Le navigateur effectue un POST normal et reçoit la page réaffichée avec les données du formulaire"
    ],
    "correctIndex": 3,
    "explanation": "L’amélioration progressive signifie que le chemin POST simple doit fonctionner seul. Enhance intercepte seulement la même soumission pour éviter un rechargement complet.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Code dans +server.js : export async function DELETE({ params }) { return new Response(null, { status: 204 }); } à /api/items/[id]. Une requête DELETE du client reçoit...",
    "options": [
      "200 avec le JSON { deleted: true }",
      "204 No Content avec un corps vide",
      "405 parce que DELETE exige une action de formulaire",
      "Une redirection vers la page des items"
    ],
    "correctIndex": 1,
    "explanation": "Les endpoints peuvent renvoyer n’importe quelle Response, y compris un 204 vide. Le statut et le corps sont entièrement au choix du gestionnaire.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Code : export function GET() { return json({ ok: true }, { headers: { 'x-app': 'v1' } }); } dans +server.js. Chaque réponse GET porte...",
    "options": [
      "L’en-tête seulement sur le rendu serveur",
      "Le corps JSON plus l’en-tête x-app: v1",
      "Des en-têtes CORS en plus automatiquement",
      "Set-Cookie pour x-app"
    ],
    "correctIndex": 1,
    "explanation": "L’argument init de json() est passé au constructeur Response. CORS n’est pas ajouté sauf si vous définissez vous-même ces en-têtes.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Snippet dans hooks.server.js : export async function handle({ event, resolve }) { const res = await resolve(event); res.headers.append('set-cookie', 'seen=1; Path=/'); return res; } Effet sur les réponses...",
    "options": [
      "Échoue car les endpoints ne peuvent pas définir de cookies dans handle",
      "Définit le cookie uniquement sur les redirections",
      "Remplace tout Set-Cookie de cookies.set",
      "Ajoute un en-tête cookie seen=1 aux réponses de pages (manuel, contournant l’API cookies)"
    ],
    "correctIndex": 3,
    "explanation": "Ajouter des en-têtes Set-Cookie bruts fonctionne mais contourne la sérialisation des cookies de SvelteKit. Préférez event.cookies.set dans les loads/actions/endpoints pour des attributs corrects.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Code : export function reroute({ url }) { if (url.pathname.startsWith('/legacy/')) return '/modern' + url.pathname.slice(8); } Visiter /legacy/blog/hello correspond à la route...",
    "options": [
      "/modern/blog/hello",
      "/legacy/blog/hello (inchangée)",
      "/modern (réécriture racine de type requête)",
      "404 car reroute ne peut pas conserver les suffixes"
    ],
    "correctIndex": 0,
    "explanation": "reroute renvoie le pathname utilisé pour la correspondance, suffixe inclus. L’URL visible dans la barre d’adresse reste /legacy/blog/hello sauf si la navigation la modifie.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Snippet : const res = await resolve(event, { transformPageChunk: ({ html }) => html.replace('<!--app-->', '<!--app v2-->') }); dans handle. Les visiteurs reçoivent...",
    "options": [
      "Une erreur de compilation car les morceaux sont scellés",
      "Le remplacement seulement dans view-source après l’hydratation",
      "Du HTML avec l’espace réservé remplacé, appliqué par morceau diffusé",
      "Un double remplacement pour chaque morceau"
    ],
    "correctIndex": 2,
    "explanation": "transformPageChunk réécrit les morceaux de HTML rendu ; un espace réservé présent dans un morceau est remplacé une fois. Les motifs susceptibles d’être coupés exigent de la prudence.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Code : export const prerender = true; dans src/routes/api/feed/+server.js, le gestionnaire GET renvoie fetch('https://news.example/rss').text(). À la compilation, l’endpoint...",
    "options": [
      "S’exécute à chaque requête comme le SSR normal",
      "Échoue car les endpoints ne peuvent pas être prérendus",
      "Est récupéré une fois et écrit comme fichier statique ; les requêtes à l’exécution servent cet instantané",
      "Est appelé par les robots pendant l’exploration"
    ],
    "correctIndex": 2,
    "explanation": "Les endpoints GET prérendables deviennent des réponses statiques. La fraîcheur du flux dépend alors de la fréquence de recompilation, non du moment de la requête.",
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
    "question": "Configuration : kit: { prerender: { entries: ['/about', '/blog/[slug]'] } } avec une page [slug] dont l’export entries() manque. Les pages de slug dynamiques...",
    "options": [
      "Ne peuvent pas être découvertes pour ces slugs sauf si liées pendant l’exploration, donc le prérendeur peut avertir/échouer pour elles",
      "Sont générées automatiquement pour les slugs 1..100",
      "Copient l’entry /about par slug",
      "Retombent sur le CSR à l’exécution sur l’hébergement statique"
    ],
    "correctIndex": 0,
    "explanation": "Les entries explicites et les exports entries() servent à énumérer les URL dynamiques concrètes. Les motifs entre crochets n’inventent pas à eux seuls les valeurs de paramètres.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "ssr-prerendering"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Code : import { PUBLIC_API_URL } from '$env/static/public'; avec PUBLIC_API_URL non défini en compilation de production. La valeur importée est...",
    "options": [
      "Une recherche process.env à l’exécution à chaque requête",
      "Une erreur de compilation dans toutes les configurations",
      "La chaîne 'PUBLIC_API_URL'",
      "undefined à la compilation (et la page doit le gérer)"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs publiques statiques sont intégrées depuis l’environnement de compilation ; les absentes valent undefined, non relues ensuite. Validez tôt les variables requises ou utilisez les modules dynamiques pour les valeurs d’exécution.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Snippet : export const ssr = false; export const prerender = 'auto'; sur une page liée depuis l’accueil. Pendant la compilation, le prérendeur...",
    "options": [
      "Fait échouer la compilation car ssr=false interdit le prérendu",
      "Peut prérendre une coquille SPA vide pour elle qui s’hydratera côté client",
      "Explore et rend un HTML complet sans JS",
      "La sert uniquement via l’adaptateur Node"
    ],
    "correctIndex": 1,
    "explanation": "ssr=false plus le prérendu donne une coquille statique ; le contenu s’affiche après le chargement du JS. C’est la configuration SPA classique, avec son compromis SEO.",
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
    "question": "Code : try { await db.save(x); } catch (e) { throw error(502, 'Save failed'); } dans une action, puis la page intercepte via +error.svelte. Le résultat d’action vu par use:enhance est...",
    "options": [
      "result.type === 'failure' comme fail()",
      "result.type === 'error' avec le statut 502",
      "Un résultat de succès avec des données null",
      "Une exception côté client"
    ],
    "correctIndex": 1,
    "explanation": "error() produit un résultat d’erreur (et une page d’erreur sans enhance), distinct du résultat d’échec de validation attendue de fail(). La visibilité du message suit les règles normales d’erreur.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Snippet : export async function load({ cookies }) { const id = cookies.get('prefs'); return { prefs: id ? JSON.parse(id) : {} }; } cookies.get renvoie...",
    "options": [
      "Un objet analysé automatiquement",
      "Tous les cookies comme un tableau",
      "L’en-tête Set-Cookie brut",
      "La chaîne de valeur de cookie décodée, ou undefined si absent"
    ],
    "correctIndex": 3,
    "explanation": "cookies.get renvoie une seule chaîne décodée. L’analyse et la validation de son contenu relèvent de l’application.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "load-functions"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Configuration : adapter-static avec fallback 'index.html' et strict false ; l’utilisateur accède directement à /users/42 où users/[id] est un SSR dynamique. Sur l’hébergeur statique, la requête...",
    "options": [
      "Sert la coquille de fallback, puis le routage côté client prend le relais",
      "Renvoie un 404 dur de l’hébergeur",
      "Exécute automatiquement le load serveur en edge",
      "Redirige vers /users"
    ],
    "correctIndex": 0,
    "explanation": "Un fallback transforme les chemins inconnus en coquille SPA. Les chargements de données après hydratation doivent donc fonctionner côté client ou contre une API externe.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "ssr-prerendering"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Snippet Vitest : import { load } from './+page.server.js'; vi.mock('$env/dynamic/private', () => ({ env: { KEY: 'test' } })); Qu’est-ce qui est simulé et pourquoi ?",
    "options": [
      "Le pilote de base de données pour éviter le réseau en CI",
      "Le navigateur de Playwright",
      "Le module env de SvelteKit, car les tests unitaires ne s’exécutent pas dans un contexte serveur SvelteKit",
      "Le fetch utilisé par le navigateur uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les modules env sont résolus par les plugins SvelteKit/Vite. Les simuler isole la logique pure de load de la configuration de déploiement.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "environment-variables"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Snippet de configuration Playwright : use: { baseURL: 'http://localhost:4173' } avec webServer command 'npm run build && npm run preview'. Les tests appelant page.goto('/login') touchent...",
    "options": [
      "Le serveur de développement Vite sur 5173",
      "Une URL de staging déployée",
      "Le serveur preview de production sur le port 4173",
      "Le serveur de sortie de compilation adapter-node"
    ],
    "correctIndex": 2,
    "explanation": "Preview sert l’application compilée, plus proche de la production que le dev. baseURL fait fonctionner les appels goto relatifs à la route contre lui.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Code : type Params = import('./$types').RouteParams; dans src/routes/blog/[slug]/+page.server.js utilisé pour load({ params }: { params: Params }). params.slug est typé comme...",
    "options": [
      "string, dérivé du nom du segment [slug]",
      "number parce que les slugs semblent numériques",
      "{ slug: string } objet imbriqué",
      "unknown exigeant un cast"
    ],
    "correctIndex": 0,
    "explanation": "RouteParams généré reflète les noms de segments de la route. Il ne restreint pas les valeurs au-delà de string (les matchers ne modifient pas le type TS).",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "app.d.ts : interface Error { message: string; code: string } dans declare namespace App. Où ce type apparaît-il ?",
    "options": [
      "Seulement dans la documentation du type de retour de handleError",
      "Dans le type de retour de cookies.get",
      "Nulle part ; App.Error est ignoré",
      "Dans $page.error et les props de +error.svelte, donc error.code est typé"
    ],
    "correctIndex": 3,
    "explanation": "Personnaliser App.Error façonne le contrat du corps d’erreur dans les loads, endpoints et pages d’erreur. Gardez-le synchronisé avec ce que handleError renvoie.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Code : await goto('/dashboard', { replaceState: true }) après la soumission de connexion. L’URL de connexion dans l’historique est...",
    "options": [
      "Conservée sous le tableau de bord dans l’historique",
      "Remplacée par /dashboard, donc Back ne ramène pas au formulaire de connexion",
      "Supprimée de la session serveur",
      "Utilisée comme cible de redirection au rafraîchissement"
    ],
    "correctIndex": 1,
    "explanation": "replaceState remplace l’entrée d’historique courante au lieu d’en pousser une. C’est le choix standard de navigation après connexion/soumission.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Snippet : <a href='/slow' data-sveltekit-preload-code='off'> le lien est survolé sur bureau. SvelteKit fera quand même...",
    "options": [
      "Ne jamais charger le morceau JS de la route",
      "Exécuter le load de la route lente à la navigation par clic, juste sans préchargement de code au survol",
      "Récupérer le HTML de la page avec un rechargement complet",
      "Ignorer entièrement ses fonctions load"
    ],
    "correctIndex": 1,
    "explanation": "preload-code='off' désactive seulement le préchargement du morceau JS. Cliquer effectue toujours une navigation côté client et un chargement de données normaux.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Code : export async function load({ fetch, signal }) { const r = await fetch('/api/x', { signal }); return { x: await r.json() }; } L’utilisateur navigue ailleurs pendant la récupération. Résultat de r.json()...",
    "options": [
      "Renvoie un JSON partiel pour l’ancienne page",
      "Réessaie automatiquement sur la nouvelle page",
      "Lève error(404) dans +error.svelte",
      "Le fetch rejette avec un AbortError que SvelteKit traite comme une navigation annulée"
    ],
    "correctIndex": 3,
    "explanation": "Passer le signal du load permet la propagation de l’annulation. SvelteKit traite discrètement les loads annulés des navigations remplacées.",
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
    "question": "Code : depends('app:theme'); export const load = () => ({ theme: 'dark' }); dans le +layout.js racine, et un composant appelle invalidate('app:theme'). Effet...",
    "options": [
      "Le load du layout racine se réexécute et le thème se propage aux pages",
      "Seuls les loads de page se réexécutent",
      "Tout le document se recharge",
      "Rien, depends ne fonctionne que dans les loads de page"
    ],
    "correctIndex": 0,
    "explanation": "depends() fonctionne aussi dans les loads de layout. L’invalidation ciblée réexécute exactement les loads ayant déclaré cette clé.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Snippet : const { data } = await parent(); dans +layout.server.js à la route racine. parent() se résout vers...",
    "options": [
      "Les données du load de page (enfant au-dessus du parent)",
      "locals fusionnés avec cookies",
      "Un objet vide, car le layout racine n’a pas de layout au-dessus",
      "Une erreur levée exigeant try/catch"
    ],
    "correctIndex": 2,
    "explanation": "La racine n’a pas d’ancêtres, donc les données parent sont vides. Appeler parent() là est inoffensif mais inutile.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Code : <form method='GET' action='/search'><input name='q'></form> soumis avec q=hats dans un navigateur sans JS. Le load de la page de recherche voit...",
    "options": [
      "request.formData().get('q')",
      "Aucun q, car les formulaires GET exigent enhance",
      "url.searchParams.get('q') === 'hats'",
      "La prop form d’une action"
    ],
    "correctIndex": 2,
    "explanation": "Les formulaires GET naviguent avec des chaînes de requête ; les loads les lisent depuis url. Les actions sont POST uniquement, donc la recherche GET appartient au load, pas aux actions.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Code : const tags = data.getAll('tag'); data est un FormData de cases à cocher nommées 'tag', aucune cochée. tags est...",
    "options": [
      "Un tableau vide",
      "[null]",
      "undefined",
      "[''] avec une chaîne vide"
    ],
    "correctIndex": 0,
    "explanation": "getAll renvoie [] quand rien ne correspond. Protégez avec des vérifications de longueur plutôt que des hypothèses de vérité.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Snippet : if (result.type === 'redirect') await goto(result.location); dans un gestionnaire de résultat enhance personnalisé qui appelle aussi update(). Meilleure pratique...",
    "options": [
      "Toujours appeler update() avant goto",
      "Convertir la redirection en résultat failure",
      "Appeler applyAction deux fois pour être sûr",
      "Laisser la gestion par défaut effectuer la redirection ; n’appeler update() que pour les résultats success/failure que vous gérez"
    ],
    "correctIndex": 3,
    "explanation": "applyAction implémente déjà la navigation par redirection. Les gestionnaires personnalisés ne doivent pas le combattre avec un goto manuel après update().",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Code : export const actions = { default: async () => { redirect(303, '/done'); } } mais la ligne qui lève est dans try { ... } catch { return fail(400, { error: 'x' }); }. L’utilisateur soumet des données valides...",
    "options": [
      "La redirection l’emporte car elle est levée en premier",
      "La redirection tombe aussi dans catch et devient un échec sauf si Redirect est relancé",
      "SvelteKit la déballe avant l’exécution de catch",
      "Le bloc try est ignoré pour les redirections"
    ],
    "correctIndex": 1,
    "explanation": "Redirect est un objet de contrôle levé ; des catch négligents l’avalent. Relancez instanceof Redirect (ou laissez passer les helpers kit).",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Snippet d’endpoint : export function GET({ request }) { return text(request.headers.get('accept-language') ?? 'en'); } en important text depuis '@sveltejs/kit'. Type de contenu de la réponse...",
    "options": [
      "application/json automatiquement",
      "text/plain (sauf si vous surchargez les en-têtes)",
      "text/html comme une page",
      "D’après l’en-tête Accept"
    ],
    "correctIndex": 1,
    "explanation": "text() définit un type de contenu texte brut. Choisir des réponses HTML ou JSON est explicite via les helpers ou des en-têtes manuels.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Code : export async function PUT({ request }) { const b = await request.json(); ... } Le client envoie un PUT à une route n’exportant que GET et POST. SvelteKit répond...",
    "options": [
      "404 parce que la route n’existe pas",
      "Exécute POST comme repli",
      "501 Not Implemented",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "Les gestionnaires de méthode manquants produisent un 405 pour les routes connues. Le 404 est réservé aux chemins sans correspondance.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Snippet dans le load de +page.server.js : setHeaders({ 'cache-control': 'public, max-age=60' }). Cela définit les en-têtes sur...",
    "options": [
      "La réponse du document pour ce rendu de page",
      "Chaque asset statique pour toujours",
      "Seulement les sous-requêtes fetch()",
      "Le cache du routeur client"
    ],
    "correctIndex": 0,
    "explanation": "setHeaders marque la réponse courante. La mise en cache CDN s’applique ensuite à cette réponse sous réserve des règles de l’adaptateur/hébergeur.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Code : cookies.set('theme', 'dark', { path: '/', maxAge: 60 * 60 * 24, sameSite: 'lax' }); dans un load serveur. Le navigateur conserve theme pendant...",
    "options": [
      "Jusqu’à la fermeture du navigateur (cookie de session)",
      "Pour toujours sauf suppression",
      "Un jour, pour les chemins sous /, envoyé sur les GET intersites de niveau supérieur",
      "Uniquement sur les pages https car secure est actif par défaut"
    ],
    "correctIndex": 2,
    "explanation": "maxAge (secondes) le rend persistant ; sans secure il peut aussi voyager en http. Path et SameSite déterminent où il est envoyé.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Code : const session = cookies.get('session'); const user = session ? await db.userBySession(session) : null; event.locals.user = user; dans handle, puis un load lit locals.user. Pour les visiteurs anonymes, locals.user est...",
    "options": [
      "undefined car handle renvoie tôt",
      "Une erreur levée de la recherche en base",
      "null, défini explicitement pour chaque requête",
      "L’utilisateur en cache du visiteur précédent"
    ],
    "correctIndex": 2,
    "explanation": "Définir locals sur chaque chemin de code évite de fuiter une identité périmée. Les caches au niveau module sans clé sont un risque de fuite entre utilisateurs.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Configuration : kit: { csrf: { checkOrigin: true } } et un formulaire POST intersite vers une action. SvelteKit répond...",
    "options": [
      "403 Forbidden car Origin ne correspond pas à Host",
      "Exécute l’action avec un avertissement",
      "Redirige vers /403",
      "Exige seulement un en-tête Referer"
    ],
    "correctIndex": 0,
    "explanation": "La vérification d’origine bloque par défaut les POST de formulaires CSRF classiques. Les POST de formulaires inter-origines légitimes exigent une configuration explicite d’origine/proxy de confiance.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "form-actions"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Snippet : kit: { files: { hooks: { server: 'src/server/hooks.server.js' } } } Effet...",
    "options": [
      "Déplace toutes les routes sous src/server",
      "Désactive les hooks par défaut",
      "Modifie la découverte de tests",
      "Les hooks sont chargés depuis le chemin personnalisé au lieu de src/hooks.server.js"
    ],
    "correctIndex": 3,
    "explanation": "kit.files re-pointe les fichiers d’entrée du framework. Tout ce qui importe les hooks relativement doit utiliser le nouvel emplacement de façon cohérente.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "hooks"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Code : import { env } from '$env/dynamic/public'; console.log(Object.keys(env)) dans un load serveur avec PUBLIC_X=1 et SECRET=2 définis. Les clés journalisées incluent...",
    "options": [
      "PUBLIC_X et SECRET tous deux",
      "PUBLIC_X uniquement (plus toute autre variable PUBLIC_)",
      "Toutes les clés process.env",
      "Aucune ; dynamic public est réservé au client"
    ],
    "correctIndex": 1,
    "explanation": "Dynamic public n’expose que les variables préfixées public à l’exécution, même au code serveur. Les valeurs privées appartiennent à $env/dynamic/private.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Snippet de compilation : export const prerender = true; dans +layout.js à la racine, et un load enfant +page.server.js renvoie { secret: process.env.TOKEN } utilisé seulement pour appeler une API interne. Les fichiers prérendus contiennent...",
    "options": [
      "Aucun secret, car le prérendu supprime les retours serveur",
      "Tout ce que le load renvoie, car la sortie prérendue est du contenu statique publié",
      "Seulement le hachage du TOKEN",
      "Le secret seulement dans __data.json, jamais en HTML"
    ],
    "correctIndex": 1,
    "explanation": "Les requêtes de données prérendues sont des fichiers statiques comme tout asset de page. Ne renvoyez que des données sûres à publier depuis les loads prérendus.",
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
    "question": "Code : throw error(418, { message: 'Teapot', hint: 'try coffee' }) dans un load, avec +error.svelte faisant let { status, error } = $props(). error.hint est...",
    "options": [
      "Supprimé ; seul message survit",
      "Une prop distincte nommée hint",
      "Visible uniquement en développement",
      "Disponible (le corps personnalisé est transmis), typé selon App.Error si personnalisé"
    ],
    "correctIndex": 3,
    "explanation": "Les corps d’error() transmettent les champs personnalisés au composant d’erreur. La production assainit les messages d’exceptions inattendues, non les corps intentionnels d’error().",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "typescript"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Snippet : <input id='email' type='email' required bind:value={email}> sans label englobant dans un formulaire. Problème d’accessibilité...",
    "options": [
      "Le contrôle n’a pas de nom accessible depuis un label, donc les technologies d’assistance l’annoncent mal",
      "bind:value échoue sans label",
      "Le formulaire ne peut pas être soumis dans SvelteKit",
      "type=email est invalide sans onMount"
    ],
    "correctIndex": 0,
    "explanation": "Les labels (avec for/id ou englobants) fournissent le nom accessible. C’est aussi sur quoi s’appuie getByLabel de Playwright.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "testing"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Code : adapter: adapter({ fallback: '200.html', strict: false }) depuis adapter-static, l’application utilise une page [id] s’appuyant sur une requête DB de load serveur. Accès direct à /items/9 sur l’hébergeur statique...",
    "options": [
      "Exécute le load serveur dans un mini runtime Node",
      "Renvoie 500 depuis l’hébergeur statique",
      "Sert la coquille ; le load serveur soutenu par la DB ne peut pas s’exécuter, donc les données doivent venir après l’hydratation ou une API externe",
      "Prérend automatiquement l’id 9 à la compilation"
    ],
    "correctIndex": 2,
    "explanation": "L’hébergement statique n’a pas de runtime serveur. Les adaptateurs web-worker/edge sont des choix distincts avec leurs propres limites d’API.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Snippet CI : npm run check && npx vitest run && npm run build && npx playwright test. Un échec de svelte-check bloque...",
    "options": [
      "Uniquement l’étape Playwright",
      "Rien ; check est consultatif en CI",
      "Le pipeline avant l’exécution des étapes de tests/déploiement",
      "Le déploiement mais pas les tests"
    ],
    "correctIndex": 2,
    "explanation": "Les commandes chaînées court-circuitent en cas d’échec. Les erreurs de type sont traitées comme des échecs de porte de compilation par leur place dans la chaîne.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Code : const data = await load({ params, fetch: fetched, url, parent: async () => ({}) } satisfies PageServerLoad event shape...) avec un vi.fn fetch résolvant { ok: false, status: 500, json: async () => ({}) }. Un load appelant error(502) sur !ok...",
    "options": [
      "Lève un HttpError 502 que le test peut affirmer avec rejects.toThrow / vérification du statut",
      "Renvoie le corps JSON comme données",
      "Est avalé par le mock",
      "Devient un état de formulaire fail(502)"
    ],
    "correctIndex": 0,
    "explanation": "error() lève ; les tests unitaires affirment la levée. fail() n’existe que dans les actions et renvoie un état de formulaire à la place.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "error-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Snippet : import type { Actions } from './$types'; const actions = { default: async () => fail(400, { e: 1 }) } satisfies Actions; Le type de la prop form du composant Page inclut...",
    "options": [
      "Uniquement le type de succès de l’action par défaut",
      "PageData plus locals",
      "string car les charges fail() sont non typées",
      "L’union des retours de succès et des charges fail() de toutes les actions"
    ],
    "correctIndex": 3,
    "explanation": "L’inférence ActionData unionne les formes de retour des actions, rendant form?.error typé. satisfies Actions vérifie la forme sans l’élargir.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "form-actions"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Code : const { page } = await import('$app/state'); $effect(() => { document.title = page.url.pathname; }); en Svelte 5. À la navigation, l’effet de titre...",
    "options": [
      "S’exécute une seule fois, comme onMount",
      "Se réexécute car page.url est un état réactif de $app/state",
      "Se réexécute seulement au rechargement complet",
      "Lève une erreur car $app/state exige les stores Svelte 4"
    ],
    "correctIndex": 1,
    "explanation": "Les applications Svelte 5 peuvent lire l’objet page réactif de $app/state. Les effets suivant pathname se réexécutent aux changements de route.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "typescript"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Par quoi l’enregistrement d’un service worker SvelteKit est-il contrôlé dans la configuration ?",
    "options": [
      "Une balise <link rel='serviceworker'>",
      "Uniquement le plugin PWA",
      "kit.serviceWorker.register (true par défaut), avec le worker à src/service-worker.js",
      "Les seuls en-têtes de déploiement"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit compile et enregistre src/service-worker.js lorsqu’il est présent. Son cycle de vie (install/activate/fetch) relève du comportement standard de la plateforme web.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Que configurent kit.version.name et kit.version.pollInterval ?",
    "options": [
      "Un marqueur de version intégré à la sortie de compilation et la fréquence à laquelle le client interroge un déploiement plus récent",
      "La plage de versions du moteur Node",
      "Le versionnement des cookies de session",
      "Cache-Control pour les assets statiques"
    ],
    "correctIndex": 0,
    "explanation": "L’interrogation de version permet aux onglets ouverts depuis longtemps de détecter les nouveaux déploiements et de recharger les morceaux en sécurité. L’intervalle arbitre fraîcheur contre volume de requêtes.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Que configure kit.csp ?",
    "options": [
      "Les valeurs par défaut SameSite des cookies",
      "Les origines CORS autorisées",
      "Les indicateurs de strictness TypeScript",
      "Les directives Content-Security-Policy (et le mode report-only) injectées dans les réponses"
    ],
    "correctIndex": 3,
    "explanation": "La CSP est émise par réponse sauf configuration contraire, avec des nonces disponibles pour les scripts inline. Les politiques restrictives doivent autoriser vos scripts et styles.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Quelle configuration définit l’origine visible extérieurement en laquelle adapter-node a confiance pour les vérifications d’origine de formulaire derrière un proxy ?",
    "options": [
      "Uniquement kit.csrf.checkOrigin = false",
      "La variable d’environnement ORIGIN (et la gestion des en-têtes transférés) correspondant à l’URL publique",
      "Le seul en-tête Host suffit",
      "Le préfixe d’environnement PUBLIC_ORIGIN"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node reconstruit l’origine de la requête ; ORIGIN la fige afin que les comparaisons checkOrigin réussissent derrière les proxies terminant TLS.",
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
    "question": "Que configure paths.assets que paths.base ne configure pas ?",
    "options": [
      "Le chemin de base du routeur",
      "Un préfixe d’URL CDN/base pour les assets statiques immuables, distinct du chemin d’URL de l’application",
      "Le préfixe d’endpoint API",
      "Le dossier de sortie de compilation"
    ],
    "correctIndex": 1,
    "explanation": "assets sépare la livraison statique du routage de pages, utile avec les CDN. base contrôle toujours où l’application elle-même est servie.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "À quoi servent les espaces réservés %sveltekit.head% et %sveltekit.body% de src/app.html ?",
    "options": [
      "Des espaces réservés remplacés uniquement dans les compilations de production",
      "Des emplacements pour l’enregistrement du service worker",
      "Des directives pour l’exploration de prérendu",
      "Des points d’injection où SvelteKit place le contenu head rendu et le markup du corps de l’application"
    ],
    "correctIndex": 3,
    "explanation": "Chaque application SvelteKit partage cette coquille HTML. Les scripts d’initialisation de thème et les polices y vont typiquement dans le head.",
    "docUrl": "https://svelte.dev/docs/kit/project-structure",
    "topics": [
      "sveltekit-config",
      "layouts-and-pages"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Quels fichiers `svelte-kit sync` régénère-t-il ?",
    "options": [
      "Les types de routes générés ($types) et les déclarations ambiantes sous .svelte-kit",
      "Les licences de node_modules",
      "Le dossier de compilation de production",
      "package-lock.json"
    ],
    "correctIndex": 0,
    "explanation": "sync s’exécute à prepare/dev/build et après les changements de routes. Des $types périmés sont la cause habituelle d’erreurs fantômes de propriétés PageData.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Qu’est-ce que le type LayoutData généré fusionne de la chaîne de layouts d’une route ?",
    "options": [
      "Uniquement le retour du layout le plus proche",
      "Les retours du load de page aussi",
      "Les retours séquentiels des loads de layout du layout racine vers le layout courant",
      "Les champs locals automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "LayoutData accumule les loads ancestraux exactement comme la fusion de données à l’exécution. PageData fusionne en outre le load de page par-dessus.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "layouts-and-pages"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Pourquoi annoter load avec PageServerLoad seul fait-il perdre l’inférence du type de retour pour PageData ?",
    "options": [
      "PageServerLoad interdit les retours d’objet",
      "L’inférence ne fonctionne que dans les fichiers .svelte",
      "Une annotation élargit le type de la fonction ; satisfies vérifie la forme tout en préservant le retour littéral inféré",
      "Les types sont générés par variable et non par fonction"
    ],
    "correctIndex": 2,
    "explanation": "satisfies PageServerLoad donne vérification plus inférence. Une simple annotation est la raison classique pour laquelle un nouveau champ de load « n’existe pas » dans la page.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un matcher de route reçoit comme argument dans match(param) ?",
    "options": [
      "La valeur de segment chaîne brute de ce paramètre",
      "Tous les params comme un objet",
      "L’objet d’URL complet",
      "Des valeurs converties en booléen"
    ],
    "correctIndex": 0,
    "explanation": "Les matchers décident uniquement à partir de la chaîne de segment. Ils sont le compagnon à l’exécution de la syntaxe de segment de route du même nom.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Un paramètre optionnel [[lang]] peut-il apparaître entre des segments requis, par exemple [[lang]]/about/[id] ?",
    "options": [
      "Les params optionnels ne sont légaux qu’en segment final",
      "Un seul param optionnel par route, à la fin",
      "Cela rend [id] aussi optionnel",
      "Oui ; les segments optionnels peuvent se trouver partout, et les absents laissent params.lang undefined"
    ],
    "correctIndex": 3,
    "explanation": "Les segments optionnels partout sont pris en charge ; l’absence donne des params undefined. Les optionnels imbriqués servent à modéliser les préfixes localisés.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu’une URL par ailleurs valide ne correspond à aucune route ?",
    "options": [
      "Le 404 intégré du navigateur s’affiche toujours",
      "SvelteKit rend le +error.svelte le plus proche avec un statut 404 (repli racine si aucun plus proche)",
      "Une page blanche avec le statut 200",
      "Il redirige automatiquement vers l’accueil"
    ],
    "correctIndex": 1,
    "explanation": "Les chemins sans correspondance sont des erreurs traitées par la frontière la plus proche. Un +error.svelte racine est le filet de dernier recours.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Comment les réinitialisations de layout avec @ interagissent-elles avec les frontières d’erreur ?",
    "options": [
      "@ ne réinitialise que le CSS, pas le rendu d’erreur",
      "La réinitialisation des layouts (+layout@root.svelte ou +page@segment.svelte) modifie aussi quels layouts enveloppent les erreurs pour cette branche",
      "Les pages d’erreur utilisent toujours le layout racine quel que soit le cas",
      "@ désactive l’héritage de +error.svelte"
    ],
    "correctIndex": 1,
    "explanation": "La réinitialisation @ choisit un nouvel ancêtre layout, et le rendu d’erreur suit l’arbre résultant. C’est un choix structurel, non de style.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "error-handling"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Que reçoit comme data un +page.svelte dans un dossier n’ayant que +layout.svelte (aucun +page.js) ?",
    "options": [
      "Undefined, provoquant une erreur à l’exécution",
      "À la place une prop error",
      "Le snippet children du layout comme data",
      "Uniquement les données fusionnées du load de layout (objet vide si les layouts ne renvoient rien)"
    ],
    "correctIndex": 3,
    "explanation": "Une page sans son propre load reçoit quand même les données de layout héritées. Les routes enfants s’affichent dans les children du layout comme d’habitude.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Quelle paire de fichiers load garantit que les données sont récupérées sur le serveur pour le rendu initial et après les mutations côté client via invalidation ?",
    "options": [
      "Un load +page.server.js renvoyant les données, rafraîchi par invalidate()/invalidateAll() après les mutations",
      "Un load universel récupérant directement une base privée",
      "La récupération dans onMount avec le fetch global",
      "Un +layout.js de layout renvoyant des secrets"
    ],
    "correctIndex": 0,
    "explanation": "Les loads serveur se réexécutent sur le serveur aussi pour les navigations côté client (via les requêtes de données). L’accès à une base privée reste serveur uniquement par construction.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Que renvoie-t-on au navigateur pour un load serveur pendant une navigation côté client ?",
    "options": [
      "Le document HTML rendu complet",
      "Uniquement le morceau JS de la page",
      "Une réponse de données sérialisées (de type __data.json) consommée par le routeur, non du HTML complet",
      "Une redirection pour forcer le SSR"
    ],
    "correctIndex": 2,
    "explanation": "Le routage côté client récupère des charges de données pour les loads serveur. C’est pourquoi les secrets/fonctions serveur n’atteignent jamais le navigateur bien que les données oui.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "navigation"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Quand doit-on préférer depends() à la dépendance implicite à une URL récupérée ?",
    "options": [
      "depends remplace le suivi des URL de fetch",
      "Seulement dans les endpoints",
      "Lorsque la fraîcheur d’un load est liée à un événement logique (par ex. 'cart') plutôt qu’à une URL, ou lorsque plusieurs URL partagent un déclencheur",
      "Lorsque vous voulez désactiver l’invalidation"
    ],
    "correctIndex": 2,
    "explanation": "Les dépendances nommées découplent les déclencheurs de rafraîchissement des URL de requête individuelles. Les URL récupérées restent suivies quoi qu’il en soit.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Que contient la prop form immédiatement après une action par défaut réussie renvoyant { ok: true } sans redirection ?",
    "options": [
      "{ ok: true } du retour de l’action, appliqué à la page via applyAction",
      "null ; seuls les échecs définissent form",
      "Le FormData soumis",
      "Une chaîne d’emplacement de redirection"
    ],
    "correctIndex": 0,
    "explanation": "Les retours réussis remplissent aussi form. Rediriger après POST reste le meilleur patron pour les mutations (PRG), mais les valeurs de retour sont un état légitime.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Pourquoi valider uniquement dans le navigateur est-il insuffisant pour une action de formulaire ?",
    "options": [
      "Les navigateurs désactivent la validation au POST",
      "SvelteKit supprime les champs validés côté client",
      "L’état de validation ne se sérialise pas",
      "N’importe qui peut poster directement à l’URL de l’action, en contournant entièrement le code client"
    ],
    "correctIndex": 3,
    "explanation": "Les actions serveur sont des endpoints HTTP publics. Traitez FormData comme une entrée non fiable et revalidez côté serveur.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Que renvoie request.formData() dans une action lorsque le client n’envoie aucun champ multipart ?",
    "options": [
      "null, exigeant une vérification null avant get",
      "Un FormData vide (champs absents), sauf si le type de contenu n’est pas du tout une donnée de formulaire",
      "Lève toujours TypeError",
      "Uniquement les clés d’action nommées"
    ],
    "correctIndex": 1,
    "explanation": "FormData.get sur des clés absentes donne null ; getAll donne []. Les incohérences de type de contenu sont les cas qui lèvent.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Comment un endpoint signale-t-il idiomatiquement « ressource créée » ?",
    "options": [
      "Toujours 200 avec { created: true }",
      "Renvoyer une Response avec le statut 201 et la ressource créée (par ex. json(data, { status: 201 }))",
      "Une redirection 302 vers la page de liste",
      "Lever error(201) car error() accepte tout code"
    ],
    "correctIndex": 1,
    "explanation": "La sémantique REST vous incombe dans les gestionnaires. error() ne sert qu’aux vraies erreurs HTTP (4xx/5xx).",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que fait le retour de redirect() depuis un gestionnaire d’endpoint ?",
    "options": [
      "Lève un Redirect comme dans les loads",
      "Rend une page d’erreur",
      "Est invalide ; les endpoints ne peuvent pas rediriger",
      "Produit une Response de redirection que le client suit, utile après les endpoints POST"
    ],
    "correctIndex": 3,
    "explanation": "redirect() d’endpoint est un helper Response, distinct du lever dans loads/actions. Les deux aboutissent à des redirections HTTP.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "navigation"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Pourquoi un endpoint pourrait-il avoir besoin d’en-têtes de cache explicites pour une ressource GET publique ?",
    "options": [
      "SvelteKit n’ajoute pas de sémantique de cache ; sans en-têtes, les intermédiaires/navigateurs appliquent des heuristiques ou aucune",
      "Les endpoints sont mis en cache pour toujours par défaut",
      "Les adaptateurs définissent toujours la mise en cache CDN",
      "json() ajoute automatiquement max-age"
    ],
    "correctIndex": 0,
    "explanation": "Les endpoints GET publics derrière un CDN exigent un Cache-Control délibéré. Les réponses authentifiées devraient typiquement être private/no-store.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "deployment"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Qu’est-ce que handleFetch reçoit qui lui permet de distinguer les appels SSR internes des externes ?",
    "options": [
      "Uniquement la réponse",
      "L’objet event.locals",
      "La requête effectuée (avec son URL et ses en-têtes) plus le fetch auquel déléguer",
      "L’id de route de l’appelant"
    ],
    "correctIndex": 2,
    "explanation": "handleFetch inspecte/réécrit les fetch sortants des loads. C’est le point d’interception serveur pour les requêtes sortantes.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "data-fetching"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Quel est le travail étroit de handleError de src/hooks.client.js par rapport au handleError serveur ?",
    "options": [
      "Rendre le composant +error.svelte",
      "Définir des cookies après les erreurs côté client",
      "Signaler/journaliser les erreurs survenues dans le navigateur (hydratation, navigation côté client) à votre traqueur d’erreurs",
      "Remplacer la journalisation côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les deux hooks signalent ; aucun ne rend. Le rendu relève de +error.svelte, le signalement des hooks.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Qu’advient-il de la sortie SSR lorsqu’une page définit csr=false mais garde ssr=true ?",
    "options": [
      "Le HTML rendu côté serveur est envoyé sans hydratation JavaScript côté client pour cette page",
      "L’hydratation s’exécute quand même, juste plus lentement",
      "La page devient automatiquement un fichier statique",
      "Tous les liens deviennent des rechargements complets sur tout le site"
    ],
    "correctIndex": 0,
    "explanation": "csr=false livre un HTML fini à coût JS nul pour cette route. L’interactivité doit alors venir du HTML/formulaires natifs ou d’une route imbriquée avec csr activé.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Quelle combinaison donne une coquille SPA prérendue servie par le fallback d’adapter-static ?",
    "options": [
      "prerender=true seul avec adapter-node",
      "csr=false sur chaque page",
      "trailingSlash='always' avec strict true",
      "ssr=false à la racine avec prerender=true (ou 'auto' exploré) plus le fallback d’adapter-static configuré"
    ],
    "correctIndex": 3,
    "explanation": "La coquille est prérendue une fois ; le routeur démarre côté client pour les liens profonds via le fallback. Les données de contenu se chargent alors dans le navigateur ou depuis une API.",
    "docUrl": "https://svelte.dev/docs/kit/single-page-apps",
    "topics": [
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Que fait kit.prerender.crawl=false ?",
    "options": [
      "Désactive entièrement le prérendu",
      "Arrête de découvrir les pages en suivant les liens ; seules les entries explicites sont prérendues",
      "Empêche les moteurs de recherche d’explorer",
      "Fait échouer silencieusement les routes dynamiques"
    ],
    "correctIndex": 1,
    "explanation": "L’exploration désactivée convient aux applications énumérant les pages via entries(). La découverte par liens est sinon la source par défaut des cibles de prérendu.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "ssr-prerendering"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Que modifie kit.prerender.handleHttpError='warn' pendant la compilation ?",
    "options": [
      "Ignore toutes les erreurs HTTP, y compris les 500 dans les loads",
      "Les réponses 4xx-5xx explorées/prérendues journalisent des avertissements au lieu de faire échouer la compilation",
      "Convertit les erreurs en redirections",
      "Supprime les erreurs à l’exécution en production"
    ],
    "correctIndex": 1,
    "explanation": "C’est un curseur de sévérité à la compilation. Garder 'fail' attrape les liens brisés et les prérendus levant des erreurs avant le déploiement.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "error-handling"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Pourquoi les variables publiques dynamiques boule de neige doivent-elles être maniées prudemment avec l’hébergement statique ?",
    "options": [
      "Les hébergeurs statiques injectent les variables à l’exécution automatiquement",
      "Les variables PUBLIC_ sont lues par l’hébergeur à chaque requête",
      "L’adaptateur réécrit les bundles par environnement",
      "Les valeurs publiques statiques sont intégrées à la compilation ; les changer exige une recompilation et un redéploiement du site"
    ],
    "correctIndex": 3,
    "explanation": "Une compilation = un ensemble de valeurs publiques statiques. Une config publique variable à l’exécution exige des modules dynamiques ou un endpoint de configuration.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Qu’est-ce qui distingue $env/dynamic/private de process.env dans le code serveur SvelteKit ?",
    "options": [
      "Il expose le même environnement d’exécution via un module typé sans intégrer de secrets au code client",
      "process.env inclut des valeurs dans le bundle client",
      "Dynamic private n’existe qu’à la compilation",
      "process.env est indisponible dans SvelteKit"
    ],
    "correctIndex": 0,
    "explanation": "Les deux lisent à l’exécution sur le serveur ; la forme module est le chemin documenté et favorable au lint. Aucun n’est jamais livré au navigateur.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Quelle interface App façonne $page.error dans un composant ?",
    "options": [
      "Les directives kit.csp",
      "Les types PageData générés",
      "App.Error déclaré dans src/app.d.ts (message plus vos champs personnalisés)",
      "Le typage des locals dans App.Locals"
    ],
    "correctIndex": 2,
    "explanation": "Le typage du corps d’erreur va de App.Error aux composants d’erreur. Gardez le message renvoyé par handleError cohérent avec lui.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "typescript"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Que doit renvoyer handleError en production pour une exception inattendue contenant une pile d’appels ?",
    "options": [
      "Le error.message brut pour aider les visiteurs à déboguer",
      "error.message plus le corps de la pile d’appels",
      "Un message générique comme { message: 'Internal Error' }, en journalisant les détails côté serveur à la place",
      "Le statut 200 avec le message masqué"
    ],
    "correctIndex": 2,
    "explanation": "Les erreurs inattendues peuvent fuiter des internes (chemins, SQL, secrets). Les corps intentionnels d’error() sont le moyen sûr d’afficher des messages précis.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Que fait use:enhance par défaut lorsque l’action lève redirect() ?",
    "options": [
      "Applique la redirection via la navigation applyAction sans rechargement complet de page",
      "Affiche l’URL de redirection dans +error.svelte",
      "La convertit en résultat de type 'failure'",
      "Recharge le document depuis le serveur"
    ],
    "correctIndex": 0,
    "explanation": "Les résultats de redirection sont des résultats enhance de première classe. La gestion par défaut navigue côté client comme un POST-redirection réussi normal.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Quand deserialize() de $app/forms est-il nécessaire dans un gestionnaire enhance personnalisé ?",
    "options": [
      "Pour chaque soumission enhance par défaut",
      "Pour sérialiser FormData avant l’envoi",
      "Dans les actions serveur renvoyant fail()",
      "Lorsque vous récupérez vous-même une action et devez analyser l’enveloppe spéciale de réponse d’action en un résultat"
    ],
    "correctIndex": 3,
    "explanation": "Les soumissions personnalisées basées sur fetch contournent l’analyse d’applyAction ; deserialize les ramène à des résultats typés.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Quel attribut de cookie empêche un cookie de session d’être envoyé sur les soumissions de formulaire POST intersites ?",
    "options": [
      "httpOnly seul",
      "SameSite=Lax (ou Strict) conjointement à la vérification d’origine",
      "maxAge=0",
      "Le seul cadrage Path=/app"
    ],
    "correctIndex": 1,
    "explanation": "SameSite=Lax retient le cookie sur les POST intersites, émoussant le CSRF. httpOnly traite l’accès aux scripts, une menace différente.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Que renvoie cookies.getAll() que get() ne renvoie pas ?",
    "options": [
      "Les en-têtes Set-Cookie bruts",
      "Chaque cookie comme paires nom/valeur (décodées), contre une valeur nommée",
      "Uniquement les cookies httpOnly",
      "Les cookies définis pendant cette seule réponse"
    ],
    "correctIndex": 1,
    "explanation": "getAll convient au débogage/à la transmission ; get(name) est la lecture de session normale. Les deux voient les cookies de requête, non ceux que vous venez de définir.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Quel est le style d’assertion Playwright correct pour un titre apparaissant après navigation ?",
    "options": [
      "assert(page.content().includes('Dashboard')) immédiatement",
      "sleep(100ms) puis vérifie une fois",
      "page.waitForTimeout(5000) puis assert",
      "await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible() (avec réessais automatiques)"
    ],
    "correctIndex": 3,
    "explanation": "Les assertions web-first réessaient jusqu’au délai, absorbant le timing de streaming/load. Les délais fixes sont l’odeur classique des tests instables.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Qu’offre l’environnement 'jsdom' (ou happy-dom) de Vitest que 'node' n’offre pas pour les tests de composants ?",
    "options": [
      "Une implémentation DOM afin que les composants Svelte puissent se monter et que Testing Library puisse interroger",
      "Un vrai navigateur avec réseau",
      "Les threads worker Node",
      "Le rendu SSR"
    ],
    "correctIndex": 0,
    "explanation": "Adaptez l’environnement au type de test : node pour loads/actions, environnement DOM pour composants, Playwright pour de vrais navigateurs.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Pourquoi simuler goto de $app/navigation dans un test unitaire de composant ?",
    "options": [
      "goto est indisponible dans Vitest par conception Node",
      "Les composants ne peuvent jamais importer de modules $app dans les tests",
      "goto effectue un vrai routage contre le runtime SvelteKit, qui n’existe pas hors de l’application",
      "Les mocks rendent la navigation seulement plus rapide"
    ],
    "correctIndex": 2,
    "explanation": "Isoler le routeur garde les tests de composants centrés sur les composants. Le mock enregistre les appels au lieu de naviguer.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "navigation"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Que garantit npm run preview quant à la sortie de l’adaptateur ?",
    "options": [
      "Il exécute le démarrage d’adapter-node exactement comme en production",
      "Il reconstruit à chaque requête",
      "Il sert la compilation de production telle que configurée, mais ne remplace pas le vrai serveur de l’adaptateur en production",
      "Il ne fonctionne qu’avec adapter-static"
    ],
    "correctIndex": 2,
    "explanation": "Preview est un test de fumée local de la sortie de compilation. La production sert via l’adaptateur (Node compilé, runtime de plateforme ou hébergeur statique).",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Que change adapter-cloudflare (Workers) aux API disponibles dans le code serveur ?",
    "options": [
      "Le code serveur s’exécute sous les limites du runtime Workers au lieu des API Node",
      "Il prérend tout automatiquement",
      "Il ajoute une base de données",
      "Il supprime le besoin de variables d’environnement"
    ],
    "correctIndex": 0,
    "explanation": "Les adaptateurs de plateforme contraignent les API d’exécution (pas d’hypothèses de flux/fs Node). Le code portable évite les modules réservés à Node dans les chemins universels/serveur.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "À quoi sert precompress dans les options d’adapter-static ?",
    "options": [
      "Compresser les données de load serveur",
      "Minifier le JS des composants",
      "Ziper tout le dossier de compilation",
      "Émettre des copies compressées .gz/.br pour que les hébergeurs statiques les servent"
    ],
    "correctIndex": 3,
    "explanation": "Les assets précompressés permettent aux hébergeurs statiques simples de servir gzip/brotli sans compression à l’exécution. Activez-le quand l’hébergeur ne peut pas compresser à la volée.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Quelle variable d’environnement adapter-node lit-il pour le port sauf si HOST/PORT sont surchargeés dans le code ?",
    "options": [
      "PUBLIC_PORT",
      "PORT depuis l’environnement du processus",
      "ADAPTER_PORT",
      "NODE_PORT"
    ],
    "correctIndex": 1,
    "explanation": "Les plateformes conteneurs injectent PORT. Coder en dur 3000 casse sur de tels hébergeurs ; la valeur par défaut existe pour l’ergonomie locale.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Qu’est-ce que afterNavigate reçoit que cancel de beforeNavigate ne peut pas affecter ?",
    "options": [
      "La capacité de bloquer la navigation",
      "Une notification après la fin de la navigation, avec type/from/to pour l’analyse ou la gestion du défilement",
      "Les données de load cible avant la récupération",
      "Les cookies à définir"
    ],
    "correctIndex": 1,
    "explanation": "afterNavigate observe ; beforeNavigate garde. Les hooks d’analyse/restauration de défilement appartiennent au premier.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Comment SvelteKit traite-t-il un lien vers une origine externe dans la navigation côté client ?",
    "options": [
      "Il récupère et remplace la page externe",
      "Il le réécrit vers un proxy de même origine",
      "Il bloque les liens externes par défaut",
      "Il le laisse comme navigation normale du navigateur ; le routeur n’intercepte que les liens de même application"
    ],
    "correctIndex": 3,
    "explanation": "Les URL externes sont hors du routeur de l’application. data-sveltekit-reload existe pour les liens de même origine que vous voulez traiter comme externes.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Quel comportement de défilement suit une navigation côté client normale par défaut ?",
    "options": [
      "Le défilement se réinitialise en haut, sauf si data-sveltekit-noscroll ou la restauration popstate s’applique",
      "La position de défilement est toujours préservée",
      "Le navigateur se souvient par entrée d’historique seulement au rechargement",
      "scrollTo(0,0) doit être appelé manuellement"
    ],
    "correctIndex": 0,
    "explanation": "La réinitialisation en haut correspond aux attentes de page document ; retour/avance restaure la position. Noscroll exclut un lien explicitement.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Que ne fait PAS invalidateAll() ?",
    "options": [
      "Réexécuter les dépendances de load actives lors d’une navigation client",
      "Rafraîchir les données de layout et de page",
      "Il ne recharge pas le document ni ne réexécute du code serveur hors des loads actifs",
      "Déclencher la récupération des URL récupérées"
    ],
    "correctIndex": 2,
    "explanation": "Il réexécute le graphe de loads pour la route courante. Le code hors des fonctions load (récupérations onMount) reste intact.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Pourquoi préférer les actions nommées à une seule action par défaut gérant de nombreux boutons ?",
    "options": [
      "Les actions par défaut ne peuvent pas lire formData",
      "Les actions nommées ignorent les vérifications CSRF",
      "Le nom de l’action dans ?/delete sélectionne le gestionnaire côté serveur, gardant chaque mutation testable indépendamment",
      "Plusieurs boutons ne peuvent pas soumettre un formulaire autrement"
    ],
    "correctIndex": 2,
    "explanation": "Plusieurs boutons formaction plus des actions nommées est le patron de répartition propre. Le défaut convient aux formulaires à usage unique.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Que coûte un endpoint GET renvoyant une chaîne de redirections sur un hébergeur statique ?",
    "options": [
      "Les redirections doivent être encodées comme pages/règles statiques par l’hébergeur ; SvelteKit ne peut pas exécuter la logique du gestionnaire",
      "Rien ; les hébergeurs exécutent +server.js",
      "Il prérend chaque cible de redirection",
      "Les adaptateurs génèrent automatiquement les règles de redirection de l’hébergeur"
    ],
    "correctIndex": 0,
    "explanation": "L’hébergement statique supprime entièrement le serveur. La logique dynamique (redirections, authentification) exige un adaptateur serveur/edge ou des règles de l’hébergeur.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "api-endpoints"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Code : src/routes/[[lang]]/about/+page.svelte visité comme /about. params.lang est...",
    "options": [
      "'about' consommé comme lang",
      "'' chaîne vide",
      "404 car l’emplacement lang est vide",
      "undefined ; le segment optionnel correspond à vide"
    ],
    "correctIndex": 3,
    "explanation": "Les segments optionnels s’effondrent lorsqu’ils sont absents. /en/about définirait plutôt lang='en'.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Fichiers : (auth)/login/+page.svelte enveloppe le contenu dans (auth)/+layout.svelte ; le +layout.svelte racine a l’en-tête du site. /login affiche...",
    "options": [
      "Le layout auth uniquement, le layout racine est ignoré",
      "L’en-tête racine plus le cadre du layout auth autour de la connexion",
      "L’en-tête racine uniquement",
      "404 car les groupes exigent une page à la racine du groupe"
    ],
    "correctIndex": 1,
    "explanation": "Les layouts de groupe s’empilent avec les layouts ancestraux. Les groupes suppriment le segment d’URL, non l’imbrication des layouts.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Snippet : export const load = async ({ params }) => { const res = await fetch('/api/posts/' + params.slug); if (res.status === 404) error(404, 'No post'); return { post: await res.json() }; } dans +page.js. Un slug inconnu côté client affiche...",
    "options": [
      "Une page blanche car les loads universels ne peuvent pas lever",
      "Le +error.svelte le plus proche avec le statut 404",
      "Le JSON de l’API rendu comme la page",
      "Un état d’échec de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "error() fonctionne aussi dans les loads universels et rend la frontière d’erreur. fail() serait faux ici : ce sont des données de navigation, non un résultat de formulaire.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Code : let { form } = $props(); <p>{form?.error}</p> après fail(400, { error: 'Bad qty' }). Le message affiché est...",
    "options": [
      "Le message de +error.svelte à la place",
      "undefined car les retours de succès effacent form",
      "Le champ error de formData",
      "'Bad qty' depuis la charge fail() sérialisée"
    ],
    "correctIndex": 3,
    "explanation": "Les charges fail() atterrissent telles quelles sur la prop form. C’est le canal des messages de validation inline.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Snippet : export const POST = async ({ request }) => { const { name } = await request.json().catch(() => error(400, 'Bad JSON')); ... } Le client envoie 'not json'. Le gestionnaire...",
    "options": [
      "Lève error(400) afin que le client reçoive une réponse d’erreur 400",
      "Renvoie name=undefined et continue",
      "Avalé dans un corps vide 200",
      "Redirige vers la page du formulaire"
    ],
    "correctIndex": 0,
    "explanation": "Analyser des corps non fiables exige un chemin d’échec. error() donne aux endpoints la même sémantique d’erreur contrôlée que les loads.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Code : export async function handle({ event, resolve }) { event.locals.start = Date.now(); const res = await resolve(event); res.headers.set('x-response-ms', String(Date.now() - event.locals.start)); return res; } Chaque réponse gagne...",
    "options": [
      "Les locals envoyés au client",
      "Un cookie automatiquement",
      "Un en-tête de timing x-response-ms",
      "Seulement les réponses d’endpoint"
    ],
    "correctIndex": 2,
    "explanation": "Décorer la Response résolue dans handle s’applique aussi bien aux pages qu’aux endpoints. Les locals restent entièrement côté serveur.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Snippet : export const prerender = true; dans src/routes/+layout.js, la route enfant exporte prerender=false, le petit-enfant est silencieux. Le petit-enfant se prérend...",
    "options": [
      "Oui : le true racine écrase le false enfant",
      "Oui : le silence réinitialise à true",
      "Non : le réglage explicite ancestral le plus proche (false) l’emporte pour son sous-arbre",
      "Échoue la compilation pour des options conflictuelles"
    ],
    "correctIndex": 2,
    "explanation": "Les options de page se résolvent au plus proche descendant la chaîne de layouts. Une section peut délibérément se retirer d’une racine prérendue.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Code : import { building } from '$app/environment'; export const load = () => building ? { posts: [] } : fetchPosts(); utilisé seulement pendant les compilations de prérendu. building est...",
    "options": [
      "true pendant l’exécution de prérendu/compilation, false à l’exécution normale",
      "true seulement en développement",
      "true côté client après l’hydratation",
      "Toujours false dans SvelteKit"
    ],
    "correctIndex": 0,
    "explanation": "Le drapeau building distingue l’exécution à la compilation de la desserte. Y protéger le travail réservé à la compilation évite les surprises dev/prod.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Bug de snippet : export const prerender = true; dans le module <script> de +page.svelte au lieu de +page.js. Comportement de la route...",
    "options": [
      "Erreur de compilation pour un export mal placé",
      "Prérend sans données JS",
      "Désactive entièrement la page",
      "Option ignorée ; le comportement de prérendu par défaut s’applique"
    ],
    "correctIndex": 3,
    "explanation": "Les options sont lues par le routeur depuis les fichiers load/serveur. Les exports de composants sont invisibles pour cette machinerie, silencieusement.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Code : await invalidateAll(); après un POST réussi sans enhance ayant redirigé vers /items. Le load des items...",
    "options": [
      "Sert des items en cache périmés",
      "Se réexécute frais à l’arrivée, affichant le nouvel item",
      "S’exécute seulement dans les composants onMount",
      "Échoue car invalidateAll exige une clé"
    ],
    "correctIndex": 1,
    "explanation": "Une invalidation complète après mutations est sûre (quoique plus lourde). Redirection puis invalidation est le rafraîchissement PRG standard.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Code : const res = await fetch('/api/me'); dans un load universel pendant une navigation côté client envoie les identifiants...",
    "options": [
      "Aucun cookie ; les endpoints voient l’utilisateur anonyme",
      "Les cookies de même origine par défaut avec le fetch de SvelteKit",
      "Les cookies seulement si un en-tête est ajouté manuellement",
      "L’authentification Basic depuis locals"
    ],
    "correctIndex": 1,
    "explanation": "Le fetch SvelteKit transmet les identifiants pour les appels de même origine dans les deux environnements. Copier manuellement les cookies est là que les bogues s’infiltrent.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Snippet : depends('me'); const user = await fetch('/api/me').then(...) dans le load du layout racine ; une page de paramètres appelle invalidate('me') après une édition du profil. L’en-tête (layout racine) affiche...",
    "options": [
      "L’utilisateur périmé jusqu’à un rechargement dur",
      "Seule la page de paramètres se met à jour",
      "Un rechargement complet du document",
      "L’utilisateur récupéré de nouveau au cycle de load suivant, mettant à jour l’en-tête"
    ],
    "correctIndex": 3,
    "explanation": "Les dépendances nommées au niveau layout sont exactement la façon dont le chrome partagé se rafraîchit. Un invalidate(url) local à la page le manquerait.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Code : <button formaction='?/publish' formmethod='post'>Publish</button> surchargeant l’action du formulaire. La soumission exécute...",
    "options": [
      "L’action nommée publish",
      "L’action par défaut du formulaire",
      "Les deux actions séquentiellement",
      "Un endpoint GET"
    ],
    "correctIndex": 0,
    "explanation": "Le formaction par bouton sélectionne l’action nommée pour cette soumission. Un formulaire peut ainsi héberger plusieurs intentions.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Code : export async function GET({ cookies }) { return json({ theme: cookies.get('theme') ?? 'light' }); } Une requête anonyme renvoie...",
    "options": [
      "{ theme: undefined } erreur de sérialisation",
      "401 car le cookie manque",
      "{ theme: 'light' }",
      "Une suppression Set-Cookie"
    ],
    "correctIndex": 2,
    "explanation": "Définir par défaut les cookies absents dans le gestionnaire reflète les patrons de load. Les endpoints reçoivent le même helper cookies via l’event.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Snippet : await goto('/search?q=hats') depuis un composant, le load cible lit url.searchParams.get('q'). Il reçoit...",
    "options": [
      "undefined ; goto supprime les chaînes de requête",
      "Le q de formData",
      "'hats'",
      "Le fragment hash"
    ],
    "correctIndex": 2,
    "explanation": "Les navigations goto transportent des URL complètes incluant les paramètres de recherche. Les loads les lisent depuis l’argument url comme d’habitude.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "load-functions"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Code : export const config = { trailingSlash: 'always' } placé par erreur dans +page.js au lieu d’un export d’option de page. Effet...",
    "options": [
      "Ignoré ; trailingSlash doit être son propre export const trailingSlash = 'always'",
      "Applique la barre oblique finale par page",
      "Avertissement de compilation uniquement, s’applique quand même",
      "Écrase le réglage du layout"
    ],
    "correctIndex": 0,
    "explanation": "Les options de page sont des exports nommés individuels, non un objet config. Un mauvais placement échoue silencieusement, d’où des revues soigneuses.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "sveltekit-config"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Snippet : const { data } = $props(); {#if data.session}...{/if} dans une page dont le load serveur renvoie { session: undefined } quand déconnecté. Rendu déconnecté...",
    "options": [
      "Lève une erreur en lisant undefined.session",
      "Affiche la branche connectée",
      "Le load serveur doit lever redirect à la place",
      "La branche fausse s’affiche (session undefined est sérialisé comme absent)"
    ],
    "correctIndex": 3,
    "explanation": "Renvoyer des champs undefined est une forme normale de déconnecté. Branchez dessus plutôt que de supposer leur présence.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "cookies-and-session"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Code : export function GET() { return new Response('ok', { headers: { 'content-type': 'text/plain', 'cache-control': 'public, max-age=3600' } }); } à /health. Un CDN met en cache...",
    "options": [
      "Rien ; les endpoints ignorent les en-têtes de cache",
      "La réponse de santé pendant une heure selon les en-têtes",
      "Seulement en développement",
      "L’adaptateur écrase en no-store"
    ],
    "correctIndex": 1,
    "explanation": "Les en-têtes de cache explicites sur les endpoints publics sont honorés par les intermédiaires. Les endpoints de santé sont un cas classique de mise en cache.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "deployment"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Snippet : page.goto('/login'); await page.getByLabel('Email').fill('a@b.c'); await page.getByRole('button', { name: 'Sign in' }).click(); await expect(page).toHaveURL(/dashboard/); Cela couvre...",
    "options": [
      "Un test unitaire de la fonction load",
      "Un flux de connexion de bout en bout dans un vrai navigateur",
      "Le rendu de composant en jsdom",
      "La vérification de types de PageData"
    ],
    "correctIndex": 1,
    "explanation": "Playwright pilote l’application navigateur compilée, cookies et actions inclus. Les tests unitaires/composants se situent en dessous de ce niveau.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Code : import { render, screen } from '@testing-library/svelte'; render(Page, { props: { data: { items: [] } } }); screen.getByText('No items') réussit quand...",
    "options": [
      "Un load serveur s’est exécuté d’abord",
      "Playwright a lancé un navigateur",
      "svelte-check a approuvé les props",
      "Le composant rend son état vide pour des données vides"
    ],
    "correctIndex": 3,
    "explanation": "Les tests de composants alimentent les props directement. Ils vérifient les branches du markup, non le routage/les données.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Snippet : const res = await load({ params: { slug: 'x' }, parent: async () => ({}), fetch, url, cookies: fakeCookies, isDataRequest: false, request, setHeaders, depends, untrack } as any); Pourquoi 'as any' dans les tests ?...",
    "options": [
      "Construire l’event complet à la main est verbeux, donc les tests castent un stub minimal façonné à ce que le load lit",
      "Parce que load exige any en production",
      "TypeScript est désactivé dans les fichiers Vitest",
      "L’event est une chaîne à l’exécution"
    ],
    "correctIndex": 0,
    "explanation": "Les stubs d’event partiels sont pragmatiques dans les tests ; le cast garde le focus sur le comportement. Le code de production devrait utiliser des signatures typées satisfies à la place.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Code : export const GET: RequestHandler = async ({ params }) => json({ id: params.id }); La route est /api/items/[id]. Le type TS de params.id est...",
    "options": [
      "number",
      "Le type de matcher personnalisé RouteParams['id']",
      "string (depuis les paramètres de route générés)",
      "any sauf assertion"
    ],
    "correctIndex": 2,
    "explanation": "Les types de gestionnaire générés dérivent les params des noms de segments comme des chaînes. Analysez/validez numériquement dans le gestionnaire si besoin.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Snippet de configuration : paths: { base: '/app', assets: 'https://cdn.example.com/app' } avec adapter-node. Les URL d’assets dans le HTML pointent...",
    "options": [
      "Tout au CDN, pages incluses",
      "Base ignoré pour les assets",
      "Les assets statiques vers le préfixe CDN ; les URL de pages restent sous /app",
      "Les assets en relatif sans préfixe"
    ],
    "correctIndex": 2,
    "explanation": "Séparer assets/base sert aux déploiements soutenus par CDN. Oublier assets garde les assets immuables sur l’origine.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Code : <a href='/settings#profile' data-sveltekit-noscroll> cliqué alors qu’on est déjà défilé vers le bas. Navigation...",
    "options": [
      "Change la route/le hash sans défiler en haut",
      "Recharge le document",
      "Supprime le hash",
      "Ignore le lien"
    ],
    "correctIndex": 0,
    "explanation": "noscroll se retire de la réinitialisation en haut pour les sauts dans la page. Les ancres hash se combinent sinon avec les règles de restauration de défilement.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Snippet : const userId = data.get('userId')?.toString(); if (!userId) return fail(400, { error: 'Missing userId' }); dans une action de suppression. Un champ absent donne...",
    "options": [
      "Une page d’erreur 404",
      "Un résultat de succès vide",
      "Un TypeError levé",
      "Un échec de formulaire 400 que la page rend inline"
    ],
    "correctIndex": 3,
    "explanation": "FormData.get renvoie null pour les champs absents ; ?.toString() le protège. fail() le présente comme une validation attendue, non un plantage.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Code : throw redirect(307, '/login?next=' + url.pathname) dans un +layout.server.js racine pour /settings anonyme. Le navigateur atterrit sur...",
    "options": [
      "/settings après connexion automatiquement",
      "/login?next=/settings avec la sémantique de méthode préservée",
      "Une page d’erreur détaillant le 307",
      "La page de connexion avec la prop form"
    ],
    "correctIndex": 1,
    "explanation": "Les redirections 307 préservent la méthode, et next transporte la destination voulue pour le goto post-connexion. La garde du layout protège tout le sous-arbre.",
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
    "question": "Snippet : export async function load({ fetch }) { const [me, posts] = await Promise.all([fetch('/api/me').then(r=>r.json()), fetch('/api/posts').then(r=>r.json())]); return { me, posts }; } Les deux fetch...",
    "options": [
      "S’exécutent séquentiellement dans l’ordre du tableau",
      "S’exécutent en concurrence ; durée totale ~max (et non somme) des deux",
      "Le second attend la navigation",
      "Se dédupliquent automatiquement en une requête"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all parallélise les loads indépendants. Les awaits séquentiels sont le bogue de cascade courant dans les loads écrits à la main.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Code : <form method='POST' use:enhance={submitUpdate}> où submitUpdate renvoie async ({ result, update }) => { if (result.type === 'success') { toast('Saved'); await update(); } } En cas de succès...",
    "options": [
      "La page se recharge complètement",
      "L’action s’exécute deux fois",
      "Le résultat est écarté",
      "Le toast s’affiche et l’état du formulaire se rafraîchit sans navigation"
    ],
    "correctIndex": 3,
    "explanation": "La gestion personnalisée du résultat plus update() est le point idéal d’enhance : notifications plus données fraîches de formulaire/layout.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Snippet : data.get('avatar') est un File de taille 0 et de nom '' venant d’un input de fichier intact (aucun enctype multipart requis côté vérification serveur). Vérification fiable du vide...",
    "options": [
      "file instanceof File && file.size > 0 / file.name !== ''",
      "file === undefined",
      "file === null toujours",
      "data.has('avatar') === false"
    ],
    "correctIndex": 0,
    "explanation": "Les inputs de fichier intacts soumettent un File vide. Les vérifications de taille/nom distinguent « aucun fichier choisi » d’un vrai téléversement.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Code : export function GET({ url }) { return json({ q: url.searchParams.get('q') }); } à /api/search. GET /api/search (sans q) renvoie...",
    "options": [
      "{ q: '' } chaîne vide",
      "404 du framework",
      "{ q: null }",
      "{ q: undefined } clé omise"
    ],
    "correctIndex": 2,
    "explanation": "URLSearchParams.get renvoie null quand absent. Normalisez dans le gestionnaire si le contrat de votre API veut '' ou un 400.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Snippet dans hooks.server.js : export const handle = sequence(logRequests, requireAuth); requireAuth appelle lui-même resolve(event) pour les chemins publics. Une requête à /protected traverse...",
    "options": [
      "requireAuth avant logRequests",
      "Les deux en parallèle",
      "logRequests, puis la garde de requireAuth, puis resolve",
      "Seulement requireAuth (logRequests ignoré)"
    ],
    "correctIndex": 2,
    "explanation": "L’ordre de sequence est l’ordre de déclaration, chacun enveloppant le resolve suivant. Journaliser hors de la garde voit aussi les réponses rejetées.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Code : export const ssr = false; dans +page.js pour /editor, lié depuis l’accueil prérendu. Le premier affichage pour /editor (JS activé) montre...",
    "options": [
      "La coquille SPA d’abord, puis l’éditeur après l’hydratation",
      "Un HTML serveur complet instantanément",
      "404 jusqu’à l’exécution de l’adaptateur",
      "Le contenu de la page d’accueil réutilisé"
    ],
    "correctIndex": 0,
    "explanation": "Les pages ssr=false rendent côté client. Associez-les à prerender=true pour une coquille statique si l’hébergeur est statique.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Snippet : import.meta.env.PUBLIC_X lu dans un load universel +page.js avec PUBLIC_X=from-dotenv. La convention SvelteKit est...",
    "options": [
      "import.meta.env.PUBLIC_ fonctionne identiquement partout",
      "import.meta.env est préféré aux modules $env",
      "Les deux exposent des secrets au client",
      "Utilisez les modules $env ; import.meta.env est la surface de Vite et les variables PUBLIC_ doivent toujours respecter les règles d’exposition SvelteKit"
    ],
    "correctIndex": 3,
    "explanation": "Les modules $env documentés imposent la séparation serveur/client. Mélanger les lectures d’env Vite invite à des fuites accidentelles de secrets.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Code : catch (e) { console.error(e); throw error(503, 'Service unavailable'); } autour d’un appel de paiement dans un load. Les utilisateurs voient...",
    "options": [
      "Le message d’exception brut du fournisseur",
      "Une page d’erreur 503 avec le message sûr ; les détails seulement dans les journaux",
      "Une page blanche 200",
      "Un état d’échec de formulaire 503"
    ],
    "correctIndex": 1,
    "explanation": "Envelopper les échecs en amont dans error() assainit les messages tout en préservant la sémantique de statut. Journalisez la cause côté serveur.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Snippet : <label>Email <input name='email' type='email'></label> dans un formulaire amélioré, getByLabel('Email') de Playwright fonctionne parce que...",
    "options": [
      "Svelte ajoute automatiquement des id aux inputs",
      "L’enveloppement associe le label au contrôle pour une nomination accessible",
      "Playwright lit le texte placeholder",
      "L’attribut name seul crée le label"
    ],
    "correctIndex": 1,
    "explanation": "L’association explicite ou implicite du label pilote à la fois l’accessibilité et les requêtes par rôle/label. Gardez-la dans le markup, non dans les attributs title.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "testing"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Code : adapter: adapterNode({ out: 'server' }) et Dockerfile COPY server ./server. Le démarrage du conteneur exécute...",
    "options": [
      "npm run dev",
      "npm run preview en production",
      "Seulement la desserte de fichiers statiques",
      "node server (selon votre CMD), en écoute sur les env HOST/PORT"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node émet un dossier serveur Node exécutable. Docker n’a besoin que de la bonne commande de démarrage et des env PORT/HOST.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Snippet : await expect(page.getByRole('button', { name: 'Delete' })).toBeDisabled() juste après goto('/items/1') où la suppression est réservée au propriétaire. Cela affirme...",
    "options": [
      "Un état d’UI visible de bout en bout lié à l’autorisation",
      "Le comportement unitaire du gestionnaire d’action",
      "Le typage du retour de load",
      "Les attributs de cookie"
    ],
    "correctIndex": 0,
    "explanation": "Les assertions E2E couvrent l’application composée : cookie d’authentification, loads et markup. Les tests unitaires appelleraient directement le load/action.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Code : type PageData = import('./$types').PageData; const d: PageData = await parent(); dans un stub de test de load de page. PageData ici inclut...",
    "options": [
      "Uniquement locals",
      "Le type Response d’endpoint",
      "Les retours fusionnés des loads de layout + page pour cette route",
      "Un any non typé par défaut"
    ],
    "correctIndex": 2,
    "explanation": "PageData généré est le contrat de données du composant de page. Les tests simulant parent() doivent respecter les formes des layouts ancestraux.",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Snippet : export const actions = { default: async ({ locals }) => { if (!locals.user) error(401, 'Sign in'); ... } } formulaire amélioré. Résultat de soumission anonyme result.type est...",
    "options": [
      "'failure' avec une charge 401",
      "success avec un utilisateur null",
      "'error' avec le statut 401",
      "Une redirection vers /login sans configuration error() requise"
    ],
    "correctIndex": 2,
    "explanation": "error() dans les actions donne des résultats d’erreur, distincts de fail(). Les gardes d’authentification dans les actions doivent rester explicites par action.",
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
    "question": "Code : const res = await fetch('/api/private', { headers: { cookie: `session=${id}` } }) dans un load serveur fetchant son propre endpoint. Approche correcte plus simple...",
    "options": [
      "Compter sur le fetch SvelteKit transmettant automatiquement les cookies pour les appels internes de même origine",
      "Coder en dur l’en-tête cookie tel qu’écrit",
      "Envoyer la session dans le corps JSON",
      "Utiliser le fetch global avec une origine localhost"
    ],
    "correctIndex": 0,
    "explanation": "La transmission manuelle duplique le comportement du framework et casse la rotation. Faites confiance au fetch fourni pour les identifiants internes.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Snippet : export const trailingSlash = 'never'; + visite de /docs/ dans le navigateur avec routage client depuis un lien href='/docs'. Le routeur...",
    "options": [
      "Renvoie 404 car le dossier est docs/",
      "Redirige toujours côté serveur",
      "Garde la barre oblique dans la copie de l’URL affichée",
      "Correspond à la route /docs et normalise sans barre oblique finale selon l’option"
    ],
    "correctIndex": 3,
    "explanation": "trailingSlash gouverne la normalisation des URL pour l’ensemble des routes. Les liens doivent néanmoins être écrits avec une barre oblique cohérente pour éviter les sauts.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Code : if (event.locals.user?.role !== 'admin') return new Response('Forbidden', { status: 403 }); dans handle pour les chemins /admin. Un GET /admin/users non-admin reçoit...",
    "options": [
      "Une page d’erreur avec 403 +error.svelte",
      "Une réponse simple 403 avant le routage",
      "Une redirection vers /login toujours",
      "Le load de page s’exécute puis lève"
    ],
    "correctIndex": 1,
    "explanation": "Renvoyer une Response depuis handle court-circuite. Rendre des erreurs stylées y signifie construire la Response vous-même.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Snippet : kit: { serviceWorker: { register: false } } avec src/service-worker.js présent. Les nouveaux visiteurs...",
    "options": [
      "Enregistrent quand même via le script app.html",
      "Ne reçoivent pas de service worker enregistré",
      "Reçoivent le SW seulement en preview de production",
      "Le SW s’exécute mais le gestionnaire fetch est ignoré"
    ],
    "correctIndex": 1,
    "explanation": "Se retirer garde le fichier worker dormant. Réactivez-le explicitement pour le cache hors ligne/PWA.",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Code : await goto('/dashboard', { keepFocus: true, noScroll: true }) après une navigation de rafraîchissement en arrière-plan. Focus/défilement...",
    "options": [
      "Réinitialisés en haut et focus sur le corps",
      "Focus sur le <h1> de la page",
      "Les deux ne s’appliquent qu’aux liens <a>",
      "Restent où ils étaient au lieu de se réinitialiser en haut"
    ],
    "correctIndex": 3,
    "explanation": "Les options de goto reflètent programmatiquement les attributs de lien. keepFocus/noScroll conviennent aux rafraîchissements sur place qui ne doivent pas désorienter.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Snippet : return { stream: getSlowData() } depuis +page.server.js (sans await) et la page utilise {#await data.stream}...{/await}. Le HTML initial contient...",
    "options": [
      "La coquille avec la branche en attente, les données diffusées se résolvant après",
      "Les données complètes inline (attendues implicitement)",
      "404 car les promesses ne peuvent pas se sérialiser",
      "Rien jusqu’à ce que le client récupère à nouveau"
    ],
    "correctIndex": 0,
    "explanation": "Les promesses diffusées se sérialisent comme des espaces réservés résolus plus tard. Les attendre bloquerait au contraire toute la réponse.",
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
    "question": "Code : export const DELETE = async ({ params, cookies }) => { if (!cookies.get('session')) error(401); ... } un DELETE non authentifié obtient...",
    "options": [
      "204 car DELETE est idempotent",
      "405 Method Not Allowed",
      "Une réponse d’erreur 401 JSON/simple selon la gestion d’erreur, la logique du gestionnaire après la garde étant ignorée",
      "Une redirection vers la page de connexion"
    ],
    "correctIndex": 2,
    "explanation": "Les clauses garde avec error() fonctionnent uniformément dans les endpoints. Les clients REST gèrent du JSON 401 plutôt que des pages HTML.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Snippet de test : vi.spyOn(console, 'error').mockImplementation(() => {}) autour d’un load qui journalise les échecs. Objectif...",
    "options": [
      "Supprimer la saleté levée",
      "Faire renvoyer success par error()",
      "Faire taire la journalisation d’erreur attendue afin que la sortie du test reste propre tout en affirmant le comportement",
      "Désactiver handleError"
    ],
    "correctIndex": 2,
    "explanation": "Les espions isolent les effets de bord bruyants dans les tests unitaires. Affirmez sur le retour/la levée, non sur la sortie console.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "error-handling"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Code : const version = import('$env/dynamic/public').then(m => m.env.PUBLIC_VERSION) dans un load serveur après déploiement sans recompilation (dynamique). La valeur...",
    "options": [
      "Reflète le nouvel PUBLIC_VERSION à l’exécution",
      "Valeur périmée intégrée à la compilation",
      "undefined car dynamic est réservé au serveur",
      "Exige un effacement du cache au rechargement du client"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic public lit l’env à l’exécution, permettant un changement de config sans recompilation. Static public exigerait une compilation fraîche.",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Snippet : <a href='/external' data-sveltekit-reload> page spéciale de même origine. Cliquer...",
    "options": [
      "Route côté client mais saute le préchargement",
      "Ouvre dans un nouvel onglet",
      "Bloque la navigation avec beforeNavigate",
      "Effectue un chargement complet du document (sans routage côté client)"
    ],
    "correctIndex": 3,
    "explanation": "reload force la sémantique du document pour les URL de même origine, par exemple quitter délibérément la coquille SPA. Les origines externes se comportent ainsi par défaut.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Code : export async function load({ cookies, fetch }) { const t = cookies.get('token'); const r = await fetch('https://api.example.com/me', { headers: { authorization: `Bearer ${t}` } }); ... } le token atteignant l’API externe est...",
    "options": [
      "Supprimé automatiquement par CORS",
      "La valeur du cookie transmise comme en-tête Bearer (votre choix de code)",
      "Envoyé comme cookie selon les règles de même origine",
      "Jamais envoyé en inter-origines par fetch"
    ],
    "correctIndex": 1,
    "explanation": "Les appels inter-origines sont explicites : vous choisissez les en-têtes. Gardez les URL absolues et les secrets uniquement dans les loads serveur.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching",
      "cookies-and-session"
    ]
  }
];
