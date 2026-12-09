// SvelteKit questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Which file in src/routes creates a page available at /about?",
    "options": [
      "src/routes/about/page.svelte",
      "src/routes/+about.svelte",
      "src/routes/about/+page.svelte",
      "src/server/routes/about.js"
    ],
    "correctIndex": 2,
    "explanation": "A +page.svelte file renders a page whose URL is its route directory. The file name and parent folder define the path.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "What does the file src/routes/+page.svelte serve?",
    "options": [
      "A redirect to /home",
      "Only an API response",
      "The 404 page",
      "The home page at /"
    ],
    "correctIndex": 3,
    "explanation": "The root +page.svelte corresponds to the root route, so it serves the home page at /.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "How is a dynamic route segment declared for a value such as a blog slug?",
    "options": [
      "A folder named [slug]",
      "A folder named {slug}",
      "A folder named $slug",
      "A query string ?slug="
    ],
    "correctIndex": 0,
    "explanation": "Square brackets in a folder name declare a dynamic parameter, available later as params.slug. Curly braces and $ prefixes are not route parameter syntax.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "What kind of segment is [...path] in a route folder name?",
    "options": [
      "An optional single segment",
      "A regex pattern segment",
      "A rest parameter capturing zero or more path segments",
      "A static literal segment"
    ],
    "correctIndex": 2,
    "explanation": "A rest parameter captures all remaining segments as one string. It is used for catch-all routes such as file paths or documentation pages.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "How do you declare an optional route parameter in SvelteKit?",
    "options": [
      "With parentheses, e.g. (lang)",
      "With double brackets, e.g. [[lang]]",
      "With a trailing question mark, e.g. lang?",
      "With a leading colon, e.g. :lang"
    ],
    "correctIndex": 1,
    "explanation": "Double-bracket segments are optional: [[lang]] matches routes both with and without that segment. Parentheses instead declare route groups.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What is the effect of a route group folder such as (marketing) on the URL?",
    "options": [
      "It adds /marketing to every URL",
      "It makes routes private",
      "It disables prerendering for its children",
      "It organizes files without adding a URL segment"
    ],
    "correctIndex": 3,
    "explanation": "A parenthesized folder is a route group: its name does not appear in the URL. Groups let different layouts apply to overlapping URL spaces.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Which file defines a server endpoint for the route /api/items?",
    "options": [
      "src/routes/api/items/+page.server.js",
      "src/routes/api/items/+server.js exporting request handlers",
      "src/routes/api/items.js",
      "src/server/api/items.svelte"
    ],
    "correctIndex": 1,
    "explanation": "+server.js files export handlers such as GET or POST that return Response objects. Page server files instead supply data and actions to +page.svelte.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "routing",
      "api-endpoints"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "When two routes could match a URL, which wins: a static segment or a dynamic [param] segment?",
    "options": [
      "The static segment",
      "The dynamic segment",
      "[param] only if its load runs first",
      "They are ambiguous and both render"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit sorts routes by specificity, so an exact static match takes priority over a dynamic parameter at the same level.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "What file is required for a route to be a leaf page rather than only a layout level?",
    "options": [
      "A +layout.svelte file alone",
      "A svelte.config.js entry",
      "A +page.svelte file (or +server.js endpoint) in the route folder",
      "An index.html at the project root"
    ],
    "correctIndex": 2,
    "explanation": "Layouts wrap child routes but do not themselves create a page. A leaf page needs +page.svelte, while a leaf endpoint needs +server.js.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "How can a dynamic parameter be constrained to known values, such as 'new' or 'edit'?",
    "options": [
      "With a CSS class on the folder",
      "With an entry in package.json",
      "With query strings only",
      "With a param matcher exported from a matchers file"
    ],
    "correctIndex": 3,
    "explanation": "A matcher module under src/params validates param values during route matching. Non-matching values fall through to other routes or a 404.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "What does a +layout.svelte component render?",
    "options": [
      "Shared UI such as a header, with children pages rendered into its slot",
      "Only the error page",
      "The svelte.config.js contents",
      "A JSON API response"
    ],
    "correctIndex": 0,
    "explanation": "A layout wraps nested pages and layouts, rendering child content via {@render children()}. Changes to the layout therefore persist across navigations within its subtree.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "How are layouts nested in SvelteKit?",
    "options": [
      "Layouts are replaced by the deepest layout only",
      "Nesting requires explicit imports in each page",
      "A child layout or page renders inside every ancestor layout up to the root layout",
      "Layouts nest only one level deep"
    ],
    "correctIndex": 2,
    "explanation": "Layout inheritance follows the folder tree: the root layout wraps everything and each nested layout wraps its descendants. Deeper routes can reset this chain.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "How can a page opt out of its parent layout and render directly under the root layout?",
    "options": [
      "By adding layout={false} in markup",
      "By resetting the layout chain, e.g. a file named +page@.svelte at the desired level",
      "By importing no layout in the page",
      "By wrapping the page in a route group"
    ],
    "correctIndex": 1,
    "explanation": "The @ reset syntax breaks layout inheritance at a chosen ancestor. +page@.svelte renders the page under only the root layout.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Where does layout data loaded by a parent +layout.server.js appear in a child page?",
    "options": [
      "Only inside the parent layout component",
      "Only in +error.svelte",
      "Nowhere unless explicitly imported",
      "Merged into the data available to the child page and its layouts"
    ],
    "correctIndex": 3,
    "explanation": "Load data from layouts and the page are merged, with deeper load functions able to override same-named keys. Child components also receive data from ancestors.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "What is the purpose of a root +layout.svelte in a typical SvelteKit app?",
    "options": [
      "To define API endpoints",
      "To provide the document shell, global styles, and shared chrome for all routes",
      "To replace svelte.config.js",
      "To store server secrets"
    ],
    "correctIndex": 1,
    "explanation": "The root layout is the outermost wrapper and usually supplies semantic landmarks, global CSS, and meta or font loading. Every route renders inside it unless reset.",
    "docUrl": "https://svelte.dev/docs/kit/project-structure",
    "topics": [
      "layouts-and-pages",
      "sveltekit-config"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "In Svelte 5, how does a layout component access rendered child content via props?",
    "options": [
      "A children prop called as {@render children()}",
      "Via <slot /> only",
      "Via export let children as a string",
      "Via a context key named children"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 layouts receive a children prop that is a snippet. Rendering it with {@render children()} inserts the nested page content.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "What happens to a shared root layout during client-side navigation between sibling pages?",
    "options": [
      "It reloads the whole document",
      "It is unmounted and remounted each time",
      "It stays mounted and is not re-created",
      "It is replaced by +error.svelte"
    ],
    "correctIndex": 2,
    "explanation": "Client-side navigation reuses persistent layouts, which is why headers and state survive page changes. Only the changing inner content is swapped.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "navigation"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Which files can reset layout inheritance using the @ syntax?",
    "options": [
      "Only +server.js files",
      "Only files in src/lib",
      "Only svelte.config.js entries",
      "Layout and page files, e.g. +layout@.svelte or +page@root.svelte"
    ],
    "correctIndex": 3,
    "explanation": "Any layout or page file can name the ancestor it resets to using @. +page@root.svelte renders under only the root layout.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "What does a route group let you do that a single root layout cannot?",
    "options": [
      "Apply different layouts to sibling URL spaces, such as a marketing site and an app shell",
      "Create URLs with parentheses",
      "Skip the root layout in all cases",
      "Make pages private by group name"
    ],
    "correctIndex": 0,
    "explanation": "Groups partition routes without affecting URLs, so each partition can have its own layout. This enables e.g. (app) and (marketing) shells side by side.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "How does SvelteKit decide which layouts apply to a given page?",
    "options": [
      "By imports declared in the page file",
      "By the order of links in the footer",
      "By walking the route folders from the root down to the page folder",
      "By entries in a layouts array in app.html"
    ],
    "correctIndex": 2,
    "explanation": "Layout application is purely filesystem-driven: every ancestor +layout.svelte wraps the route until a reset boundary. No import in the page is needed.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "What is the main job of a load function in SvelteKit?",
    "options": [
      "To style components",
      "To fetch or compute data for a page or layout before it renders",
      "To define animations",
      "To replace form actions"
    ],
    "correctIndex": 1,
    "explanation": "Load functions return data that is passed as props to +page.svelte and +layout.svelte. They can fetch APIs, query databases on the server, and throw redirects or errors.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Which load file runs only on the server?",
    "options": [
      "+page.js",
      "Any load inside a .svelte file",
      "+page.svelte itself",
      "+page.server.js (or +layout.server.js)"
    ],
    "correctIndex": 3,
    "explanation": "Server load files run exclusively on the server, where they can access secrets and databases. Universal +page.js loads run on the server for the initial request and on the client thereafter.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "What argument does a server load function receive that includes cookies, url, and params?",
    "options": [
      "A special $load store",
      "An event object passed to the load function",
      "Global window variables",
      "The rendered HTML string"
    ],
    "correctIndex": 1,
    "explanation": "Load functions receive an event with params, url, fetch, platform, cookies (server only), and more. Destructuring the fields you need is the usual pattern.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "cookies-and-session"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "When does a universal +page.js load run?",
    "options": [
      "On the server during initial load, and in the browser on subsequent client navigations",
      "Only in the browser, always",
      "Only at build time",
      "Only when explicitly imported by a component"
    ],
    "correctIndex": 0,
    "explanation": "Universal loads run wherever navigation happens: server for the first request, then in the browser for client-side transitions. Server loads always run on the server.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "How do you make child layout data available inside a page load without re-fetching?",
    "options": [
      "By importing the layout file",
      "By reading a $page store",
      "By calling await parent() inside the load function",
      "By passing props between load files"
    ],
    "correctIndex": 2,
    "explanation": "parent() returns data from ancestor layout loads. It enables a page load to depend on session or user data loaded once in the root layout.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "What happens when a load function throws redirect(302, '/login')?",
    "options": [
      "The page renders with a warning banner",
      "The error page shows 302",
      "The load is silently ignored",
      "The router navigates to /login instead of rendering the page"
    ],
    "correctIndex": 3,
    "explanation": "Throwing a redirect from load short-circuits rendering and sends the user to the target. Use it for auth gates and permanent moves.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Which statement about load return values is correct?",
    "options": [
      "Server load results must be serializable when sent to the client (devalue handles Date, Map, etc.)",
      "Load may return functions and class instances to the browser",
      "Load may only return strings",
      "Load returns are ignored in layouts"
    ],
    "correctIndex": 0,
    "explanation": "Data crossing from server to client is serialized with devalue, which supports rich types but not functions. Universal loads on the client keep values in memory.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "How does load access the current URL search params?",
    "options": [
      "Via window.location only",
      "Via params.q implicitly",
      "Via the url argument, e.g. url.searchParams.get('q')",
      "Via the form prop"
    ],
    "correctIndex": 2,
    "explanation": "The event url is a URL object, so searchParams exposes query values. This works in both server and universal loads.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What is a key reason to put data fetching in a server load instead of a universal load?",
    "options": [
      "It runs faster in all cases",
      "It can use secrets, databases, and private API keys that must never reach the browser",
      "It skips serialization",
      "It disables client navigation"
    ],
    "correctIndex": 1,
    "explanation": "Server loads execute in a trusted environment, so credentials and direct database access are safe there. Universal loads must treat any embedded key as public.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "environment-variables"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "How can a load function keep its data fresh after a mutation, specifically rather than reloading everything?",
    "options": [
      "By calling location.reload()",
      "By always using invalidateAll()",
      "Load data can never be refreshed",
      "By declaring dependencies with depends() and invalidating that specific key"
    ],
    "correctIndex": 3,
    "explanation": "depends('app:data') tags load data; invalidate('app:data') reruns only loads that declared it. invalidateAll() is the blunter, reload-everything option.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What role does a form action's default action play?",
    "options": [
      "It handles all GET requests",
      "It handles a plain POST to the page URL when no named action is specified in ?/",
      "It replaces load functions",
      "It only runs in the browser"
    ],
    "correctIndex": 1,
    "explanation": "An exported default action receives form posts to the page route itself. Named actions are selected with ?/name in the form's action attribute.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Where must form actions be defined in SvelteKit?",
    "options": [
      "In a +page.server.js file exporting an actions object",
      "In +page.js",
      "Inside the +page.svelte component",
      "In +server.js GET handlers"
    ],
    "correctIndex": 0,
    "explanation": "Actions are server-only handlers attached to a page route. They receive the request event and can read FormData, set cookies, and return fail() or redirect().",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "How does a named form action get invoked from markup?",
    "options": [
      "With action='/login' on the page",
      "By calling the function from onsubmit only",
      "With a form action URL such as ?/login",
      "With a data attribute on the button"
    ],
    "correctIndex": 2,
    "explanation": "Named actions are addressed by appending ?/name to the page URL in the form action. The matching key in the exported actions object handles the POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "What does returning fail(400, { error: '...' }) from an action do?",
    "options": [
      "Throws a 400 error page",
      "Redirects to /error",
      "Silently stores the object",
      "Re-renders the page with that data available as the form prop, with the given status"
    ],
    "correctIndex": 3,
    "explanation": "fail() is the validation-failure path: it returns errors and echoed input so the page can display them without losing its state. It does not throw.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Why should a successful mutating form action normally redirect after POST?",
    "options": [
      "The Post/Redirect/Get pattern prevents duplicate submissions on refresh and gives a clean shareable URL",
      "Redirects are required by the HTTP spec for POST",
      "It avoids running load again",
      "It makes the action declarative"
    ],
    "correctIndex": 0,
    "explanation": "Redirecting after a mutation stops a browser refresh from re-submitting the form. The following GET then runs load with fresh data.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "How does a page component receive data returned by a successful action?",
    "options": [
      "Through the data prop only",
      "Through a $app state store only",
      "Through the form prop (form data returned by the action)",
      "It is discarded automatically"
    ],
    "correctIndex": 2,
    "explanation": "Actions return values that appear as the form prop in +page.svelte. Validation errors from fail() arrive the same way, distinguished by their shape.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "How does an action read submitted fields from a form?",
    "options": [
      "Via event.params.form",
      "Via await request.formData(), then formData.get('fieldName')",
      "Via url.searchParams for POST bodies",
      "Via a global FormData store"
    ],
    "correctIndex": 1,
    "explanation": "The request event exposes the parsed body through request.formData(). Each named input becomes an entry retrievable with get().",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What HTTP method do SvelteKit form actions respond to?",
    "options": [
      "GET and POST equally",
      "PUT",
      "DELETE",
      "POST"
    ],
    "correctIndex": 3,
    "explanation": "Actions handle POST submissions; a GET to the same URL runs load instead. This split lets search forms use GET while mutations use POST actions.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "data-fetching"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Which problem does server-side validation in an action solve?",
    "options": [
      "It makes forms accessible",
      "Client validation can be bypassed, so the server must re-check types, ranges, and permissions",
      "It removes the need for labels",
      "It disables progressive enhancement"
    ],
    "correctIndex": 1,
    "explanation": "Anything enforced only in the browser can be skipped with curl or disabled scripts. Actions must validate and sanitize as if input were hostile.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "What happens if a form POSTs to a page whose +page.server.js exports no actions?",
    "options": [
      "SvelteKit responds with an error (405/unknown action handling) instead of running the action",
      "The nearest layout load runs as the action",
      "The form silently succeeds",
      "A default action is invented"
    ],
    "correctIndex": 0,
    "explanation": "Without an exported actions object there is no handler for the POST. Ensure the target page server file exports the action the form names.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "What does returning a Response with JSON content type accomplish in an endpoint?",
    "options": [
      "It renders a page with JSON styling",
      "It redirects to an API docs page",
      "It serves a machine-readable API reply at that route",
      "It stores data in the session"
    ],
    "correctIndex": 2,
    "explanation": "Endpoints return standard Response objects; json() from @sveltejs/kit sets the body and content type. Clients fetch it like any other API.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Which methods can a +server.js endpoint export handlers for?",
    "options": [
      "Only GET",
      "Only POST and GET",
      "Any name; the router infers it",
      "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS (as exported functions)"
    ],
    "correctIndex": 3,
    "explanation": "Each exported uppercase function maps to that HTTP method for the route. Unsupported methods get a 405 response automatically.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "What argument does an endpoint handler receive?",
    "options": [
      "A request event with params, request, url, cookies, locals, and platform",
      "Only the raw Node req/res objects",
      "No arguments; globals are used",
      "A props object like components"
    ],
    "correctIndex": 0,
    "explanation": "Handlers receive the same request event as loads and actions. Destructure what you need, e.g. ({ params, request, cookies }).",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "How should an endpoint respond when a requested resource does not exist?",
    "options": [
      "Return 200 with an error string body",
      "Redirect to the home page",
      "Return a Response with status 404 (or throw error(404, ...))",
      "Return 500 for all misses"
    ],
    "correctIndex": 2,
    "explanation": "A proper 404 status signals absence to clients and monitoring. error() produces a styled error page for navigations and a JSON-ish body for API calls.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "What must be true for a GET endpoint to be prerendered at build time?",
    "options": [
      "It uses adapter-node",
      "It exports prerender = true and returns only serializable, crawlable data",
      "It sets ssr = false",
      "It is named +server.js in src/lib"
    ],
    "correctIndex": 1,
    "explanation": "Prerendered endpoints are fetched during build and written to disk. Their responses must be deterministic enough to freeze and must not depend on per-request state.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "ssr-prerendering"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Which file should hold logic shared by multiple endpoints, such as auth checks?",
    "options": [
      "A +page.svelte component",
      "src/lib/public.js imported everywhere",
      "The root +layout.svelte",
      "A server-only module in src/lib/server imported by the handlers"
    ],
    "correctIndex": 3,
    "explanation": "Code under src/lib/server can only be imported by server code, keeping secrets out of the client bundle. Shared endpoint helpers belong there.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "environment-variables"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "How in SvelteKit can an endpoint set a cookie on its response?",
    "options": [
      "By adding a Set-Cookie header manually only",
      "Via cookies.set(...) from the request event before returning the Response",
      "Cookies can only be set in hooks",
      "Via document.cookie in the handler"
    ],
    "correctIndex": 1,
    "explanation": "The cookies API from the event sets headers correctly for you, including path handling. Manual headers work too but bypass its safeguards.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "What does the url argument in an endpoint handler provide?",
    "options": [
      "A URL object for the current request, including search params and origin",
      "The referrer page's data",
      "Only the pathname string",
      "A Svelte store"
    ],
    "correctIndex": 0,
    "explanation": "url.searchParams and url.pathname give structured access to the request target. Relative fetches on the server also resolve against this origin automatically.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Why is it usually wrong to implement a mutation as a GET endpoint?",
    "options": [
      "GET cannot return JSON",
      "GET handlers cannot access cookies",
      "GET must be safe/idempotent; crawlers, prefetchers, and retries may trigger it unintentionally",
      "GET is always slower"
    ],
    "correctIndex": 2,
    "explanation": "HTTP semantics promise GET has no side effects. Mutations belong in POST (or PUT/PATCH/DELETE) endpoints or form actions.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "form-actions"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "What status does SvelteKit return for an endpoint method with no exported handler?",
    "options": [
      "404 Not Found",
      "200 with an empty body",
      "500 Internal Server Error",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "If a +server.js file exists but lacks e.g. DELETE, requests using that method receive 405. A missing route entirely would be 404 instead.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Given src/routes/blog/[slug]/+page.svelte, visiting /blog/hello-world sets params.slug to what?",
    "options": [
      "'hello-world'",
      "'blog'",
      "undefined",
      "'hello-world/' hash"
    ],
    "correctIndex": 0,
    "explanation": "The [slug] folder captures that URL segment. Load functions and pages read it from params.slug.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Code: fetch('/about') preload runs, then user clicks a link href='/pricing?utm=1'. Which route matches?",
    "options": [
      "404 because of query string",
      "/(pricing) group page",
      "/pricing page with url.searchParams utm=1",
      "The /about page again"
    ],
    "correctIndex": 2,
    "explanation": "Query strings do not participate in route matching. The /pricing folder matches and the query is readable via url.searchParams in load.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Files: src/routes/(app)/dashboard/+page.svelte and src/routes/(marketing)/pricing/+page.svelte. What URLs do they serve?",
    "options": [
      "/app/dashboard and /marketing/pricing",
      "/dashboard and /pricing (groups add no segment)",
      "/(app)/dashboard and /(marketing)/pricing",
      "Only one of them; groups conflict"
    ],
    "correctIndex": 1,
    "explanation": "Parenthesized folders are invisible in URLs. Both pages coexist because their real paths differ.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Snippet: export async function load({ params }) { return { post: posts[params.id] }; } with route /posts/[id]. For /posts/42, posts receives which key?",
    "options": [
      "The number 42",
      "undefined without a matcher",
      "'posts/42'",
      "The string '42'"
    ],
    "correctIndex": 3,
    "explanation": "Route params are always strings from the URL. Convert explicitly if numeric comparison is needed.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Route files: src/routes/[[lang]]/+page.svelte. Does / match this page?",
    "options": [
      "No, [[lang]] requires a default redirect",
      "Yes, the optional segment may be omitted",
      "Only if lang is set in cookies",
      "No, root needs its own +page.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Double brackets make the segment optional, so / matches with lang undefined. /en would match with lang='en'.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "src/routes/docs/[...rest]/+page.svelte. For /docs/a/b/c, what is params.rest?",
    "options": [
      "'a/b/c'",
      "['a','b','c'] as an array",
      "'a' only",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Rest params join remaining segments into one slash-separated string. Split on '/' if you need individual parts.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "A link points to /products/new and both products/new/+page.svelte and products/[id]/+page.svelte exist. Which renders?",
    "options": [
      "The [id] page with id='new'",
      "A 500 ambiguity error",
      "The static new page",
      "The root layout alone"
    ],
    "correctIndex": 2,
    "explanation": "Static segments outrank dynamic ones during matching. The [id] page would still serve /products/123.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Code in +page.server.js: if (!event.locals.user) throw redirect(307, '/login'); What happens for an anonymous visitor?",
    "options": [
      "The page renders without user data",
      "A 307 error page is shown",
      "Load runs twice",
      "Navigation redirects to /login before rendering"
    ],
    "correctIndex": 3,
    "explanation": "Redirect thrown from load/actions short-circuits to the target with the given status. 307 preserves method; 302/303 are common for GET flows.",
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
    "question": "Files exist: src/routes/+layout@.svelte at (admin) group only. What does @. achieve for pages in that group?",
    "options": [
      "Pages skip intermediate layouts and render under the root layout",
      "It deletes the root layout for everyone",
      "It makes the group URL segment appear",
      "It disables hydration"
    ],
    "correctIndex": 0,
    "explanation": "A trailing @. resets to the nearest ancestor above the file's folder chain as specified—effectively the root layout here. Intermediate layouts are bypassed.",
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
    "question": "Route: src/routes/shop/[category]/[item]/+page.svelte. Visiting /shop/shoes/runner gives params...?",
    "options": [
      "{ category: 'shop/runner' }",
      "{ id: 'shoes/runner' }",
      "{ category: 'shoes', item: 'runner' }",
      "Only item is set"
    ],
    "correctIndex": 2,
    "explanation": "Each bracket folder contributes one named param. Multiple dynamic segments nest naturally by depth.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Snippet in +layout.svelte (Svelte 5): let { children } = $props(); What must the markup include to show the page?",
    "options": [
      "<slot />",
      "{@render children()}",
      "{children} as text",
      "Nothing; children auto-render"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 passes child content as a snippet prop. Rendering it with {@render children()} places the nested page.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Root +layout.server.js returns { user }. Child +page.svelte receives data with...",
    "options": [
      "Only its own +page load result",
      "Nothing; layouts keep data private",
      "user only after a refresh",
      "user merged in, unless the page load overrides the same key"
    ],
    "correctIndex": 3,
    "explanation": "Layout data flows down and merges into page data. A deeper load returning its own user key wins for that page.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Files: src/routes/+layout.svelte (header A), src/routes/admin/+layout.svelte (sidebar), admin page. Visiting /admin renders...",
    "options": [
      "Only the admin layout/page",
      "Header A, then sidebar layout, then the admin page inside both",
      "Header A replaced by sidebar",
      "Admin page first, layouts after"
    ],
    "correctIndex": 1,
    "explanation": "Layouts nest from root inward following folders. The page is innermost.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Snippet: <main>{@render children()}</main> in +layout.svelte, but the file name is +page.svelte instead. Result for child routes?",
    "options": [
      "This is a page, not a layout: child routes do not render inside it",
      "It still wraps children automatically",
      "Children render twice",
      "SvelteKit errors at build"
    ],
    "correctIndex": 0,
    "explanation": "Only +layout.svelte files act as wrappers. A misnamed +page.svelte creates its own leaf route.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "A page uses +page@root.svelte inside src/routes/app/settings/. Which layouts wrap it?",
    "options": [
      "Root and app layouts",
      "No layouts at all",
      "Only the root +layout.svelte",
      "Only the app layout"
    ],
    "correctIndex": 2,
    "explanation": "The @root reset skips every intermediate layout between the root and the page. The root layout still applies.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Code: export async function load({ parent }) { const { session } = await parent(); ... } in a page load. Where must session be loaded?",
    "options": [
      "In the same page load",
      "In +error.svelte",
      "In svelte.config.js",
      "In an ancestor layout load function"
    ],
    "correctIndex": 3,
    "explanation": "parent() reads data returned by ancestor layout loads. The root layout server load is the typical home for session data.",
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
    "question": "Two sibling groups (shop) and (blog) each have +layout.svelte with different headers. Visiting /about at root uses...",
    "options": [
      "The root layout only; neither group layout applies",
      "Both group layouts",
      "The shop layout by default",
      "A merged header"
    ],
    "correctIndex": 0,
    "explanation": "Group layouts apply only to routes inside their folder. A root page sits outside both groups.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Snippet in layout: {#if $page.url.pathname.startsWith('/admin')} admin nav {/if} (Svelte 4 store style). On navigation to /admin/users this updates because...",
    "options": [
      "Layouts never re-render on navigation",
      "It only updates on full reload",
      "The page store reacts to URL changes, re-evaluating the layout markup",
      "The layout must be remounted"
    ],
    "correctIndex": 2,
    "explanation": "Persistent layouts stay mounted but reactive statements still re-run. Path-conditional chrome therefore updates without remounting.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "navigation"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Layout data conflict: root layout load returns { theme: 'dark' }, page load returns { theme: 'light' }. Page data.theme is...?",
    "options": [
      "'dark' — root always wins",
      "'light' — deeper load wins on key collision",
      "An array of both",
      "500 merge error"
    ],
    "correctIndex": 1,
    "explanation": "Load results merge shallowly with nearer (deeper) sources overriding ancestors for duplicate keys.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "File src/routes/+layout.svelte contains only {@render children()} and global CSS import. A route with no +page.svelte under it serves...",
    "options": [
      "An empty page at that URL",
      "The layout as a standalone page",
      "A redirect to /",
      "A 404 for that leaf route (layout alone creates no page)"
    ],
    "correctIndex": 3,
    "explanation": "Layouts need a leaf page or endpoint beneath them. Without one the URL has nothing to render as the leaf.",
    "docUrl": "https://svelte.dev/docs/kit/layouts",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Snippet: export const load = async ({ fetch }) => { const r = await fetch('/api/items'); return { items: await r.json() }; } in +page.js. On the server this fetch...",
    "options": [
      "Fails; relative fetch is browser-only",
      "Works with a relative URL because SvelteKit resolves it against the request origin",
      "Requires an absolute https URL always",
      "Bypasses cookies by design"
    ],
    "correctIndex": 1,
    "explanation": "The load fetch wrapper handles relative URLs server-side and forwards cookies. Server-side relative fetch is resolved against the request origin.",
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
    "question": "Code: export async function load({ params, fetch }) { const res = await fetch(`/api/posts/${params.slug}`); if (!res.ok) error(404); return { post: await res.json() }; } For a missing slug the user sees...",
    "options": [
      "The nearest +error.svelte with status 404",
      "An empty page",
      "A JSON 404 body in the page",
      "The root layout alone with no error UI"
    ],
    "correctIndex": 0,
    "explanation": "Throwing error(404) in load renders the closest error boundary. API-style JSON only results when the request itself targets an endpoint.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Universal load returns a Promise without awaiting: return { stream: fetchData() } in +page.server.js. Effect?",
    "options": [
      "Build fails",
      "The promise becomes undefined",
      "The page renders while data streams in; the component awaits the promise where used",
      "Server load must always await"
    ],
    "correctIndex": 2,
    "explanation": "Returning unawaited promises enables streaming: shell renders immediately and data resolves later. Components must handle the pending state.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Code: const { data } = await parent(); inside +layout.svelte's own load. What happens?",
    "options": [
      "It throws; parent() is page-only",
      "It returns the page's future data",
      "It triggers a reload loop",
      "parent() in a layout load returns data from its ancestor layouts (root)"
    ],
    "correctIndex": 3,
    "explanation": "parent() is available in any load and walks ancestors. In the root layout there are no ancestors, so calling it there is pointless.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "A +page.server.js load uses cookies.get('session') and an DB lookup. Migrated verbatim into +page.js (universal), the DB import breaks because...",
    "options": [
      "Universal load also runs in the browser, where server-only modules and secrets are unavailable",
      "Universal load forbids fetch",
      "Cookies API differs by file name only",
      "DB code runs slower on client"
    ],
    "correctIndex": 0,
    "explanation": "Universal files are bundled for both environments. Importing $lib/server or secret env there fails the build or leaks.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "environment-variables"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Snippet: depends('app:cart'); in load, later invalidate('app:cart') after add-to-cart. Which loads rerun?",
    "options": [
      "Every load on the page",
      "No loads; depends is advisory only",
      "Only loads that declared the app:cart dependency",
      "Only the root layout load"
    ],
    "correctIndex": 2,
    "explanation": "Targeted invalidation reruns matching dependents. Use invalidateAll() only when you truly need everything refreshed.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Load: return { now: new Date() } in +page.server.js; component displays it. After client navigation away and back with caching, data is...",
    "options": [
      "Frozen at first-ever request forever",
      "Re-fetched by rerunning load (subject to invalidation), showing a time at that navigation",
      "Always undefined on client",
      "Only updated on hard refresh"
    ],
    "correctIndex": 1,
    "explanation": "Loads rerun on navigation unless SvelteKit can reuse them; explicit invalidate controls staleness. Dates are serialized and revive as Date on the client.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Code: export async function load({ url }) { return { q: url.searchParams.get('q') ?? '' }; } Visiting /search (no q) gives q = ...?",
    "options": [
      "null",
      "undefined (crashes on render)",
      "'q'",
      "'' (empty string, via ?? fallback)"
    ],
    "correctIndex": 3,
    "explanation": "get() returns null when absent, so ?? '' supplies the fallback. Resulting data is { q: '' }.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Server load: const session = await getSession(cookies); if (!session) redirect(303, '/login?next=' + url.pathname); Anonymous GET /settings lands on...",
    "options": [
      "404 error page",
      "/login?next=/settings",
      "/settings with empty data",
      "A loop back to /settings"
    ],
    "correctIndex": 1,
    "explanation": "Throwing redirect in load sends the browser to the target. Preserving next lets login bounce the user back afterwards.",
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
    "question": "Two loads: root layout load awaits a slow session fetch; page load awaits parent(). Navigation waits for...?",
    "options": [
      "Session first (parent blocks page load) — sequential dependency",
      "Both in parallel automatically",
      "Page load wins and skips session",
      "Nothing; parent() is instant"
    ],
    "correctIndex": 0,
    "explanation": "await parent() creates a waterfall: the page load cannot proceed until layout data resolves. Avoid it when the data is not truly needed.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Code: export const actions = { default: async ({ request }) => { const d = await request.formData(); return { name: d.get('name') }; } }; Form markup posts to '.' What updates?",
    "options": [
      "A $page store field",
      "Nothing without JS enhance",
      "The page form prop becomes { name: <value> }",
      "Only the URL changes"
    ],
    "correctIndex": 2,
    "explanation": "Without enhance the POST is a full form submission; the action result arrives as the form prop on re-render. With enhance it updates without reload.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Named action: <form method='POST' action='?/subscribe'> and actions = { subscribe: ... }. Clicking submit runs...",
    "options": [
      "The default action",
      "A GET endpoint",
      "/subscribe as a new route",
      "The subscribe action in +page.server.js"
    ],
    "correctIndex": 3,
    "explanation": "?/subscribe selects the named key. It does not create a /subscribe URL segment.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "routing"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Action code: const email = data.get('email'); if (!email?.includes('@')) return fail(400, { error: 'Invalid email', email }); On invalid input the page can...",
    "options": [
      "Read form.error and form.email to show the message and refill the input",
      "Catch a thrown 400 page only",
      "Read it from data prop automatically",
      "It is lost unless stored in a cookie"
    ],
    "correctIndex": 0,
    "explanation": "fail() data merges into the form prop. Echoing fields lets you repopulate inputs after a failed submit.",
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
    "question": "Snippet: if (success) redirect(303, '/thanks'); — why 303 and not 302 here?",
    "options": [
      "303 is required for cookies",
      "302 would render the thanks page inline",
      "303 forces the follow-up request to GET, completing Post/Redirect/Get cleanly",
      "303 disables the action"
    ],
    "correctIndex": 2,
    "explanation": "After POST, 303 converts the redirect to GET so refresh re-GETs the target instead of resubmitting. 302s can preserve odd browser behavior.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Form: <form method='POST' use:enhance> with an action returning fail(400,...). With JS enabled, on failure...",
    "options": [
      "A full-page navigation always occurs",
      "The page updates via applyAction semantics: form prop gets the failure data without a full reload",
      "The failure is swallowed",
      "The browser shows raw JSON"
    ],
    "correctIndex": 1,
    "explanation": "enhance intercepts submit, posts via fetch, then applies the result (including failures) to page state by default. No-JS falls back to a normal POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Code: const file = data.get('avatar'); file is a File in an action with enctype='multipart/form-data'. To store it you typically...",
    "options": [
      "Insert the File object directly into SQL",
      "It is already saved by SvelteKit",
      "Access it via url.searchParams",
      "Read its arrayBuffer()/stream server-side and write to storage/DB"
    ],
    "correctIndex": 3,
    "explanation": "File entries arrive as Blob/File in FormData. Server code streams or buffers them to your storage of choice.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Action reads data.getAll('tag') from checkboxes named tag. With two boxes checked you get...",
    "options": [
      "Only the first value, always",
      "An array of both values (FormData.getAll)",
      "A comma-joined string",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "Repeated names collect into multiple entries; getAll returns them all. get() alone returns just the first.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "A form uses method='GET' action='/search'. Which SvelteKit code sees q=shoes?",
    "options": [
      "The page load via url.searchParams.get('q')",
      "A form action",
      "The enhance submitter callback only",
      "params.q"
    ],
    "correctIndex": 0,
    "explanation": "GET forms navigate with query strings; load reads them from url. Actions are POST-only and are not invoked.",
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
    "question": "Action code: await db.insert(...); redirect(303, '/items'); A user double-clicks submit rapidly. SvelteKit guarantees...",
    "options": [
      "Exactly-once execution",
      "The second click is queued as GET",
      "Nothing automatic — both POSTs may run unless you add idempotency/disable controls",
      "enhance debounces by default"
    ],
    "correctIndex": 2,
    "explanation": "Actions run per request received. Prevent duplicates with disabled state, idempotency keys, or unique constraints.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Snippet: export const actions = { login: async (...) => {...} } but the form action='?/logout'. Result?",
    "options": [
      "The login action runs as fallback",
      "Default behaviour redirects to /",
      "SvelteKit guesses the closest name",
      "Unknown action error for that POST (no matching handler)"
    ],
    "correctIndex": 3,
    "explanation": "Named actions dispatch strictly by key. A mismatched ?/name does not fall back to another action.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Code: export function GET({ params }) { return json({ id: params.id }); } at /api/items/[id]. GET /api/items/7 returns...",
    "options": [
      "200 JSON { id: '7' }",
      "200 with id 7 as number",
      "HTML page for item 7",
      "404 because [id] is page-only"
    ],
    "correctIndex": 0,
    "explanation": "Params from the folder name feed endpoint handlers too, as strings. json() serializes the object.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "routing"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Endpoint: export async function POST({ request }) { const body = await request.json(); ... } Client sends invalid JSON. request.json()...",
    "options": [
      "Returns null silently",
      "Returns { error: 'bad json' }",
      "Throws a SyntaxError — handle it to return a 400 Response",
      "SvelteKit auto-400s the handler"
    ],
    "correctIndex": 2,
    "explanation": "Parsing is the platform's; a malformed body rejects the promise. Catch and respond 400 with a helpful message.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Code: return new Response('ok', { status: 201, headers: { 'x-id': id } }); Client observes...",
    "options": [
      "Status 200; custom headers stripped",
      "Status 201, body 'ok', and the x-id header",
      "A redirect to the same URL",
      "The page +page.svelte nearby"
    ],
    "correctIndex": 1,
    "explanation": "Endpoints return raw Response objects verbatim. Status and headers are exactly what you set.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Endpoint file only exports GET. A client sends DELETE to the same URL. Response is...",
    "options": [
      "404 Not Found",
      "501 from the server",
      "It falls through to a page",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "The route exists but the method handler does not, hence 405. Add a DELETE export to support it.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Snippet: export const prerender = true; export function GET() { return json({ builtAt: NOW }); } with adapter-static. The endpoint...",
    "options": [
      "Updates NOW on every request",
      "Is fetched at build time and served as a static file with the build-time body",
      "Requires adapter-node to work",
      "Runs only in dev"
    ],
    "correctIndex": 1,
    "explanation": "Prerendered GET endpoints freeze at build. NOW is whatever it was during the build, not request time.",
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
    "question": "Handler: export function GET({ cookies }) { cookies.set('seen', '1', { path: '/' }); return new Response('ok'); } Browser stores the cookie because...",
    "options": [
      "SvelteKit adds Set-Cookie to the Response",
      "document.cookie runs server-side implicitly",
      "Cookies are stored in locals",
      "Only actions can set cookies"
    ],
    "correctIndex": 0,
    "explanation": "The event cookies API works in endpoints, loads, actions, and hooks. It appends the proper header to your Response.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Code: const r = await fetch('/api/cart', { method: 'POST', body: JSON.stringify(item) }); inside an action. The POST handler receives...",
    "options": [
      "request.formData() entries automatically",
      "params.item from the URL",
      "request.json() parsing the stringified body",
      "Nothing; fetch POST needs a page"
    ],
    "correctIndex": 2,
    "explanation": "fetch sends the body as-is; handlers parse it according to content type. This is independent of form actions.",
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
    "question": "Endpoint at /api/search/[q]/+server.js with GET returning results for params.q. Adding +page.svelte in the same folder makes /api/search/cats...",
    "options": [
      "Render the page and ignore the endpoint for all requests",
      "The endpoint always overrides the page",
      "Build fails with a clear duplicate-route error in all versions",
      "Ambiguous: the route has both a leaf page and endpoint for GET — prefer separate folders for API vs page"
    ],
    "correctIndex": 3,
    "explanation": "A folder should expose one primary GET behaviour. Splitting page and API into distinct routes avoids confusion and negotiation surprises.",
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
    "question": "Snippet: if (!locals.user?.isAdmin) return json({ error: 'Forbidden' }, { status: 403 }); Anonymous caller gets...",
    "options": [
      "403 JSON, handler logic stops there",
      "A redirect to /login",
      "401 always for any auth failure",
      "It continues to the success path"
    ],
    "correctIndex": 0,
    "explanation": "Returning early with 403 is the standard authorization gate in endpoints. Use 401 for unauthenticated, 403 for authenticated-but-not-allowed.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Prerendered endpoint GET returns data including a freshly generated token per call. At runtime users see...",
    "options": [
      "A unique token per request",
      "No token; prerender strips it",
      "The token frozen at build time, identical for all visitors (a security smell)",
      "Token rotation by the adapter"
    ],
    "correctIndex": 2,
    "explanation": "Prerendering snapshots responses. Per-request secrets must never be baked into static output.",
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
    "question": "What is the primary server hook in SvelteKit and where does it live?",
    "options": [
      "handle in src/hooks.server.js, wrapping every request",
      "load in +page.js",
      "onMount in the root layout",
      "A middleware export in svelte.config.js"
    ],
    "correctIndex": 0,
    "explanation": "handle({ event, resolve }) runs per request and can authenticate, set locals, and short-circuit responses. sequence() composes multiple handles.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "How do you compose multiple server hooks in order?",
    "options": [
      "By exporting an array",
      "By nesting imports manually in each file",
      "With sequence(hookA, hookB) from @sveltejs/kit/hooks",
      "resolve() chains automatically"
    ],
    "correctIndex": 2,
    "explanation": "sequence wraps handlers so each calls resolve to pass control inward. First in the list is outermost.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "What can handle() do with event.locals?",
    "options": [
      "Persist data across all users like a database",
      "Attach per-request data (e.g. user, db) that loads, actions, and endpoints read",
      "Expose secrets to the client automatically",
      "Replace cookies entirely"
    ],
    "correctIndex": 1,
    "explanation": "locals is a per-request scratchpad on the server. Anything sensitive there stays server-side unless you explicitly return it from load.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Which hook customizes the server response for unexpected errors?",
    "options": [
      "+error.svelte alone",
      "error() calls in load",
      "The catch in layout",
      "handleError in hooks.server.js / hooks.client.js"
    ],
    "correctIndex": 3,
    "explanation": "handleError receives { error, event } and can log, report, and shape the returned error object. Client version covers browser-side failures.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "What does reroute (in hooks) let you do?",
    "options": [
      "Rename folders at build time",
      "Rewrite a requested path to a different route before matching",
      "Redirect every GET to POST",
      "Change adapter output"
    ],
    "correctIndex": 1,
    "explanation": "The reroute hook maps incoming URLs to route ids, enabling legacy URL support without redirects. It runs before route resolution.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "What is handleFetch for?",
    "options": [
      "Intercepting fetch calls made in load/endpoints to add headers or rewrite URLs",
      "Fetching files at build time",
      "Lazy-loading components",
      "Enhancing forms"
    ],
    "correctIndex": 0,
    "explanation": "handleFetch wraps the internal fetch used during SSR, e.g. to attach auth headers to internal API calls or proxy requests.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "data-fetching"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Where do client hooks live and what runs there?",
    "options": [
      "In +page.svelte onMount",
      "Only in tests",
      "src/hooks.client.js — e.g. handleError for hydration/browser errors",
      "They do not exist in SvelteKit"
    ],
    "correctIndex": 2,
    "explanation": "Client hooks handle browser-side error reporting and similar concerns. Server hooks never run in the browser.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "What is the init function in hooks.server.js for?",
    "options": [
      "Per-request auth",
      "Client hydration setup",
      "Form enhancement",
      "One-time server startup work before handling requests"
    ],
    "correctIndex": 3,
    "explanation": "init runs once when the server module initializes, suitable for warming caches or connecting pools. It is not per-request like handle.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "How does handle typically produce the response?",
    "options": [
      "By returning await resolve(event, options)",
      "By writing to a res object directly",
      "By returning void; SvelteKit renders anyway",
      "Via event.respond()"
    ],
    "correctIndex": 0,
    "explanation": "resolve(event) runs rendering/routing and returns the Response. Options can transform chunks or set custom respondWith handling.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Why put session loading in handle rather than every load?",
    "options": [
      "Load cannot read cookies",
      "It is faster to type",
      "handle runs once per request and populates locals for all downstream server code",
      "Hooks run in the browser too"
    ],
    "correctIndex": 2,
    "explanation": "A single handle populates event.locals.user; loads/actions/endpoints then share it without repeating cookie parsing.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What does prerendering a page with export const prerender = true accomplish?",
    "options": [
      "It disables SSR in production",
      "The page HTML is generated at build time and served statically",
      "It caches the page for 60 seconds",
      "It only affects dev mode"
    ],
    "correctIndex": 1,
    "explanation": "Prerendered routes are rendered during build (crawling from entries) and stored as static files. No server render is needed per visitor.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "What enables a fully static site in SvelteKit?",
    "options": [
      "ssr = false alone with adapter-node",
      "prerender = true with no adapter",
      "csr = false everywhere",
      "Prerendering all routes plus adapter-static"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static emits files only; every route must be prerenderable (or handled by a SPA fallback). Server endpoints/actions cannot be static.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "How does SvelteKit discover prerenderable pages to build?",
    "options": [
      "Only folders containing +page.server.js",
      "By crawling links from prerender entries (default entries include /)",
      "Manually listed in svelte.config.js",
      "Every dynamic route automatically"
    ],
    "correctIndex": 1,
    "explanation": "The prerenderer starts at entries, follows links, and snapshots reachable routes. Dynamic-entry pages need entries() to enumerate params.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "What does export const ssr = false do for a route?",
    "options": [
      "Skips server rendering; the page renders only in the browser (SPA-style)",
      "Disables JavaScript entirely",
      "Prerenders at build time",
      "Hides the page from crawlers"
    ],
    "correctIndex": 0,
    "explanation": "With ssr off, the server sends a shell and the client renders. Useful for app-only routes behind auth that never need SEO.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What does export const csr = false do?",
    "options": [
      "Disables server rendering",
      "Prevents client navigation globally",
      "Renders HTML on the server with no client hydration JavaScript for that route",
      "Forces prerendering"
    ],
    "correctIndex": 2,
    "explanation": "csr=false ships a static HTML snapshot without interactivity. Good for content pages that are read-only.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "What is hydration in SvelteKit terms?",
    "options": [
      "Writing HTML to disk",
      "Fetching API data",
      "Registering a service worker",
      "The browser JS attaching interactivity to server-rendered HTML"
    ],
    "correctIndex": 3,
    "explanation": "After the first paint, SvelteKit hydrates components so buttons and inputs work, then handles SPA-style navigations.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Why might a page legitimately fail prerendering?",
    "options": [
      "Its load fetches per-request data (auth, current time) that cannot be frozen at build",
      "It contains a <form> element",
      "It uses a layout",
      "It has a dynamic import"
    ],
    "correctIndex": 0,
    "explanation": "Anything depending on the request or wall clock produces different output per visit. Move such pages to SSR or mark prerender auto.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "What is the default prerender setting when unspecified?",
    "options": [
      "true always",
      "false always",
      "'auto' — prerender only if the page is statically reachable/eligible",
      "It depends on the adapter"
    ],
    "correctIndex": 2,
    "explanation": "With 'auto', known-static pages prerender while dynamic ones render on demand. Explicit true forces eligibility checks.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "How can a dynamic [slug] route be prerendered for known slugs?",
    "options": [
      "List slugs in svelte.config.js",
      "Export entries() returning [{ slug: 'a' }, { slug: 'b' }]",
      "Add them as query strings",
      "Set ssr = false"
    ],
    "correctIndex": 1,
    "explanation": "entries() in the route server module enumerates parameter combinations for the build crawler. Unknown slugs 404 or render on demand per config.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "In a SPA with adapter-static fallback, what serves unknown deep links?",
    "options": [
      "A server 404 page generated per request",
      "The nearest +error.svelte from the server",
      "Nothing; deep links break",
      "The fallback HTML shell, then client routing takes over"
    ],
    "correctIndex": 3,
    "explanation": "SPA fallback ships one shell file (e.g. 200.html/index.html) that the host serves for all paths. The client router then resolves the real route.",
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
    "question": "Which page option controls trailing-slash behaviour of URLs?",
    "options": [
      "prerender",
      "trailingSlash ('always' | 'never' | 'ignore')",
      "csr",
      "ssr"
    ],
    "correctIndex": 1,
    "explanation": "trailingSlash normalizes redirects between /path and /path/. Pick one canonical form to avoid duplicate-content issues.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Where can page options like ssr and prerender be exported?",
    "options": [
      "From +page.js/+layout.js/+page.server.js/+server.js files (not from .svelte components)",
      "From +page.svelte script tags",
      "Only svelte.config.js",
      "From app.html meta tags"
    ],
    "correctIndex": 0,
    "explanation": "Options live in the route's JS modules so both server and client tooling can read them. Exporting from .svelte has no effect.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "How do page options inherit through layouts to pages?",
    "options": [
      "Root always overrides children",
      "Options never inherit",
      "The nearest export to the route wins; layouts provide defaults for children",
      "Children merge boolean OR-wise"
    ],
    "correctIndex": 2,
    "explanation": "Options cascade down the tree and the closest definition applies. A page can re-enable ssr under a layout that disabled it.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "What does trailingSlash = 'always' do for the route /about?",
    "options": [
      "Creates an /about/ folder route",
      "Appends slash only in dev",
      "Disables the /about route",
      "Redirects/normalizes to /about/ and prerenders or serves with the slash"
    ],
    "correctIndex": 3,
    "explanation": "The option canonicalizes the URL form. Static hosts handle the trailing form as a directory index when prerendered.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "deployment"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Can prerender be true on a page whose load reads cookies for personalization?",
    "options": [
      "No — prerendered HTML is identical for everyone; personalized pages must not require prerender",
      "Yes, cookies bake per user at build",
      "Only with adapter-node",
      "Yes if ssr is also true"
    ],
    "correctIndex": 0,
    "explanation": "Cookie-dependent loads cannot be frozen. Those routes need SSR (server rendering per request) or client-side fetching.",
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
    "question": "What happens if a layout sets ssr = false but a child page sets ssr = true?",
    "options": [
      "Build error: conflicting options",
      "SSR stays off for the child",
      "The child route is server-rendered; the nearest option wins",
      "500 at runtime"
    ],
    "correctIndex": 2,
    "explanation": "Page options resolve per route by nearest definition. Mixing is legal and resolved by proximity.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Which option pair produces a classic SPA shell for a whole app?",
    "options": [
      "prerender = true + csr = false",
      "Root layout: ssr = false with adapter-static fallback",
      "trailingSlash = 'always' + entries",
      "ssr = false in dev only"
    ],
    "correctIndex": 1,
    "explanation": "Disabling SSR at the root and shipping a fallback shell makes every route client-rendered. Data must then load client-side or from an external API.",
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
    "question": "Does setting csr = false remove client navigation for that page?",
    "options": [
      "No, goto() still works seamlessly",
      "It breaks all links",
      "Only enhance breaks",
      "Links become full-page navigations because no hydration JS runs there"
    ],
    "correctIndex": 3,
    "explanation": "Without hydration there is no SPA router on that page, so anchors do normal document loads. That trade-off suits purely informational pages.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "navigation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "What is the risk of prerender = true combined with a server load that calls a private API with secrets?",
    "options": [
      "None; secrets are stripped automatically",
      "Build-time output could embed secret-derived data if the load returns it to the page",
      "The build fails if any fetch occurs",
      "Prerender forbids server loads"
    ],
    "correctIndex": 1,
    "explanation": "Prerendered pages are public static files. Never return secrets from loads feeding prerendered routes.",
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
    "question": "How does trailingSlash = 'ignore' behave?",
    "options": [
      "Both /path and /path/ serve without redirecting to a canonical form",
      "Always redirect to slashless",
      "404 for slashed URLs",
      "Only works with adapter-static"
    ],
    "correctIndex": 0,
    "explanation": "'ignore' leaves the URL as requested. Many apps choose 'never' for clean canonical URLs.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Why does SvelteKit provide a custom fetch in load instead of global fetch?",
    "options": [
      "It polyfills fetch for old browsers",
      "It disables caching",
      "It resolves relative URLs on the server, forwards cookies, and dedupes/caches appropriately",
      "It is required for JSON only"
    ],
    "correctIndex": 2,
    "explanation": "The wrapped fetch understands internal routes, threads request context, and feeds prerender discovery. Prefer it inside load/endpoints.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "How does sequential vs parallel data loading differ in load functions?",
    "options": [
      "Load always parallelizes for you",
      "Sequential awaits are required for correctness",
      "Parallel fetch is unsafe with cookies",
      "Awaiting fetches one-by-one waterfalls; Promise.all or unawaited promises run them concurrently"
    ],
    "correctIndex": 3,
    "explanation": "Independent fetches should start together: kick off promises first, await later (or stream). Dependent data must still sequence.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "When should data fetching live in a server load versus fetching in onMount?",
    "options": [
      "Server load for initial/SEO data delivered with HTML; onMount only for browser-only or highly dynamic data",
      "Always onMount to keep load pure",
      "Server load cannot fetch",
      "onMount data is cached automatically"
    ],
    "correctIndex": 0,
    "explanation": "Fetching in load gets SSR, streaming, and preloading. onMount fetch causes a blank flash and skips link preloading benefits.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What does invalidating a specific dependency avoid compared with invalidateAll()?",
    "options": [
      "Any refetch at all",
      "Server round-trips entirely",
      "Unnecessary refetches of unrelated loads after a mutation",
      "Cookie handling"
    ],
    "correctIndex": 2,
    "explanation": "depends()/invalidate(key) surgically refreshes affected data. invalidateAll reloads everything, which is simpler but wasteful.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "How does link preloading speed up perceived navigation in SvelteKit?",
    "options": [
      "It prefetches the whole site",
      "Hover/tap/viewport proximity triggers load+fetch before the click",
      "It caches HTML in localStorage",
      "It disables hydration"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit preloads linked routes (default on hover) so clicks feel instant. Control with data-sveltekit-preload attributes.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "What is a common cause of duplicate API calls from sibling layouts/pages?",
    "options": [
      "SvelteKit always dedupes globally",
      "fetch is memoized by URL automatically",
      "Layout loads run once per session",
      "Each level fetches the same resource independently instead of sharing via parent() or locals"
    ],
    "correctIndex": 3,
    "explanation": "Share via parent data or load once in a layout. The server fetch cache helps within a request but design for sharing.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "How should a client component refetch after a mutation if data lives in a page load?",
    "options": [
      "Mutate the DOM manually",
      "Call invalidate (or invalidateAll) from $app/navigation after the mutation succeeds",
      "Call load() directly as a function",
      "Wait for the next hard reload only"
    ],
    "correctIndex": 1,
    "explanation": "Invalidation marks load data stale and reruns affected loads. This is the idiomatic post-mutation refresh.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "What happens to load data when navigating client-side between two pages sharing a layout load?",
    "options": [
      "The layout load result is reused if its dependencies/params are unchanged",
      "Every load reruns on every navigation without exception",
      "Layout data is dropped",
      "Only page loads ever rerun"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit reuses cached load results when nothing they depend on changed. Param changes or invalidations trigger reruns.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "layouts-and-pages"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Why pass an AbortSignal to fetch in load when supported?",
    "options": [
      "It encrypts the request",
      "It retries failed calls",
      "Navigation away cancels obsolete requests, freeing server work",
      "It forces POST semantics"
    ],
    "correctIndex": 2,
    "explanation": "Load receives a signal tied to navigation lifetime in modern SvelteKit. Plumbing it into fetch avoids wasted work on superseded navigations.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Which pattern returns data from an endpoint to a server load without an HTTP hop?",
    "options": [
      "Reading locals set by the endpoint",
      "Calling the endpoint via window.fetch on server",
      "Copy-pasting handler code",
      "Importing the shared server function directly, or using the internal fetch to the endpoint route"
    ],
    "correctIndex": 3,
    "explanation": "Server code can import $lib/server helpers directly. Internal fetch to your own endpoints works but adds a round trip through routing.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "data-fetching",
      "api-endpoints"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "What is a SvelteKit adapter responsible for?",
    "options": [
      "Turning the build output (.svelte-kit/output) into a deployable server or static site",
      "Writing +page.svelte files",
      "Fetching API data",
      "Linting components"
    ],
    "correctIndex": 0,
    "explanation": "Adapters (Node, Vercel, static, Cloudflare...) package build artifacts for a target platform. Without one the build warns no production output is configured.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Which adapter produces a standalone Node.js server?",
    "options": [
      "adapter-static",
      "adapter-auto everywhere",
      "adapter-node (output in ./build, run with node build)",
      "adapter-cloudflare only for Node"
    ],
    "correctIndex": 2,
    "explanation": "adapter-node emits a runnable Node server honoring PORT/HOST env. It is the default choice for container/VM deploys.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Which adapter emits plain static files for any static host?",
    "options": [
      "adapter-node",
      "adapter-static",
      "adapter-vercel",
      "adapter-cloudflare"
    ],
    "correctIndex": 1,
    "explanation": "Static output is just HTML/JS/CSS assets. All routes must be prerenderable or covered by an SPA fallback.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "What does adapter-auto do?",
    "options": [
      "Auto-prerenders every page",
      "Generates API docs",
      "Installs npm dependencies",
      "Detects the deployment environment (Vercel, Netlify, etc.) and applies the matching adapter"
    ],
    "correctIndex": 3,
    "explanation": "adapter-auto inspects platform env vars at build time. For predictable deploys, pin a concrete adapter instead.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Where is the adapter configured?",
    "options": [
      "In package.json scripts",
      "In svelte.config.js under kit.adapter",
      "In src/hooks.server.js",
      "In .env"
    ],
    "correctIndex": 1,
    "explanation": "svelte.config.js selects the adapter and its options (e.g. static fallback/pages). Changing platforms usually means editing this one field.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "sveltekit-config"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "What does adapter-static require regarding actions and server endpoints?",
    "options": [
      "They cannot work in a purely static build; prerender or move logic to an external API",
      "They run via fallback automatically",
      "Static adapter emulates POST",
      "Actions become client functions"
    ],
    "correctIndex": 0,
    "explanation": "Static files have no server to run actions. Forms must POST to an external service/AJAX endpoint instead.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "form-actions"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "What files does a typical production build produce before adaptation?",
    "options": [
      "A single index.html only",
      "Dist zip for GitHub Pages directly",
      ".svelte-kit/output with server and client bundles",
      "node_modules snapshot"
    ],
    "correctIndex": 2,
    "explanation": "The intermediate output contains the server entry and client assets. The adapter then formats it for the target runtime.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Why might adapter-node output need PORT set in a container?",
    "options": [
      "PORT enables prerendering",
      "Without PORT it uses 8080 always",
      "HOST is ignored when PORT set",
      "So the standalone server binds the port the platform expects (default 3000)"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node reads PORT/HOST/ORIGIN from env. Platforms inject these; locally they default sensibly.",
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
    "question": "What is adapter-cloudflare/vercel/netlify's extra value beyond adapter-node?",
    "options": [
      "Platform-specific functions, edge runtime, and routing/filesystem conventions",
      "Required for TypeScript",
      "They prerender automatically",
      "They replace vite build"
    ],
    "correctIndex": 0,
    "explanation": "Platform adapters target serverless/edge runtimes with their own constraints (e.g. no long-lived Node process). Choose per target.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "What warning appears when building with no adapter configured?",
    "options": [
      "A build error always",
      "Automatic adapter-static fallback",
      "SvelteKit warns it could not detect a production environment / no adapter applied",
      "Pages deployment config"
    ],
    "correctIndex": 2,
    "explanation": "adapter-auto with no detected platform leaves output unadapted. Explicit configuration removes ambiguity in CI.",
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
    "question": "Code: export async function handle({ event, resolve }) { event.locals.user = await getUser(event.cookies); return resolve(event); } in hooks.server.js. A page server load then reads...",
    "options": [
      "document.cookie",
      "event.locals.user set by the hook",
      "params.user",
      "The form prop"
    ],
    "correctIndex": 1,
    "explanation": "handle runs before routing/loads, so locals is populated for every server handler. This is the standard auth plumbing.",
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
    "question": "Snippet: export const handle = sequence(requireAuth, attachTheme); Request flow order is...",
    "options": [
      "Both run in parallel",
      "attachTheme outermost regardless",
      "sequence order is alphabetical",
      "requireAuth runs first and must call resolve to reach attachTheme/rendering"
    ],
    "correctIndex": 3,
    "explanation": "sequence composes outside-in in argument order. Each hook awaits resolve(event) to invoke the next.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Code: if (event.url.pathname.startsWith('/admin') && !locals.user) return new Response('Login', { status: 302, headers: { location: '/login' } }); For anonymous /admin this...",
    "options": [
      "Renders admin then hides it",
      "Short-circuits before any route load/render",
      "Throws error(302) page",
      "Queues the request"
    ],
    "correctIndex": 1,
    "explanation": "Returning a Response from handle bypasses routing entirely. Central gating like this protects whole subtrees cheaply.",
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
    "question": "handleError code: export function handleError({ error, event }) { report(error); return { message: 'Oops', code: event.route?.id }; } Unexpected load throw surfaces to users as...",
    "options": [
      "An error page showing message/code instead of raw internals",
      "The raw stack trace in prod",
      "Nothing; error is swallowed silently",
      "A blank page"
    ],
    "correctIndex": 0,
    "explanation": "handleError shapes what +error.svelte displays and keeps internals private in production. Always log/report before returning.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Snippet in hooks.server.js: export async function handleFetch({ request, fetch }) { request.headers.set('x-internal', KEY); return fetch(request); } Effect?",
    "options": [
      "Adds the header to browser fetches automatically",
      "Blocks all external fetch",
      "Internal load fetches carry the header to your API",
      "Sets a cookie"
    ],
    "correctIndex": 2,
    "explanation": "handleFetch intercepts SSR fetch calls. Use it for service-to-service auth headers, never to leak keys to the browser.",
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
    "question": "Code: export function reroute({ url }) { if (url.pathname === '/old') return '/new'; } Visiting /old renders...",
    "options": [
      "A 301 redirect to /new",
      "404 because /old has no folder",
      "The /old page unchanged",
      "The /new route with the original URL in the address bar"
    ],
    "correctIndex": 3,
    "explanation": "reroute changes resolution without redirecting. The URL bar keeps /old while /new's page/load run.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "hooks.client.js: export function handleError({ error }) { capture(error); } A hydration error in the browser will...",
    "options": [
      "Be reported to your logger, then the default error UI flow continues",
      "Crash only that component silently",
      "Be sent to hooks.server.js",
      "Prevent all future navigations"
    ],
    "correctIndex": 0,
    "explanation": "Client handleError mirrors the server hook for browser failures. Pair both for full coverage.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Code: export async function init() { await warmCache(); } in hooks.server.js runs...",
    "options": [
      "Per request like handle",
      "In the browser on load",
      "Once at server startup, before the first request is handled",
      "Only during build prerender"
    ],
    "correctIndex": 2,
    "explanation": "init is the one-time boot hook. Keep per-request work in handle instead.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "A handle hook does: const res = await resolve(event); res.headers.set('x-frame-options','DENY'); return res; Every page response gains...",
    "options": [
      "Denied framing only in dev",
      "The DENY header, because handle wraps all responses",
      "Header only on error pages",
      "Nothing; headers are immutable"
    ],
    "correctIndex": 1,
    "explanation": "Post-processing the resolved Response adds cross-cutting headers site-wide. This is the canonical security-headers hook.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Sequence bug: hookA never calls resolve(event) and returns undefined. Requests...",
    "options": [
      "Skip hookA and render normally",
      "Render without hooks",
      "Retry automatically",
      "Hang/fail because the chain never reaches rendering"
    ],
    "correctIndex": 3,
    "explanation": "Each hook must return resolve(event) (or its own Response). Forgetting it breaks every request.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Root +layout.js: export const prerender = true; Child page load fetches session-specific data. Build behaviour?",
    "options": [
      "Cookies personalize the static HTML per visitor",
      "Prerender fails or warns because the page cannot be static — make it dynamic or remove the personalization",
      "It prerenders fine with a placeholder user",
      "adapter-static injects sessions"
    ],
    "correctIndex": 1,
    "explanation": "Prerendered HTML is one file for everyone. Personalized routes must opt out (prerender false/auto) and render per request.",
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
    "question": "Code: export const ssr = false; in root +layout.js. First visit to / with JS disabled shows...",
    "options": [
      "Essentially nothing interactive — an empty shell until JS runs",
      "Full server-rendered article",
      "The nearest +error.svelte",
      "A prerendered snapshot"
    ],
    "correctIndex": 0,
    "explanation": "ssr=false ships a JS shell; without JS there is no content. Reserve it for authenticated app surfaces.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Page with csr=false and ssr=true (defaults) served to a crawler: crawler gets...",
    "options": [
      "Only a JS bundle",
      "308 redirect to SPA mode",
      "Fully rendered HTML (good for SEO) but clicking does plain navigations",
      "An error page"
    ],
    "correctIndex": 2,
    "explanation": "Server HTML is complete; there is just no hydration. Ideal for read-only content/marketing pages.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Prerender log shows crawling /blog, /blog/a, /blog/b then stops. /blog/c linked only from client JS after mount — it is...",
    "options": [
      "Prerendered anyway via entries default",
      "Served from adapter cache",
      "Linked from sitemap automatically",
      "Not discovered: the crawler follows rendered links at build, not post-hydration client content"
    ],
    "correctIndex": 3,
    "explanation": "Discovery is link-driven over prerendered HTML. Add entries() or server-rendered links for routes only known dynamically.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Snippet: export function entries() { return [{ slug: 'hello' }, { slug: 'world' }]; } in /blog/[slug]/+page.server.js with prerender=true. Build emits...",
    "options": [
      "Static pages for /blog/hello and /blog/world",
      "One page per folder on disk",
      "Nothing until first request",
      "Entries only in dev"
    ],
    "correctIndex": 0,
    "explanation": "entries() enumerates dynamic params for prerendering. Each combination becomes a built HTML file.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "A route exports prerender=true but its load throws error(404) for slug 'gone' listed in entries(). Build...",
    "options": [
      "Silently skips gone",
      "Generates a custom 404 HTML for it",
      "Fails/warns during prerender because the entry cannot be generated",
      "Runs the error page at runtime only"
    ],
    "correctIndex": 2,
    "explanation": "entries() must only list generatable pages. Treat the failure as a data bug to fix before deploy.",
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
    "question": "Root layout sets trailingSlash='always'; prerendered /about produces file structure like...",
    "options": [
      "about.html served at /about",
      "about/index.html (directory with index), served at /about/",
      "about.json",
      "Single index.html for all routes"
    ],
    "correctIndex": 1,
    "explanation": "Trailing-slash static output maps to folder/index files, which static hosts resolve naturally.",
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
    "question": "Code: export const prerender = 'auto'; on a page with no server dependencies linked from home. Default outcome?",
    "options": [
      "Never prerendered",
      "Prerendered only in production adapter-node",
      "Requires entries() always",
      "Prerendered at build as part of the crawl"
    ],
    "correctIndex": 3,
    "explanation": "'auto' prerenders statically-known pages and leaves dynamic ones to SSR. Explicit true is stricter and fails if ineligible.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "SPA config: root ssr=false, adapter-static fallback='200.html'. Deep link /settings/42 on a static host serves...",
    "options": [
      "404.html error page",
      "200.html shell first, then the client router renders settings/42",
      "Server-rendered settings HTML",
      "Empty response"
    ],
    "correctIndex": 1,
    "explanation": "Fallback hosting is the SPA contract: host serves the shell for unknown paths. Client routing resolves the rest.",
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
    "question": "A page is prerendered; later its load adds a date-based greeting using new Date(). Rebuilds change output because...",
    "options": [
      "Prerender bakes whatever Date was at build time — greetings go stale until next build",
      "Date refreshes per visitor anyway",
      "Prerenderer rejects Date usage",
      "Adapter-node rewrites it at runtime"
    ],
    "correctIndex": 0,
    "explanation": "Anything time-varying freezes at build. Keep clocks/tokens out of prerendered loads or accept staleness.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Layout exports ssr=false; child +page.js exports ssr=true. Visiting child gives...",
    "options": [
      "Error due to conflict",
      "Client-only shell",
      "Server-rendered HTML with hydration (nearest option wins)",
      "Prerendered file"
    ],
    "correctIndex": 2,
    "explanation": "Options resolve by proximity to the route. The page's own export overrides the layout default.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Snippet check: route has export const trailingSlash = 'never'; user visits /docs/. Result?",
    "options": [
      "404",
      "Both URLs serve distinct pages",
      "Trailing slash kept in canonical tags",
      "Redirect/normalization to /docs (canonical slashless URL)"
    ],
    "correctIndex": 3,
    "explanation": "'never' enforces slashless URLs with redirects. Set canonical links to match.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Option exported from +page.svelte script instead of +page.js: export const prerender = true; Effect?",
    "options": [
      "Ignored — the option has no effect and the page is not forced prerendered by it",
      "Still works; Svelte reads any export",
      "Build warning only in dev",
      "Prerenders but without load"
    ],
    "correctIndex": 0,
    "explanation": "Page options must live in JS modules, not components. This is a silent no-op bug to watch in reviews.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Root: prerender=true. One admin page needs per-user data: it exports prerender=false. Outcome?",
    "options": [
      "Whole site becomes dynamic",
      "Build fails on the exception",
      "Admin page renders on demand via SSR; siblings stay static",
      "Admin inherits true anyway"
    ],
    "correctIndex": 2,
    "explanation": "Nearest-option-wins lets static marketing and dynamic app areas coexist in one build.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "csr=false on a layout, but a child page component has onMount fetching. That child...",
    "options": [
      "onMount runs server-side",
      "onMount never runs without hydration JS — data must come from load instead",
      "csr=false is overridden by onMount",
      "The fetch moves to load automatically"
    ],
    "correctIndex": 1,
    "explanation": "No client JS means no lifecycle browser effects. Fetch the data in load and render it server-side.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "data-fetching"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Code: export const ssr = false; export const prerender = true; together on a page. Meaning?",
    "options": [
      "Contradictory flags; build breaks",
      "Fully static interactive page",
      "Server renders each time",
      "Prerendered shell HTML generated at build; content renders client-side after JS loads"
    ],
    "correctIndex": 3,
    "explanation": "This combination is the SPA-page pattern: static shell delivery plus client rendering. Fine for app routes, poor for SEO content.",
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
    "question": "trailingSlash='ignore' plus adapter-static without fallback: /about and /about/ both...",
    "options": [
      "Both always work identically",
      "Serve inconsistently depending on host file resolution — set an explicit canonical policy instead",
      "Host normalizes automatically everywhere",
      "SvelteKit redirects one form"
    ],
    "correctIndex": 1,
    "explanation": "'ignore' punts canonicalization to the host. Explicit 'always'/'never' gives deterministic behaviour across hosts.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "deployment"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "A +server.js endpoint exports prerender=true and reads request.headers for a language variant. Build/runtime behaviour?",
    "options": [
      "Prerender ignores per-request headers; one frozen response is served to all",
      "Header-based variants prerender separately",
      "Build fails if headers are read",
      "Runtime still varies by header"
    ],
    "correctIndex": 0,
    "explanation": "Static endpoints cannot vary by request. Move header-dependent logic to SSR endpoints.",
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
    "question": "Option inheritance test: root layout prerender='auto', section layout prerender=false, page silent. Page behaviour?",
    "options": [
      "Prerendered via root auto",
      "Build error",
      "Rendered on demand (section layout's false is nearest)",
      "Inherits page-level default true"
    ],
    "correctIndex": 2,
    "explanation": "Closest ancestor export wins. Silence defers to the nearest layout that speaks.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Snippet: export const trailingSlash = 'always'; in +layout.js. A prerendered link href='/about' in markup will...",
    "options": [
      "Stay slashless and 200 with different canonical",
      "Break prerender crawling",
      "Become /about/index.html in the URL bar",
      "Be normalized/redirected to /about/ when resolved"
    ],
    "correctIndex": 3,
    "explanation": "Options cascade: the layout setting applies to children. Keep internal links consistent with the canonical form.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Code: export async function load({ fetch }) { const [a, b] = await Promise.all([fetch('/api/a'), fetch('/api/b')]); } Calls run...",
    "options": [
      "Concurrently — both start before either finishes",
      "Sequentially a then b",
      "Only a; b is deduped",
      "In the browser only"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all starts both fetches immediately. Sequential awaits would waterfall total latency.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Snippet bug: const user = await fetch('/api/me').then(r=>r.json()); const posts = await fetch('/api/posts'); Independent but slow because...",
    "options": [
      "fetch is synchronous",
      "SvelteKit forces waterfalls",
      "Awaits serialize: posts starts only after me resolves",
      "Cookies block parallelism"
    ],
    "correctIndex": 2,
    "explanation": "Start independent promises first, then await. Reserve sequential awaits for true dependencies.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Load returns { promised: fetch('/api/slow').then(r=>r.json()) } unawaited; page shows shell instantly, then data when resolved. This is...",
    "options": [
      "A broken load",
      "Streaming data from load",
      "Prerendering",
      "Client-only fetching"
    ],
    "correctIndex": 1,
    "explanation": "Suspending via returned promise lets SvelteKit stream the rest of the page. Wrap the consumer in appropriate pending UI.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "After POST action succeeds you call goto('/items') without invalidate. The items load...",
    "options": [
      "Always refetches fresh on goto",
      "Fails because POST mutated load",
      "Uses the action result automatically",
      "May show cached stale data if its dependencies were not invalidated"
    ],
    "correctIndex": 3,
    "explanation": "Navigation alone does not invalidate. Actions typically trigger rerun via the redirect+load cycle or explicit invalidate calls.",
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
    "question": "Component: onMount(async () => { data = await (await fetch('/api/x')).json(); }); plus a +page.js load returning same. Result?",
    "options": [
      "Load data ignored in favour of onMount",
      "Double fetch and a flash of empty UI — prefer load and read the data prop",
      "SvelteKit dedupes onMount automatically",
      "Error: cannot fetch in both places"
    ],
    "correctIndex": 1,
    "explanation": "Loading in load delivers data with first paint and enables preloading. onMount refetch is redundant overhead here.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Code in server load: await fetch('https://internal-api/private', { headers: { authorization: `Bearer ${KEY}` } }); KEY comes from...",
    "options": [
      "$env/dynamic/private or static/private — never a PUBLIC_ var",
      "A PUBLIC_ prefixed env var",
      "document.cookie",
      "Hardcoded in +page.js"
    ],
    "correctIndex": 0,
    "explanation": "Secrets must come from private server env. PUBLIC_ vars are inlined into client bundles by design.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "data-fetching",
      "environment-variables"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Hover preload fires load for /reports; user clicks a different link instead. The preload work...",
    "options": [
      "Forces navigation to /reports",
      "Pollutes history with /reports",
      "Is discarded; no navigation to /reports occurs",
      "Runs the page action"
    ],
    "correctIndex": 2,
    "explanation": "Preloading warms cache speculatively. Clicking elsewhere simply navigates there; warmed data may still be reused later if fresh.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Snippet: depends('cart'); export async function load(...) {...} then invalidate('cart') from a component. Cart loads...",
    "options": [
      "Reload the whole document",
      "Clear cookies",
      "Only run on next hard refresh",
      "Rerun and refresh the UI with new totals"
    ],
    "correctIndex": 3,
    "explanation": "Targeted invalidation is the post-mutation refresh mechanism. The UI updates in place by default.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Two layouts both fetch /api/me in their loads for the same request. Improvement?",
    "options": [
      "Fetch once in root layout server load; children use parent() or merged data",
      "Disable one layout",
      "Cache in localStorage",
      "Move fetch to onMount"
    ],
    "correctIndex": 0,
    "explanation": "Single-source the session/user in the root, then inherit. This also guarantees consistency across the tree.",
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
    "question": "fetch in universal load to '/api/secret' (server endpoint requiring cookie). On client navigation it sends...",
    "options": [
      "No cookies ever from universal load",
      "Only cookies set by document.cookie JS",
      "Same-origin cookies automatically via the load fetch wrapper credentials handling",
      "The Authorization header from locals"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit's fetch forwards cookies for same-origin requests in both environments. On the server it uses the incoming request's cookies.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "svelte.config.js: kit: { adapter: adapterNode() }. npm run build then node build outputs...",
    "options": [
      "Static HTML only",
      "A standalone Node server in ./build listening on PORT",
      "A Vercel serverless function",
      "Nothing until deployed"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node packages the server bundle plus a runnable entry. Run it anywhere Node runs.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "CI sets PORT=8080; node build starts. The server binds...",
    "options": [
      "3000 regardless",
      "8081 fallback",
      "Random ephemeral port",
      "8080 (from PORT env), HOST defaulting per adapter-node"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node honours PORT/HOST env at runtime. Platforms inject PORT; containers should map it.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Config uses adapter-static with no fallback, but a route has a POST action. Build...",
    "options": [
      "Deploys action as static JS",
      "Fails/warns: the route cannot be statically generated and needs prerender/fallback/external handling",
      "Converts action to client fetch automatically",
      "Ignores the action silently"
    ],
    "correctIndex": 1,
    "explanation": "Static hosting has no server for actions. Design forms against an external API or choose a server adapter.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "form-actions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "adapter-auto picked no platform in GitHub Actions (plain node). Fix for reproducible deploys?",
    "options": [
      "Explicitly configure adapter-node (or the target platform adapter) in svelte.config.js",
      "Set prerender=true globally",
      "Add adapter-auto twice",
      "Switch dev server port"
    ],
    "correctIndex": 0,
    "explanation": "Auto-detection needs platform signals. Pinning the adapter removes environment-dependent behaviour.",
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
    "question": "Snippet: adapter: adapter({ pages: 'build', assets: 'build', fallback: '200.html' }) for adapter-static. The fallback...",
    "options": [
      "Is a 404 error page",
      "Redirects everything to /",
      "Is served for unmatched routes so the SPA router can resolve client-side",
      "Only used in dev"
    ],
    "correctIndex": 2,
    "explanation": "Fallback files are the static-host SPA contract. Without it deep links 404 on refresh.",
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
    "question": "A Vercel adapter build succeeds locally but preview locally with node build fails path. Cause?",
    "options": [
      "The Vercel adapter needs PORT=3000 only",
      "Static fallback missing",
      "TypeScript misconfig",
      "Platform adapters emit platform bundles, not a generic node build/ entry — preview via platform tooling or use adapter-node for local server"
    ],
    "correctIndex": 3,
    "explanation": "Match the adapter to how you run it. adapter-node is the portable local-production option.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "svelte.config.js missing kit.adapter entirely. npm run build output useful for production deployment?",
    "options": [
      "No portable server/static output — SvelteKit warns no adapter was applied",
      "adapter-static by default",
      "adapter-node by default",
      "GitHub Pages ready dist"
    ],
    "correctIndex": 0,
    "explanation": "Always configure an adapter explicitly. The warning exists to catch exactly this.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "adapters",
      "sveltekit-config"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Token cost concern: adapter-cloudflare app deployed to Pages needs what runtime model change?",
    "options": [
      "Just rename build folder",
      "Enable prerender globally",
      "Code must run in Workers (fetch-style handlers, platform bindings via event.platform), not long-lived Node APIs",
      "Node fs access is fully emulated"
    ],
    "correctIndex": 2,
    "explanation": "Edge/worker adapters constrain available APIs. Use platform bindings (KV, D1) instead of Node-only modules.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "After switching from adapter-node to adapter-static, a /api/db endpoint using a SQL driver...",
    "options": [
      "Is bundled as static JSON",
      "Stops working at runtime — no server exists to execute it; move data behind an external API",
      "Runs in the browser via WASM automatically",
      "Still works via fallback"
    ],
    "correctIndex": 1,
    "explanation": "Static output is files only. Server endpoints must be hosted elsewhere and called over the network.",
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
    "question": "Build logs: 'No adapter specified' yet preview works. Production risk is...",
    "options": [
      "None; preview equals production",
      "Only slower cold starts",
      "Missing sourcemaps",
      "Preview fakes production needs; without an adapter there is no deployable server/static set"
    ],
    "correctIndex": 3,
    "explanation": "vite preview serves the intermediate output differently from real adapters. Always verify with the actual adapter output.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Which env module is for build-time server secrets?",
    "options": [
      "$env/dynamic/public",
      "$env/static/private",
      "$env/static/public",
      "process.env in client code"
    ],
    "correctIndex": 1,
    "explanation": "Static private values are inlined at build and importable only in server code. Dynamic private reads process.env at runtime instead.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "What prefix makes an env var available in browser code in SvelteKit?",
    "options": [
      "PRIVATE_",
      "VITE_ for all SvelteKit env",
      "NEXT_PUBLIC_",
      "PUBLIC_ by default (configurable via env.publicPrefix)"
    ],
    "correctIndex": 3,
    "explanation": "Public-prefixed vars are exposed to the client bundle. Everything else stays server-only — a deliberate safety split.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "How do $env/dynamic/private values differ from static ones?",
    "options": [
      "Inlined at build time like static",
      "Read from process.env at runtime, so one build can serve multiple environments",
      "Lowercase-only names",
      "Client accessible"
    ],
    "correctIndex": 1,
    "explanation": "Dynamic private reflects the actual deployment env without rebuilding. Static values bake in during build.",
    "docUrl": "https://svelte.dev/docs/kit/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Which .env files does SvelteKit load, in typical precedence?",
    "options": [
      ".env.production/.env.development plus .env.local and .env (local overrides win)",
      "Only .env committed to git",
      "Only OS env, never files",
      "package.json fields"
    ],
    "correctIndex": 0,
    "explanation": "Mode-specific and .local files layer over the base .env. Commit examples, gitignore real secrets.",
    "docUrl": "https://svelte.dev/docs/kit/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Why must API secret keys never use the PUBLIC_ prefix?",
    "options": [
      "They are slower",
      "They expire hourly",
      "PUBLIC_ vars are embedded in client JS readable by every visitor",
      "The browser strips them"
    ],
    "correctIndex": 2,
    "explanation": "Anything shipped to the browser is public knowledge. Keep keys in private env and proxy through server code.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "cookies-and-session"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "What built-in values does $env/dynamic/public-type modules environment expose?",
    "options": [
      "All process.env keys",
      "The full DOM",
      "Server secrets",
      "dev, building, prerendering, version-flag style booleans via $app/environment"
    ],
    "correctIndex": 3,
    "explanation": "$app/environment provides dev/building/prerendering booleans. It is separate from env-var modules.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "When is $env/dynamic/public preferable to static public?",
    "options": [
      "When values must change per deployment without rebuilding the client bundle",
      "For secrets",
      "For build-time constants only",
      "It is the only public option"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic public values are read at runtime on the server and sent/stamped appropriately, enabling env-specific deploys from one build.",
    "docUrl": "https://svelte.dev/docs/kit/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "How should a server-only module obtain a base URL for internal API calls across environments?",
    "options": [
      "Hardcoded http://localhost:3000",
      "[window.location] server-side",
      "From $env/dynamic/private (runtime) or platform env, not hardcoded localhost",
      "PUBLIC_ fallback trick"
    ],
    "correctIndex": 2,
    "explanation": "Runtime env adapts dev/staging/prod without code changes. Hardcoded origins break the moment the deploy target changes.",
    "docUrl": "https://svelte.dev/docs/kit/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What is the idiomatic way to abort a load/action with a not-found result?",
    "options": [
      "return fail(404)",
      "throw error(404, 'message') from @sveltejs/kit (or return error(...) in newer style)",
      "console.error and return null",
      "redirect(404)"
    ],
    "correctIndex": 1,
    "explanation": "error() throws/returns a framework error that renders +error.svelte with that status. fail() is for form validation, not page errors.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Which component renders when a page load throws an unexpected exception?",
    "options": [
      "The layout alone with blank content",
      "svelte.config.js error page",
      "A raw stack trace page in prod",
      "The nearest +error.svelte boundary, falling back to the root error page"
    ],
    "correctIndex": 3,
    "explanation": "Error boundaries follow the route tree. The root +error.svelte catches everything without a closer boundary.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "What props does +error.svelte receive?",
    "options": [
      "params and form",
      "status and error (message) for the thrown error",
      "data and children",
      "Only status"
    ],
    "correctIndex": 1,
    "explanation": "Error components read status/error to display appropriate UI (e.g. friendly 404 vs 500 copy). Full data is not passed there.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Difference between fail() and error() in an action?",
    "options": [
      "fail returns validation data to the form; error aborts to an error page",
      "They are synonyms",
      "fail throws, error returns",
      "error is client-only"
    ],
    "correctIndex": 0,
    "explanation": "fail(400, data) is the expected-invalid-input path. error(500) means something is actually broken.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What status codes may error() use?",
    "options": [
      "200-299",
      "Any integer including 302",
      "400-599 (HTTP error range)",
      "Only 404 and 500"
    ],
    "correctIndex": 2,
    "explanation": "error() asserts an error status; redirects use redirect() instead. Invalid statuses throw a framework error.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What does an unexpected server error show visitors in production by default?",
    "options": [
      "The full stack trace",
      "The error object JSON",
      "Database credentials in the message",
      "A generic 500 message — internal details are hidden"
    ],
    "correctIndex": 3,
    "explanation": "Production hides internals. Log server-side via handleError; show users a safe message.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "How do client-side navigation errors (e.g. chunk load failure) surface?",
    "options": [
      "Through the nearest +error.svelte / client handleError",
      "As a browser alert always",
      "They are swallowed",
      "Only on hard refresh"
    ],
    "correctIndex": 0,
    "explanation": "Router failures render error boundaries too. handleError in hooks.client.js is the reporting hook.",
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
    "question": "Why keep a root +error.svelte even when most sections have their own?",
    "options": [
      "Legal requirement",
      "It replaces handleError",
      "As the catch-all boundary for routes/errors without a closer +error.svelte",
      "It handles API JSON errors identically"
    ],
    "correctIndex": 2,
    "explanation": "The root boundary is the last resort. Section boundaries customize common cases (admin 403, docs 404).",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "What is progressive enhancement with SvelteKit forms?",
    "options": [
      "Forms require JavaScript to submit",
      "Forms work with plain HTML POST, and JS enhances them to avoid full reloads",
      "Enhance is mandatory",
      "No-JS means no forms"
    ],
    "correctIndex": 1,
    "explanation": "The baseline is a normal <form method=POST>. use:enhance then intercepts for SPA-feel updates without breaking no-JS users.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What does use:enhance from $app/forms do by default?",
    "options": [
      "Disables the form action",
      "Only animates the button",
      "Converts POST to GET",
      "Intercepts submission, posts via fetch, then applies action result/update to the page"
    ],
    "correctIndex": 3,
    "explanation": "enhance's default callback calls applyAction, updating form prop, page data, and redirects as the server dictated — minus the reload.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "How do you customise enhance behaviour on submission/result?",
    "options": [
      "Override the form onsubmit attribute only",
      "Pass a callback to use:enhance receiving lifecycle helpers",
      "Edit +page.server.js",
      "Add a service worker"
    ],
    "correctIndex": 1,
    "explanation": "enhance(({ formData, submitter, action }) => async ({ result, update }) => {...}) hooks both phases. update() applies the server result.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What is the submitter in an enhance callback?",
    "options": [
      "The button/input that triggered submission, with its name/value",
      "The server action object",
      "The FormData itself",
      "The page load result"
    ],
    "correctIndex": 0,
    "explanation": "Multiple submit buttons can choose different actions; submitter identifies which. Its value is included in FormData when named.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Why is enhance's default applyAction considered safe to rely on?",
    "options": [
      "It ignores redirects",
      "It only updates on success",
      "It mirrors what a full POST navigation would do (redirects, form data, errors, invalidations)",
      "It requires manual reload"
    ],
    "correctIndex": 2,
    "explanation": "applyAction handles redirects and failures exactly like the server intended. Custom callbacks should call update() unless they truly diverge.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What happens to a form with use:enhance when JS is disabled?",
    "options": [
      "It errors with no JS",
      "It submits via GET",
      "The action is skipped",
      "It falls back to a standard POST and server-rendered response (enhancement is additive)"
    ],
    "correctIndex": 3,
    "explanation": "The use: directive is inert without JS, leaving a valid HTML form. Server actions must work in this baseline.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Which pattern ensures a form still works if enhance code throws?",
    "options": [
      "Keep the underlying <form method='POST' action='?/x'> valid; enhance only layers on top",
      "Wrap form in {#if js}",
      "Rely on fetch fallback timer",
      "Disable the button"
    ],
    "correctIndex": 0,
    "explanation": "Enhancement failures should degrade to native submission. Never let interactivity be the only path to posting.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "What does deserialize() from $app/forms help with in custom enhance handlers?",
    "options": [
      "Serializing FormData",
      "Encrypting fields",
      "Parsing the action result stream when implementing manual fetch submission",
      "Validating input"
    ],
    "correctIndex": 2,
    "explanation": "Custom enhance/fetch flows use deserialize to turn the streamed result into the same object applyAction would use.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Where can cookies.set be called in SvelteKit?",
    "options": [
      "Universal +page.js in the browser",
      "Server loads, actions, endpoints, and hooks (via the event cookies API)",
      "Inside +page.svelte components",
      "Anywhere localStorage is available"
    ],
    "correctIndex": 1,
    "explanation": "Cookies are an HTTP-header concern, so only server code sets them. Client JS uses document.cookie for its own non-Api cookies if needed.",
    "docUrl": "https://svelte.dev/docs/kit/cookies",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "What is event.locals commonly used to store after identifying a user in handle?",
    "options": [
      "The CSRF token for forms",
      "Client analytics IDs",
      "Prerendered HTML",
      "The authenticated user/session object for downstream server code"
    ],
    "correctIndex": 3,
    "explanation": "locals.user populated in handle is read by loads/actions/endpoints. It never reaches the browser unless you return it.",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "hooks"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Why set session cookies httpOnly?",
    "options": [
      "Faster cookie transmission",
      "So client-side scripts cannot read them, reducing XSS token theft",
      "Required for secure flag",
      "Cookies expire otherwise"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly keeps the session id out of document.cookie. JavaScript still works; it just cannot exfiltrate the credential directly.",
    "docUrl": "https://svelte.dev/docs/kit/cookies",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What does cookies.delete require to actually remove a cookie set earlier?",
    "options": [
      "The same name and path used when setting it",
      "Only the name",
      "A new expiry in the past with any path",
      "Clearing locals"
    ],
    "correctIndex": 0,
    "explanation": "Cookie identity is name+path (domain). Mismatched path leaves the old cookie alive — the classic logout bug.",
    "docUrl": "https://svelte.dev/docs/kit/cookies",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What is the typical login flow with SvelteKit cookies?",
    "options": [
      "Store password in a cookie",
      "Client sets locals.user",
      "Action verifies credentials, sets an httpOnly session cookie (often a signed/opaque id), redirects",
      "Redirect then set cookie on next page"
    ],
    "correctIndex": 2,
    "explanation": "Server actions/handlers issue the credential cookie; subsequent requests are identified by it. Passwords are hashed/verified server-side.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "How does a server load identify the current user from a request?",
    "options": [
      "Via params.userId trusted blindly",
      "Via document.cookie in load",
      "Via the form prop",
      "Via cookies.get('session') then a session lookup, or via locals.user from handle"
    ],
    "correctIndex": 3,
    "explanation": "Trust comes from the server-issued cookie resolved server-side. URL params are user-controlled and never sufficient alone.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "cookies-and-session",
      "load-functions"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Which cookie flags matter for production sessions?",
    "options": [
      "httpOnly, secure (HTTPS), sameSite (lax/strict as appropriate), path=/",
      "Only maxAge",
      "Priority cookies",
      "Partitioned always"
    ],
    "correctIndex": 0,
    "explanation": "These flags harden session cookies against theft and CSRF vectors. Tune sameSite to your cross-site needs.",
    "docUrl": "https://svelte.dev/docs/kit/cookies",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "How should session data itself (roles, expiry) be stored vs the cookie?",
    "options": [
      "All claims in a plaintext cookie",
      "localStorage always",
      "Server-side (DB/session store); cookie holds only an opaque id",
      "In URL query strings"
    ],
    "correctIndex": 2,
    "explanation": "Opaque server-side sessions allow revocation and keep claims private. Self-contained tokens are the JWT alternative — still httpOnly cookies if used.",
    "docUrl": "https://svelte.dev/docs/kit/cookies",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "What command produces a production build of a SvelteKit app?",
    "options": [
      "npm run dev --prod",
      "npm run build",
      "npx svelte-kit build --release",
      "npm start alone"
    ],
    "correctIndex": 1,
    "explanation": "build runs Vite + the configured adapter. preview serves that output locally for verification.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "What does npm run preview do?",
    "options": [
      "Starts dev HMR server",
      "Runs tests",
      "Deploys to Pages",
      "Serves the production build locally to verify adapter output"
    ],
    "correctIndex": 3,
    "explanation": "preview is the closest local stand-in for production. It does not replace exercising the real adapter output.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "How is the base path for subpath deployments (e.g. /my-app/) configured?",
    "options": [
      "A <base> tag is sufficient",
      "kit.paths.base in svelte.config.js",
      "Vite server.port",
      "Adapter pages option"
    ],
    "correctIndex": 1,
    "explanation": "paths.base prefixes generated asset/links URLs. Internal links should use base-aware helpers/resolve where needed.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "What ORIGIN concern does adapter-node have behind a proxy?",
    "options": [
      "Set ORIGIN (or trust proxy headers) so form-action CSRF origin checks pass",
      "ORIGIN is only for prerender",
      "Proxy headers are auto-trusted safely",
      "Disable csrf.checkOrigin to ignore"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit verifies request origin vs Host for form posts. Correct ORIGIN behind TLS terminators avoids false 403s.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "What is a health-check friendly deployment practice for adapter-node?",
    "options": [
      "Hardcode port 3000",
      "Rely on preview command",
      "Bind HOST/PORT from env and expose a simple endpoint like /health via +server.js",
      "Disable logging"
    ],
    "correctIndex": 2,
    "explanation": "Platforms probe a known port/path. Env-driven binding plus a trivial endpoint keeps rollouts sane.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "api-endpoints"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Why pin Node version (engines/.nvmrc) for SvelteKit deploys?",
    "options": [
      "It changes prerender output",
      "Required by GitHub Pages only",
      "It sets PORT",
      "Reproducible builds and adapter/runtime compatibility across machines and CI"
    ],
    "correctIndex": 3,
    "explanation": "Toolchain drift causes mystery build failures. Pinning matches local, CI, and deploy environments.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "What should CI run before deploying a SvelteKit app?",
    "options": [
      "Install (npm ci), tests/checks, then npm run build with the pinned adapter",
      "npm install fallback",
      "Only vite build",
      "Dev server smoke test"
    ],
    "correctIndex": 0,
    "explanation": "Failing loudly on lockfile drift and verifying types/tests catches breakage pre-deploy.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "What is the correct svelte.config.js posture for GitHub Pages project sites?",
    "options": [
      "adapter-node build folder",
      "Default adapter-auto output",
      "base matches repo subpath or './' with adapter-static and prerendered routes",
      "Server actions on Pages"
    ],
    "correctIndex": 2,
    "explanation": "Pages serves static files under /<repo>/. Static adapter + relative base (or explicit base) is the fitting combo.",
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
    "question": "Which tool is the usual unit-test runner for SvelteKit load/action logic?",
    "options": [
      "Jest only (required)",
      "Vitest",
      "Playwright component mode",
      "Node --test is forbidden"
    ],
    "correctIndex": 1,
    "explanation": "Vitest integrates with Vite and handles TS/Svelte transforms. Playwright covers browser e2e; load functions are unit-tested by calling them with fake events.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What does Playwright test in a SvelteKit project?",
    "options": [
      "Pure load-function units",
      "Build-time prerender snapshots only",
      "Type checking",
      "Real-browser end-to-end flows (navigation, forms, auth) against dev/preview server"
    ],
    "correctIndex": 3,
    "explanation": "E2E proves user journeys in a browser. Keep unit tests for logic and use Playwright sparingly for critical paths.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "How do you unit-test a +page.server.js load function?",
    "options": [
      "Render the page in jsdom only",
      "Import it and call with a fabricated event ({ params, fetch: stub, cookies, url })",
      "Click through the UI",
      "Mock the database driver globally"
    ],
    "correctIndex": 1,
    "explanation": "Loads are plain functions of the event. A stubbed fetch/event isolates logic without a browser.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "How are Svelte components commonly tested interactively?",
    "options": [
      "With Vitest + a DOM environment (jsdom/happy-dom) and Svelte Testing Library",
      "Playwright only",
      "Snapshot of build output",
      "Manual dev clicking"
    ],
    "correctIndex": 0,
    "explanation": "Component tests render into jsdom and fire events/assert DOM. Browser-only behaviour still belongs in Playwright.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "What is svelte-check (npm run check) for?",
    "options": [
      "Linting only",
      "Running e2e",
      "Type-checking Svelte components and TS across the project ($types included)",
      "Prerender validation"
    ],
    "correctIndex": 2,
    "explanation": "svelte-check diagnoses type errors in .svelte files that plain tsc misses. Run it in CI alongside unit tests.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "What generates the per-route $types and when should they be regenerated?",
    "options": [
      "Manually in +page.svelte",
      "By the adapter at deploy",
      "Only in production",
      "svelte-kit sync (on dev/build/check automatically, or manually after route changes)"
    ],
    "correctIndex": 3,
    "explanation": "Route/load changes require fresh generated types. Running sync avoids stale PageData imports mysteriously failing.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Where do generated SvelteKit types for a route live, importable as?",
    "options": [
      "./$types beside the route (e.g. import type { PageData } from './$types')",
      "$lib/types global only",
      "@sveltejs/kit/types",
      "svelte.config.js"
    ],
    "correctIndex": 0,
    "explanation": "Each route folder gets $types with PageData, PageServerLoad, ActionData etc. matching its load/action return shapes.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "How is a load function's return type automatically reflected in page props?",
    "options": [
      "Manual interface per page required",
      "Via JSDoc only",
      "PageData infers from the exported load's return in +page.server.js/+page.js",
      "It is not typed"
    ],
    "correctIndex": 2,
    "explanation": "Generated types flow load→component, so data props stay in sync. Annotate load with PageServerLoad for checking the other direction.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "What does satisfies PageServerLoad provide on a server load export?",
    "options": [
      "Runtime validation",
      "Contextual type-checking of params/event without widening the return inference away",
      "It converts to JS",
      "Forces prerender"
    ],
    "correctIndex": 1,
    "explanation": "satisfies checks the annotation while preserving the precise inferred return type for PageData.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Which generated type describes an endpoint handler's event in TS?",
    "options": [
      "Response only",
      "PageData",
      "FormData",
      "RequestEvent from @sveltejs/kit (specialized per route via $types)"
    ],
    "correctIndex": 3,
    "explanation": "RequestEvent<params> types params/request/cookies/platform for +server.js handlers. Route $types refine the param names.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Code: import { API_KEY } from '$env/static/private'; in +page.svelte. Result?",
    "options": [
      "Works, key hidden from DOM",
      "Build error — static private may only be imported by server code",
      "Key available but obfuscated",
      "Only fails in production"
    ],
    "correctIndex": 1,
    "explanation": "Private env modules are server-only by construction. Importing them client-side fails fast, protecting secrets.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Snippet: import { env } from '$env/dynamic/private'; const u = env.DATABASE_URL; in a server load at runtime reads...",
    "options": [
      "process.env.DATABASE_URL from the deployment environment",
      "The value baked at build",
      "A PUBLIC_ client value",
      "undefined always on server"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic private reads runtime env, so staging/prod differ without rebuilds. Static would freeze the build machine's value.",
    "docUrl": "https://svelte.dev/docs/kit/env",
    "topics": [
      "environment-variables",
      "load-functions"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": ".env contains PUBLIC_API_URL=https://x and SECRET_KEY=abc. Client bundle contains...",
    "options": [
      "Both values",
      "SECRET_KEY obfuscated",
      "Only PUBLIC_API_URL (and only if imported); SECRET_KEY is stripped",
      "Neither unless imported server-side"
    ],
    "correctIndex": 2,
    "explanation": "Privacy is by prefix+module: public vars may ship; private never reach client imports. Unused vars ship nowhere.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Code: import { PUBLIC_THEME } from '$env/dynamic/public'; Change value in hosting dashboard, redeploy without rebuild. Page theme...",
    "options": [
      "Stays frozen until rebuild",
      "Breaks because dynamic import needs JS",
      "Requires code change to re-import",
      "Updates (dynamic public is resolved per deployment/request on server)"
    ],
    "correctIndex": 3,
    "explanation": "Dynamic public decouples client config from build artifacts. Static public would bake the old value in.",
    "docUrl": "https://svelte.dev/docs/kit/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "A developer hardcodes const KEY = 'sk-live-...' in +page.server.js and commits it. Proper fix?",
    "options": [
      "Move to private env (.env locally, host secrets in prod) and rotate the exposed key",
      "Rename to PUBLIC_KEY for clarity",
      "Base64-encode the literal",
      "Move to a comment"
    ],
    "correctIndex": 0,
    "explanation": "Committed secrets are compromised. Env + rotation is the remediation; encoding is not secrecy.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Snippet: if (building) return placeholder; using building from $app/environment during prerender. building is...",
    "options": [
      "True in dev server",
      "True for all SSR requests",
      "True only while SvelteKit produces the build (prerender/build phase)",
      "False whenever prerender=true"
    ],
    "correctIndex": 2,
    "explanation": "building distinguishes build-time execution from runtime. Dev is a separate flag; prerendering has its own.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "env file priority: .env.local sets MODE=x, .env sets MODE=y. Server sees MODE = ...?",
    "options": [
      "'y' — base always wins",
      "'x' — .local overrides base .env in development layering",
      "Both merged into array",
      "Error on duplicate keys"
    ],
    "correctIndex": 1,
    "explanation": "Local overrides exist precisely for machine-specific tweaks without editing the shared file. (Production files layer analogously.)",
    "docUrl": "https://svelte.dev/docs/kit/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Snippet: import { PUBLIC_API } from '$env/static/public'; at build with PUBLIC_API=https://a, then host env changes to https://b without rebuild. Client calls...",
    "options": [
      "https://b at runtime",
      "Fails to resolve",
      "Relative /api instead",
      "https://a — static values are inlined at build time"
    ],
    "correctIndex": 3,
    "explanation": "Static public freezes values into the bundle. Changing host env requires a rebuild to take effect.",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Code: throw error(404, 'No such post'); in a blog [slug] load for unknown slug. User sees...",
    "options": [
      "Blank page",
      "Nearest +error.svelte with status 404 and message 'No such post'",
      "JSON { message } as the page",
      "Redirect to /blog"
    ],
    "correctIndex": 1,
    "explanation": "error() renders the boundary with your status/message. Fallback root boundary applies if the section lacks one.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "A load inadvertently throws new Error('db conn refused password=...'). In production visitor sees...",
    "options": [
      "Generic 500 page; details go to server logs/handleError, not the HTML",
      "The password in a banner",
      "Stack trace modal",
      "Empty 200 page"
    ],
    "correctIndex": 0,
    "explanation": "Production strips internals. handleError is where you log/report the real error safely.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Section /admin has +error.svelte; /other does not. Error thrown in /other/settings load renders...",
    "options": [
      "Admin error page",
      "Home page",
      "Root +error.svelte (no closer boundary)",
      "500 plain text always"
    ],
    "correctIndex": 2,
    "explanation": "Boundaries are scoped by folder subtree. Without a local one, the root boundary catches it.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "API client fetches a +server.js endpoint that throws error(500). Client receives...",
    "options": [
      "The +error.svelte HTML",
      "200 with error in body",
      "Redirect to /error",
      "A 500 Response (JSON/text error body), not an HTML error page render"
    ],
    "correctIndex": 3,
    "explanation": "Endpoints return Responses; error() there becomes an HTTP error response. HTML boundaries serve page navigations.",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
    "topics": [
      "error-handling",
      "api-endpoints"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Snippet: return fail(403, { error: 'Not owner' }); in a delete action. Page behaviour?",
    "options": [
      "Re-renders with form.error='Not owner'; no error boundary is triggered",
      "403 error page shown",
      "Throw to root boundary",
      "Action silently succeeds"
    ],
    "correctIndex": 0,
    "explanation": "fail is for expected form outcomes including authorization failures in that form context. error() would escalate to a page.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Client navigation to a chunk that was deleted after a deploy (stale tab) typically triggers...",
    "options": [
      "Silent blank forever",
      "Automatic hard reload always",
      "A router error surfacing via +error.svelte/client handleError; a reload fixes it",
      "Server 500"
    ],
    "correctIndex": 2,
    "explanation": "Stale deployments cause import failures on navigation. Versioned asset handling/rollouts minimize this; the error boundary is the safety net.",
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
    "question": "Code: try { await risky(); } catch (e) { throw error(502, 'Upstream unavailable'); } Load failure becomes...",
    "options": [
      "Notice: original error propagates unchanged",
      "A 502 error page with your safe message; original e logged if you log it first",
      "fail(502) form data",
      "Redirect to status page automatically"
    ],
    "correctIndex": 1,
    "explanation": "Wrapping lets you translate internal failures into intentional HTTP semantics. Log e before rethrowing as error().",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "+error.svelte snippet (Svelte 5): let { status, error } = $props(); It displays...",
    "options": [
      "params.slug",
      "form errors",
      "children content",
      "A friendly headline using status and a safe error.message"
    ],
    "correctIndex": 3,
    "explanation": "Error components receive status/error props. Use them for status-aware copy; children do not apply.",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Markup: <form method='POST' action='?/save' use:enhance> With JS enabled a successful action redirect...",
    "options": [
      "Ignored; user stays on form",
      "Is applied by enhance without a full document reload (applyAction follows it client-side)",
      "Forces window.location reload",
      "Double-submits as GET"
    ],
    "correctIndex": 1,
    "explanation": "Default enhance mirrors server intent: redirects navigate client-side. Manual callbacks must call update() to opt into this.",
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
    "question": "Custom enhance: use:enhance={({ formData }) => { formData.set('source','enhanced'); return async ({ result, update }) => { if (result.type==='success') await update(); }; }} Effect?",
    "options": [
      "Injects a hidden field value before submit and applies successful results",
      "Blocks submission entirely",
      "Changes method to GET",
      "Runs the action twice"
    ],
    "correctIndex": 0,
    "explanation": "The first callback mutates outgoing FormData; the second decides result handling. update() syncs page state.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Form with use:enhance but action returns fail(400). Default behaviour updates...",
    "options": [
      "Shows root +error.svelte 400",
      "Reloads document",
      "form prop with errors and keeps user on the page (no error boundary)",
      "Clears all inputs automatically"
    ],
    "correctIndex": 2,
    "explanation": "applyAction surfaces failures as form data. Inputs keep values unless your markup resets them.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "error-handling"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Snippet: <input type='checkbox' bind:group={tags} value='a'> toggles update...",
    "options": [
      "Only on submit via FormData",
      "tags as string 'a'",
      "Nothing without a form",
      "tags array reactively on check/uncheck"
    ],
    "correctIndex": 3,
    "explanation": "bind:group syncs multiple checkboxes/radios into one array/value. Named inputs still submit via FormData normally.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Code: let email = $state(''); <input bind:value={email} type='email'> Typing triggers...",
    "options": [
      "email updates per keystroke (Svelte 5 $state); server still validates on submit",
      "Only on blur",
      "value set once at mount",
      "Leaks to PUBLIC env"
    ],
    "correctIndex": 0,
    "explanation": "bind:value is live two-way binding. Client binding never replaces server validation in actions.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Multiple submit buttons: <button formaction='?/draft'>Save draft</button> <button formaction='?/publish'>Publish</button> Each runs...",
    "options": [
      "Always the first button's action",
      "The default action",
      "Its own named action (draft or publish respectively)",
      "A GET search load"
    ],
    "correctIndex": 2,
    "explanation": "formaction overrides the form's action per-button. Pair with distinct keys in the actions object.",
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
    "question": "Enhance callback reads submitter name 'delete' and returns async () => { await update(); } after confirming. Flow?",
    "options": [
      "Confirm runs server-side",
      "Confirm gate runs before/without posting until approved; approved posts proceed",
      "Delete executes on render",
      "update() is only for errors"
    ],
    "correctIndex": 1,
    "explanation": "The enhance lifecycle lets you intercept before submission requests fly. Confirm dialogs belong there (custom logic, server still authorizes).",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "A no-JS user submits an enhanced form. URL/result compared with JS user?",
    "options": [
      "No-JS gets JSON body",
      "No-JS form is disabled",
      "Different action key used",
      "Same POST and server response, but a full-page navigation result instead of in-place update"
    ],
    "correctIndex": 3,
    "explanation": "Enhancement changes delivery mechanics, not semantics. The action, validation, and redirects are identical.",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Login action: cookies.set('session', id, { path: '/', httpOnly: true, secure: true, sameSite: 'lax' }); Response is...",
    "options": [
      "Page render with cookie in locals only",
      "303 redirect to the app with Set-Cookie attached",
      "document.cookie from the browser",
      "Cookie stored in $env"
    ],
    "correctIndex": 1,
    "explanation": "Server-set cookie + redirect is the canonical login completion. Subsequent requests carry the session id automatically.",
    "docUrl": "https://svelte.dev/docs/kit/cookies",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Logout: cookies.delete('session', { path: '/' }) but login set path '/app'. Browser result?",
    "options": [
      "Old cookie at /app survives; protected pages still see a session — fix by matching paths",
      "Cookie deleted regardless of path",
      "All cookies cleared",
      "Session store invalidated automatically"
    ],
    "correctIndex": 0,
    "explanation": "Deletion must mirror creation path. Server-side session destruction is also needed for true revocation.",
    "docUrl": "https://svelte.dev/docs/kit/cookies",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "handle reads cookies.get('session'); load reads event.locals.user (set by handle). A new endpoint forgets handle ran and re-reads cookie directly — outcome?",
    "options": [
      "Fails; endpoints cannot read cookies",
      "Locals cleared after load",
      "Still works (same cookie), just duplicated logic — prefer locals for consistency",
      "Cookie expired after handle"
    ],
    "correctIndex": 2,
    "explanation": "Both sources are valid server-side. Centralizing in handle avoids divergence in parsing/validation logic.",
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
    "question": "Deployment: adapter-node behind https://example.com proxy throws 403 'Cross-site POST form submissions are forbidden' on actions. First fix?",
    "options": [
      "Disable CSRF checks globally",
      "Set ssr=false at root",
      "Switch to adapter-static",
      "Configure ORIGIN=https://example.com for the Node server (matching public origin)"
    ],
    "correctIndex": 3,
    "explanation": "The origin check compares Origin header to the app origin. Correct ORIGIN at the edge fixes false mismatches without weakening security.",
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
    "question": "Dockerfile: ENV PORT=8080 EXPOSE 8080 CMD ['node','build'] with adapter-node. The deployed server...",
    "options": [
      "Binds 8080 inside the container as the platform expects",
      "Binds 3000 and breaks mapping",
      "Needs npm run dev instead",
      "Ignores EXPOSE without preview"
    ],
    "correctIndex": 0,
    "explanation": "adapter-node reads PORT at runtime. Container env + EXPOSE + CMD is the standard portable deploy.",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "adapters"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "GitHub Pages project repo named 'quiz-game' uses adapter-static and prerenders everything. Config that makes assets load under /quiz-game/?",
    "options": [
      "adapter-node build folder",
      "Trailing slash option",
      "kit.paths.base = '/quiz-game' (or base './' if links are fully relative)",
      "Public env var"
    ],
    "correctIndex": 2,
    "explanation": "Subpath deploys need base-aware asset URLs. A mismatched base yields 404s for JS/CSS under the subpath.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Session cookie set without secure in production over HTTPS. Risk/effect?",
    "options": [
      "Nothing changes",
      "Cookie may travel over plain HTTP if ever requested, weakening session protection — set secure:true in prod",
      "Browser rejects all cookies",
      "SvelteKit forces secure automatically by path"
    ],
    "correctIndex": 1,
    "explanation": "secure restricts transmission to HTTPS. Production sessions should always enable it (and httpOnly).",
    "docUrl": "https://svelte.dev/docs/kit/cookies",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "A prerendered marketing page links to /app (dynamic SSR behind auth). Moved app route to (app) group with its own layout. Marketing page...",
    "options": [
      "Whole site turns dynamic",
      "App page becomes static too",
      "Link breaks due to group",
      "Stays prerendered; the link navigates to the SSR app page at runtime"
    ],
    "correctIndex": 3,
    "explanation": "Prerender is per-route. Static pages can link out to dynamic sections freely.",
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
    "question": "Vitest test: const data = await load({ params: { id: '1' }, fetch: vi.fn(async () => ({ ok: true, json: async () => ({ t: 'x' }) })), url: new URL('http://x/'), parent: async () => ({}) }); It verifies...",
    "options": [
      "SSR HTML output",
      "Load mapping logic without a browser/network",
      "Form enhance behaviour",
      "Playwright selectors"
    ],
    "correctIndex": 1,
    "explanation": "Direct invocation with a stubbed event/fetch is the load-function unit test pattern. Keep typings loose with casts where needed.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Playwright spec visits /login, fills the form, submits, expects URL /dashboard. Role of this test?",
    "options": [
      "End-to-end proof the real browser flow (cookie+action+redirect) works",
      "Unit-testing the action handler",
      "Checking $types",
      "Measuring prerender file count"
    ],
    "correctIndex": 0,
    "explanation": "E2E catches integration breaks between browser, server, cookies, and routing. Reserve for critical journeys.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Component test with Testing Library: render(Page, { props: { data } }) then screen.getByRole('button', { name: 'Save' }).click() asserts...",
    "options": [
      "Production SSR HTML",
      "Server load execution",
      "The rendered DOM/behaviour in jsdom for that component in isolation",
      "Adapter output"
    ],
    "correctIndex": 2,
    "explanation": "Component tests mount Svelte in a DOM shim. Server logic stays in Vitest unit tests.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "npm run check fails: Property 'email' does not exist on type PageData in +page.svelte. Likely cause?",
    "options": [
      "Adapter misconfigured",
      "Prerender option wrong",
      "Cookie path mismatch",
      "Load no longer returns email, or $types stale — fix load return and/or run svelte-kit sync"
    ],
    "correctIndex": 3,
    "explanation": "Generated types mirror load returns. Drift between load and component props surfaces exactly here.",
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
    "question": "Test invokes action with fake request: new Request(url, { method: 'POST', body: formData }). Missing cookies stub causes...",
    "options": [
      "Throws if action calls cookies.* — provide a stub cookies object on the event",
      "Action auto-provides cookies",
      "Test harness injects real headers",
      "Only Playwright can fake cookies"
    ],
    "correctIndex": 0,
    "explanation": "Server handlers expect the full event surface they use. Stub cookies/locals/fetch to make units hermetic.",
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
    "question": "Playwright test is flaky on clicking a button that appears after streaming load resolves. Fix?",
    "options": [
      "Increase test timeout only",
      "Disable streaming",
      "Await the locator/expectation (auto-waiting assertions) instead of immediate asserts/sleeps",
      "Use screenshot snapshots"
    ],
    "correctIndex": 2,
    "explanation": "Streaming makes readiness asynchronous. Web-first assertions wait for the condition instead of racing it.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
    "topics": [
      "testing",
      "data-fetching"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Vitest config for SvelteKit server tests typically includes environment node for loads and jsdom/happy-dom where?",
    "options": [
      "One jsdom env for everything ideal",
      "Per-file/environment settings separate server-logic tests from component DOM tests",
      "Playwright replaces Vitest config",
      "No config needed for TS"
    ],
    "correctIndex": 1,
    "explanation": "Server units prefer node env (no fake window quirks); components need DOM. Split by file or project config.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "CI runs npm run check, unit tests, build — but no Playwright. A broken login redirect ships because...",
    "options": [
      "Check should catch redirects",
      "Build prerender covers auth",
      "Unit tests mock the browser fully",
      "Only e2e exercised the cookie+action+redirect chain in a real browser"
    ],
    "correctIndex": 3,
    "explanation": "Layer coverage: types, units, build, and a browser smoke for critical flows. No single layer subsumes the others.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Snippet assertion: await expect(page.getByLabel('Email')).toBeVisible(); in Playwright relies on...",
    "options": [
      "Placeholder matching",
      "The input having an associated <label> (accessibility linkage), not placeholder text",
      "CSS class convention",
      "id attribute only"
    ],
    "correctIndex": 1,
    "explanation": "getByLabel resolves by label association — good a11y and robust tests coincide. Always label form fields.",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Code: import type { PageServerLoad, Actions } from './$types'; export const load = (async ({ locals }) => ({ user: locals.user })) satisfies PageServerLoad; PageData.user type is...",
    "options": [
      "Inferred from locals.user's declared type in the load return",
      "string always",
      "unknown requiring cast in page",
      "Any (satisfies erases it)"
    ],
    "correctIndex": 0,
    "explanation": "satisfies validates against PageServerLoad while keeping the concrete return for PageData. Declare locals typing in app.d.ts for precision.",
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
    "question": "app.d.ts: declare global { namespace App { interface Locals { user: User | null } } } Purpose?",
    "options": [
      "Runtime default for locals",
      "Client-side typing only",
      "Types event.locals.user across hooks/loads/actions/endpoints",
      "Env var schema"
    ],
    "correctIndex": 2,
    "explanation": "App.Locals augmentation gives the whole server codebase one typed locals shape. Runtime still populates it in handle.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
    "topics": [
      "typescript",
      "hooks"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Endpoint TS: export const GET = (async ({ params }) => json({ id: params.id })) satisfies RequestHandler; params.id typed as...",
    "options": [
      "number",
      "any unless cast",
      "unknown",
      "string from the route's generated $types where available"
    ],
    "correctIndex": 3,
    "explanation": "RequestHandler with route types keeps params precise. String-to-number conversion remains your job.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Code: if (form?.errors?.email) — ActionData inference from fail(400, { errors: { email: '…' } }) gives form typed as...",
    "options": [
      "The fail payload shape unioned with success return, safely optional-chained",
      "any",
      "PageData",
      "FormData"
    ],
    "correctIndex": 0,
    "explanation": "Generated ActionData reflects both fail() and success returns. Optional chaining handles the initial no-form state.",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
    "topics": [
      "typescript",
      "form-actions"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Navigation code: await goto('/dashboard', { invalidateAll: true }); after login. Effect?",
    "options": [
      "Hard reload document",
      "Clears cookies",
      "Navigates and marks all load data stale so fresh session data loads",
      "Disables preloading"
    ],
    "correctIndex": 2,
    "explanation": "goto options can invalidate. Post-login is the classic case: cached anonymous layout data must go.",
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
    "question": "Snippet: beforeNavigate(({ cancel }) => { if (dirty) cancel(); }); from $app/navigation. Navigating with unsaved changes...",
    "options": [
      "Throws 500",
      "Is cancelled by the guard; page stays put",
      "Runs after navigation",
      "Redirects to /unsaved"
    ],
    "correctIndex": 1,
    "explanation": "beforeNavigate is the SPA guard hook (dirty forms, confirm leaves). cancel() vetoes the transition.",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Config: kit: { csrf: { checkOrigin: true } } default protects form actions by...",
    "options": [
      "Encrypting form bodies",
      "Requiring tokens in markup",
      "Blocking all POSTs",
      "Rejecting cross-origin POST form submissions (Origin vs Host mismatch)"
    ],
    "correctIndex": 3,
    "explanation": "Origin checking is the default CSRF defence for actions. Disable only behind equally strong token checks.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "sveltekit-config",
      "form-actions"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Code: await invalidate('app:me'); in root layout context re-runs loads that declared depends('app:me') — the profile header...",
    "options": [
      "Reloads entire document",
      "Refreshes in place without reload after e.g. avatar update mutation",
      "Clears session",
      "Refetches only endpoints"
    ],
    "correctIndex": 1,
    "explanation": "Keyed invalidation is the targeted refresh primitive. Pair depends() in load with invalidate(key) after mutations.",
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
    "question": "Alias config: kit.alias { $components: 'src/components' } lets imports like import X from '$components/Card.svelte' resolve to...",
    "options": [
      "src/components/Card.svelte in dev/build/tooling that honours the config",
      "A node_modules package",
      "Only in tests",
      "Public folder assets"
    ],
    "correctIndex": 0,
    "explanation": "Aliases standardize import paths beyond $lib. Keep them consistent in tsconfig paths so editors/types agree.",
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "sveltekit-config",
      "typescript"
    ]
  }
];
