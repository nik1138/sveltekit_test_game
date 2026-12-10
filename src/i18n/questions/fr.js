// SvelteKit questions (fr), from the standalone question bank.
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "question": "Handler : export function GET({ cookies }) { cookies.set('seen', '1', { path: '/' }); return new Response('ok'); } Le navigateur stocke le cookie car...",
    "options": [
      "SvelteKit ajoute Set-Cookie à la Response",
      "document.cookie s'exécute implicitement côté serveur",
      "Les cookies sont stockés dans locals",
      "Seules les actions peuvent définir des cookies"
    ],
    "correctIndex": 0,
    "explanation": "L'API cookies de l'event fonctionne dans les endpoints, loads, actions et hooks. Elle ajoute l'en-tête approprié à votre Response.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "question": "Endpoint à /api/search/[q]/+server.js avec un GET renvoyant des résultats pour params.q. Ajouter +page.svelte dans le même dossier rend /api/search/cats...",
    "options": [
      "Affiche la page et ignore l'endpoint pour toutes les requêtes",
      "L'endpoint remplace toujours la page",
      "Le build échoue avec une erreur claire de route en double dans toutes les versions",
      "Ambigu : la route a à la fois une page feuille et un endpoint pour GET — préférez des dossiers séparés pour l'API et la page"
    ],
    "correctIndex": 3,
    "explanation": "Un dossier doit exposer un comportement GET principal. Séparer page et API en routes distinctes évite confusion et surprises de négociation.",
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
    "question": "Snippet : if (!locals.user?.isAdmin) return json({ error: 'Forbidden' }, { status: 403 }); Un appelant anonyme reçoit...",
    "options": [
      "403 JSON, la logique du handler s'arrête là",
      "Une redirection vers /login",
      "401 toujours pour tout échec d'authentification",
      "Il continue vers le chemin de succès"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer tôt avec 403 est la porte d'autorisation standard dans les endpoints. Utilisez 401 pour non authentifié, 403 pour authentifié mais non autorisé.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "question": "Quel outil est le lanceur de tests unitaires habituel pour la logique load/action SvelteKit ?",
    "options": [
      "Jest uniquement (exigé)",
      "Vitest",
      "Le mode composant Playwright",
      "Node --test est interdit"
    ],
    "correctIndex": 1,
    "explanation": "Vitest s'intègre à Vite et gère les transformations TS/Svelte. Playwright couvre les e2e navigateur ; les fonctions load sont testées unitairement en les appelant avec de faux événements.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "question": "app.d.ts : declare global { namespace App { interface Locals { user: User | null } } } Objectif ?",
    "options": [
      "Valeur par défaut à l'exécution pour locals",
      "Typage côté client uniquement",
      "Type event.locals.user dans hooks/loads/actions/endpoints",
      "Schéma de variables d'environnement"
    ],
    "correctIndex": 2,
    "explanation": "L'augmentation App.Locals donne à tout le code serveur une forme locals typée unique. L'exécution le remplit toujours dans handle.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "sveltekit-config",
      "typescript"
    ]
  }
];
