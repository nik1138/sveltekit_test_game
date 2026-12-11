// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "src/routes 中哪个文件创建了 /about 可访问的页面？",
    "options": [
      "src/routes/about/page.svelte",
      "src/routes/+about.svelte",
      "src/routes/about/+page.svelte",
      "src/server/routes/about.js"
    ],
    "correctIndex": 2,
    "explanation": "+page.svelte 文件会渲染一个页面，其 URL 就是它所在的路由目录。文件名和父文件夹共同定义了该路径。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "src/routes/+page.svelte 文件提供什么内容？",
    "options": [
      "重定向到 /home",
      "仅提供 API 响应",
      "404 页面",
      "/ 处的首页"
    ],
    "correctIndex": 3,
    "explanation": "根目录的 +page.svelte 对应根路由，因此它提供 / 处的首页。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "如何为博客 slug 这类值声明动态路由段？",
    "options": [
      "名为 [slug] 的文件夹",
      "名为 {slug} 的文件夹",
      "名为 $slug 的文件夹",
      "查询字符串 ?slug="
    ],
    "correctIndex": 0,
    "explanation": "文件夹名中的方括号声明了一个动态参数，之后可通过 params.slug 访问。花括号和 $ 前缀不是路由参数语法。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "路由文件夹名中的 [...path] 是什么类型的段？",
    "options": [
      "可选的单个段",
      "正则模式段",
      "捕获零个或多个路径段的 rest 参数",
      "静态字面量段"
    ],
    "correctIndex": 2,
    "explanation": "rest 参数将所有剩余段捕获为一个字符串。它用于文件路径或文档页面等全捕获路由。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "在 SvelteKit 中如何声明可选路由参数？",
    "options": [
      "用圆括号，例如 (lang)",
      "用双重方括号，例如 [[lang]]",
      "用尾随问号，例如 lang?",
      "用前导冒号，例如 :lang"
    ],
    "correctIndex": 1,
    "explanation": "双重方括号段是可选的：[[lang]] 同时匹配带该段和不带该段的路由。圆括号则用于声明路由组。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "诸如 (marketing) 这样的路由组文件夹对 URL 有什么影响？",
    "options": [
      "它为每个 URL 添加 /marketing",
      "它使路由变为私有",
      "它禁用其子项的预渲染",
      "它在不添加 URL 段的情况下组织文件"
    ],
    "correctIndex": 3,
    "explanation": "带圆括号的文件夹是路由组，其名称不会出现在 URL 中。路由组可让不同布局应用于重叠的 URL 空间。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "哪个文件为路由 /api/items 定义服务器端点？",
    "options": [
      "src/routes/api/items/+page.server.js",
      "src/routes/api/items/+server.js，导出请求处理函数",
      "src/routes/api/items.js",
      "src/server/api/items.svelte"
    ],
    "correctIndex": 1,
    "explanation": "+server.js 文件导出 GET 或 POST 等处理函数，这些函数返回 Response 对象。页面服务器文件则为 +page.svelte 提供数据和 actions。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "api-endpoints"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "当两条路由都可能匹配某个 URL 时，静态段和动态 [param] 段哪一个优先？",
    "options": [
      "静态段",
      "动态段",
      "仅当其 load 先运行时 [param] 才优先",
      "两者无法区分，会同时渲染"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit 按特异性对路由排序，因此同一层级上的精确静态匹配优先于动态参数。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "路由要成为叶子页面（而非仅是布局层级）需要什么文件？",
    "options": [
      "仅一个 +layout.svelte 文件",
      "svelte.config.js 中的一项配置",
      "路由文件夹中的 +page.svelte 文件（或 +server.js 端点）",
      "项目根目录的 index.html"
    ],
    "correctIndex": 2,
    "explanation": "布局包裹子路由，但布局本身并不创建页面。叶子页面需要 +page.svelte，叶子端点则需要 +server.js。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "如何将动态参数限制为已知值，例如 'new' 或 'edit'？",
    "options": [
      "用文件夹上的 CSS 类",
      "用 package.json 中的一项配置",
      "仅用查询字符串",
      "用从 matchers 文件导出的参数匹配器"
    ],
    "correctIndex": 3,
    "explanation": "src/params 下的匹配器模块在路由匹配时验证参数值。不匹配的值会转到其他路由或 404。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "+layout.svelte 组件渲染什么？",
    "options": [
      "诸如页眉等共享 UI，子页面渲染到其插槽中",
      "仅渲染错误页面",
      "svelte.config.js 的内容",
      "JSON API 响应"
    ],
    "correctIndex": 0,
    "explanation": "布局包裹嵌套的页面和布局，并通过 {@render children()} 渲染子内容。因此布局的更改会在其子树内的导航中持续存在。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "SvelteKit 中布局如何嵌套？",
    "options": [
      "布局仅被最深的布局替换",
      "嵌套需要每个页面显式导入",
      "子布局或页面渲染在从根布局起的每个祖先布局内部",
      "布局只能嵌套一层"
    ],
    "correctIndex": 2,
    "explanation": "布局继承遵循文件夹树：根布局包裹一切，每个嵌套布局包裹其后代。更深的路由可以重置这条继承链。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "页面如何退出其父布局，并直接在根布局下渲染？",
    "options": [
      "在标记中添加 layout={false}",
      "通过重置布局链，例如在所需层级使用名为 +page@.svelte 的文件",
      "页面不导入任何布局",
      "将页面包裹在路由组中"
    ],
    "correctIndex": 1,
    "explanation": "@ 重置语法可在选定的祖先处中断布局继承。+page@.svelte 使页面仅在根布局下渲染。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "父级 +layout.server.js 加载的布局数据在哪里会出现在子页面中？",
    "options": [
      "仅在父布局组件内部",
      "仅在 +error.svelte 中",
      "除非显式导入，否则无处可见",
      "合并到子页面及其布局可用的数据中"
    ],
    "correctIndex": 3,
    "explanation": "布局和页面的 load 数据会合并，更深的 load 函数可以覆盖同名键。子组件也会接收祖先的数据。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "典型 SvelteKit 应用中根 +layout.svelte 的用途是什么？",
    "options": [
      "定义 API 端点",
      "为所有路由提供文档外壳、全局样式和共享界面框架",
      "替代 svelte.config.js",
      "存储服务器机密"
    ],
    "correctIndex": 1,
    "explanation": "根布局是最外层的包裹层，通常提供语义地标、全局 CSS，以及 meta 或字体加载。除非重置，每条路由都在它内部渲染。",
    "docUrl": "https://svelte.dev/docs/kit/project-structure",
    "topics": [
      "layouts-and-pages",
      "sveltekit-config"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "在 Svelte 5 中，布局组件如何通过 props 访问渲染后的子内容？",
    "options": [
      "通过名为 children 的 prop，并以 {@render children()} 调用",
      "仅通过 <slot />",
      "通过 export let children 将其作为字符串",
      "通过名为 children 的 context 键"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 布局接收一个 children prop，它是一个片段。用 {@render children()} 渲染它即可插入嵌套的页面内容。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "在同级页面之间进行客户端导航时，共享的根布局会发生什么？",
    "options": [
      "它会重新加载整个文档",
      "它每次都会被卸载并重新挂载",
      "它保持挂载状态，不会被重新创建",
      "它会被 +error.svelte 替代"
    ],
    "correctIndex": 2,
    "explanation": "客户端导航会复用持久存在的布局，这就是页眉和状态能在页面切换后保留的原因。只有变化的内部内容会被替换。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "navigation"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "哪些文件可以使用 @ 语法重置布局继承？",
    "options": [
      "仅 +server.js 文件",
      "仅 src/lib 中的文件",
      "仅 svelte.config.js 中的配置项",
      "布局和页面文件，例如 +layout@.svelte 或 +page@root.svelte"
    ],
    "correctIndex": 3,
    "explanation": "任何布局或页面文件都可以用 @ 指定要重置到的祖先。+page@root.svelte 仅在根布局下渲染。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "路由组能做到而单个根布局做不到的是什么？",
    "options": [
      "为同级 URL 空间应用不同布局，例如营销站点和应用外壳",
      "创建带圆括号的 URL",
      "在所有情况下都跳过根布局",
      "按组名使页面变为私有"
    ],
    "correctIndex": 0,
    "explanation": "路由组在不影响 URL 的情况下划分路由，因此每个分区可以有自己的布局。例如可并存 (app) 和 (marketing) 外壳。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "SvelteKit 如何决定某个页面适用哪些布局？",
    "options": [
      "按页面文件中声明的导入",
      "按页脚中链接的顺序",
      "从根开始沿路由文件夹向下走到页面文件夹",
      "按 app.html 中 layouts 数组的配置项"
    ],
    "correctIndex": 2,
    "explanation": "布局应用完全由文件系统驱动：每个祖先 +layout.svelte 都会包裹该路由，直到遇到重置边界。页面中无需任何导入。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "SvelteKit 中 load 函数的主要职责是什么？",
    "options": [
      "为组件设置样式",
      "在页面或布局渲染前获取或计算其数据",
      "定义动画",
      "替代表单 actions"
    ],
    "correctIndex": 1,
    "explanation": "load 函数返回的数据会作为 props 传给 +page.svelte 和 +layout.svelte。它们可以请求 API、在服务器上查询数据库，并抛出重定向或错误。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "哪个 load 文件仅在服务器上运行？",
    "options": [
      "+page.js",
      ".svelte 文件内的任何 load",
      "+page.svelte 本身",
      "+page.server.js（或 +layout.server.js）"
    ],
    "correctIndex": 3,
    "explanation": "服务器 load 文件专门在服务器上运行，可访问机密和数据库。通用 +page.js load 在初始请求时于服务器运行，之后在客户端运行。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "包含 cookies、url 和 params 的服务器 load 函数接收什么参数？",
    "options": [
      "特殊的 $load store",
      "传给 load 函数的事件对象",
      "全局 window 变量",
      "渲染后的 HTML 字符串"
    ],
    "correctIndex": 1,
    "explanation": "load 函数接收一个事件对象，其中包含 params、url、fetch、platform、cookies（仅服务器）等。用解构取出所需字段是常用模式。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "cookies-and-session"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "通用 +page.js load 何时运行？",
    "options": [
      "初始加载时在服务器运行，后续客户端导航时在浏览器运行",
      "始终仅在浏览器运行",
      "仅在构建时运行",
      "仅被组件显式导入时运行"
    ],
    "correctIndex": 0,
    "explanation": "通用 load 运行在发生导航的位置：首次请求在服务器，之后客户端跳转时在浏览器。服务器 load 始终在服务器运行。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "如何让页面 load 在不重新获取数据的情况下使用子布局数据？",
    "options": [
      "通过导入布局文件",
      "通过读取 $page store",
      "在 load 函数内调用 await parent()",
      "在各 load 文件之间传递 props"
    ],
    "correctIndex": 2,
    "explanation": "parent() 返回祖先布局 load 的数据。它让页面 load 能依赖在根布局中加载一次的会话或用户数据。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "当 load 函数抛出 redirect(302, '/login') 时会发生什么？",
    "options": [
      "页面渲染并带警告横幅",
      "错误页面显示 302",
      "load 被静默忽略",
      "路由导航到 /login，而不是渲染该页面"
    ],
    "correctIndex": 3,
    "explanation": "在 load 中抛出 redirect 会中断渲染，并将用户发送到目标地址。可用它实现登录门控和永久迁移。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "关于 load 返回值，哪项说法正确？",
    "options": [
      "服务器 load 的结果发送到客户端时必须是可序列化的（devalue 支持 Date、Map 等）",
      "load 可以向浏览器返回函数和类实例",
      "load 只能返回字符串",
      "布局中会忽略 load 的返回值"
    ],
    "correctIndex": 0,
    "explanation": "从服务器传到客户端的数据用 devalue 序列化，它支持丰富类型但不支持函数。客户端上的通用 load 值保留在内存中。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "load 如何访问当前 URL 的搜索参数？",
    "options": [
      "仅通过 window.location",
      "通过隐式的 params.q",
      "通过 url 参数，例如 url.searchParams.get('q')",
      "通过 form prop"
    ],
    "correctIndex": 2,
    "explanation": "事件的 url 是一个 URL 对象，因此 searchParams 可暴露查询值。这在服务器 load 和通用 load 中都适用。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "将数据获取放在服务器 load 而非通用 load 中的一个关键原因是什么？",
    "options": [
      "它在所有情况下运行更快",
      "它可以使用绝不能到达浏览器的机密、数据库和私有 API 密钥",
      "它跳过了序列化",
      "它禁用了客户端导航"
    ],
    "correctIndex": 1,
    "explanation": "服务器 load 在受信任的环境中运行，因此凭据和直接数据库访问在那里是安全的。通用 load 必须将内嵌的任何密钥视为公开内容。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "environment-variables"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "load 函数如何在变更后保持其数据新鲜，尤其是只刷新特定数据而非重新加载全部？",
    "options": [
      "调用 location.reload()",
      "始终使用 invalidateAll()",
      "load 数据永远无法刷新",
      "用 depends() 声明依赖，并使该特定键失效"
    ],
    "correctIndex": 3,
    "explanation": "depends('app:data') 为 load 数据打标签；invalidate('app:data') 只会重新运行声明了该依赖的 load。invalidateAll() 则是不加区分、重新加载一切的选项。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "表单 action 的默认 action 起什么作用？",
    "options": [
      "处理所有 GET 请求",
      "当 ?/ 中未指定命名 action 时，处理对页面 URL 的普通 POST",
      "替代 load 函数",
      "仅在浏览器中运行"
    ],
    "correctIndex": 1,
    "explanation": "导出的默认 action 接收发往页面路由本身的表单 POST。命名 action 通过表单 action 属性中的 ?/name 选择。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "SvelteKit 中表单 actions 必须定义在哪里？",
    "options": [
      "在 +page.server.js 文件中导出 actions 对象",
      "在 +page.js 中",
      "在 +page.svelte 组件内部",
      "在 +server.js 的 GET 处理函数中"
    ],
    "correctIndex": 0,
    "explanation": "actions 是绑定到页面路由的仅服务器处理函数。它们接收请求事件，可以读取 FormData、设置 cookies，并返回 fail() 或 redirect()。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "命名表单 action 如何从标记中调用？",
    "options": [
      "在页面上使用 action='/login'",
      "仅从 onsubmit 调用该函数",
      "使用诸如 ?/login 的表单 action URL",
      "在按钮上使用 data 属性"
    ],
    "correctIndex": 2,
    "explanation": "命名 action 通过在表单 action 中将 ?/name 追加到页面 URL 来寻址。导出 actions 对象中匹配的键会处理该 POST。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "action 返回 fail(400, { error: '...' }) 会有什么效果？",
    "options": [
      "抛出 400 错误页面",
      "重定向到 /error",
      "静默存储该对象",
      "以给定状态重新渲染页面，并让该数据可通过 form prop 使用"
    ],
    "correctIndex": 3,
    "explanation": "fail() 是验证失败路径：它返回错误和回显的输入，使页面无需丢失状态即可展示。用 fail() 不会抛出异常。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "为什么成功的变更型表单 action 通常应在 POST 后重定向？",
    "options": [
      "Post/Redirect/Get 模式可防止刷新时重复提交，并给出干净可分享的 URL",
      "HTTP 规范要求 POST 重定向",
      "它避免再次运行 load",
      "它使 action 成为声明式的"
    ],
    "correctIndex": 0,
    "explanation": "变更后重定向可防止浏览器刷新时重新提交表单。随后的 GET 会用新鲜数据运行 load。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "页面组件如何接收成功 action 返回的数据？",
    "options": [
      "仅通过 data prop",
      "仅通过 $app 状态 store",
      "通过 form prop（action 返回的表单数据）",
      "它会被自动丢弃"
    ],
    "correctIndex": 2,
    "explanation": "action 返回的值会以 form prop 形式出现在 +page.svelte 中。fail() 的验证错误也以相同方式到达，并通过其结构加以区分。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "action 如何读取表单提交的字段？",
    "options": [
      "通过 event.params.form",
      "通过 await request.formData()，然后 formData.get('fieldName')",
      "对 POST 请求体通过 url.searchParams",
      "通过全局 FormData store"
    ],
    "correctIndex": 1,
    "explanation": "请求事件通过 request.formData() 提供解析后的请求体。每个命名的输入都成为可用 get() 取回的一项。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "SvelteKit 表单 actions 响应哪种 HTTP 方法？",
    "options": [
      "同等响应 GET 和 POST",
      "PUT",
      "DELETE",
      "POST"
    ],
    "correctIndex": 3,
    "explanation": "actions 处理 POST 提交；对同一 URL 的 GET 则改为运行 load。这种分工让搜索表单用 GET，而变更操作用 POST actions。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "data-fetching"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "action 中的服务器端验证解决了什么问题？",
    "options": [
      "它使表单可访问",
      "客户端验证可以被绕过，因此服务器必须重新检查类型、范围和权限",
      "它消除了标签的必要性",
      "它禁用了渐进增强"
    ],
    "correctIndex": 1,
    "explanation": "只在浏览器中强制执行的内容可用 curl 或禁用脚本跳过。actions 必须当作输入是敌对的来进行验证和清理。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "如果表单 POST 到一个 +page.server.js 未导出 actions 的页面，会发生什么？",
    "options": [
      "SvelteKit 返回错误（405 / 未知 action 处理），而不是运行该 action",
      "最近的布局 load 会作为 action 运行",
      "表单静默成功",
      "系统会虚构一个默认 action"
    ],
    "correctIndex": 0,
    "explanation": "没有导出的 actions 对象，就没有处理该 POST 的函数。请确保目标页面服务器文件导出了表单命名的 action。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "在端点中返回带 JSON 内容类型的 Response 有何作用？",
    "options": [
      "用 JSON 样式渲染页面",
      "重定向到 API 文档页面",
      "在该路由提供可供机器读取的 API 回复",
      "将数据存入会话"
    ],
    "correctIndex": 2,
    "explanation": "端点返回标准 Response 对象；来自 @sveltejs/kit 的 json() 会设置响应体和内容类型。客户端可像其他 API 一样获取它。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "+server.js 端点可以为哪些方法导出处理函数？",
    "options": [
      "仅 GET",
      "仅 POST 和 GET",
      "任意名称；路由会自动推断",
      "GET、POST、PUT、PATCH、DELETE、HEAD、OPTIONS（以导出函数形式）"
    ],
    "correctIndex": 3,
    "explanation": "每个导出的大写函数都对应路由的相应 HTTP 方法。不支持的方法会自动得到 405 响应。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "端点处理函数接收什么参数？",
    "options": [
      "包含 params、request、url、cookies、locals 和 platform 的请求事件",
      "仅原始的 Node req/res 对象",
      "不接收参数；使用全局变量",
      "像组件一样的 props 对象"
    ],
    "correctIndex": 0,
    "explanation": "处理函数接收与 load 和 actions 相同的请求事件。解构所需字段，例如 ({ params, request, cookies })。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "当请求的资源不存在时，端点应如何响应？",
    "options": [
      "返回 200 且响应体为错误字符串",
      "重定向到首页",
      "返回状态为 404 的 Response（或抛出 error(404, ...)）",
      "所有未命中都返回 500"
    ],
    "correctIndex": 2,
    "explanation": "正确的 404 状态会向客户端和监控表明资源不存在。对于导航，error() 生成样式化错误页面；对于 API 调用，则生成类似 JSON 的响应体。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "GET 端点要在构建时预渲染，必须满足什么条件？",
    "options": [
      "使用 adapter-node",
      "导出 prerender = true，并且只返回可序列化、可抓取的数据",
      "设置 ssr = false",
      "在 src/lib 中命名为 +server.js"
    ],
    "correctIndex": 1,
    "explanation": "预渲染端点在构建时被获取并写到磁盘。它们的响应必须足够确定以便冻结，并且不能依赖每次请求的状态。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "ssr-prerendering"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "多个端点共享的逻辑（例如鉴权检查）应放在哪个文件？",
    "options": [
      "+page.svelte 组件",
      "到处导入的 src/lib/public.js",
      "根 +layout.svelte",
      "src/lib/server 中仅服务器可用的模块，由处理函数导入"
    ],
    "correctIndex": 3,
    "explanation": "src/lib/server 下的代码只能被服务器代码导入，可使机密不进入客户端包。共享的端点辅助函数应放在那里。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "environment-variables"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "SvelteKit 中端点如何在其响应上设置 cookie？",
    "options": [
      "仅手动添加 Set-Cookie 头",
      "在返回 Response 之前从请求事件调用 cookies.set(...)",
      "cookie 只能在 hooks 中设置",
      "在处理函数中通过 document.cookie"
    ],
    "correctIndex": 1,
    "explanation": "事件提供的 cookies API 会为你正确设置响应头，包括路径处理。手动设置响应头也可以，但绕过了它的保护措施。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "端点处理函数中的 url 参数提供什么？",
    "options": [
      "当前请求的一个 URL 对象，包含搜索参数和源",
      "引用页面的数据",
      "仅 pathname 字符串",
      "一个 Svelte store"
    ],
    "correctIndex": 0,
    "explanation": "url.searchParams 和 url.pathname 以结构化方式访问请求目标。服务器上的相对 fetch 也会自动按此源解析。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "为什么用 GET 端点实现变更通常是错误的？",
    "options": [
      "GET 不能返回 JSON",
      "GET 处理函数无法访问 cookies",
      "GET 必须安全/幂等；爬虫、预取器和重试可能无意中触发它",
      "GET 总是更慢"
    ],
    "correctIndex": 2,
    "explanation": "HTTP 语义保证 GET 无副作用。变更应属于 POST（或 PUT/PATCH/DELETE）端点或表单 actions。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "form-actions"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "端点方法没有导出处理函数时，SvelteKit 返回什么状态？",
    "options": [
      "404 Not Found",
      "200 且响应体为空",
      "500 Internal Server Error",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "如果存在 +server.js 文件但缺少例如 DELETE，使用该方法的请求会收到 405。若路由完全不存在，则改为 404。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "给定 src/routes/blog/[slug]/+page.svelte，访问 /blog/hello-world 会将 params.slug 设为什么？",
    "options": [
      "'hello-world'",
      "'blog'",
      "undefined",
      "'hello-world/' 与 hash"
    ],
    "correctIndex": 0,
    "explanation": "[slug] 文件夹捕获该 URL 段。load 函数和页面从 params.slug 读取它。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "代码：fetch('/about') 预加载运行后，用户点击 href='/pricing?utm=1' 的链接。匹配哪条路由？",
    "options": [
      "因查询字符串而 404",
      "/(pricing) 组页面",
      "/pricing 页面，url.searchParams 中 utm=1",
      "再次显示 /about 页面"
    ],
    "correctIndex": 2,
    "explanation": "查询字符串不参与路由匹配。/pricing 文件夹匹配，且查询可通过 load 中的 url.searchParams 读取。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "文件：src/routes/(app)/dashboard/+page.svelte 和 src/routes/(marketing)/pricing/+page.svelte。它们提供哪些 URL？",
    "options": [
      "/app/dashboard 和 /marketing/pricing",
      "/dashboard 和 /pricing（路由组不添加段）",
      "/(app)/dashboard 和 /(marketing)/pricing",
      "只能存在其一；路由组冲突"
    ],
    "correctIndex": 1,
    "explanation": "带圆括号的文件夹在 URL 中不可见。两个页面可以共存，因为它们的真实路径不同。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "代码片段：export async function load({ params }) { return { post: posts[params.id] }; }，路由为 /posts/[id]。访问 /posts/42 时，posts 接收哪个键？",
    "options": [
      "数字 42",
      "没有匹配器时为 undefined",
      "'posts/42'",
      "字符串 '42'"
    ],
    "correctIndex": 3,
    "explanation": "路由参数始终是 URL 中的字符串。需要数值比较时请显式转换。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "路由文件：src/routes/[[lang]]/+page.svelte。/ 是否匹配此页面？",
    "options": [
      "不匹配，[[lang]] 需要默认重定向",
      "匹配，该可选段可以省略",
      "仅当 lang 设置在 cookies 中时匹配",
      "不匹配，根目录需要自己的 +page.svelte"
    ],
    "correctIndex": 1,
    "explanation": "双重方括号使该段可选，因此 / 匹配且 lang 为 undefined。/en 则匹配且 lang='en'。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "src/routes/docs/[...rest]/+page.svelte。对于 /docs/a/b/c，params.rest 是什么？",
    "options": [
      "'a/b/c'",
      "数组 ['a','b','c']",
      "仅 'a'",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "rest 参数将剩余段拼接为一个斜杠分隔的字符串。需要单个部分时按 '/' 拆分。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "链接指向 /products/new，且 products/new/+page.svelte 与 products/[id]/+page.svelte 都存在。哪一个渲染？",
    "options": [
      "[id] 页面，id='new'",
      "500 歧义错误",
      "静态 new 页面",
      "仅根布局"
    ],
    "correctIndex": 2,
    "explanation": "匹配时静态段优先于动态段。[id] 页面仍可提供 /products/123。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "+page.server.js 中的代码：如果 (!event.locals.user) throw redirect(307, '/login');。匿名访客会发生什么？",
    "options": [
      "页面在无用户数据的情况下渲染",
      "显示 307 错误页面",
      "load 运行两次",
      "在渲染前导航重定向到 /login"
    ],
    "correctIndex": 3,
    "explanation": "在 load/actions 中抛出的 redirect 会以给定状态短路到目标。307 保留方法；302/303 常用于 GET 流程。",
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
    "question": "文件存在：仅在 (admin) 组有 src/routes/+layout@.svelte。@. 对该组内的页面有何作用？",
    "options": [
      "页面跳过中间布局，在根布局下渲染",
      "它为所有人删除根布局",
      "它使路由组 URL 段出现",
      "它禁用 hydration"
    ],
    "correctIndex": 0,
    "explanation": "尾随 @. 重置到指定文件文件夹链上方最近的祖先——此处实际为根布局。中间布局被绕过。",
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
    "question": "路由：src/routes/shop/[category]/[item]/+page.svelte。访问 /shop/shoes/runner 时 params 为何？",
    "options": [
      "{ category: 'shop/runner' }",
      "{ id: 'shoes/runner' }",
      "{ category: 'shoes', item: 'runner' }",
      "仅设置 item"
    ],
    "correctIndex": 2,
    "explanation": "每个方括号文件夹贡献一个命名参数。多个动态段按深度自然嵌套。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "+layout.svelte 中的代码片段（Svelte 5）：let { children } = $props();。标记必须包含什么才能显示页面？",
    "options": [
      "<slot />",
      "{@render children()}",
      "将 {children} 作为文本",
      "什么都不需要；children 会自动渲染"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 将子内容以片段 prop 形式传入。用 {@render children()} 渲染它即可放入嵌套页面。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "根 +layout.server.js 返回 { user }。子 +page.svelte 的 data 包含……",
    "options": [
      "仅其自身 +page load 的结果",
      "无任何内容；布局使数据变为私有",
      "刷新后才包含 user",
      "合并后的 user，除非页面 load 覆盖了同名键"
    ],
    "correctIndex": 3,
    "explanation": "布局数据向下流动并合并到页面数据中。更深层 load 返回自己的 user 键时，该值对该页面生效。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "文件：src/routes/+layout.svelte（页眉 A）、src/routes/admin/+layout.svelte（侧边栏）、管理员页面。访问 /admin 渲染……",
    "options": [
      "仅管理员布局/页面",
      "页眉 A，然后侧边栏布局，然后两层内部的管理员页面",
      "页眉 A 被侧边栏替代",
      "先管理员页面，后布局"
    ],
    "correctIndex": 1,
    "explanation": "布局按文件夹从根向内嵌套。页面位于最内层。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "+layout.svelte 中代码片段为 <main>{@render children()}</main>，但文件名改为 +page.svelte。对子路由的结果是？",
    "options": [
      "这是页面而非布局：子路由不会渲染在它内部",
      "它仍然自动包裹 children",
      "Children 会渲染两次",
      "SvelteKit 在构建时报错"
    ],
    "correctIndex": 0,
    "explanation": "只有 +layout.svelte 文件充当包裹层。命名错误的 +page.svelte 会创建自己的叶子路由。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "页面在 src/routes/app/settings/ 使用 +page@root.svelte。哪些布局包裹它？",
    "options": [
      "根布局和 app 布局",
      "完全没有任何布局",
      "仅根 +layout.svelte",
      "仅 app 布局"
    ],
    "correctIndex": 2,
    "explanation": "@root 重置跳过了根与页面之间的每个中间布局。根布局仍然适用。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "代码：页面 load 中 export async function load({ parent }) { const { session } = await parent(); ... }。session 必须加载在哪里？",
    "options": [
      "同一页面 load 中",
      "+error.svelte 中",
      "svelte.config.js 中",
      "祖先布局的 load 函数中"
    ],
    "correctIndex": 3,
    "explanation": "parent() 读取祖先布局 load 返回的数据。根布局服务器 load 通常是会话数据的存放位置。",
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
    "question": "两个同级组 (shop) 和 (blog) 各有不同页眉的 +layout.svelte。访问根目录的 /about 使用……",
    "options": [
      "仅根布局；两个组布局都不适用",
      "两个组布局",
      "默认使用 shop 布局",
      "合并后的页眉"
    ],
    "correctIndex": 0,
    "explanation": "组布局仅应用于其文件夹内部的路由。根页面位于两个组之外。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "布局中的代码片段：{#if $page.url.pathname.startsWith('/admin')} 管理员导航 {/if}（Svelte 4 store 风格）。导航到 /admin/users 时它更新是因为……",
    "options": [
      "布局在导航时从不重新渲染",
      "它仅在整页重载时更新",
      "page store 对 URL 变化作出反应，重新求值布局标记",
      "布局必须重新挂载"
    ],
    "correctIndex": 2,
    "explanation": "持久存在的布局保持挂载，但响应式语句仍会重新运行。因此按路径变化的界面框架无需重新挂载即可更新。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "navigation"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "布局数据冲突：根布局 load 返回 { theme: 'dark' }，页面 load 返回 { theme: 'light' }。页面 data.theme 是……？",
    "options": [
      "'dark'——根布局总是胜出",
      "'light'——键冲突时更深层的 load 胜出",
      "两者组成的数组",
      "500 合并错误"
    ],
    "correctIndex": 1,
    "explanation": "load 结果浅合并，对于重复键，较近（更深）的来源会覆盖祖先。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "文件 src/routes/+layout.svelte 只包含 {@render children()} 和全局 CSS 导入。其下无 +page.svelte 的路由提供……",
    "options": [
      "该 URL 处的空页面",
      "布局作为独立页面",
      "重定向到 /",
      "该叶子路由的 404（仅布局不创建页面）"
    ],
    "correctIndex": 3,
    "explanation": "布局下方需要叶子页面或端点。没有叶子时，该 URL 无内容可作为叶子渲染。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "代码片段：+page.js 中 export const load = async ({ fetch }) => { const r = await fetch('/api/items'); return { items: await r.json() }; }。在服务器上此 fetch……",
    "options": [
      "失败；相对 fetch 仅限浏览器",
      "使用相对 URL 可行，因为 SvelteKit 按请求源解析它",
      "始终需要绝对 https URL",
      "按设计绕过 cookies"
    ],
    "correctIndex": 1,
    "explanation": "load 的 fetch 包装器在服务器上处理相对 URL 并转发 cookies。服务器端相对 fetch 按请求源解析。",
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
    "question": "代码：export async function load({ params, fetch }) { const res = await fetch(`/api/posts/${params.slug}`); if (!res.ok) error(404); return { post: await res.json() }; }。slug 缺失时用户看到……",
    "options": [
      "状态为 404 的最近 +error.svelte",
      "空页面",
      "页面中的 JSON 404 响应体",
      "仅根布局且无错误 UI"
    ],
    "correctIndex": 0,
    "explanation": "在 load 中抛出 error(404) 会渲染最近的错误边界。仅当请求本身指向端点时才会得到 API 风格的 JSON。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "通用 load 在未 await 的情况下返回 Promise：+page.server.js 中 return { stream: fetchData() }。效果是？",
    "options": [
      "构建失败",
      "该 Promise 变成 undefined",
      "页面在数据流式传入时渲染；组件在用到时 await 该 Promise",
      "服务器 load 必须总是 await"
    ],
    "correctIndex": 2,
    "explanation": "返回未 await 的 Promise 可启用流式渲染：外壳立即渲染，数据稍后解析。组件必须处理挂起状态。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "ssr-prerendering"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "代码：const { data } = await parent(); 位于 +layout.svelte 自身的 load 中。会发生什么？",
    "options": [
      "它抛出异常；parent() 仅限页面",
      "它返回页面未来的数据",
      "它触发重载循环",
      "布局 load 中的 parent() 返回其祖先布局（根）的数据"
    ],
    "correctIndex": 3,
    "explanation": "parent() 在任何 load 中都可用，并向上遍历祖先。根布局没有祖先，在那里调用它没有意义。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "+page.server.js 的 load 使用 cookies.get('session') 和 DB 查询。原样迁移到 +page.js（通用）后，DB 导入失效是因为……",
    "options": [
      "通用 load 也会在浏览器运行，那里无法使用仅服务器模块和机密",
      "通用 load 禁止 fetch",
      "Cookies API 仅因文件名而不同",
      "DB 代码在客户端运行更慢"
    ],
    "correctIndex": 0,
    "explanation": "通用文件会为两种环境打包。在那里导入 $lib/server 或机密环境变量会使构建失败或造成泄露。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "environment-variables"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "代码片段：load 中 depends('app:cart');，加入购物车后稍后 invalidate('app:cart')。哪些 load 会重新运行？",
    "options": [
      "页面上的每个 load",
      "没有任何 load；depends 仅作提示",
      "仅声明了 app:cart 依赖的 load",
      "仅根布局 load"
    ],
    "correctIndex": 2,
    "explanation": "定向失效会重新运行匹配的依赖者。仅当确实需要刷新一切时才用 invalidateAll()。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Load：+page.server.js 中 return { now: new Date() }；组件显示它。启用缓存离开再返回后，数据是……",
    "options": [
      "永远冻结在首次请求",
      "通过重新运行 load 重新获取（取决于失效规则），显示该次导航时的时间",
      "在客户端始终为 undefined",
      "仅硬刷新时更新"
    ],
    "correctIndex": 1,
    "explanation": "除非 SvelteKit 能复用，load 会在导航时重新运行；显式 invalidate 控制过期。日期会被序列化，并在客户端恢复为 Date。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "代码：export async function load({ url }) { return { q: url.searchParams.get('q') ?? '' }; }。访问 /search（无 q）时 q = ……？",
    "options": [
      "null",
      "undefined（渲染崩溃）",
      "'q'",
      "''（空字符串，经 ?? 回退）"
    ],
    "correctIndex": 3,
    "explanation": "缺失时 get() 返回 null，因此 ?? '' 提供回退。最终数据是 { q: '' }。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "服务器 load：const session = await getSession(cookies); if (!session) redirect(303, '/login?next=' + url.pathname);。匿名 GET /settings 落到……",
    "options": [
      "404 错误页面",
      "/login?next=/settings",
      "/settings 且数据为空",
      "循环回到 /settings"
    ],
    "correctIndex": 1,
    "explanation": "在 load 中抛出 redirect 会将浏览器发送到目标。保留 next 可让登录后将用户弹回原处。",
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
    "question": "两个 load：根布局 load 等待缓慢的会话获取；页面 load 等待 parent()。导航等待……？",
    "options": [
      "先会话（parent 阻塞页面 load）——顺序依赖",
      "两者自动并行",
      "页面 load 胜出并跳过会话",
      "什么都不等；parent() 瞬间完成"
    ],
    "correctIndex": 0,
    "explanation": "await parent() 会形成瀑布：布局数据解析前页面 load 无法继续。数据并非真正需要时应避免它。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "代码：export const actions = { default: async ({ request }) => { const d = await request.formData(); return { name: d.get('name') }; } };。表单标记 POST 到 '.'。什么会更新？",
    "options": [
      "$page store 的字段",
      "不用 JS enhance 则无更新",
      "页面 form prop 变成 { name: <值> }",
      "仅 URL 变化"
    ],
    "correctIndex": 2,
    "explanation": "不用 enhance 时 POST 是完整表单提交；action 结果在重新渲染时以 form prop 形式到达。用 enhance 则无刷新更新。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "命名 action：<form method='POST' action='?/subscribe'> 且 actions = { subscribe: ... }。点击提交运行……",
    "options": [
      "默认 action",
      "GET 端点",
      "/subscribe 作为新路由",
      "+page.server.js 中的 subscribe action"
    ],
    "correctIndex": 3,
    "explanation": "?/subscribe 选择命名的键。它不会创建一个 /subscribe URL 段。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "routing"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Action 代码：const email = data.get('email'); if (!email?.includes('@')) return fail(400, { error: 'Invalid email', email });。输入无效时页面可以……",
    "options": [
      "读取 form.error 和 form.email 来显示消息并回填输入框",
      "仅捕获抛出的 400 页面",
      "自动从 data prop 读取",
      "除非存入 cookie，否则丢失"
    ],
    "correctIndex": 0,
    "explanation": "fail() 数据合并到 form prop。回显字段可在提交失败后重新填充输入框。",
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
    "question": "代码片段：if (success) redirect(303, '/thanks');——此处为何用 303 而不用 302？",
    "options": [
      "cookies 要求 303",
      "302 会在行内渲染 thanks 页面",
      "303 强制后续请求为 GET，干净地完成 Post/Redirect/Get",
      "303 禁用 action"
    ],
    "correctIndex": 2,
    "explanation": "POST 后用 303 会把重定向转成 GET，使刷新重新 GET 目标而不是重提。302 有时会保留奇怪的浏览器行为。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "表单：<form method='POST' use:enhance>，action 返回 fail(400,...)。开启 JS 时失败时……",
    "options": [
      "始终发生整页导航",
      "页面按 applyAction 语义更新：form prop 得到失败数据而无完整重载",
      "失败被吞掉",
      "浏览器显示原始 JSON"
    ],
    "correctIndex": 1,
    "explanation": "enhance 拦截提交，通过 fetch 发送，然后默认把结果（含失败）应用到页面状态。无 JS 时回退为普通 POST。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "progressive-enhancement"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "代码：const file = data.get('avatar');，带 enctype='multipart/form-data' 的 action 中 file 是 File。要保存它通常……",
    "options": [
      "直接将 File 对象插入 SQL",
      "SvelteKit 已经保存了它",
      "通过 url.searchParams 访问它",
      "在服务器读取其 arrayBuffer()/stream 并写入存储/DB"
    ],
    "correctIndex": 3,
    "explanation": "文件项以 Blob/File 形式到达 FormData。服务器代码将其流式或缓冲写入你选的存储。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Action 从名为 tag 的复选框读取 data.getAll('tag')。勾选两个框时得到……",
    "options": [
      "始终仅第一个值",
      "两者组成的数组（FormData.getAll）",
      "逗号拼接的字符串",
      "错误"
    ],
    "correctIndex": 1,
    "explanation": "重复名称会收集为多项；getAll 返回全部。单独 get() 只返回第一项。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "表单使用 method='GET' action='/search'。哪段 SvelteKit 代码可以看到 q=shoes？",
    "options": [
      "通过 url.searchParams.get('q') 的页面 load",
      "表单 action",
      "仅 enhance 的 submitter 回调",
      "params.q"
    ],
    "correctIndex": 0,
    "explanation": "GET 表单以查询字符串导航；load 从 url 读取。actions 仅限 POST，不会被调用。",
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
    "question": "Action 代码：await db.insert(...); redirect(303, '/items');。用户快速双击提交。SvelteKit 保证……",
    "options": [
      "恰好执行一次",
      "第二次点击排队为 GET",
      "无自动保证——除非加幂等/禁用控件，否则两次 POST 都可能运行",
      "enhance 默认防抖"
    ],
    "correctIndex": 2,
    "explanation": "actions 按收到的每个请求运行。用禁用状态、幂等键或唯一约束防止重复。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "代码片段：export const actions = { login: async (...) => {...} }，但表单 action='?/logout'。结果？",
    "options": [
      "login action 作为回退运行",
      "默认行为重定向到 /",
      "SvelteKit 猜测最接近的名称",
      "该 POST 得到未知 action 错误（无匹配处理函数）"
    ],
    "correctIndex": 3,
    "explanation": "命名 action 严格按键分发。不匹配的 ?/name 不会回退到另一个 action。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "代码：/api/items/[id] 处 export function GET({ params }) { return json({ id: params.id }); }。GET /api/items/7 返回……",
    "options": [
      "200 JSON { id: '7' }",
      "200 且 id 7 为数字",
      "商品 7 的 HTML 页面",
      "404，因为 [id] 仅限页面"
    ],
    "correctIndex": 0,
    "explanation": "文件夹名中的 params 也会以字符串形式喂给端点处理函数。json() 序列化该对象。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "routing"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "端点：export async function POST({ request }) { const body = await request.json(); ... }。客户端发送无效 JSON。request.json()……",
    "options": [
      "静默返回 null",
      "返回 { error: 'bad json' }",
      "抛出 SyntaxError——应捕获它以返回 400 Response",
      "SvelteKit 自动对处理函数返回 400"
    ],
    "correctIndex": 2,
    "explanation": "解析由平台负责；格式错误的请求体会使 Promise 被拒绝。应捕获并返回带有用信息的 400。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "代码：return new Response('ok', { status: 201, headers: { 'x-id': id } });。客户端看到……",
    "options": [
      "状态 200；自定义响应头被剥离",
      "状态 201、响应体 'ok' 以及 x-id 响应头",
      "重定向到同一 URL",
      "附近的 +page.svelte 页面"
    ],
    "correctIndex": 1,
    "explanation": "端点原样返回 Response 对象。状态和响应头正是你设置的。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "端点文件仅导出 GET。客户端对同一 URL 发送 DELETE。响应是……",
    "options": [
      "404 Not Found",
      "服务器 501",
      "回落到页面",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "路由存在但方法处理函数不存在，因此是 405。添加 DELETE 导出即可支持它。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "代码片段：adapter-static 下 export const prerender = true; export function GET() { return json({ builtAt: NOW }); }。该端点……",
    "options": [
      "每次请求都更新 NOW",
      "构建时被获取，并以构建时响应体作为静态文件提供",
      "需要 adapter-node 才能工作",
      "仅在 dev 运行"
    ],
    "correctIndex": 1,
    "explanation": "预渲染的 GET 端点在构建时冻结。NOW 是构建时的值，而不是请求时的。",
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
    "question": "处理函数：export function GET({ cookies }) { cookies.set('seen', '1', { path: '/' }); return new Response('ok'); }。浏览器保存 cookie 是因为……",
    "options": [
      "SvelteKit 给 Response 添加了 Set-Cookie",
      "服务器端隐式运行 document.cookie",
      "cookie 存储在 locals 中",
      "只有 actions 能设置 cookie"
    ],
    "correctIndex": 0,
    "explanation": "事件 cookies API 可在端点、load、actions 和 hooks 中使用。它将正确的响应头附加到你的 Response 上。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "代码：action 内 const r = await fetch('/api/cart', { method: 'POST', body: JSON.stringify(item) });。POST 处理函数收到……",
    "options": [
      "自动的 request.formData() 项",
      "URL 中的 params.item",
      "request.json() 解析序列化后的请求体",
      "无任何；fetch POST 需要页面"
    ],
    "correctIndex": 2,
    "explanation": "fetch 原样发送请求体；处理函数按内容类型解析它。这独立于表单 actions。",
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
    "question": "/api/search/[q]/+server.js 端点的 GET 返回 params.q 的结果。在同一文件夹添加 +page.svelte 后，/api/search/cats……",
    "options": [
      "渲染页面并对所有请求忽略端点",
      "端点总是覆盖页面",
      "所有版本都会以清晰的重复路由错误使构建失败",
      "存在歧义：该路由同时有叶子页面和 GET 端点——API 与页面应使用不同文件夹"
    ],
    "correctIndex": 3,
    "explanation": "一个文件夹应只暴露一种主要的 GET 行为。将页面和 API 分到不同路由可避免混淆和协商意外。",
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
    "question": "代码片段：if (!locals.user?.isAdmin) return json({ error: 'Forbidden' }, { status: 403 });。匿名调用者得到……",
    "options": [
      "403 JSON，处理逻辑在此停止",
      "重定向到 /login",
      "任何鉴权失败都是 401",
      "继续走成功路径"
    ],
    "correctIndex": 0,
    "explanation": "提前返回 403 是端点中标准的授权门控。未认证用 401，已认证但无权用 403。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "预渲染端点 GET 每次返回包含新生成 token 的数据。运行时用户看到……",
    "options": [
      "每次请求唯一的 token",
      "无 token；预渲染会剥离它",
      "构建时冻结的 token，对所有访客相同（安全隐患）",
      "由 adapter 轮换 token"
    ],
    "correctIndex": 2,
    "explanation": "预渲染会快照响应。每次请求专属的机密绝不能烘焙进静态输出。",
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
    "question": "SvelteKit 中的主要服务器 hook 是什么，它位于哪里？",
    "options": [
      "src/hooks.server.js 中的 handle，包裹每个请求",
      "+page.js 中的 load",
      "根布局中的 onMount",
      "svelte.config.js 中的 middleware 导出"
    ],
    "correctIndex": 0,
    "explanation": "handle({ event, resolve }) 每请求运行，可鉴权、设置 locals 并短路响应。sequence() 可组合多个 handle。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "如何按顺序组合多个服务器 hooks？",
    "options": [
      "导出一个数组",
      "在每个文件中手动嵌套导入",
      "用来自 @sveltejs/kit/hooks 的 sequence(hookA, hookB)",
      "resolve() 自动链式调用"
    ],
    "correctIndex": 2,
    "explanation": "sequence 包裹处理函数，使每个都调用 resolve 向内传递控制。列表中第一个是最外层。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "handle() 对 event.locals 能做什么？",
    "options": [
      "像数据库一样跨所有用户持久化数据",
      "附加每请求数据（例如 user、db），供 load、actions 和端点读取",
      "自动向客户端暴露机密",
      "完全替代 cookies"
    ],
    "correctIndex": 1,
    "explanation": "locals 是服务器上每请求的临时区。那里的敏感内容不会离开服务器，除非你从 load 中显式返回它。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "哪个 hook 为意外错误定制服务器响应？",
    "options": [
      "仅 +error.svelte",
      "load 中的 error() 调用",
      "布局中的 catch",
      "hooks.server.js / hooks.client.js 中的 handleError"
    ],
    "correctIndex": 3,
    "explanation": "handleError 接收 { error, event }，可记录、上报并塑造返回的错误对象。客户端版本覆盖浏览器端失败。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "hooks 中的 reroute 让你能做什么？",
    "options": [
      "构建时重命名文件夹",
      "在匹配前将请求的路径重写为不同路由",
      "把每个 GET 重定向为 POST",
      "更改 adapter 输出"
    ],
    "correctIndex": 1,
    "explanation": "reroute hook 将传入 URL 映射为路由 id，可在不重定向的情况下支持旧 URL。它在路由解析前运行。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "handleFetch 的用途是什么？",
    "options": [
      "拦截 load/端点中发起的 fetch 调用，以添加请求头或重写 URL",
      "构建时获取文件",
      "懒加载组件",
      "增强表单"
    ],
    "correctIndex": 0,
    "explanation": "handleFetch 包裹 SSR 期间使用的内部 fetch，例如给内部 API 调用附加鉴权头或代理请求。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "data-fetching"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "客户端 hooks 位于哪里，那里运行什么？",
    "options": [
      "+page.svelte 中的 onMount",
      "仅测试中",
      "src/hooks.client.js——例如处理 hydration/浏览器错误的 handleError",
      "SvelteKit 中不存在客户端 hooks"
    ],
    "correctIndex": 2,
    "explanation": "客户端 hooks 处理浏览器端错误上报等事宜。服务器 hooks 永不在浏览器运行。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "hooks.server.js 中的 init 函数用途是什么？",
    "options": [
      "每请求鉴权",
      "客户端 hydration 设置",
      "表单增强",
      "处理请求前的一次性服务器启动工作"
    ],
    "correctIndex": 3,
    "explanation": "init 在服务器模块初始化时运行一次，适合预热缓存或建立连接池。它不像 handle 那样每请求运行。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "handle 通常如何产生响应？",
    "options": [
      "返回 await resolve(event, options)",
      "直接写 res 对象",
      "返回 void；SvelteKit 仍会渲染",
      "通过 event.respond()"
    ],
    "correctIndex": 0,
    "explanation": "resolve(event) 运行渲染/路由并返回 Response。options 可变换数据块或设置自定义 respondWith 处理。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "为什么把会话加载放在 handle 而不是每个 load 中？",
    "options": [
      "load 无法读取 cookies",
      "打字更快",
      "handle 每请求运行一次，并为所有下游服务器代码填充 locals",
      "hooks 也在浏览器运行"
    ],
    "correctIndex": 2,
    "explanation": "单个 handle 填充 event.locals.user；load/actions/端点随后共享它，无需重复解析 cookies。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "用 export const prerender = true 预渲染页面有何效果？",
    "options": [
      "在生产环境禁用 SSR",
      "页面 HTML 在构建时生成并静态提供",
      "缓存页面 60 秒",
      "仅影响 dev 模式"
    ],
    "correctIndex": 1,
    "explanation": "预渲染路由在构建期间渲染（从入口点爬取）并存为静态文件。每位访客无需服务器渲染。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "什么能让 SvelteKit 成为完全静态站点？",
    "options": [
      "仅 ssr = false 加 adapter-node",
      "仅 prerender = true 且无 adapter",
      "处处 csr = false",
      "预渲染所有路由并使用 adapter-static"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static 只输出文件；每条路由都必须可预渲染（或由 SPA 回退处理）。服务器端点/actions 不能静态化。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "SvelteKit 如何发现构建时可预渲染的页面？",
    "options": [
      "仅包含 +page.server.js 的文件夹",
      "通过从预渲染入口点爬取链接（默认入口含 /）",
      "在 svelte.config.js 中手动列出",
      "每个动态路由都自动发现"
    ],
    "correctIndex": 1,
    "explanation": "预渲染器从入口点出发，跟随链接并快照可达路由。动态入口页面需要用 entries() 枚举参数。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "export const ssr = false 对路由有什么作用？",
    "options": [
      "跳过服务器渲染；页面仅在浏览器中渲染（SPA 风格）",
      "完全禁用 JavaScript",
      "构建时预渲染",
      "使爬虫无法看到该页面"
    ],
    "correctIndex": 0,
    "explanation": "关闭 ssr 后服务器发送外壳、客户端渲染。适用于永不需要 SEO 的鉴权后应用路由。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "export const csr = false 有何作用？",
    "options": [
      "禁用服务器渲染",
      "全局阻止客户端导航",
      "为该路由在服务器渲染 HTML，但不带客户端 hydration JavaScript",
      "强制预渲染"
    ],
    "correctIndex": 2,
    "explanation": "csr=false 发送静态 HTML 快照而无交互性。适合只读的内容页面。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "SvelteKit 语境中 hydration 是什么？",
    "options": [
      "把 HTML 写到磁盘",
      "获取 API 数据",
      "注册 service worker",
      "浏览器 JS 给服务器渲染的 HTML 附上交互性"
    ],
    "correctIndex": 3,
    "explanation": "首次绘制后，SvelteKit 对组件进行 hydration，使按钮和输入框可用，随后处理 SPA 风格导航。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "页面合法地无法预渲染的一个常见原因是什么？",
    "options": [
      "其 load 获取每请求数据（鉴权、当前时间），无法在构建时冻结",
      "它包含 <form> 元素",
      "它使用了布局",
      "它有动态 import"
    ],
    "correctIndex": 0,
    "explanation": "任何依赖请求或墙钟时间的内容都会在每次访问时产生不同输出。将这类页面改为 SSR 或将 prerender 标为 auto。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "未指定时默认 prerender 设置是什么？",
    "options": [
      "始终 true",
      "始终 false",
      "'auto'——仅当页面静态可达/合规时才预渲染",
      "取决于 adapter"
    ],
    "correctIndex": 2,
    "explanation": "设为 'auto' 时已知静态页面会预渲染，动态页面按需渲染。显式 true 会强制资格检查。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "如何为已知 slug 预渲染动态 [slug] 路由？",
    "options": [
      "在 svelte.config.js 中列出 slug",
      "导出返回 [{ slug: 'a' }, { slug: 'b' }] 的 entries()",
      "把它们加为查询字符串",
      "设置 ssr = false"
    ],
    "correctIndex": 1,
    "explanation": "路由服务器模块中的 entries() 为构建爬虫枚举参数组合。未知 slug 会根据配置 404 或按需渲染。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "在带 adapter-static fallback 的 SPA 中，未知深链由什么提供？",
    "options": [
      "每请求生成的服务器 404 页面",
      "服务器端最近的 +error.svelte",
      "无任何；深链失效",
      "fallback HTML 外壳，随后由客户端路由接管"
    ],
    "correctIndex": 3,
    "explanation": "SPA fallback 发送一个外壳文件（例如 200.html/index.html），主机对所有路径返回它。客户端路由随后解析真实路由。",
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
    "question": "哪个页面选项控制 URL 的尾随斜杠行为？",
    "options": [
      "prerender",
      "trailingSlash（'always' | 'never' | 'ignore'）",
      "csr",
      "ssr"
    ],
    "correctIndex": 1,
    "explanation": "trailingSlash 规范 /path 与 /path/ 之间的重定向。选一种规范形式以避免重复内容问题。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "ssr 和 prerender 等页面选项可以从哪里导出？",
    "options": [
      "从 +page.js/+layout.js/+page.server.js/+server.js 文件（不在 .svelte 组件中）",
      "从 +page.svelte 的 script 标签",
      "仅 svelte.config.js",
      "从 app.html 的 meta 标签"
    ],
    "correctIndex": 0,
    "explanation": "选项位于路由的 JS 模块中，以便服务器和客户端工具都能读取。从 .svelte 导出无效果。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "页面选项如何通过布局继承到页面？",
    "options": [
      "根总是覆盖子级",
      "选项从不继承",
      "离路由最近的导出胜出；布局为子级提供默认值",
      "子级以布尔或方式合并"
    ],
    "correctIndex": 2,
    "explanation": "选项沿树向下级联，最近的定义生效。页面可在禁用了 ssr 的布局下重新启用 ssr。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "trailingSlash = 'always' 对路由 /about 有何作用？",
    "options": [
      "创建 /about/ 文件夹路由",
      "仅在 dev 追加斜杠",
      "禁用 /about 路由",
      "重定向/规范化到 /about/，并带斜杠预渲染或提供"
    ],
    "correctIndex": 3,
    "explanation": "该选项规范 URL 形式。预渲染时，静态主机把带尾随斜杠的形式处理为目录索引。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "deployment"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "页面 load 读取 cookies 做个性化时，prerender 能否为 true？",
    "options": [
      "不能——预渲染 HTML 对所有人相同；个性化页面不得要求预渲染",
      "能，cookies 在构建时按用户烘焙",
      "仅用 adapter-node 时可以",
      "ssr 也为 true 时可以"
    ],
    "correctIndex": 0,
    "explanation": "依赖 cookie 的 load 无法冻结。这类路由需要 SSR（每请求服务器渲染）或客户端获取。",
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
    "question": "如果布局设置 ssr = false，但子页面设置 ssr = true，会发生什么？",
    "options": [
      "构建错误：选项冲突",
      "子级的 SSR 仍关闭",
      "子路由被服务器渲染；最近选项胜出",
      "运行时 500"
    ],
    "correctIndex": 2,
    "explanation": "页面选项按路由以最近定义解析。混合设置是合法的，并按就近原则解决。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "哪组选项为整个应用生成经典 SPA 外壳？",
    "options": [
      "prerender = true + csr = false",
      "根布局：ssr = false 并使用 adapter-static fallback",
      "trailingSlash = 'always' + entries",
      "仅在 dev 中 ssr = false"
    ],
    "correctIndex": 1,
    "explanation": "在根处禁用 SSR 并发送 fallback 外壳，使每条路由都客户端渲染。数据随后须在客户端加载或从外部 API 获取。",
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
    "question": "设置 csr = false 会移除该页面的客户端导航吗？",
    "options": [
      "不会，goto() 仍可无缝工作",
      "它破坏所有链接",
      "仅 enhance 失效",
      "链接变成整页导航，因为那里不运行 hydration JS"
    ],
    "correctIndex": 3,
    "explanation": "无 hydration 时该页面没有 SPA 路由器，锚点会进行普通文档加载。这种权衡适合纯信息页面。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "navigation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "prerender = true 与调用带机密私有 API 的服务器 load 结合有何风险？",
    "options": [
      "无风险；机密会自动剥离",
      "如果 load 向页面返回机密派生数据，构建输出可能嵌入它",
      "只要发生 fetch 构建就会失败",
      "预渲染禁止服务器 load"
    ],
    "correctIndex": 1,
    "explanation": "预渲染页面是公开静态文件。绝不要从喂给预渲染路由的 load 返回机密。",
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
    "question": "trailingSlash = 'ignore' 如何表现？",
    "options": [
      "/path 与 /path/ 都不重定向到规范形式而直接提供",
      "始终重定向到无斜杠形式",
      "带斜杠的 URL 返回 404",
      "仅与 adapter-static 一起工作"
    ],
    "correctIndex": 0,
    "explanation": "'ignore' 保留请求的 URL 原样。许多应用选择 'never' 以得到干净的规范 URL。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "SvelteKit 为何在 load 中提供自定义 fetch 而非全局 fetch？",
    "options": [
      "它为旧浏览器提供 fetch 填充",
      "它禁用缓存",
      "它在服务器解析相对 URL、转发 cookies，并适当地去重/缓存",
      "它仅为 JSON 所必需"
    ],
    "correctIndex": 2,
    "explanation": "包装过的 fetch 理解内部路由、传递请求上下文，并支持预渲染发现。load/端点内部应优先使用它。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "load 函数中串行与并行数据加载有何区别？",
    "options": [
      "load 总是为你并行化",
      "串行 await 是正确性所必需的",
      "与 cookies 一起并行 fetch 不安全",
      "逐个 await fetch 会瀑布式进行；Promise.all 或未 await 的 Promise 可并发运行它们"
    ],
    "correctIndex": 3,
    "explanation": "独立的 fetch 应同时启动：先发起 Promise、稍后 await（或流式）。相互依赖的数据仍须串行。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "数据获取何时应放在服务器 load 中，何时应放在 onMount 中？",
    "options": [
      "初始/SEO 数据用服务器 load 随 HTML 返回；onMount 仅用于浏览器专属或高度动态数据",
      "始终用 onMount 以保持 load 纯粹",
      "服务器 load 无法 fetch",
      "onMount 数据会自动缓存"
    ],
    "correctIndex": 0,
    "explanation": "在 load 中获取可得到 SSR、流式和预加载。在 onMount 中 fetch 会造成空白闪烁，并失去链接预加载的好处。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "与 invalidateAll() 相比，使特定依赖失效避免了什么？",
    "options": [
      "任何重新获取",
      "完全免于服务器往返",
      "变更后对无关 load 的不必要重新获取",
      "Cookie 处理"
    ],
    "correctIndex": 2,
    "explanation": "depends()/invalidate(key) 精确定位刷新受影响的数据。invalidateAll 会重载全部，简单但浪费。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "SvelteKit 的链接预加载如何加快感知导航速度？",
    "options": [
      "它预取整个站点",
      "悬停/点击/接近视口在点击前触发 load+fetch",
      "它把 HTML 缓存在 localStorage",
      "它禁用 hydration"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit 预加载链接路由（默认在悬停时），让点击感觉即时。用 data-sveltekit-preload 属性控制。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "同级布局/页面间重复 API 调用的常见原因是什么？",
    "options": [
      "SvelteKit 总是全局去重",
      "fetch 按 URL 自动记忆化",
      "布局 load 每会话只运行一次",
      "每层独立获取同一资源，而不是通过 parent() 或 locals 共享"
    ],
    "correctIndex": 3,
    "explanation": "应通过 parent 数据共享，或在布局中加载一次。服务器 fetch 缓存能帮同一请求内复用，但设计上仍应以共享为准。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "如果数据位于页面 load 中，客户端组件在变更后应如何重新获取？",
    "options": [
      "手动改 DOM",
      "变更成功后从 $app/navigation 调用 invalidate（或 invalidateAll）",
      "直接将 load() 作为函数调用",
      "只等下一次硬重载"
    ],
    "correctIndex": 1,
    "explanation": "失效会把 load 数据标记为过期并重新运行受影响的 load。这是惯用的变更后刷新方式。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "在共享布局 load 的两个页面间客户端导航时，load 数据会怎样？",
    "options": [
      "若其依赖/参数未变，布局 load 结果会被复用",
      "每次导航无一例外重运行每个 load",
      "布局数据被丢弃",
      "仅有页面 load 会重运行"
    ],
    "correctIndex": 0,
    "explanation": "所依赖内容未变时，SvelteKit 复用缓存的 load 结果。参数变化或失效会触发重运行。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "layouts-and-pages"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "支持时为什么要在 load 的 fetch 中传入 AbortSignal？",
    "options": [
      "它加密请求",
      "它重试失败调用",
      "离开导航会取消过时请求，释放服务器工作",
      "它强制 POST 语义"
    ],
    "correctIndex": 2,
    "explanation": "load 接收与导航生命周期绑定的 signal（现代 SvelteKit）。将其传给 fetch 可避免已被取代的导航上的浪费工作。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "哪种模式在无 HTTP 跳转时把端点数据返回给服务器 load？",
    "options": [
      "读取端点设置的 locals",
      "在服务器上通过 window.fetch 调用端点",
      "复制粘贴处理函数代码",
      "直接导入共享的服务器函数，或用内部 fetch 调用端点路由"
    ],
    "correctIndex": 3,
    "explanation": "服务器代码可直接导入 $lib/server 辅助函数。用内部 fetch 调用自己端点可行，但要多走一次路由往返。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "data-fetching",
      "api-endpoints"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "SvelteKit adapter 负责什么？",
    "options": [
      "把构建输出（.svelte-kit/output）变成可部署的服务器或静态站点",
      "编写 +page.svelte 文件",
      "获取 API 数据",
      "Lint 组件"
    ],
    "correctIndex": 0,
    "explanation": "adapter（Node、Vercel、static、Cloudflare 等）为目标平台打包构建产物。没有 adapter 时构建会警告未配置生产输出。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "哪个 adapter 生成独立的 Node.js 服务器？",
    "options": [
      "adapter-static",
      "处处使用 adapter-auto",
      "adapter-node（输出在 ./build，用 node build 运行）",
      "仅 Node 用 adapter-cloudflare"
    ],
    "correctIndex": 2,
    "explanation": "adapter-node 输出可运行的 Node 服务器，遵守 PORT/HOST 环境变量。它是容器/虚拟机部署的默认选择。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "哪个 adapter 为任意静态主机输出纯静态文件？",
    "options": [
      "adapter-node",
      "adapter-static",
      "adapter-vercel",
      "adapter-cloudflare"
    ],
    "correctIndex": 1,
    "explanation": "静态输出只是 HTML/JS/CSS 资源。每条路由都必须可预渲染，或由 SPA fallback 覆盖。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "adapter-auto 有何作用？",
    "options": [
      "自动预渲染每个页面",
      "生成 API 文档",
      "安装 npm 依赖",
      "检测部署环境（Vercel、Netlify 等），并应用匹配的 adapter"
    ],
    "correctIndex": 3,
    "explanation": "adapter-auto 在构建时检查平台环境变量。为可预测部署，应固定一个具体的 adapter。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "adapter 配置在哪里？",
    "options": [
      "package.json 的 scripts 中",
      "svelte.config.js 的 kit.adapter 下",
      "src/hooks.server.js 中",
      ".env 中"
    ],
    "correctIndex": 1,
    "explanation": "svelte.config.js 选择 adapter 及其选项（例如 static fallback/页面）。更换平台通常只需改这一个字段。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "sveltekit-config"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "adapter-static 对 actions 和服务器端点有何要求？",
    "options": [
      "纯静态构建中它们无法工作；应预渲染或把逻辑移到外部 API",
      "它们会通过 fallback 自动运行",
      "静态 adapter 可模拟 POST",
      "actions 变成客户端函数"
    ],
    "correctIndex": 0,
    "explanation": "静态文件没有运行 actions 的服务器。表单必须改 POST 到外部服务/AJAX 端点。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "form-actions"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "适配前的典型生产构建会生成哪些文件？",
    "options": [
      "仅单个 index.html",
      "可直接给 GitHub Pages 的 Dist zip",
      ".svelte-kit/output，包含服务器与客户端包",
      "node_modules 快照"
    ],
    "correctIndex": 2,
    "explanation": "中间输出包含服务器入口和客户端资源。adapter 随后为目标运行时格式化它。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "adapter-node 输出在容器中为何可能需要设置 PORT？",
    "options": [
      "PORT 启用预渲染",
      "不设置 PORT 时始终用 8080",
      "设置 PORT 时忽略 HOST",
      "让独立服务器绑定平台期望的端口（默认 3000）"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node 从环境读取 PORT/HOST/ORIGIN。平台注入这些值；本地则用合理默认值。",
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
    "question": "adapter-cloudflare/vercel/netlify 相比 adapter-node 的额外价值是什么？",
    "options": [
      "平台专属函数、边缘运行时，以及路由/文件系统约定",
      "TypeScript 必需",
      "它们自动预渲染",
      "它们替代 vite build"
    ],
    "correctIndex": 0,
    "explanation": "平台 adapter 面向 serverless/边缘运行时，各有约束（例如不能有长驻 Node 进程）。按目标选择。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "未配置 adapter 构建时会显示什么警告？",
    "options": [
      "总是构建错误",
      "自动 adapter-static 回退",
      "SvelteKit 警告无法检测生产环境/未应用 adapter",
      "Pages 部署配置"
    ],
    "correctIndex": 2,
    "explanation": "adapter-auto 未检测到平台时输出未适配。显式配置可消除 CI 中的歧义。",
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
    "question": "代码：hooks.server.js 中有 export async function handle({ event, resolve }) { event.locals.user = await getUser(event.cookies); return resolve(event); }。页面 server load 随后读取……",
    "options": [
      "document.cookie",
      "hook 设置的 event.locals.user",
      "params.user",
      "form prop"
    ],
    "correctIndex": 1,
    "explanation": "handle 在路由/load 之前运行，因此 locals 会为每个 server handler 填充。这是标准的身份验证管道。",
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
    "question": "代码片段：export const handle = sequence(requireAuth, attachTheme); 请求的流转顺序是……",
    "options": [
      "两者并行运行",
      "attachTheme 无论如何都是最外层",
      "sequence 顺序按字母排序",
      "requireAuth 先运行，并且必须调用 resolve 才能到达 attachTheme/渲染"
    ],
    "correctIndex": 3,
    "explanation": "sequence 按参数顺序从外到内组合。每个 hook 都通过 await resolve(event) 调用下一个 hook。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "代码：if (event.url.pathname.startsWith('/admin') && !locals.user) return new Response('Login', { status: 302, headers: { location: '/login' } }); 对于匿名访问 /admin，这会……",
    "options": [
      "先渲染 admin，然后将其隐藏",
      "在任何 route load/渲染之前短路返回",
      "抛出 error(302) 页面",
      "将请求排队等待"
    ],
    "correctIndex": 1,
    "explanation": "从 handle 返回 Response 会完全绕过路由。这种集中式门禁可以廉价地保护整个子树。",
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
    "question": "handleError 代码：export function handleError({ error, event }) { report(error); return { message: 'Oops', code: event.route?.id }; }load 中意外抛出的错误向用户呈现为……",
    "options": [
      "显示 message/code 而不是原始内部细节的错误页面",
      "生产环境中显示原始堆栈跟踪",
      "什么都不显示；错误被静默吞掉",
      "空白页"
    ],
    "correctIndex": 0,
    "explanation": "handleError 决定 +error.svelte 显示什么，并让内部细节在生产环境中保持私密。返回之前务必记录/上报。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "hooks.server.js 中的代码片段：export async function handleFetch({ request, fetch }) { request.headers.set('x-internal', KEY); return fetch(request); }效果是？",
    "options": [
      "自动为浏览器 fetch 添加该 header",
      "阻止所有外部 fetch",
      "内部 load fetch 会带着该 header 请求你的 API",
      "设置一个 cookie"
    ],
    "correctIndex": 2,
    "explanation": "handleFetch 拦截 SSR fetch 调用。用它为服务间通信添加身份验证 header，但切勿将密钥泄露给浏览器。",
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
    "question": "代码：export function reroute({ url }) { if (url.pathname === '/old') return '/new'; }访问 /old 时渲染的是……",
    "options": [
      "301 重定向到 /new",
      "404，因为 /old 没有对应文件夹",
      "原封不动的 /old 页面",
      "/new 路由，但地址栏中原始 URL 保持 /old 不变"
    ],
    "correctIndex": 3,
    "explanation": "reroute 在不重定向的情况下改变解析结果。地址栏保留 /old，而 /new 的页面/load 会运行。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "hooks.client.js：export function handleError({ error }) { capture(error); }浏览器中的水合错误会……",
    "options": [
      "被上报给你的 logger，随后继续默认错误 UI 流程",
      "仅静默崩溃该组件",
      "被发送到 hooks.server.js",
      "阻止以后所有导航"
    ],
    "correctIndex": 0,
    "explanation": "客户端 handleError 与服务端 hook 对应，处理浏览器故障。两者搭配可实现完整覆盖。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "代码：export async function init() { await warmCache(); }（位于 hooks.server.js 中）在……运行",
    "options": [
      "像 handle 一样每个请求都运行",
      "在浏览器加载时运行",
      "在服务器启动时运行一次，在处理第一个请求之前",
      "仅在构建预渲染期间运行"
    ],
    "correctIndex": 2,
    "explanation": "init 是一次性启动 hook。每个请求的工作应放在 handle 中。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "handle hook 执行：const res = await resolve(event); res.headers.set('x-frame-options','DENY'); return res;每个页面响应都会获得……",
    "options": [
      "仅在开发环境中禁止框架嵌入",
      "DENY header，因为 handle 包裹了所有响应",
      "header 仅出现在错误页面上",
      "什么都没有；headers 不可变"
    ],
    "correctIndex": 1,
    "explanation": "对已解析的 Response 进行后处理，可以全站添加横切 header。这是规范的安全 header hook。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "sequence 顺序错误：hookA 从不调用 resolve(event) 且返回 undefined。请求会……",
    "options": [
      "跳过 hookA 并正常渲染",
      "不带 hooks 渲染",
      "自动重试",
      "挂起/失败，因为链条永远到不了渲染阶段"
    ],
    "correctIndex": 3,
    "explanation": "每个 hook 都必须返回 resolve(event)（或它自己的 Response）。忘记这点会破坏每个请求。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "根 +layout.js：export const prerender = true;子页面 load fetch 了会话专属数据。构建行为是？",
    "options": [
      "Cookies 会为每位访客个性化静态 HTML",
      "预渲染失败或发出警告，因为该页面无法静态化——应将其改为动态，或移除个性化内容",
      "可以正常预渲染，使用占位用户",
      "adapter-static 会注入 session"
    ],
    "correctIndex": 1,
    "explanation": "预渲染的 HTML 对所有人都是同一份文件。个性化路由必须退出预渲染（prerender 设为 false/auto），改为按请求渲染。",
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
    "question": "代码：根 +layout.js 中 export const ssr = false;禁用 JS 时首次访问 / 会显示……",
    "options": [
      "基本上没有可交互内容——JS 运行前是空壳",
      "完整的服务器渲染文章",
      "最近的 +error.svelte",
      "预渲染的快照"
    ],
    "correctIndex": 0,
    "explanation": "ssr=false 会发送 JS 空壳；没有 JS 就没有内容。应将其保留给已认证的应用界面。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "某页面 csr=false 且 ssr=true（默认值），提供给爬虫时：爬虫得到……",
    "options": [
      "仅一个 JS bundle",
      "308 重定向到 SPA 模式",
      "完整渲染的 HTML（有利于 SEO），但点击会进行普通导航",
      "错误页面"
    ],
    "correctIndex": 2,
    "explanation": "服务器 HTML 是完整的，只是没有水合。非常适合只读内容/营销页面。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "page-options"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "预渲染日志显示正在爬取 /blog、/blog/a、/blog/b，然后停止。/blog/c 仅在挂载后通过客户端 JS 链接——它……",
    "options": [
      "无论如何都会被默认 entries 预渲染",
      "从 adapter 缓存中提供",
      "会自动从 sitemap 链接",
      "不会被发现：爬虫在构建时跟随已渲染的链接，而不是水合后客户端的内容"
    ],
    "correctIndex": 3,
    "explanation": "发现机制依赖预渲染 HTML 中的链接。对于仅动态已知的路由，应添加 entries() 或服务器渲染的链接。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "代码片段：/blog/[slug]/+page.server.js 且 prerender=true 时，export function entries() { return [{ slug: 'hello' }, { slug: 'world' }]; }构建会生成……",
    "options": [
      "/blog/hello 和 /blog/world 的静态页面",
      "磁盘上每个文件夹对应一页",
      "首次请求前什么都不生成",
      "entries 仅在开发环境生效"
    ],
    "correctIndex": 0,
    "explanation": "entries() 为预渲染枚举动态参数。每种组合都会成为构建生成的 HTML 文件。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "routing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "某路由导出 prerender=true，但其 load 对 entries() 中列出的 slug 'gone' 抛出 error(404)。构建……",
    "options": [
      "静默跳过 gone",
      "为它生成自定义 404 HTML",
      "在预渲染期间失败/发出警告，因为该条目无法生成",
      "仅在运行时运行错误页面"
    ],
    "correctIndex": 2,
    "explanation": "entries() 只能列出可生成的页面。将该失败视为部署前要修复的数据错误。",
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
    "question": "根布局设置 trailingSlash='always'；预渲染的 /about 生成的文件结构类似……",
    "options": [
      "about.html，在 /about 提供服务",
      "about/index.html（带 index 的目录），在 /about/ 提供服务",
      "about.json",
      "所有路由共用一个 index.html"
    ],
    "correctIndex": 1,
    "explanation": "尾随斜杠的静态输出会映射为文件夹/index 文件，静态主机可以自然解析。",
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
    "question": "代码：页面（无服务器依赖，从首页链接）导出 export const prerender = 'auto';默认结果是？",
    "options": [
      "永不预渲染",
      "仅在生产环境 adapter-node 中预渲染",
      "总是需要 entries()",
      "在构建爬取过程中被预渲染"
    ],
    "correctIndex": 3,
    "explanation": "'auto' 会预渲染静态已知页面，并将动态页面留给 SSR。显式 true 更严格，不符合条件就会失败。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "SPA 配置：根 ssr=false，adapter-static fallback='200.html'。在静态主机上深链 /settings/42 会提供……",
    "options": [
      "404.html 错误页面",
      "先提供 200.html 空壳，然后客户端路由器渲染 settings/42",
      "服务器渲染的 settings HTML",
      "空响应"
    ],
    "correctIndex": 1,
    "explanation": "回退托管是 SPA 约定：主机对未知路径提供空壳。其余由客户端路由解析。",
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
    "question": "某页面被预渲染；之后其 load 用 new Date() 添加基于日期的问候语。重新构建会改变输出，因为……",
    "options": [
      "预渲染会烘焙构建时的 Date——问候语会一直过期，直到下次构建",
      "Date 无论如何都会按访客刷新",
      "预渲染器会拒绝使用 Date",
      "adapter-node 会在运行时重写它"
    ],
    "correctIndex": 0,
    "explanation": "任何随时间变化的内容都会在构建时冻结。不要在预渲染 load 中使用时钟/token，或接受过期。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "布局导出 ssr=false；子 +page.js 导出 ssr=true。访问子页得到……",
    "options": [
      "因冲突报错",
      "仅客户端空壳",
      "带水合的服务器渲染 HTML（最近的选项获胜）",
      "预渲染文件"
    ],
    "correctIndex": 2,
    "explanation": "选项按与路由的距离解析。页面自身的导出会覆盖布局默认值。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "检查代码片段：路由有 export const trailingSlash = 'never';用户访问 /docs/。结果？",
    "options": [
      "404",
      "两个 URL 提供不同的页面",
      "规范标签中保留尾随斜杠",
      "重定向/规范化到 /docs（规范的无斜杠 URL）"
    ],
    "correctIndex": 3,
    "explanation": "'never' 会通过重定向强制使用无斜杠 URL。规范链接也应与之匹配。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "选项从 +page.svelte script 而不是 +page.js 导出：export const prerender = true;效果是？",
    "options": [
      "被忽略——该选项不起作用，不会强制预渲染页面",
      "仍然有效；Svelte 会读取任意导出",
      "仅在开发环境发出构建警告",
      "预渲染，但不运行 load"
    ],
    "correctIndex": 0,
    "explanation": "页面选项必须位于 JS 模块中，而不是组件中。这是一个静默无效的 bug，代码审查时要留意。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "根部：prerender=true。一个 admin 页面需要按用户数据：它导出 prerender=false。结果是？",
    "options": [
      "整个站点变为动态",
      "构建因例外失败",
      "Admin 页面通过 SSR 按需渲染；其他页面保持静态",
      "Admin 无论如何继承 true"
    ],
    "correctIndex": 2,
    "explanation": "最近选项获胜，允许静态营销区域与动态应用区域在同一次构建中共存。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "布局上 csr=false，但子页面组件有 onMount fetch。该子组件……",
    "options": [
      "onMount 在服务器端运行",
      "没有水合 JS 时 onMount 永不运行——数据必须改从 load 获取",
      "onMount 会覆盖 csr=false",
      "fetch 会自动移到 load"
    ],
    "correctIndex": 1,
    "explanation": "没有客户端 JS 就没有生命周期浏览器副作用。在 load 中获取数据并在服务器端渲染。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "data-fetching"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "代码：页面上同时有 export const ssr = false; export const prerender = true;一起使用是什么意思？",
    "options": [
      "标志互相矛盾；构建会中断",
      "完全静态的可交互页面",
      "每次都由服务器渲染",
      "构建时生成预渲染空壳 HTML；JS 加载后在客户端渲染内容"
    ],
    "correctIndex": 3,
    "explanation": "这种组合是 SPA 页面模式：静态空壳交付加客户端渲染。适合应用路由，不适合 SEO 内容。",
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
    "question": "trailingSlash='ignore' 且 adapter-static 无 fallback：/about 和 /about/ 都……",
    "options": [
      "两者总是以相同方式工作",
      "根据主机文件解析方式不一致地提供服务——应改为显式的规范策略",
      "主机会在所有地方自动规范化",
      "SvelteKit 会重定向其中一种形式"
    ],
    "correctIndex": 1,
    "explanation": "'ignore' 将规范化推给主机。显式 'always'/'never' 在不同主机上行为确定。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "deployment"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "+server.js endpoint 导出 prerender=true 并读取 request.headers 获取语言变体。构建/运行时行为是？",
    "options": [
      "预渲染会忽略按请求变化的 headers；所有人得到同一份冻结响应",
      "基于 header 的变体会分别预渲染",
      "读取 headers 会导致构建失败",
      "运行时仍按 header 变化"
    ],
    "correctIndex": 0,
    "explanation": "静态 endpoint 不能按请求变化。将依赖 header 的逻辑移到 SSR endpoint。",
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
    "question": "选项继承测试：根布局 prerender='auto'，区段布局 prerender=false，页面未声明。页面行为是？",
    "options": [
      "通过根布局 auto 预渲染",
      "构建错误",
      "按需渲染（区段布局的 false 最近）",
      "继承页面级默认 true"
    ],
    "correctIndex": 2,
    "explanation": "最近祖先的导出获胜。未声明则顺延到最近声明该选项的布局。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "代码片段：+layout.js 中 export const trailingSlash = 'always';标记中 href='/about' 的预渲染链接会被……",
    "options": [
      "保持无斜杠并以不同 canonical 返回 200",
      "破坏预渲染爬取",
      "在地址栏变成 /about/index.html",
      "解析时被规范化/重定向到 /about/"
    ],
    "correctIndex": 3,
    "explanation": "选项会级联：布局设置适用于子级。内部链接应与规范形式保持一致。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "代码：export async function load({ fetch }) { const [a, b] = await Promise.all([fetch('/api/a'), fetch('/api/b')]); }调用运行方式是……",
    "options": [
      "并发——两者在任一完成前都已开始",
      "顺序执行 a 然后 b",
      "仅 a；b 被去重",
      "仅在浏览器中运行"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all 会立即启动两个 fetch。顺序 await 会使总延迟成瀑布串行。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "代码片段 bug：const user = await fetch('/api/me').then(r=>r.json()); const posts = await fetch('/api/posts');两者独立却缓慢，因为……",
    "options": [
      "fetch 是同步的",
      "SvelteKit 强制瀑布请求",
      "await 使其串行化：posts 要等 me 解析后才开始",
      "Cookies 阻止并行"
    ],
    "correctIndex": 2,
    "explanation": "先启动独立的 promise，再 await。顺序 await 只保留给真正的依赖关系。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Load 返回 { promised: fetch('/api/slow').then(r=>r.json()) } 不 await；页面立即显示空壳，随后数据解析后显示。这是……",
    "options": [
      "损坏的 load",
      "来自 load 的流式数据",
      "预渲染",
      "仅客户端 fetch"
    ],
    "correctIndex": 1,
    "explanation": "通过返回 promise 挂起，让 SvelteKit 流式输出页面其余部分。为消费方包裹合适的 pending UI。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "POST action 成功后调用 goto('/items') 而不 invalidate。items load……",
    "options": [
      "goto 时总是重新 fetch 新鲜数据",
      "因为 POST 改变了 load 而失败",
      "自动使用 action 结果",
      "若其依赖未失效，可能显示缓存的旧数据"
    ],
    "correctIndex": 3,
    "explanation": "仅导航不会失效缓存。Action 通常通过重定向+load 循环或显式 invalidate 调用触发重跑。",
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
    "question": "组件：onMount(async () => { data = await (await fetch('/api/x')).json(); });外加 +page.js load 返回相同数据。结果是？",
    "options": [
      "load 数据被忽略，onMount 获胜",
      "重复 fetch 且 UI 空白闪烁——应使用 load 并读取 data prop",
      "SvelteKit 会自动去重 onMount",
      "报错：不能在两处 fetch"
    ],
    "correctIndex": 1,
    "explanation": "在 load 中加载可让数据随首次绘制到达，并支持预加载。此处 onMount 再 fetch 是多余开销。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "服务器 load 中的代码：await fetch('https://internal-api/private', { headers: { authorization: `Bearer ${KEY}` } });KEY 来自……",
    "options": [
      "$env/dynamic/private 或 static/private——绝不能是 PUBLIC_ 变量",
      "带 PUBLIC_ 前缀的环境变量",
      "document.cookie",
      "硬编码在 +page.js 中"
    ],
    "correctIndex": 0,
    "explanation": "密钥必须来自私有服务器环境。PUBLIC_ 变量按设计会内联到客户端 bundle 中。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "data-fetching",
      "environment-variables"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "悬停预加载为 /reports 触发 load；用户改为点击另一个链接。预加载的工作……",
    "options": [
      "强制导航到 /reports",
      "在历史记录中污染 /reports",
      "被丢弃；不会导航到 /reports",
      "运行页面 action"
    ],
    "correctIndex": 2,
    "explanation": "预加载是推测性地预热缓存。点击其他地方就导航到那里；预热的数据若新鲜日后仍可复用。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "代码片段：depends('cart'); export async function load(...) {...}随后组件中调用 invalidate('cart')。Cart load……",
    "options": [
      "重新加载整个文档",
      "清除 cookies",
      "仅在下次硬刷新时运行",
      "重跑并用新总额刷新 UI"
    ],
    "correctIndex": 3,
    "explanation": "定向失效是变更后的刷新机制。UI 默认原地更新。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "两个布局在同一请求中各自在 load 里 fetch /api/me。改进方法是？",
    "options": [
      "在根布局服务器 load 中 fetch 一次；子级用 parent() 或合并后的数据",
      "禁用其中一个布局",
      "在 localStorage 中缓存",
      "将 fetch 移到 onMount"
    ],
    "correctIndex": 0,
    "explanation": "在根部单点管理 session/user，然后继承。这样也保证整棵树一致。",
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
    "question": "通用 load 中 fetch '/api/secret'（需要 cookie 的服务器 endpoint）。客户端导航时发送……",
    "options": [
      "通用 load 从不发送 cookies",
      "仅发送 document.cookie JS 设置的 cookies",
      "通过 load fetch wrapper 的 credentials 处理，自动发送同源 cookies",
      "locals 中的 Authorization header"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit 的 fetch 在两种环境中都会为同源请求转发 cookies。在服务器上使用传入请求的 cookies。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "svelte.config.js：kit: { adapter: adapterNode() }。npm run build 后 node build 输出……",
    "options": [
      "仅静态 HTML",
      "./build 中监听 PORT 的独立 Node 服务器",
      "Vercel serverless 函数",
      "部署前什么都没有"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node 打包服务器 bundle 加可运行入口。任何运行 Node 的地方都能运行它。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "CI 设置 PORT=8080；node build 启动。服务器绑定……",
    "options": [
      "无论如何都是 3000",
      "回退端口 8081",
      "随机临时端口",
      "8080（来自 PORT 环境变量），HOST 按 adapter-node 默认"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node 在运行时遵循 PORT/HOST 环境变量。平台会注入 PORT；容器应映射它。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "配置使用无 fallback 的 adapter-static，但某路由有 POST action。构建……",
    "options": [
      "将 action 作为静态 JS 部署",
      "失败/警告：该路由无法静态生成，需要 prerender/fallback/外部处理",
      "自动将 action 转为客户端 fetch",
      "静默忽略该 action"
    ],
    "correctIndex": 1,
    "explanation": "静态托管没有运行 action 的服务器。将表单设计为访问外部 API，或选择服务器 adapter。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "form-actions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "adapter-auto 在 GitHub Actions（纯 node）中未选中任何平台。可复现部署的修复是？",
    "options": [
      "在 svelte.config.js 中显式配置 adapter-node（或目标平台 adapter）",
      "全局设置 prerender=true",
      "添加两次 adapter-auto",
      "更换开发服务器端口"
    ],
    "correctIndex": 0,
    "explanation": "自动检测需要平台信号。固定 adapter 可消除依赖环境的行为。",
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
    "question": "代码片段：adapter-static 的 adapter: adapter({ pages: 'build', assets: 'build', fallback: '200.html' })。fallback……",
    "options": [
      "是 404 错误页面",
      "将所有内容重定向到 /",
      "为未匹配路由提供服务，让 SPA 路由器在客户端解析",
      "仅在开发环境使用"
    ],
    "correctIndex": 2,
    "explanation": "fallback 文件是静态主机 SPA 约定。没有它，深链刷新会 404。",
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
    "question": "Vercel adapter 本地构建成功，但本地用 node build 预览路径失败。原因是？",
    "options": [
      "Vercel adapter 只需要 PORT=3000",
      "缺少静态 fallback",
      "TypeScript 配置错误",
      "平台 adapter 生成平台 bundle，而不是通用 node build/ 入口——应通过平台工具预览，或本地用 adapter-node"
    ],
    "correctIndex": 3,
    "explanation": "让 adapter 与运行方式匹配。adapter-node 是可移植的本地生产选项。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "svelte.config.js 完全缺少 kit.adapter。npm run build 输出对生产部署有用吗？",
    "options": [
      "没有可移植的服务器/静态输出——SvelteKit 会警告未应用任何 adapter",
      "默认 adapter-static",
      "默认 adapter-node",
      "GitHub Pages 可用的 dist"
    ],
    "correctIndex": 0,
    "explanation": "务必显式配置 adapter。该警告正是为了捕获这种情况。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "adapters",
      "sveltekit-config"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Token 成本关切：部署到 Pages 的 adapter-cloudflare 应用需要何种运行时模型改变？",
    "options": [
      "只需重命名 build 文件夹",
      "全局启用 prerender",
      "代码必须运行在 Workers 中（fetch 风格 handler、通过 event.platform 的平台绑定），而不是长驻 Node API",
      "Node fs 访问会被完全模拟"
    ],
    "correctIndex": 2,
    "explanation": "边缘/worker adapter 会限制可用 API。使用平台绑定（KV、D1）代替仅 Node 可用的模块。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "从 adapter-node 切换到 adapter-static 后，使用 SQL 驱动的 /api/db endpoint……",
    "options": [
      "被打包为静态 JSON",
      "运行时不再工作——没有服务器执行它；应将数据移到外部 API 后面",
      "自动通过 WASM 在浏览器运行",
      "仍通过 fallback 工作"
    ],
    "correctIndex": 1,
    "explanation": "静态输出仅包含文件。服务器 endpoint 必须托管在他处，并通过网络调用。",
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
    "question": "构建日志：显示 'No adapter specified' 但 preview 可用。生产风险是……",
    "options": [
      "无风险；preview 等于生产",
      "仅冷启动较慢",
      "缺少 sourcemaps",
      "Preview 掩盖了生产需求；没有 adapter 就没有可部署的服务器/静态集"
    ],
    "correctIndex": 3,
    "explanation": "vite preview 以与真实 adapter 不同的方式提供中间产物。务必用实际 adapter 输出验证。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "哪个 env 模块用于构建时的服务器密钥？",
    "options": [
      "$env/dynamic/public",
      "$env/static/private",
      "$env/static/public",
      "客户端代码中的 process.env"
    ],
    "correctIndex": 1,
    "explanation": "静态私有值在构建时内联，只能在服务器代码中导入。动态私有值改为在运行时读取 process.env。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "SvelteKit 中什么前缀让环境变量可用于浏览器代码？",
    "options": [
      "PRIVATE_",
      "所有 SvelteKit 环境变量都用 VITE_",
      "NEXT_PUBLIC_",
      "默认为 PUBLIC_（可通过 env.publicPrefix 配置）"
    ],
    "correctIndex": 3,
    "explanation": "公共前缀变量会暴露给客户端 bundle。其余一切都仅限服务器——这是刻意的安全划分。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "$env/dynamic/private 的值与静态值有何不同？",
    "options": [
      "像静态值一样在构建时内联",
      "运行时从 process.env 读取，因此一次构建可服务多个环境",
      "名称仅小写",
      "客户端可访问"
    ],
    "correctIndex": 1,
    "explanation": "动态私有值无需重新构建即可反映实际部署环境。静态值在构建时烘焙进去。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "SvelteKit 按典型优先级加载哪些 .env 文件？",
    "options": [
      ".env.production/.env.development 加上 .env.local 和 .env（local 覆盖优先）",
      "仅提交到 git 的 .env",
      "仅操作系统环境，从不读文件",
      "package.json 字段"
    ],
    "correctIndex": 0,
    "explanation": "模式专属和 .local 文件会叠加在基础 .env 之上。提交示例模板，gitignore 真实密钥。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "为什么 API 密钥绝不能使用 PUBLIC_ 前缀？",
    "options": [
      "它们更慢",
      "它们每小时过期",
      "PUBLIC_ 变量会嵌入客户端 JS，每位访客都可读取",
      "浏览器会剥离它们"
    ],
    "correctIndex": 2,
    "explanation": "发送到浏览器的任何内容都是公开信息。将密钥放在私有环境中，通过服务器代码代理。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "cookies-and-session"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "$env/dynamic/public 类型模块环境模块提供了哪些内置值？",
    "options": [
      "所有 process.env 键",
      "完整 DOM",
      "服务器密钥",
      "通过 $app/environment 提供 dev、building、prerendering、version 风格的布尔标志"
    ],
    "correctIndex": 3,
    "explanation": "$app/environment 提供 dev/building/prerendering 布尔值。它与环境变量模块相互独立。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "何时 $env/dynamic/public 比静态 public 更适用？",
    "options": [
      "值必须按部署变化，而无需重新构建客户端 bundle 时",
      "用于密钥时",
      "仅用于构建时常量时",
      "它是唯一的公共选项时"
    ],
    "correctIndex": 0,
    "explanation": "动态 public 值在服务器运行时读取并适当发送/标记，使一次构建可按环境部署。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "仅服务器模块应如何跨环境获取内部 API 调用的基础 URL？",
    "options": [
      "硬编码 http://localhost:3000",
      "服务器端使用 [window.location]",
      "从 $env/dynamic/private（运行时）或平台环境获取，而不是硬编码 localhost",
      "PUBLIC_ 回退技巧"
    ],
    "correctIndex": 2,
    "explanation": "运行时环境无需改代码即可适配开发/预发布/生产。部署目标一变，硬编码源就会失效。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "用未找到结果中止 load/action 的惯用方法是？",
    "options": [
      "return fail(404)",
      "从 @sveltejs/kit 抛出 error(404, 'message')（或新风格中 return error(...)）",
      "console.error 并 return null",
      "redirect(404)"
    ],
    "correctIndex": 1,
    "explanation": "error() 会抛出/返回框架错误，以该状态渲染 +error.svelte。fail() 用于表单验证，而非页面错误。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "页面 load 抛出意外异常时渲染哪个组件？",
    "options": [
      "仅布局加空白内容",
      "svelte.config.js 错误页面",
      "生产环境的原始堆栈跟踪页面",
      "最近的 +error.svelte 边界，回退到根错误页面"
    ],
    "correctIndex": 3,
    "explanation": "错误边界跟随路由树。根 +error.svelte 捕获所有没有更近边界的情况。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "+error.svelte 接收哪些 props？",
    "options": [
      "params 和 form",
      "status 和 error（所抛错误的消息）",
      "data 和 children",
      "仅 status"
    ],
    "correctIndex": 1,
    "explanation": "错误组件读取 status/error 来显示合适的 UI（例如友好的 404 与 500 文案）。完整 data 不会传入那里。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Action 中 fail() 与 error() 的区别是？",
    "options": [
      "fail 向表单返回验证数据；error 中止到错误页面",
      "它们是同义词",
      "fail 抛出，error 返回",
      "error 仅客户端可用"
    ],
    "correctIndex": 0,
    "explanation": "fail(400, data) 是输入无效的预期路径。error(500) 表示确实出了问题。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "error() 可以使用哪些状态码？",
    "options": [
      "200-299",
      "包括 302 在内的任意整数",
      "400-599（HTTP 错误范围）",
      "仅 404 和 500"
    ],
    "correctIndex": 2,
    "explanation": "error() 断言错误状态；重定向应使用 redirect()。无效状态会抛出框架错误。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "默认情况下，意外服务器错误在生产环境向访客显示什么？",
    "options": [
      "完整堆栈跟踪",
      "error 对象 JSON",
      "消息中的数据库凭据",
      "通用 500 消息——内部细节被隐藏"
    ],
    "correctIndex": 3,
    "explanation": "生产环境隐藏内部细节。通过 handleError 在服务器端记录；向用户显示安全消息。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "客户端导航错误（例如 chunk 加载失败）如何呈现？",
    "options": [
      "通过最近的 +error.svelte / 客户端 handleError",
      "总是浏览器 alert",
      "被吞掉",
      "仅在硬刷新时"
    ],
    "correctIndex": 0,
    "explanation": "路由器故障同样渲染错误边界。hooks.client.js 中的 handleError 是上报 hook。",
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
    "question": "即使大多数区段都有自己的 +error.svelte，为什么还要保留根 +error.svelte？",
    "options": [
      "法律要求",
      "它替代 handleError",
      "作为没有更近 +error.svelte 的路由/错误的兜底边界",
      "它以相同方式处理 API JSON 错误"
    ],
    "correctIndex": 2,
    "explanation": "根边界是最后防线。区段边界定制常见情况（admin 403、docs 404）。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "SvelteKit 表单的渐进增强是什么？",
    "options": [
      "表单提交需要 JavaScript",
      "表单可用纯 HTML POST 工作，JS 再增强它以避免整页重载",
      "enhance 是强制的",
      "没有 JS 就没有表单"
    ],
    "correctIndex": 1,
    "explanation": "基线是普通的 <form method=POST>。use:enhance 随后拦截，实现 SPA 式更新又不破坏无 JS 用户。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "来自 $app/forms 的 use:enhance 默认做什么？",
    "options": [
      "禁用表单 action",
      "仅动画按钮",
      "将 POST 转为 GET",
      "拦截提交，通过 fetch POST，然后将 action 结果/更新应用到页面"
    ],
    "correctIndex": 3,
    "explanation": "enhance 的默认回调调用 applyAction，更新 form prop、page data 和重定向，如服务器所定——只是不重载。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "如何自定义 enhance 在提交/结果时的行为？",
    "options": [
      "仅覆盖表单 onsubmit 属性",
      "向 use:enhance 传一个接收生命周期辅助函数的回调",
      "编辑 +page.server.js",
      "添加 service worker"
    ],
    "correctIndex": 1,
    "explanation": "enhance(({ formData, submitter, action }) => async ({ result, update }) => {...}) 同时挂钩两个阶段。update() 应用服务器结果。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "enhance 回调中的 submitter 是什么？",
    "options": [
      "触发提交的按钮/输入，含其 name/value",
      "服务器 action 对象",
      "FormData 本身",
      "页面 load 结果"
    ],
    "correctIndex": 0,
    "explanation": "多个提交按钮可选择不同 action；submitter 标明是哪一个。有命名时其值会包含在 FormData 中。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "为什么 enhance 默认的 applyAction 被认为是可依赖且安全的？",
    "options": [
      "它忽略重定向",
      "它仅在成功时更新",
      "它镜像了完整 POST 导航的行为（重定向、表单数据、错误、失效）",
      "它需要手动重载"
    ],
    "correctIndex": 2,
    "explanation": "applyAction 像服务器意图那样处理重定向和失败。自定义回调除非真正要偏离，否则应调用 update()。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "禁用 JS 时带 use:enhance 的表单会怎样？",
    "options": [
      "无 JS 时报错",
      "通过 GET 提交",
      "action 被跳过",
      "回退到标准 POST 和服务器渲染响应（增强是叠加的）"
    ],
    "correctIndex": 3,
    "explanation": "没有 JS 时 use: 指令无效，留下有效的 HTML 表单。服务器 action 必须在这个基线上工作。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "哪种模式保证 enhance 代码抛错时表单仍可用？",
    "options": [
      "保留底层 <form method='POST' action='?/x'> 有效；enhance 只是叠加在上层",
      "用 {#if js} 包裹表单",
      "依赖 fetch 回退定时器",
      "禁用按钮"
    ],
    "correctIndex": 0,
    "explanation": "增强失败应降级为原生提交。切勿让交互成为提交的唯一路径。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "$app/forms 的 deserialize() 在自定义 enhance handler 中有什么帮助？",
    "options": [
      "序列化 FormData",
      "加密字段",
      "实现手动 fetch 提交时解析 action 结果流",
      "验证输入"
    ],
    "correctIndex": 2,
    "explanation": "自定义 enhance/fetch 流程使用 deserialize 将流式结果转为 applyAction 会使用的同一对象。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "可以在 SvelteKit 的哪些地方调用 cookies.set？",
    "options": [
      "浏览器中的通用 +page.js",
      "服务器 load、action、endpoint 和 hooks（通过 event cookies API）",
      "+page.svelte 组件内部",
      "任何 localStorage 可用的地方"
    ],
    "correctIndex": 1,
    "explanation": "Cookies 是 HTTP header 事项，因此只有服务器代码能设置它们。客户端 JS 在必要时用 document.cookie 设置自己的非 Api cookies。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "在 handle 中识别用户后，event.locals 常用作存储什么？",
    "options": [
      "表单的 CSRF token",
      "客户端分析 ID",
      "预渲染的 HTML",
      "供下游服务器代码使用的已认证用户/session 对象"
    ],
    "correctIndex": 3,
    "explanation": "handle 中填充的 locals.user 可被 load/action/endpoint 读取。除非你返回它，否则它不会到达浏览器。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "hooks"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "为什么 session cookie 要设置 httpOnly？",
    "options": [
      "cookie 传输更快",
      "让客户端脚本无法读取，减少 XSS token 窃取",
      "secure 标志所必需",
      "否则 cookies 会过期"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly 让 session id 不出现在 document.cookie 中。JS 仍可工作，只是不能直接外泄凭据。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "cookies.delete 需要什么才能真正删除先前设置的 cookie？",
    "options": [
      "与设置时相同的 name 和 path",
      "仅 name",
      "任意 path 下设过去的过期时间",
      "清除 locals"
    ],
    "correctIndex": 0,
    "explanation": "Cookie 身份是 name+path（domain）。path 不匹配会让旧 cookie 存活——这是经典的登出 bug。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "SvelteKit cookies 的典型登录流程是？",
    "options": [
      "把密码存在 cookie 中",
      "客户端设置 locals.user",
      "Action 验证凭据，设置 httpOnly session cookie（通常是签名/不透明 id），重定向",
      "先重定向，在下一页设置 cookie"
    ],
    "correctIndex": 2,
    "explanation": "服务器 action/handler 签发凭据 cookie；后续请求据此识别。密码在服务器端哈希/验证。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "服务器 load 如何从请求中识别当前用户？",
    "options": [
      "盲目信任 params.userId",
      "load 中用 document.cookie",
      "通过 form prop",
      "通过 cookies.get('session') 再查 session，或通过 handle 的 locals.user"
    ],
    "correctIndex": 3,
    "explanation": "信任来自服务器签发并在服务器端解析的 cookie。URL 参数由用户控制，单独使用绝不足够。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "cookies-and-session",
      "load-functions"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "生产 session 哪些 cookie 标志很重要？",
    "options": [
      "httpOnly、secure（HTTPS）、sameSite（按需 lax/strict）、path=/",
      "仅 maxAge",
      "优先级 cookies",
      "总是 Partitioned"
    ],
    "correctIndex": 0,
    "explanation": "这些标志加固 session cookie 防窃取和 CSRF 向量。sameSite 应按跨站需求调优。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "session 数据本身（roles、expiry）与 cookie 相比应如何存储？",
    "options": [
      "所有声明都放在明文 cookie 中",
      "总是 localStorage",
      "服务器端（DB/session store）；cookie 只含不透明 id",
      "URL 查询字符串中"
    ],
    "correctIndex": 2,
    "explanation": "不透明的服务器端 session 允许撤销并让声明保持私密。JWT 是自包含替代方案——若使用仍应放在 httpOnly cookie 中。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "产生 SvelteKit 应用生产构建的命令是？",
    "options": [
      "npm run dev --prod",
      "npm run build",
      "npx svelte-kit build --release",
      "仅 npm start"
    ],
    "correctIndex": 1,
    "explanation": "build 运行 Vite + 已配置的 adapter。preview 在本地提供该输出供验证。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "npm run preview 做什么？",
    "options": [
      "启动开发 HMR 服务器",
      "运行测试",
      "部署到 Pages",
      "在本地提供生产构建以验证 adapter 输出"
    ],
    "correctIndex": 3,
    "explanation": "preview 是本地最接近生产的替身。它不能代替演练真实 adapter 输出。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "子路径部署（如 /my-app/）的基础路径如何配置？",
    "options": [
      "<base> 标签就足够",
      "svelte.config.js 中的 kit.paths.base",
      "Vite server.port",
      "Adapter pages 选项"
    ],
    "correctIndex": 1,
    "explanation": "paths.base 前缀化生成的资源/链接 URL。内部链接应使用感知 base 的辅助函数/resolve（在需要时）。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "adapter-node 在代理后有什么 ORIGIN 注意事项？",
    "options": [
      "设置 ORIGIN（或信任代理 headers），让表单 action 的 CSRF 源检查通过",
      "ORIGIN 仅用于预渲染",
      "代理 headers 会被安全地自动信任",
      "禁用 csrf.checkOrigin 来忽略"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit 会针对表单 POST 校验请求源与 Host。在 TLS 终止代理后正确设置 ORIGIN 可避免误报 403。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "adapter-node 的健康检查友好部署实践是什么？",
    "options": [
      "硬编码端口 3000",
      "依赖 preview 命令",
      "从环境绑定 HOST/PORT，并通过 +server.js 暴露简单的 /health 之类的 endpoint",
      "禁用日志"
    ],
    "correctIndex": 2,
    "explanation": "平台会探测已知端口/路径。环境驱动绑定加一个平凡的 endpoint 可让发布保持稳妥。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "api-endpoints"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "为什么 SvelteKit 部署要固定 Node 版本（engines/.nvmrc）？",
    "options": [
      "它会改变预渲染输出",
      "仅 GitHub Pages 要求",
      "它设置 PORT",
      "跨机器和 CI 的可复现构建以及 adapter/runtime 兼容性"
    ],
    "correctIndex": 3,
    "explanation": "工具链漂移会导致神秘的构建失败。固定版本可让本地、CI 和部署环境一致。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "CI 在部署 SvelteKit 应用前应运行什么？",
    "options": [
      "安装（npm ci）、测试/检查，然后用固定 adapter 运行 npm run build",
      "npm install 回退",
      "仅 vite build",
      "开发服务器冒烟测试"
    ],
    "correctIndex": 0,
    "explanation": "对 lockfile 漂移大声失败，并验证类型/测试，可在部署前捕获故障。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "GitHub Pages 项目站点的正确 svelte.config.js 姿态是什么？",
    "options": [
      "adapter-node build 文件夹",
      "默认 adapter-auto 输出",
      "base 匹配仓库子路径或 './'，配 adapter-static 和预渲染路由",
      "在 Pages 上使用服务器 actions"
    ],
    "correctIndex": 2,
    "explanation": "Pages 在 /<repo>/ 下提供静态文件。静态 adapter + 相对 base（或显式 base）是恰当组合。",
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
    "question": "SvelteKit load/action 逻辑常用的单元测试运行器是哪个？",
    "options": [
      "仅 Jest（强制）",
      "Vitest",
      "Playwright 组件模式",
      "禁止 Node --test"
    ],
    "correctIndex": 1,
    "explanation": "Vitest 与 Vite 集成并处理 TS/Svelte 转换。Playwright 覆盖浏览器 e2e；load 函数用伪造 event 调用做单元测试。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Playwright 在 SvelteKit 项目中测什么？",
    "options": [
      "纯 load 函数单元",
      "仅构建时预渲染快照",
      "类型检查",
      "针对开发/preview 服务器的真实浏览器端到端流程（导航、表单、身份验证）"
    ],
    "correctIndex": 3,
    "explanation": "E2E 在浏览器中证明用户旅程。逻辑放在单元测试；Playwright 只用于关键路径。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "如何对 +page.server.js 的 load 函数做单元测试？",
    "options": [
      "仅在 jsdom 中渲染页面",
      "导入它并用编造的 event 调用（{ params, fetch: stub, cookies, url }）",
      "点穿 UI",
      "全局 mock 数据库驱动"
    ],
    "correctIndex": 1,
    "explanation": "Load 是 event 的纯函数。用 stub 的 fetch/event 隔离逻辑，无需浏览器。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Svelte 组件常用如何交互测试？",
    "options": [
      "Vitest + DOM 环境（jsdom/happy-dom）加 Svelte Testing Library",
      "仅 Playwright",
      "构建输出快照",
      "手动在开发环境点击"
    ],
    "correctIndex": 0,
    "explanation": "组件测试渲染到 jsdom 并触发事件/断言 DOM。仅浏览器行为仍属于 Playwright。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "svelte-check（npm run check）用于什么？",
    "options": [
      "仅 lint",
      "运行 e2e",
      "类型检查 Svelte 组件和项目中的 TS（包括 $types）",
      "预渲染验证"
    ],
    "correctIndex": 2,
    "explanation": "svelte-check 诊断普通 tsc 遗漏的 .svelte 文件类型错误。在 CI 中与单元测试一起运行。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "什么生成每路由的 $types，何时应重新生成？",
    "options": [
      "在 +page.svelte 中手动生成",
      "Adapter 在部署时生成",
      "仅生产环境",
      "svelte-kit sync（在 dev/build/check 自动运行，或路由变更后手动运行）"
    ],
    "correctIndex": 3,
    "explanation": "路由/load 变更需要新的生成类型。运行 sync 可避免陈旧 PageData 导入神秘失败。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "路由生成的 SvelteKit 类型位于何处，如何导入？",
    "options": [
      "路由旁的 ./$types（例如 import type { PageData } from './$types'）",
      "仅全局 $lib/types",
      "@sveltejs/kit/types",
      "svelte.config.js"
    ],
    "correctIndex": 0,
    "explanation": "每个路由文件夹都有 $types，包含 PageData、PageServerLoad、ActionData 等，与其 load/action 返回形状匹配。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "load 函数的返回类型如何自动反映到页面 props？",
    "options": [
      "每页需要手动 interface",
      "仅 JSDoc",
      "PageData 从 +page.server.js/+page.js 导出的 load 返回值推断",
      "没有类型"
    ],
    "correctIndex": 2,
    "explanation": "生成的类型从 load 流向组件，data props 保持同步。用 PageServerLoad 标注 load 以检查另一方向。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "服务器 load 导出上使用 satisfies PageServerLoad 提供什么？",
    "options": [
      "运行时验证",
      "上下文类型检查 params/event，又不把返回推断拓宽掉",
      "转成 JS",
      "强制预渲染"
    ],
    "correctIndex": 1,
    "explanation": "satisfies 检查标注，同时为 PageData 保留精确的推断返回类型。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "哪种生成类型在 TS 中描述 endpoint handler 的 event？",
    "options": [
      "仅 Response",
      "PageData",
      "FormData",
      "来自 @sveltejs/kit 的 RequestEvent（通过 $types 按路由专用化）"
    ],
    "correctIndex": 3,
    "explanation": "RequestEvent<params> 为 +server.js handler 类型化 params/request/cookies/platform。路由 $types 细化参数名。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "代码：+page.svelte 中 import { API_KEY } from '$env/static/private';结果是？",
    "options": [
      "可用，key 对 DOM 隐藏",
      "构建错误——static private 只能由服务器代码导入",
      "key 可用但被混淆",
      "仅生产环境失败"
    ],
    "correctIndex": 1,
    "explanation": "私有环境模块按构造仅限服务器。客户端导入会快速失败，保护密钥。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "代码片段：服务器 load 运行时代码 import { env } from '$env/dynamic/private'; const u = env.DATABASE_URL;读取……",
    "options": [
      "部署环境中的 process.env.DATABASE_URL",
      "构建时烘焙的值",
      "PUBLIC_ 客户端值",
      "服务器上总是 undefined"
    ],
    "correctIndex": 0,
    "explanation": "动态私有读取运行时环境，无需重建即可让预发布/生产不同。静态会冻结构建机的值。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "load-functions"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": ".env 包含 PUBLIC_API_URL=https://x 和 SECRET_KEY=abc。客户端 bundle 包含……",
    "options": [
      "两个值",
      "混淆后的 SECRET_KEY",
      "仅 PUBLIC_API_URL（且仅被导入时）；SECRET_KEY 被剥离",
      "都不包含，除非服务器端导入"
    ],
    "correctIndex": 2,
    "explanation": "隐私由前缀+模块决定：public 变量可发送；private 永不进入客户端导入。未用变量哪里都不发送。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "代码：import { PUBLIC_THEME } from '$env/dynamic/public';在托管控制台改值、不重建重新部署。页面主题……",
    "options": [
      "冻结直到重建",
      "因 dynamic 导入需要 JS 而中断",
      "需要改代码重新导入",
      "更新（dynamic public 在服务器按部署/请求解析）"
    ],
    "correctIndex": 3,
    "explanation": "动态 public 将客户端配置与构建产物解耦。静态 public 会把旧值烘焙进去。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "开发者在 +page.server.js 中硬编码 const KEY = 'sk-live-...' 并提交。正确修复是？",
    "options": [
      "移到私有环境（本地 .env、生产用主机密钥），并轮换已暴露的 key",
      "为清晰改名为 PUBLIC_KEY",
      "对字面量做 Base64 编码",
      "移到注释里"
    ],
    "correctIndex": 0,
    "explanation": "已提交的密钥已泄露。用环境变量加轮换是补救；编码不是保密。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "代码片段：预渲染时用 $app/environment 的 building，if (building) return placeholder;building 是……",
    "options": [
      "开发服务器中为 true",
      "所有 SSR 请求中为 true",
      "仅 SvelteKit 生成构建（预渲染/构建阶段）时为 true",
      "prerender=true 时总是 false"
    ],
    "correctIndex": 2,
    "explanation": "building 区分构建时执行与运行时。dev 是独立标志；prerendering 也有独立标志。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "env 文件优先级：.env.local 设置 MODE=x，.env 设置 MODE=y。服务器看到 MODE = ……？",
    "options": [
      "'y'——基础总是获胜",
      "'x'——.local 在开发分层中覆盖基础 .env",
      "两者合并为数组",
      "重复键报错"
    ],
    "correctIndex": 1,
    "explanation": "local 覆盖正是为了不编辑共享文件而做机器专属调整。（生产文件分层类似。）",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "代码片段：构建时 PUBLIC_API=https://a 时 import { PUBLIC_API } from '$env/static/public';，随后主机环境改为 https://b 但不重建。客户端调用……",
    "options": [
      "运行时 https://b",
      "解析失败",
      "改为相对 /api",
      "https://a——静态值在构建时内联"
    ],
    "correctIndex": 3,
    "explanation": "静态 public 将值冻结进 bundle。改主机环境需要重建才生效。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "代码：博客 [slug] load 中对未知 slug 抛出 throw error(404, 'No such post');用户看到……",
    "options": [
      "空白页",
      "status 404 且消息 'No such post' 的最近 +error.svelte",
      "以 { message } JSON 作为页面",
      "重定向到 /blog"
    ],
    "correctIndex": 1,
    "explanation": "error() 以你的 status/message 渲染边界。若区段没有边界，则适用根回退边界。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "某 load 无意抛出 new Error('db conn refused password=...')。生产访客看到……",
    "options": [
      "通用 500 页面；细节进入服务器日志/handleError，不进 HTML",
      "横幅中的密码",
      "堆栈跟踪模态框",
      "空的 200 页面"
    ],
    "correctIndex": 0,
    "explanation": "生产环境剥离内部细节。handleError 是安全记录/上报真实错误的地方。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "区段 /admin 有 +error.svelte；/other 没有。/other/settings load 抛出的错误渲染……",
    "options": [
      "Admin 错误页面",
      "主页",
      "根 +error.svelte（没有更近的边界）",
      "总是 500 纯文本"
    ],
    "correctIndex": 2,
    "explanation": "边界按文件夹子树作用域。若无本地边界，根边界会捕获它。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "API 客户端 fetch 抛出 error(500) 的 +server.js endpoint。客户端收到……",
    "options": [
      "+error.svelte HTML",
      "body 中含错误的 200",
      "重定向到 /error",
      "500 Response（JSON/文本错误 body），而不是 HTML 错误页面渲染"
    ],
    "correctIndex": 3,
    "explanation": "Endpoint 返回 Response；那里的 error() 变为 HTTP 错误响应。HTML 边界服务于页面导航。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "error-handling",
      "api-endpoints"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "代码片段：删除 action 中 return fail(403, { error: 'Not owner' });页面行为是？",
    "options": [
      "重新渲染，form.error='Not owner'；不触发任何错误边界",
      "显示 403 错误页面",
      "抛到根边界",
      "Action 静默成功"
    ],
    "correctIndex": 0,
    "explanation": "fail 用于该表单上下文中预期的结果，包括授权失败。error() 会升级为页面级错误。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "部署后（陈旧标签页）客户端导航到已被删除的 chunk 通常触发……",
    "options": [
      "永远静默空白",
      "总是自动硬重载",
      "通过 +error.svelte/客户端 handleError 呈现的路由错误；重载可修复",
      "服务器 500"
    ],
    "correctIndex": 2,
    "explanation": "陈旧部署会在导航时导致导入失败。版本化资源处理/发布可将此降到最低；错误边界是安全网。",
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
    "question": "代码：try { await risky(); } catch (e) { throw error(502, 'Upstream unavailable'); }Load 失败变为……",
    "options": [
      "注意：原始错误原样传播",
      "带你安全消息的 502 错误页面；若先记录原始 e 则已记录",
      "fail(502) 表单数据",
      "自动重定向到状态页"
    ],
    "correctIndex": 1,
    "explanation": "包裹可将内部失败转为有意设定的 HTTP 语义。在以 error() 重新抛出前先记录 e。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "+error.svelte 代码片段（Svelte 5）：let { status, error } = $props();它显示……",
    "options": [
      "params.slug",
      "表单错误",
      "children 内容",
      "用 status 和安全 error.message 的友好标题"
    ],
    "correctIndex": 3,
    "explanation": "错误组件接收 status/error props。用它们做按状态区分的文案；children 不适用。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "layouts-and-pages"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "标记：<form method='POST' action='?/save' use:enhance>启用 JS 时成功的 action 重定向……",
    "options": [
      "被忽略；用户留在表单上",
      "由 enhance 在不整页重载的情况下应用（applyAction 在客户端跟随它）",
      "强制 window.location 重载",
      "以 GET 双重提交"
    ],
    "correctIndex": 1,
    "explanation": "默认 enhance 镜像服务器意图：重定向在客户端导航。手动回调必须调用 update() 才会如此。",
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
    "question": "自定义 enhance：use:enhance={({ formData }) => { formData.set('source','enhanced'); return async ({ result, update }) => { if (result.type==='success') await update(); }; }}效果是？",
    "options": [
      "提交前注入隐藏字段值，并应用成功结果",
      "完全阻止提交",
      "将 method 改为 GET",
      "运行两次 action"
    ],
    "correctIndex": 0,
    "explanation": "第一个回调改变传出的 FormData；第二个决定结果处理。update() 同步页面状态。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "带 use:enhance 的表单但 action 返回 fail(400)。默认行为更新……",
    "options": [
      "显示根 +error.svelte 400",
      "重载文档",
      "带错误的 form prop，并让用户留在页面（无错误边界）",
      "自动清空所有输入"
    ],
    "correctIndex": 2,
    "explanation": "applyAction 将失败呈现为表单数据。除非标记重置输入，否则输入保持值。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "error-handling"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "代码片段：<input type='checkbox' bind:group={tags} value='a'>切换会更新……",
    "options": [
      "仅通过 FormData 在提交时更新",
      "字符串 'a' 的 tags",
      "没有表单就什么都不更新",
      "勾选/取消勾选时响应式更新 tags 数组"
    ],
    "correctIndex": 3,
    "explanation": "bind:group 将多个 checkbox/radio 同步到一个数组/值。有命名的输入仍正常通过 FormData 提交。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "代码：let email = $state(''); <input bind:value={email} type='email'>输入触发……",
    "options": [
      "每次击键 email 更新（Svelte 5 $state）；服务器仍在提交时验证",
      "仅在失焦时",
      "挂载时一次设置 value",
      "泄露到 PUBLIC 环境"
    ],
    "correctIndex": 0,
    "explanation": "bind:value 是实时双向绑定。客户端绑定永不替代 action 中的服务器验证。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "多个提交按钮：<button formaction='?/draft'>Save draft</button> <button formaction='?/publish'>Publish</button>各自运行……",
    "options": [
      "总是第一个按钮的 action",
      "默认 action",
      "各自的具名 action（分别为 draft 或 publish）",
      "GET 搜索 load"
    ],
    "correctIndex": 2,
    "explanation": "formaction 按按钮覆盖表单 action。与 actions 对象中不同键搭配使用。",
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
    "question": "Enhance 回调读取 submitter name 'delete'，确认后返回 async () => { await update(); }。流程是？",
    "options": [
      "Confirm 在服务器端运行",
      "在批准前 Confirm 门禁运行且不 POST；批准后才提交",
      "Delete 在渲染时执行",
      "update() 仅用于错误"
    ],
    "correctIndex": 1,
    "explanation": "enhance 生命周期允许在提交请求发出前拦截。Confirm 对话框属于那里（自定义逻辑，服务器仍做授权）。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "无 JS 用户提交增强表单。与 JS 用户相比 URL/结果是？",
    "options": [
      "无 JS 得到 JSON body",
      "无 JS 表单被禁用",
      "使用不同 action 键",
      "相同 POST 和服务器响应，但结果是整页导航而非原地更新"
    ],
    "correctIndex": 3,
    "explanation": "增强改变交付机制，不改变语义。action、验证和重定向完全一致。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "登录 action：cookies.set('session', id, { path: '/', httpOnly: true, secure: true, sameSite: 'lax' });响应是……",
    "options": [
      "页面渲染，cookie 仅在 locals 中",
      "带 Set-Cookie 的 303 重定向到应用",
      "浏览器中的 document.cookie",
      "cookie 存入 $env"
    ],
    "correctIndex": 1,
    "explanation": "服务器设置 cookie 加重定向是规范的登录完成。后续请求自动携带 session id。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "登出：cookies.delete('session', { path: '/' })，但登录设置的是 path '/app'。浏览器结果是？",
    "options": [
      "/app 的旧 cookie 保留；受保护页面仍看到 session——应使 path 匹配",
      "无论 path 都删除 cookie",
      "清空所有 cookies",
      "Session store 自动失效"
    ],
    "correctIndex": 0,
    "explanation": "删除必须与创建时的 path 一致。真正撤销还需要销毁服务器端 session。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "handle 读取 cookies.get('session')；load 读取 event.locals.user（handle 设置）。新 endpoint 忘记 handle 已运行而直接重读 cookie——结果是？",
    "options": [
      "失败；endpoint 不能读 cookies",
      "load 后 locals 被清空",
      "仍可用（同一 cookie），只是逻辑重复——为一致性应优先 locals",
      "handle 后 cookie 已过期"
    ],
    "correctIndex": 2,
    "explanation": "两个来源在服务器端都有效。在 handle 中集中处理可避免解析/验证逻辑分歧。",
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
    "question": "部署：https://example.com 代理后的 adapter-node 在 actions 上抛出 403 'Cross-site POST form submissions are forbidden'。首要修复是？",
    "options": [
      "全局禁用 CSRF 检查",
      "根部设置 ssr=false",
      "切换到 adapter-static",
      "为 Node 服务器配置 ORIGIN=https://example.com（匹配公共源）"
    ],
    "correctIndex": 3,
    "explanation": "源检查将 Origin header 与应用源比较。在边缘正确设置 ORIGIN 可修复误匹配，又不削弱安全。",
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
    "question": "Dockerfile：ENV PORT=8080 EXPOSE 8080 CMD ['node','build'] 配 adapter-node。部署的服务器……",
    "options": [
      "在容器内绑定 8080，如平台所期望",
      "绑定 3000 并破坏映射",
      "改用 npm run dev",
      "没有 preview 时忽略 EXPOSE"
    ],
    "correctIndex": 0,
    "explanation": "adapter-node 在运行时读取 PORT。容器环境变量 + EXPOSE + CMD 是标准的可移植部署。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "deployment",
      "adapters"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "名为 'quiz-game' 的 GitHub Pages 项目仓库使用 adapter-static 并预渲染一切。让 assets 在 /quiz-game/ 下加载的配置是？",
    "options": [
      "adapter-node build 文件夹",
      "尾随斜杠选项",
      "kit.paths.base = '/quiz-game'（或链接完全相对时用 base './'）",
      "公共环境变量"
    ],
    "correctIndex": 2,
    "explanation": "子路径部署需要感知 base 的资源 URL。base 不匹配会导致子路径下 JS/CSS 404。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment",
      "sveltekit-config"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "生产 HTTPS 上设置 session cookie 时未加 secure。风险/影响是？",
    "options": [
      "什么都不变",
      "若曾被请求，cookie 可能经明文 HTTP 传输，削弱 session 保护——生产应设置 secure:true",
      "浏览器拒绝所有 cookies",
      "SvelteKit 按 path 自动强制 secure"
    ],
    "correctIndex": 1,
    "explanation": "secure 将传输限制在 HTTPS。生产 session 应总是启用它（以及 httpOnly）。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "预渲染的营销页面链接到 /app（身份验证后的动态 SSR）。将应用路由移到自带布局的 (app) 组。营销页面……",
    "options": [
      "整个站点变动态",
      "应用页面也变静态",
      "组导致链接断裂",
      "保持预渲染；链接在运行时导航到 SSR 应用页面"
    ],
    "correctIndex": 3,
    "explanation": "预渲染是按路由的。静态页面可自由链接到动态区段。",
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
    "question": "Vitest 测试：const data = await load({ params: { id: '1' }, fetch: vi.fn(async () => ({ ok: true, json: async () => ({ t: 'x' }) })), url: new URL('http://x/'), parent: async () => ({}) });它验证……",
    "options": [
      "SSR HTML 输出",
      "无需浏览器/网络的 load 映射逻辑",
      "表单 enhance 行为",
      "Playwright selectors"
    ],
    "correctIndex": 1,
    "explanation": "用 stub 的 event/fetch 直接调用是 load 函数的单元测试模式。需要时用 cast 放宽类型。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Playwright 规范访问 /login、填写表单、提交、期望 URL /dashboard。该测试的作用是？",
    "options": [
      "真实浏览器流程（cookie+action+redirect）工作的端到端证明",
      "单元测试 action handler",
      "检查 $types",
      "统计预渲染文件数"
    ],
    "correctIndex": 0,
    "explanation": "E2E 捕获浏览器、服务器、cookies 与路由之间的集成故障。只保留给关键旅程。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Testing Library 的组件测试：render(Page, { props: { data } }) 后 screen.getByRole('button', { name: 'Save' }).click() 断言……",
    "options": [
      "生产 SSR HTML",
      "服务器 load 执行",
      "该组件孤立时在 jsdom 中渲染的 DOM/行为",
      "Adapter 输出"
    ],
    "correctIndex": 2,
    "explanation": "组件测试在 DOM shim 中挂载 Svelte。服务器逻辑留在 Vitest 单元测试中。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "npm run check 失败：+page.svelte 中 Property 'email' does not exist on type PageData。可能原因是？",
    "options": [
      "Adapter 配置错误",
      "Prerender 选项错误",
      "Cookie path 不匹配",
      "Load 不再返回 email，或 $types 陈旧——修复 load 返回和/或运行 svelte-kit sync"
    ],
    "correctIndex": 3,
    "explanation": "生成类型镜像 load 返回。load 与组件 props 的漂移正是在此处浮现。",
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
    "question": "测试用伪造请求调用 action：new Request(url, { method: 'POST', body: formData })。缺少 cookies stub 会导致……",
    "options": [
      "若 action 调用 cookies.* 则抛出——应在 event 上提供 stub cookies 对象",
      "Action 自动提供 cookies",
      "测试框架注入真实 headers",
      "仅 Playwright 能伪造 cookies"
    ],
    "correctIndex": 0,
    "explanation": "服务器 handler 期望它使用的完整 event 面。stub cookies/locals/fetch 让单元测试自包含。",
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
    "question": "流式 load 解析后才出现的按钮，Playwright 点击测试不稳定。修复是？",
    "options": [
      "仅增大测试超时",
      "禁用 streaming",
      "用自动等待的断言 await locator/期望，而非立即断言/sleep",
      "使用截图快照"
    ],
    "correctIndex": 2,
    "explanation": "Streaming 使就绪变为异步。Web-first 断言等待条件成立，而不是竞速。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "data-fetching"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "SvelteKit 服务器测试的 Vitest 配置通常为 load 包含 node 环境，jsdom/happy-dom 用在何处？",
    "options": [
      "一个 jsdom 环境包揽一切最好",
      "按文件/环境设置将服务器逻辑测试与组件 DOM 测试分离",
      "Playwright 替代 Vitest 配置",
      "TS 无需任何配置"
    ],
    "correctIndex": 1,
    "explanation": "服务器单元偏好 node 环境（无伪造 window 的怪癖）；组件需要 DOM。按文件或 project 配置分离。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "CI 运行 npm run check、单元测试、构建——但没有 Playwright。登录重定向故障被发布的原因是……",
    "options": [
      "Check 应捕获重定向",
      "构建预渲染覆盖身份验证",
      "单元测试完全 mock 了浏览器",
      "只有 e2e 在真实浏览器中演练了 cookie+action+redirect 链"
    ],
    "correctIndex": 3,
    "explanation": "分层覆盖：类型、单元、构建，再加关键流程的浏览器冒烟。任何单层都不能替代其他层。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "代码片段断言：Playwright 中 await expect(page.getByLabel('Email')).toBeVisible();依赖……",
    "options": [
      "placeholder 匹配",
      "输入有相关联的 <label>（无障碍关联），而不是 placeholder 文本",
      "CSS class 约定",
      "仅 id 属性"
    ],
    "correctIndex": 1,
    "explanation": "getByLabel 按 label 关联解析——良好无障碍与稳健测试一致。表单字段务必加 label。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "代码：import type { PageServerLoad, Actions } from './$types'; export const load = (async ({ locals }) => ({ user: locals.user })) satisfies PageServerLoad;PageData.user 类型是……",
    "options": [
      "从 load 返回中 locals.user 的声明类型推断",
      "总是 string",
      "unknown，页面需 cast",
      "Any（satisfies 将其抹除）"
    ],
    "correctIndex": 0,
    "explanation": "satisfies 对 PageServerLoad 验证，同时保留给 PageData 的具体返回。在 app.d.ts 声明 locals 类型以求精确。",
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
    "question": "app.d.ts：declare global { namespace App { interface Locals { user: User | null } } }用途是？",
    "options": [
      "locals 的运行时默认值",
      "仅客户端类型",
      "跨 hooks/loads/actions/endpoints 为 event.locals.user 类型化",
      "环境变量 schema"
    ],
    "correctIndex": 2,
    "explanation": "App.Locals 扩充为整个服务器代码给出统一的类型化 locals 形状。运行时仍在 handle 中填充它。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "hooks"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Endpoint TS：export const GET = (async ({ params }) => json({ id: params.id })) satisfies RequestHandler;params.id 类型为……",
    "options": [
      "number",
      "除非 cast 否则 any",
      "unknown",
      "在可用处，从路由生成的 $types 得到的 string"
    ],
    "correctIndex": 3,
    "explanation": "带路由类型的 RequestHandler 让 params 精确。字符串转数字仍是你的工作。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "代码：if (form?.errors?.email)——fail(400, { errors: { email: '…' } }) 的 ActionData 推断让 form 类型为……",
    "options": [
      "fail 载荷形状与成功返回的联合，安全地可选链",
      "any",
      "PageData",
      "FormData"
    ],
    "correctIndex": 0,
    "explanation": "生成的 ActionData 反映 fail() 与成功返回。可选链处理初始无表单状态。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "form-actions"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "导航代码：登录后 await goto('/dashboard', { invalidateAll: true });效果是？",
    "options": [
      "文档硬重载",
      "清除 cookies",
      "导航并将所有 load 数据标记为陈旧，加载新鲜 session 数据",
      "禁用预加载"
    ],
    "correctIndex": 2,
    "explanation": "goto 选项可以失效缓存。登录后是经典场景：缓存的匿名布局数据必须清除。",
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
    "question": "代码片段：beforeNavigate(({ cancel }) => { if (dirty) cancel(); });（来自 $app/navigation）。有未保存变更时导航……",
    "options": [
      "抛出 500",
      "被守卫取消；页面保持不动",
      "在导航后运行",
      "重定向到 /unsaved"
    ],
    "correctIndex": 1,
    "explanation": "beforeNavigate 是 SPA 守卫 hook（脏表单、确认离开）。cancel() 否决该过渡。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "配置：kit: { csrf: { checkOrigin: true } }默认通过……保护表单 actions",
    "options": [
      "加密表单 body",
      "要求标记中有 token",
      "阻止所有 POST",
      "拒绝跨源 POST 表单提交（Origin 与 Host 不匹配）"
    ],
    "correctIndex": 3,
    "explanation": "源检查是 actions 的默认 CSRF 防御。仅当有同等强度的 token 检查时才禁用。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "form-actions"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "代码：根布局上下文中 await invalidate('app:me');会重跑声明了 depends('app:me') 的 load——个人资料 header……",
    "options": [
      "重载整个文档",
      "例如头像更新变更后原地刷新，不重载",
      "清除 session",
      "仅重新 fetch endpoints"
    ],
    "correctIndex": 1,
    "explanation": "按键失效是定向刷新原语。在变更后将 load 中的 depends() 与 invalidate(key) 搭配使用。",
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
    "question": "别名配置：kit.alias { $components: 'src/components' }让 import X from '$components/Card.svelte' 之类的导入解析到……",
    "options": [
      "遵守该配置的 dev/build/tooling 中的 src/components/Card.svelte",
      "node_modules 包",
      "仅测试中",
      "公共文件夹 assets"
    ],
    "correctIndex": 0,
    "explanation": "别名标准化 $lib 之外的导入路径。在 tsconfig paths 中保持一致，让编辑器/类型达成一致。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "typescript"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "如果两个路由组都为同一 URL 定义了页面，例如 (a)/pricing/+page.svelte 和 (b)/pricing/+page.svelte，构建时会发生什么？",
    "options": [
      "两个页面合并成一个组合页面",
      "按字母序排在前面的组会静默获胜",
      "构建失败，因为两个路由都解析为 /pricing 并冲突",
      "SvelteKit 在请求之间交替提供这两个页面"
    ],
    "correctIndex": 2,
    "explanation": "路由组不影响 URL，因此两个路由组不能同时拥有同一路径。SvelteKit 会报告冲突，而不是自行猜测。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "SvelteKit 中诸如 /blog/[slug] 这样的路由 id 代表什么？",
    "options": [
      "路由模式的稳定标识符，与具体 URL（如 /blog/hello）无关",
      "包含查询字符串在内的确切浏览器 URL",
      "数据库 slug 值本身",
      "仅生成的 HTML 文件名"
    ],
    "correctIndex": 0,
    "explanation": "路由 id 保留动态段的方括号，并且对每个 slug 都相同。page.route.id 暴露它，而 page.url 包含具体地址。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "navigation"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "如何将 [param] 段约束为自定义 matcher 接受的值？",
    "options": [
      "在文件夹名内直接添加正则表达式",
      "在 +page.svelte 标记中列出允许的值",
      "在 svelte.config.js 的 kit.params 中设置允许的值",
      "从 src/params/<matcher>.js 导出 match 函数，并将路由段命名为 [param=<matcher>]"
    ],
    "correctIndex": 3,
    "explanation": "命名 matcher 模块导出返回布尔值的 match(value)。只有匹配的值才使用该路由；其他值会落到同级路由或 404。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "当 URL 为 /docs/a/b 时，rest 参数 [...path] 的 params.rest 是什么类型？",
    "options": [
      "数组 ['a', 'b']",
      "字符串 'a/b'，而不是段数组",
      "按段位置为键的对象",
      "undefined，因为 rest 参数是可选的"
    ],
    "correctIndex": 1,
    "explanation": "rest 参数将剩余段拼接成一个用斜杠分隔的字符串。如果需要单个部分，请自行拆分。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "关于文件名以 '+' 开头的文件，哪个说法正确？",
    "options": [
      "任何以 + 开头的文件都会自动公开并可下载",
      "它们是预留的路由文件，例如 +page.svelte 或 +server.js，而不是普通可复用组件",
      "带 + 前缀的文件仅在根路由中合法",
      "除非从标记中链接，否则它们会被忽略"
    ],
    "correctIndex": 1,
    "explanation": "+ 前缀标记了 SvelteKit 为路由、数据和端点扫描的文件。用这种方式命名普通组件会使其成为路由文件。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "+layout.svelte 如何接收其同级 +layout.server.js load 返回的数据？",
    "options": [
      "在标记中直接导入 load 模块",
      "通过服务器设置的一个全局 window 对象",
      "仅通过 onMount 中的 fetch('/__data.json')",
      "通过其 data prop，同时还有 Svelte 5 中的 children snippet prop"
    ],
    "correctIndex": 3,
    "explanation": "布局组件会得到一个包含合并后布局 load 数据的 data prop。将服务器 load 导入组件还会破坏客户端/服务器边界。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "当子页面 load 抛出错误时，最近的 +error.svelte 上方的布局会怎样？",
    "options": [
      "该布局仍会围绕错误组件渲染；错误替换了失败的页面内容",
      "每个布局都被丢弃，只有 +error.svelte 渲染",
      "浏览器显示空白页",
      "布局重新运行其 load 以恢复页面"
    ],
    "correctIndex": 0,
    "explanation": "错误边界会替换失败的段，而父布局保持挂载，因此导航和框架得以保留。所以根错误页面可以位于根布局外壳之内。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "layouts-and-pages",
      "error-handling"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "链接上的 data-sveltekit-preload-data='off' 有什么作用？",
    "options": [
      "完全禁用该链接的客户端导航",
      "点击时强制整页重载",
      "即使应用全局启用了预加载，也禁用该链接数据的预加载",
      "仅预加载 JavaScript，从不预加载 load 数据"
    ],
    "correctIndex": 2,
    "explanation": "该属性让单个锚点退出数据预加载。导航仍在客户端进行；只是不会提前开始获取路由数据。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "哪些链接属性会改变 SvelteKit 对普通 <a> 元素的处理方式？",
    "options": [
      "type='module' 和 defer",
      "target='_self' 总是强制重载",
      "data-sveltekit-noscroll 保持滚动位置，data-sveltekit-reload 则强制整页重载而非客户端路由",
      "rel='preload' 阻止路由器"
    ],
    "correctIndex": 2,
    "explanation": "路由器数据属性让锚点选择特殊行为。没有它们，内部链接会被拦截以进行客户端路由并滚动到顶部。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "传递给 beforeNavigate 的 navigation 对象暴露了什么？",
    "options": [
      "其类型（link、goto 或 popstate）、from 和 to URL，以及 cancel() 函数",
      "目标页面 load 完成前的数据",
      "用户的 cookies 和 locals",
      "解析为 HTTP 状态的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "beforeNavigate 可让你阻止或观察导航，包括区分后退/前进与链接点击。它无法暴露尚未加载的数据。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "在服务器 load 中，所提供的 fetch 在 SSR 期间调用自己的端点时如何处理 cookies？",
    "options": [
      "它会剥离所有 cookies，使端点总是看到匿名请求",
      "它要求手动将 cookies 复制到请求头中",
      "它仅适用于外部 URL，从不适用于内部 URL",
      "它会自动将传入请求的 cookies 转发给同源端点"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit 的 load fetch 在进程内分发内部请求并继承 cookies。手动复制请求头是破坏会话处理的常见原因。",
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
    "question": "为什么从页面 load 返回未 await 的 Promise 可以启用流式传输？",
    "options": [
      "浏览器从序列化 HTML 执行 Promise",
      "外壳可以先渲染，Promise 稍后在组件中解析，例如使用 {#await}",
      "服务器会为下一位访客缓存该 Promise",
      "未处理的 Promise 会被丢弃并渲染空数据"
    ],
    "correctIndex": 1,
    "explanation": "load 可以返回未决的 Promise，以免阻塞渲染，组件再等待它们。在布局 load 中等待同一工作则会延迟其下方的所有内容。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "页面 load 中的 parent() 返回什么？",
    "options": [
      "页面自身 +server.js 端点的数据",
      "页面上方各布局 load 合并的数据",
      "仅 hooks 设置的 locals",
      "文档请求的原始 Response"
    ],
    "correctIndex": 1,
    "explanation": "parent() 解析已累积的布局数据链。同级路由有各自独立的 load 链，因此其数据永远不会通过 parent() 可见。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "当 load 调用 fetch(url) 时，SvelteKit 会自动注册哪个依赖？",
    "options": [
      "仅自定义 depends() 键，从不注册 URL",
      "端点的数据库表名",
      "除非同时调用 depends()，否则不注册任何依赖",
      "所获取的 URL，以便 invalidate(url) 可以重新运行该 load"
    ],
    "correctIndex": 3,
    "explanation": "被获取的 URL 会自动成为被跟踪的依赖。depends('custom') 在此基础上添加额外键；它并不替代 URL 跟踪。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "当用户在 load fetch 完成前离开时，进行中的 fetch 会怎样？",
    "options": [
      "只要你把 signal 传给 fetch，它就会通过导航的 AbortSignal 被中止",
      "它总是完成并覆盖新页面",
      "它会被排队并在下一次导航时重放",
      "它会因未处理拒绝而使标签页崩溃"
    ],
    "correctIndex": 0,
    "explanation": "load 会收到与当前导航绑定的 signal。把它传给 fetch 可避免在新导航取代旧导航时浪费工作并得到过时结果。",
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
    "question": "服务器 load 可以返回哪些值并将其序列化发送到客户端？",
    "options": [
      "按引用传递的活动数据库连接",
      "客户端随后执行的函数",
      "普通可序列化数据，例如对象、数组、Date 和原始值",
      "服务器渲染期间创建的 DOM 节点"
    ],
    "correctIndex": 2,
    "explanation": "服务器 load 结果以序列化数据形式跨网络传输。查询句柄和机密应留在服务器上，只返回普通数据结构。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "变更后 invalidate() 与 invalidateAll() 有何不同？",
    "options": [
      "invalidate() 从服务器重新加载整个文档",
      "invalidateAll() 只重新运行当前页面 load",
      "invalidate(keyOrUrl) 只重新运行依赖该键或 URL 的 load；invalidateAll() 重新运行每个活动 load",
      "两者相同，参数被忽略"
    ],
    "correctIndex": 2,
    "explanation": "定向失效是变更后的高效刷新原语。依赖未知时 invalidateAll() 是粗暴的兜底，代价是重新获取一切。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "data-fetching",
      "navigation"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "通用 load 在服务器和客户端调用自己的 API 端点时应使用哪个 fetch？",
    "options": [
      "传入 load 的 fetch，它转发 cookies，并在服务器上无需网络往返即可解析内部端点",
      "使用硬编码绝对源的全局 fetch",
      "onMount 内的 XMLHttpRequest",
      "与 +page.js 共享的直接数据库导入"
    ],
    "correctIndex": 0,
    "explanation": "统一 fetch 在 SSR、预渲染和客户端导航期间都能工作。全局 fetch 在服务器上无法使用相对 URL，数据库导入也不能发送到浏览器。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "api-endpoints"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "与在 onMount 中获取数据相比，在 SSR 期间的 load 函数中获取数据的主要好处是什么？",
    "options": [
      "在 SvelteKit 中 onMount 获取是不可能的",
      "Load 数据会自动存入 localStorage",
      "Load 函数会为所有用户永久缓存结果",
      "数据出现在服务器渲染的 HTML 中，改善首屏绘制并避免客户端加载闪烁"
    ],
    "correctIndex": 3,
    "explanation": "SSR load 将内容渲染进初始 HTML。onMount 只在水合后运行，在此期间访客和爬虫只会看到空外壳。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "ssr-prerendering"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "enhance 的 cancel() 回调让表单处理程序在提交前能做什么？",
    "options": [
      "强制整页重载而非 AJAX",
      "完全中止提交，例如在确认对话框失败后",
      "跳过服务器 action 但仍导航",
      "将结果类型转换为 success"
    ],
    "correctIndex": 1,
    "explanation": "在 enhance 提交回调中调用 cancel() 可阻止请求发出。不调用它时，返回结果处理程序只会定制 action 运行后发生的事情。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "增强表单的 action 可以为结果回调产生哪些结果类型？",
    "options": [
      "仅 success 和 failure",
      "success、failure、redirect 和 error",
      "仅 HTTP 200 和 500",
      "pending、loading 和 complete"
    ],
    "correctIndex": 1,
    "explanation": "结果对象区分了抛出的 error()、返回的 fail() 以及 redirect。只处理 success 会让验证失败和重定向变得意外。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "为什么无 JS 表单提交要到达表单 action，input 必须有 name 属性？",
    "options": [
      "SvelteKit 从元素 id 而非 name 读取值",
      "Enhance 在 POST 前会内联未命名字段",
      "action 不论 name 如何都会收到所有 input",
      "当浏览器执行原生 POST 时，未命名控件不会包含在提交的表单数据中"
    ],
    "correctIndex": 3,
    "explanation": "原生表单提交只发送成功的命名控件。SvelteKit action 读取 request.formData()，因此 name 属性是契约的一部分。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "为什么即使使用了 use:enhance，提交到 action 的表单通常也需要 method='POST'？",
    "options": [
      "Action 只响应 POST；GET 提交会被当作带查询参数的普通页面导航",
      "Enhance 会自动把 GET 转为 POST",
      "POST 仅在文件 input 时需要",
      "GET action 存在但已弃用"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit 表单 action 是 POST 端点。GET 表单则通过 url.searchParams 驱动 load，适合搜索页面但不能运行 action。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "form-actions"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "如果客户端验证通过，但服务器 action 对同一字段返回 fail(400, { error })，会发生什么？",
    "options": [
      "它被忽略，因为客户端已验证",
      "它抛出错误并显示根 +error.svelte",
      "该失败像其他失败一样应用到页面的 form prop，因为服务器验证是权威的",
      "它以 400 状态重定向到错误页面"
    ],
    "correctIndex": 2,
    "explanation": "fail() 用于预期的验证问题，会在无错误边界的情况下更新表单状态。客户端检查仅改善体验；服务器必须重新验证其收到的所有内容。",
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
    "question": "为什么 action 或 load 中的 redirect() 必须抛出，而不是作为值返回？",
    "options": [
      "返回它也能工作，但会记录警告",
      "重定向是浏览器从 JS 跟随的 HTTP 响应",
      "它抛出一个特殊的 Redirect 控制对象，SvelteKit 拦截它以改变响应/导航",
      "抛出会触发带重定向 URL 的 +error.svelte"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit 用抛出的 Redirect 哨兵对象来短路渲染。在宽泛的 try/catch 中捕获它而不重新抛出会破坏重定向处理。",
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
    "question": "+server.js 端点除 GET 和 POST 外还能导出哪些方法？",
    "options": [
      "PUT、PATCH、DELETE、OPTIONS 和 HEAD 处理程序，各自对应其 HTTP 方法",
      "仅 GET 和 POST；其他方法需要框架重写",
      "仅 GET、POST 和一个通用处理程序",
      "在 GET 内部根据 request.method 推断方法"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit 按导出的名称分发。只导出 GET 意味着其他方法没有处理程序，会返回错误响应。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "@sveltejs/kit 的 json() 辅助函数在端点中做什么？",
    "options": [
      "为你解析请求 JSON 请求体",
      "根据 schema 验证载荷",
      "自动设置 CORS 头",
      "返回带 JSON 请求体和 application/json 内容类型的 Response"
    ],
    "correctIndex": 3,
    "explanation": "json(data, init) 是常见 API 响应的便捷方式。解析 request.json() 和添加 CORS 头仍由你负责。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "SvelteKit 为什么不自动为端点响应添加 CORS 头？",
    "options": [
      "因为浏览器在 SvelteKit 应用中会忽略 CORS",
      "跨源策略因应用而异，因此端点（或 handle hook）必须显式设置 Access-Control-Allow-Origin",
      "端点默认总是允许每个源",
      "CORS 仅在适配器设置中配置"
    ],
    "correctIndex": 1,
    "explanation": "没有显式请求头，即使端点存在，浏览器也会阻止跨源读取。严格的源应按端点逐个列入允许名单。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "hooks"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "端点处理程序必须返回什么？",
    "options": [
      "任何普通对象，它会自动序列化",
      "Response 对象（直接返回，或通过 json()、text() 或 redirect() 等辅助函数）",
      "undefined 以表示空的 200",
      "仅字符串，它会成为 HTML"
    ],
    "correctIndex": 1,
    "explanation": "处理程序必须产生 Response；返回普通数据是 load 函数的工作。什么都不返回会表现为服务器错误。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "handle 中的 resolve(event, { transformPageChunk }) 与普通 resolve(event) 有何不同？",
    "options": [
      "它在匹配前改变路由",
      "它提前获取外部资源",
      "它禁用该请求的 SSR",
      "它让 handle 在发送前流式重写已渲染 HTML 的块，例如注入 nonce 或注释"
    ],
    "correctIndex": 3,
    "explanation": "transformPageChunk 在 HTML 流出时处理它。块边界是实现细节，因此替换必须容忍跨块拆分的文本。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "为什么在 handle 中用 event.locals 存储当前用户是安全的？",
    "options": [
      "Locals 存在于每请求独立的 event 对象上，所以并发用户互不共享",
      "Locals 存储在一个所有请求共享的全局对象中",
      "Locals 会自动持久化到数据库",
      "Locals 会作为 cookies 发送到浏览器"
    ],
    "correctIndex": 0,
    "explanation": "每个请求都有自己的 event 和 locals 对象。正是这种隔离使会话加载应放在 handle 而非模块级变量中。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "reroute 在某 URL 被调用时返回 undefined 是什么意思？",
    "options": [
      "请求以 404 被拒绝",
      "改为渲染根页面",
      "不发生重写，该 URL 继续走正常的路由匹配",
      "匹配仅从第一个路由重新开始"
    ],
    "correctIndex": 2,
    "explanation": "返回字符串会重写用于匹配的 pathname；什么都不返回则保持不变。这让条件重写成为一个简单的守卫子句。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "哪个 hook 文件导出了用于水合及客户端导航期间错误的 handleError？",
    "options": [
      "src/hooks.server.js",
      "src/error.client.js",
      "src/hooks.client.js",
      "+error.svelte 的模块脚本"
    ],
    "correctIndex": 2,
    "explanation": "客户端错误发生在浏览器中，因此其报告 hook 位于客户端。服务器 handleError 覆盖服务器上的 load 和端点失败。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "添加安全头时，handle 应如何处理 resolve(event) 的结果？",
    "options": [
      "等待 resolve，在返回的 Response 上设置头，并返回同一个 Response",
      "创建一个只复制请求体的全新 Response",
      "改为在 event.request 上设置头",
      "调用两次 resolve，每个头调用一次"
    ],
    "correctIndex": 0,
    "explanation": "请求头必须加到真正要发送的响应上。重建 Response 可能会丢失状态、cookies 和流式响应体行为。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "为什么 sequence() 的 hook 应调用所提供的 resolve，而不是直接调用原来的 handle？",
    "options": [
      "按顺序而非并行运行 hook",
      "因为直接调用在初始化后会被忽略",
      "它会自动添加 CORS 头",
      "使链中后续 hook（及其 locals/头部的变更）始终包裹最终响应"
    ],
    "correctIndex": 3,
    "explanation": "sequence 组合 handle 函数，其中每个函数包裹下一个。跳过传入的 resolve 会破坏顺序、locals 和头部装饰。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "kit.prerender.entries 配置（例如 entries 列出一个路由模式）影响什么？",
    "options": [
      "哪些文件被复制到客户端包",
      "构建时预渲染器通过遍历链接和显式 entries 访问哪些路由模式",
      "每个页面的运行时 SSR 缓存",
      "哪些端点接受 CORS 预检"
    ],
    "correctIndex": 1,
    "explanation": "预渲染 entries 为构建期爬取提供种子。动态路由仍需要可发现的链接或 entries() 导出，以枚举其具体页面。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "ssr-prerendering",
      "sveltekit-config"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "动态路由 +page.server.js 中的 entries() 与预渲染时爬取链接有何不同？",
    "options": [
      "它只为搜索引擎列出站点地图 URL",
      "它显式枚举要预渲染的具体参数值，即使没有页面链接到它们",
      "它在每次请求时运行时被调用",
      "它可取代到处设置 prerender=true 的需要"
    ],
    "correctIndex": 1,
    "explanation": "entries() 是预渲染无法通过爬取发现的动态路由的确定性方法。链接爬取与 entries() 互为补充。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "ssr-prerendering",
      "load-functions"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "对构建爬取期间没有任何页面链接到的页面，export const prerender = 'auto' 有何效果？",
    "options": [
      "它在链接前强制构建失败",
      "它总是像 prerender=true 一样预渲染",
      "它禁用该页面的 SSR",
      "它可能不预渲染，改由服务器适配器在运行时提供，而不是让构建失败"
    ],
    "correctIndex": 3,
    "explanation": "使用 'auto' 时，可达时尝试预渲染，但不可达并不致命。纯 true 更严格，会让不可达的动态页面成为构建问题。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "哪个页面选项只能放在通用 load 文件（+page.js/+layout.js）或 +server.js 中，而不是 +page.svelte 中？",
    "options": [
      "prerender、ssr 和 csr（以及 trailingSlash）必须从路由的 JS/服务器文件导出",
      "handleError 设置",
      "组件 props",
      "表单 action 结果"
    ],
    "correctIndex": 0,
    "explanation": "页面选项在渲染前由路由器读取，因此位于组件旁的 .js 文件中。从 +page.svelte 导出它们没有效果。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "adapter-static 的 strict 选项控制什么？",
    "options": [
      "是否强制尾随斜杠",
      "静态资源压缩",
      "若动态路由未预渲染且未配置 fallback，构建是否失败",
      "预览端口"
    ],
    "correctIndex": 2,
    "explanation": "strict 能尽早暴露部署错误：没有预渲染也没有 fallback 的动态路由在静态托管上会 404。禁用它可让你有意交付 SPA 外壳。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "kit config 中的 files 选项（kit.files）改变什么？",
    "options": [
      "仅复制到 dist 的文件",
      "Vitest 的测试文件发现",
      "SvelteKit 扫描路由、lib 代码、hooks 和 service worker 文件的位置",
      "包发布的包含模式"
    ],
    "correctIndex": 2,
    "explanation": "kit.files 自定义项目结构本身，例如把路由移出 src/routes。默认值遵循标准模板布局。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "kit.env.publicPrefix（默认 PUBLIC_）控制什么？",
    "options": [
      "哪些环境变量通过 $env 模块暴露给客户端代码",
      "Vitest 加载哪些变量",
      "CSS 自定义属性的前缀",
      "会话 cookie 名称"
    ],
    "correctIndex": 0,
    "explanation": "更改前缀会改变环境变量的客户端/服务器划分。无论其值为何，机密都绝不能匹配它。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "运行时 $env/dynamic/public（对象导入）与 $env/static/public 有何区别？",
    "options": [
      "静态 public 值无需重建即可更新",
      "动态 public 值仅客户端可用，静态的仅服务器可用",
      "没有区别；两者都是构建期",
      "动态 public 值在服务器代码运行时从环境读取，而静态 public 值在构建时内联"
    ],
    "correctIndex": 3,
    "explanation": "静态导入把值烘焙进包；动态导入在运行时读取 process.env，因此一次构建可跨环境晋升。两者只暴露 public 前缀名称。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "即使机密在运行时停留在服务器上，预渲染页面为何能嵌入构建期机密？",
    "options": [
      "预渲染页面用该机密加密",
      "预渲染在构建期间执行服务器 load，因此它们返回的任何内容都会写入静态 HTML/JSON",
      "构建会自动从输出中剥离机密",
      "静态托管会向访客隐藏页面源码"
    ],
    "correctIndex": 1,
    "explanation": "构建期执行意味着构建期数据成为公开输出。把预渲染内容当作已发布内容对待，包括机密。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "SvelteKit 中 error(status, body) 接受哪类状态码？",
    "options": [
      "任何状态，包括用于软错误的 200",
      "400 到 599 的错误状态；2xx/3xx 值会被拒绝",
      "仅 404 和 500",
      "仅 5xx 服务器错误"
    ],
    "correctIndex": 1,
    "explanation": "error() 模拟由 +error.svelte 渲染的 HTTP 错误。成功结果应放在正常返回中，重定向则放在抛出的 redirect() 中。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "action 应如何处理数据库调用 try/catch 内抛出的 Redirect？",
    "options": [
      "吞掉它并返回 fail(500)",
      "手动把它转换成 JSON 响应",
      "让它冒泡到 +error.svelte 成为错误页面",
      "重新抛出 Redirect 对象（或检查 instanceof），以便 SvelteKit 执行重定向"
    ],
    "correctIndex": 3,
    "explanation": "宽泛的 catch 块是破坏重定向的经典方式。重新抛出 @sveltejs/kit 的控制流对象可保持导航正常。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "对于会话 cookie，SameSite=Lax 相比 SameSite=Strict 允许什么？",
    "options": [
      "Lax 允许在顶级跨站 GET 导航时发送该 cookie（例如跟随链接到你的站点），Strict 从不在跨站时发送",
      "Lax 也会在每次跨站 POST 时发送",
      "Strict 仅用于 localhost 开发",
      "SameSite 对 cookies 没有影响"
    ],
    "correctIndex": 0,
    "explanation": "Lax/Strict 的选择在 CSRF 暴露与通过链接登录的便利之间权衡。表单 POST 的会话 cookie 依赖 Lax 仍在同站请求时发送。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "deployment"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "为什么登录或权限变更后要轮换 session id？",
    "options": [
      "因为 cookies 读取一次就过期",
      "更改 cookie 的 SameSite 属性",
      "使登录前（可能被固定的）session id 失效，并强制使用新的已认证标识符",
      "让 locals.user 无需重载即可更新"
    ],
    "correctIndex": 2,
    "explanation": "会话固定攻击在登录前植入已知 id；认证时轮换可挫败它。签发新 id 并使旧的服务器端会话失效。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "hooks"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "goto() 返回什么，为什么登录后这很重要？",
    "options": [
      "立即返回，并带目标 URL 字符串",
      "什么都不返回；它阻塞线程直到 load 完成",
      "返回在导航完成时解析的 Promise，因此调用方可在继续前等待新页面",
      "返回新页面的 HTTP Response"
    ],
    "correctIndex": 2,
    "explanation": "等待 goto 可让代码在路由稳定后排序 UI 更新。放任不管的 goto 对点击没问题，但会与程序化后续逻辑竞态。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "cookies-and-session"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "链接上的 data-sveltekit-preload-code='viewport' 与数据默认悬停预加载有何不同？",
    "options": [
      "它在链接滚动进入视口时预加载路由的 JavaScript 代码，而非等待悬停",
      "它预加载页面上每个链接的数据",
      "它禁用该页面的代码分割",
      "它为爬虫获取页面 HTML"
    ],
    "correctIndex": 0,
    "explanation": "代码预加载预热分块缓存；数据预加载还会运行 load 函数。视口代码预加载适合立即可见的导航菜单。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "代码：路由 src/routes/docs/<matcher> 实际上是 src/routes/docs/[page=positive]/+page.svelte，src/params/positive.js 导出 match = (p) => /^\\d+$/.test(p)。访问 /docs/abc 会发生什么？",
    "options": [
      "匹配且 params.page='abc'，因为 matcher 只影响类型",
      "匹配并抛出验证错误",
      "重定向到 /docs/1",
      "不匹配该路由，因此落入其他路由或 404"
    ],
    "correctIndex": 3,
    "explanation": "matcher 在运行时把关匹配。非数字段根本不是该路由，这正是同一形状可分发到不同页面的方式。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "文件：src/routes/(shop)/cart/+page.svelte 和 src/routes/(shop)/+layout.svelte，加根 +layout.svelte。访问 /cart 时在根布局内渲染 shop 布局，URL 是……",
    "options": [
      "'/ (shop)/cart'",
      "pathname '/cart'（组名从不出现）",
      "'/shop/cart'",
      "重定向后才是 '/cart'"
    ],
    "correctIndex": 1,
    "explanation": "路由组组织文件但不进入 URL。布局仍按目录祖先关系应用，包括组文件夹。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "片段（+page.svelte，Svelte 5）：let { data } = $props(); 使用 data.user.name，但 +page.server.js 对匿名访客返回 { user: null }。渲染匿名页面……",
    "options": [
      "data prop 为 undefined，组件永不渲染",
      "运行时读取 null 的 name 会抛出错误，除非加守卫",
      "SvelteKit 会替换为空用户对象",
      "TypeScript 在构建时移除该访问"
    ],
    "correctIndex": 1,
    "explanation": "Load 数据按返回内容原样序列化；null 仍是 null。在标记中守卫可为空字段，或在 load 中规范化它们。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit-config"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "代码：export async function load({ parent, fetch }) { const { token } = await parent(); return fetch('/api/me', { headers: { authorization: token } }).then(r => r.json()); }，布局 load 返回 { token }。页面 load 收到 token 是因为……",
    "options": [
      "fetch 自动注入 parent 数据",
      "locals 被合并进 parent()",
      "页面 load 导入了布局 load 文件",
      "parent() 合并了页面上方的各布局 load"
    ],
    "correctIndex": 3,
    "explanation": "parent() 是布局数据进入页面 load 的显式通道。这里授权转发保留在服务器端，因为该 load 是服务器 load。",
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
    "question": "代码：<a href='/reports' data-sveltekit-preload-data='tap'>。reports 数据预加载何时开始？",
    "options": [
      "在链接被轻触/点击时，在导航完成前",
      "页面加载时对每个这样的链接",
      "链接进入视口时",
      "从不开始；tap 会禁用预加载"
    ],
    "correctIndex": 0,
    "explanation": "preload-data='tap' 适用于不存在悬停的触摸优先流程。默认的悬停预加载在这种设备上永不触发。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "代码：+layout.svelte 中 let { data } = $props();，其同级 +layout.server.js 返回 { title: 'Admin' }。使用 data.title 的布局标题栏渲染……",
    "options": [
      "'undefined'，因为 data 只流向页面",
      "改为页面的标题",
      "'Admin'，来自合并进布局 data prop 的布局 load",
      "仅客户端导航后"
    ],
    "correctIndex": 2,
    "explanation": "布局 load 直接喂给其自身布局组件。子页面也会通过合并的数据链继承相同的值。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "片段：export const actions = { delete: async ({ request, cookies }) => { const d = await request.formData(); const id = d.get('id'); /* ... */ } }，表单以隐藏 input name='id' value='7' 提交到 ?/delete。action 看到的 id 是……",
    "options": [
      "7（数字），自动解析",
      "undefined，因为隐藏 input 不提交",
      "'7'（来自 FormData 的字符串）",
      "File 对象"
    ],
    "correctIndex": 2,
    "explanation": "FormData 值是字符串或 File；解析数字由你负责。命名隐藏 input 与任何其他成功控件一样提交。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "代码：use:enhance={({ cancel, formData }) => { if (!confirm('Delete?')) { cancel(); return; } }} 应用于删除表单。用户在 confirm 中点击 Cancel；action……",
    "options": [
      "永不运行；不发送任何请求",
      "运行但结果被丢弃",
      "以空 formData 运行",
      "运行并重定向到同一页面"
    ],
    "correctIndex": 0,
    "explanation": "cancel() 在任何 fetch 或导航前中止提交。这是增强表单中确认对话框的受支持位置。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "片段：<form method='POST' action='?/save' use:enhance>，save 返回 { saved: true }，页面读取 form?.saved。无 JavaScript 时提交显示 saved，因为……",
    "options": [
      "浏览器为 enhance 提供垫片",
      "action 运行两次，每种模式各一次",
      "SvelteKit 提供已缓存的成功页面",
      "浏览器执行正常 POST，并收到带表单数据的重新渲染页面"
    ],
    "correctIndex": 3,
    "explanation": "渐进增强意味着纯 POST 路径必须能独立工作。Enhance 只是拦截同一提交以避免整页重载。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "代码（+server.js）：export async function DELETE({ params }) { return new Response(null, { status: 204 }); } 位于 /api/items/[id]。客户端 DELETE 请求收到……",
    "options": [
      "200 并带 JSON { deleted: true }",
      "204 No Content，空响应体",
      "405，因为 DELETE 需要表单 action",
      "重定向到 items 页面"
    ],
    "correctIndex": 1,
    "explanation": "端点可以返回任何 Response，包括空的 204。状态和响应体完全由处理程序决定。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "代码：export function GET() { return json({ ok: true }, { headers: { 'x-app': 'v1' } }); } 位于 +server.js。每个 GET 响应携带……",
    "options": [
      "仅服务器渲染时有该头",
      "JSON 响应体加 x-app: v1 头",
      "额外自动添加的 CORS 头",
      "x-app 的 Set-Cookie"
    ],
    "correctIndex": 1,
    "explanation": "json() 的 init 参数会传给 Response 构造函数。除非你自行设置这些头，否则不会添加 CORS。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "片段（hooks.server.js）：export async function handle({ event, resolve }) { const res = await resolve(event); res.headers.append('set-cookie', 'seen=1; Path=/'); return res; } 对响应的效果……",
    "options": [
      "失败，因为端点不能在 handle 中设置 cookies",
      "仅在重定向时设置 cookie",
      "替换 cookies.set 设置的任何 Set-Cookie",
      "为页面响应添加 seen=1 cookie 头（手动做法，绕过 cookies API）"
    ],
    "correctIndex": 3,
    "explanation": "追加原始 Set-Cookie 头可行，但绕过了 SvelteKit 的 cookie 序列化。应优先在 load/action/端点中使用 event.cookies.set 以保证属性正确。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "代码：export function reroute({ url }) { if (url.pathname.startsWith('/legacy/')) return '/modern' + url.pathname.slice(8); } 访问 /legacy/blog/hello 匹配路由……",
    "options": [
      "/modern/blog/hello",
      "/legacy/blog/hello（不变）",
      "/modern（查询样式的根重写）",
      "404，因为 reroute 不能保留后缀"
    ],
    "correctIndex": 0,
    "explanation": "reroute 返回用于匹配的 pathname，包括后缀。地址栏中可见的 URL 仍是 /legacy/blog/hello，除非导航改变它。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "片段：const res = await resolve(event, { transformPageChunk: ({ html }) => html.replace('<!--app-->', '<!--app v2-->') }); 位于 handle。访客收到……",
    "options": [
      "构建错误，因为块是密封的",
      "仅在水合后 view-source 中替换",
      "占位符被替换的 HTML，按流式块应用",
      "每个块双重替换"
    ],
    "correctIndex": 2,
    "explanation": "transformPageChunk 重写已渲染的 HTML 块；某个块中存在的占位符替换一次。易跨块拆分的模式需谨慎。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "ssr-prerendering"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "代码：src/routes/api/feed/+server.js 中 export const prerender = true;，GET 处理程序返回 fetch('https://news.example/rss').text()。构建时该端点……",
    "options": [
      "像正常 SSR 一样在每次请求时运行",
      "因端点不能预渲染而失败",
      "被获取一次并写成静态文件；运行时请求提供该快照",
      "在爬取期间由爬虫调用"
    ],
    "correctIndex": 2,
    "explanation": "可预渲染的 GET 端点会成为静态响应。源的时效性取决于重建频率，而非请求时间。",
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
    "question": "配置：kit: { prerender: { entries: ['/about', '/blog/[slug]'] } }，[slug] 页面缺少 entries() 导出。动态 slug 页面……",
    "options": [
      "除非爬取时链接到，否则无法为那些 slug 发现，预渲染器可能为它们发出警告/失败",
      "自动生成 slug 1..100 的页面",
      "为每个 slug 复制 /about 条目",
      "在静态托管上运行时回退到 CSR"
    ],
    "correctIndex": 0,
    "explanation": "显式 entries 和 entries() 导出用于枚举具体动态 URL。仅靠方括号模式不会虚构参数值。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "ssr-prerendering"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "代码：import { PUBLIC_API_URL } from '$env/static/public';，生产构建时未设置 PUBLIC_API_URL。导入值为……",
    "options": [
      "每次请求时运行时 process.env 查找",
      "所有配置下都是构建错误",
      "字符串 'PUBLIC_API_URL'",
      "构建时为 undefined（页面必须处理）"
    ],
    "correctIndex": 3,
    "explanation": "静态 public 值从构建环境内联；缺失时为 undefined，而非之后再读。应尽早验证必需的环境变量，或用动态模块获取运行时值。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "片段：export const ssr = false; export const prerender = 'auto'; 应用于从首页链接的页面。构建期间预渲染器……",
    "options": [
      "因 ssr=false 禁止预渲染而构建失败",
      "可能为其预渲染一个在客户端水合的空 SPA 外壳",
      "爬取并在无 JS 时渲染完整 HTML",
      "仅通过 Node 适配器提供"
    ],
    "correctIndex": 1,
    "explanation": "ssr=false 加预渲染会产生静态外壳；内容在 JS 加载后渲染。这是经典的 SPA 配置，及其 SEO 权衡。",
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
    "question": "代码：try { await db.save(x); } catch (e) { throw error(502, 'Save failed'); } 位于 action，随后页面通过 +error.svelte 捕获。use:enhance 看到的 action 结果是……",
    "options": [
      "result.type === 'failure'，与 fail() 相同",
      "result.type === 'error'，状态 502",
      "数据为 null 的成功结果",
      "客户端异常"
    ],
    "correctIndex": 1,
    "explanation": "error() 产生错误结果（无 enhance 时为错误页面），不同于 fail() 预期的验证失败结果。消息可见性遵循正常错误规则。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "form-actions"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "片段：export async function load({ cookies }) { const id = cookies.get('prefs'); return { prefs: id ? JSON.parse(id) : {} }; } cookies.get 返回……",
    "options": [
      "自动解析的对象",
      "所有 cookies 的数组",
      "原始 Set-Cookie 头",
      "解码后的 cookie 值字符串，不存在时为 undefined"
    ],
    "correctIndex": 3,
    "explanation": "cookies.get 返回单个解码字符串。其内容的解析和验证是应用的责任。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "load-functions"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "配置：adapter-static，fallback 为 'index.html' 且 strict 为 false；用户深链接到 users/[id] 动态 SSR 的 /users/42。在静态托管上该请求……",
    "options": [
      "提供 fallback 外壳，随后客户端路由接管",
      "由托管返回硬 404",
      "自动在边缘运行服务器 load",
      "重定向到 /users"
    ],
    "correctIndex": 0,
    "explanation": "fallback 将未知路径转为 SPA 外壳。因此水合后的数据 load 必须在客户端工作，或访问外部 API。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "ssr-prerendering"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Vitest 片段：import { load } from './+page.server.js'; vi.mock('$env/dynamic/private', () => ({ env: { KEY: 'test' } })); 模拟了什么，为什么？",
    "options": [
      "数据库驱动，以避免 CI 网络",
      "Playwright 的浏览器",
      "SvelteKit env 模块，因为单元测试不在 SvelteKit 服务器上下文中运行",
      "仅浏览器使用的 fetch"
    ],
    "correctIndex": 2,
    "explanation": "env 模块由 SvelteKit/Vite 插件解析。模拟它们可将纯粹的 load 逻辑与部署配置隔离。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "environment-variables"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Playwright 配置片段：use: { baseURL: 'http://localhost:4173' }，webServer 命令 'npm run build && npm run preview'。测试中 page.goto('/login') 访问……",
    "options": [
      "Vite 开发服务器 5173 端口",
      "已部署的预发布 URL",
      "端口 4173 上的生产预览服务器",
      "adapter-node 构建输出服务器"
    ],
    "correctIndex": 2,
    "explanation": "预览提供已构建应用，比开发更接近生产。baseURL 让相对路由的 goto 调用对它生效。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "代码：type Params = import('./$types').RouteParams; 位于 src/routes/blog/[slug]/+page.server.js，用于 load({ params }: { params: Params })。params.slug 的类型是……",
    "options": [
      "string，由 [slug] 段名派生",
      "number，因为 slug 看起来像数字",
      "{ slug: string } 嵌套对象",
      "unknown，需要断言转换"
    ],
    "correctIndex": 0,
    "explanation": "生成的 RouteParams 反映路由的段名。它不会把值窄化到 string 之外（matcher 不改变 TS 类型）。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "app.d.ts：interface Error { message: string; code: string } 位于 declare namespace App 内。该类型出现在哪里？",
    "options": [
      "仅 handleError 返回类型文档中",
      "cookies.get 返回类型中",
      "无处使用；App.Error 被忽略",
      "$page.error 和 +error.svelte props 中，因此 error.code 有类型"
    ],
    "correctIndex": 3,
    "explanation": "自定义 App.Error 定义了跨 load、端点和错误页面的错误体契约。使其与 handleError 返回的内容保持同步。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "代码：await goto('/dashboard', { replaceState: true }) 位于登录提交后。历史记录中的登录 URL……",
    "options": [
      "保留在历史中 dashboard 的下方",
      "被 /dashboard 替换，因此 Back 不会返回登录表单",
      "从服务器会话中移除",
      "用作刷新时的重定向目标"
    ],
    "correctIndex": 1,
    "explanation": "replaceState 替换当前历史条目而非压入。它是登录后/提交后导航的标准选择。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "forms"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "片段：<a href='/slow' data-sveltekit-preload-code='off'> 在桌面端被悬停。SvelteKit 仍会……",
    "options": [
      "永不加载该路由的 JS 分块",
      "在点击导航时运行慢路由的 load，只是没有悬停代码预加载",
      "整页重载获取页面 HTML",
      "完全跳过其 load 函数"
    ],
    "correctIndex": 1,
    "explanation": "preload-code='off' 只禁用预加载 JS 分块。点击仍执行正常的客户端导航和数据加载。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "代码：export async function load({ fetch, signal }) { const r = await fetch('/api/x', { signal }); return { x: await r.json() }; } 用户在 fetch 中途离开。r.json() 结果……",
    "options": [
      "为旧页面返回部分 JSON",
      "在新页面自动重试",
      "在 +error.svelte 中抛出 error(404)",
      "fetch 以 AbortError 拒绝，SvelteKit 将其处理为已取消的导航"
    ],
    "correctIndex": 3,
    "explanation": "把 load 的 signal 传下去可传播取消。新导航取代的已中止 load 会被 SvelteKit 安静处理。",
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
    "question": "代码：depends('app:theme'); export const load = () => ({ theme: 'dark' }); 位于根 +layout.js，某组件调用 invalidate('app:theme')。效果……",
    "options": [
      "根布局 load 重新运行，theme 更新传播到各页面",
      "只有页面 load 重新运行",
      "整个文档重载",
      "什么都不发生，depends 仅在页面 load 中有效"
    ],
    "correctIndex": 0,
    "explanation": "depends() 在布局 load 中同样有效。定向失效会重新运行恰好声明了该键的 load。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "片段：const { data } = await parent(); 位于根路由 +layout.server.js。parent() 解析为……",
    "options": [
      "页面 load 的数据（子在父之上）",
      "locals 与 cookies 合并",
      "空对象，因为根布局上方没有布局",
      "需要 try/catch 的抛出错误"
    ],
    "correctIndex": 2,
    "explanation": "根没有祖先，因此 parent 数据为空。在那里调用 parent() 无害但无意义。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "layouts-and-pages"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "代码：<form method='GET' action='/search'><input name='q'></form> 在无 JS 浏览器中以 q=hats 提交。搜索页 load 看到……",
    "options": [
      "request.formData().get('q')",
      "没有 q，因为 GET 表单需要 enhance",
      "url.searchParams.get('q') === 'hats'",
      "来自 action 的 form prop"
    ],
    "correctIndex": 2,
    "explanation": "GET 表单以查询字符串导航；load 从 url 读取它们。Action 只支持 POST，因此 GET 搜索应放在 load 而非 action。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "代码：const tags = data.getAll('tag'); data 是名为 'tag' 的复选框的 FormData，一个都未勾选。tags 是……",
    "options": [
      "空数组",
      "[null]",
      "undefined",
      "['']，一个空字符串"
    ],
    "correctIndex": 0,
    "explanation": "getAll 在无匹配时返回 []。用长度检查守卫，而不是基于真值假设。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "片段：if (result.type === 'redirect') await goto(result.location); 位于同时调用 update() 的自定义 enhance 结果处理程序中。最佳做法……",
    "options": [
      "总是在 goto 前调用 update()",
      "把 redirect 转成 failure 结果",
      "为保险调用两次 applyAction",
      "让默认处理执行 redirect；仅对自己处理的 success/failure 结果调用 update()"
    ],
    "correctIndex": 3,
    "explanation": "applyAction 已经实现 redirect 导航。自定义处理程序不应在 update() 后用手动 goto 与之对抗。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "代码：export const actions = { default: async () => { redirect(303, '/done'); } }，但抛出语句在 try { ... } catch { return fail(400, { error: 'x' }); } 内。用户提交有效数据……",
    "options": [
      "redirect 胜出，因为它先抛出",
      "redirect 也落入 catch 并成为失败，除非重新抛出 Redirect",
      "SvelteKit 在 catch 运行前解包它",
      "对 redirect 会跳过 try 块"
    ],
    "correctIndex": 1,
    "explanation": "Redirect 是抛出的控制对象；粗心捕获会吞掉它。重新抛出 instanceof Redirect 的对象（或让 kit 辅助函数穿过）。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "端点片段：export function GET({ request }) { return text(request.headers.get('accept-language') ?? 'en'); } 从 '@sveltejs/kit' 导入 text。响应内容类型……",
    "options": [
      "自动 application/json",
      "text/plain（除非你覆盖 headers）",
      "像页面一样的 text/html",
      "取决于 Accept 头"
    ],
    "correctIndex": 1,
    "explanation": "text() 设置纯文本内容类型。选择 HTML 或 JSON 响应需通过辅助函数或手动 headers 显式完成。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "代码：export async function PUT({ request }) { const b = await request.json(); ... } 客户端向仅导出 GET 和 POST 的路由发送 PUT。SvelteKit 响应……",
    "options": [
      "404，因为路由不存在",
      "把 POST 作为兜底运行",
      "501 Not Implemented",
      "405 Method Not Allowed"
    ],
    "correctIndex": 3,
    "explanation": "已知路由缺少方法处理程序会产生 405。404 保留给未匹配的路径。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "片段（+page.server.js load）：setHeaders({ 'cache-control': 'public, max-age=60' })。这为……设置头。",
    "options": [
      "本次页面渲染的文档响应",
      "永久设置每个静态资源",
      "仅 fetch() 子请求",
      "客户端路由器缓存"
    ],
    "correctIndex": 0,
    "explanation": "setHeaders 标记当前响应。随后 CDN 缓存会根据适配器/托管规则应用于该响应。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "deployment"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "代码：cookies.set('theme', 'dark', { path: '/', maxAge: 60 * 60 * 24, sameSite: 'lax' }); 位于服务器 load。浏览器存储 theme……",
    "options": [
      "直到浏览器关闭（会话 cookie）",
      "永久，除非删除",
      "一天，适用于 / 路径下，在顶级跨站 GET 时发送",
      "仅 https 页面，因为 secure 默认开启"
    ],
    "correctIndex": 2,
    "explanation": "maxAge（秒）使它持久化；没有 secure 时也可通过 http 传输。Path 和 SameSite 限定发送范围。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "代码：const session = cookies.get('session'); const user = session ? await db.userBySession(session) : null; event.locals.user = user; 位于 handle，随后 load 读取 locals.user。匿名访客的 locals.user 是……",
    "options": [
      "undefined，因为 handle 提前返回",
      "数据库查找抛出的错误",
      "null，每个请求都显式设置",
      "上一位访客缓存的用户"
    ],
    "correctIndex": 2,
    "explanation": "每条代码路径都设置 locals 可避免泄漏过时身份。以空键为索引的模块级缓存是跨用户泄漏隐患。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "cookies-and-session"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "配置：kit: { csrf: { checkOrigin: true } }，跨站 POST 表单提交到 action。SvelteKit 响应……",
    "options": [
      "403 Forbidden，因为 Origin 与 Host 不匹配",
      "带着警告运行 action",
      "重定向到 /403",
      "仅需要 Referer 头"
    ],
    "correctIndex": 0,
    "explanation": "Origin 检查默认阻止经典 CSRF 表单 POST。合法跨源表单 POST 需要显式的 origin/可信代理配置。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "form-actions"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "片段：kit: { files: { hooks: { server: 'src/server/hooks.server.js' } } } 效果……",
    "options": [
      "把所有路由移到 src/server 下",
      "默认禁用 hooks",
      "改变测试发现",
      "从自定义路径而非 src/hooks.server.js 加载 hooks"
    ],
    "correctIndex": 3,
    "explanation": "kit.files 重新指向框架入口文件。任何相对导入 hooks 的地方必须一致使用新位置。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "hooks"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "代码：import { env } from '$env/dynamic/public'; console.log(Object.keys(env)) 位于服务器 load，已设置 PUBLIC_X=1 和 SECRET=2。记录的键包括……",
    "options": [
      "PUBLIC_X 和 SECRET 两者",
      "仅 PUBLIC_X（以及其他 PUBLIC_ 变量）",
      "所有 process.env 键",
      "无；dynamic public 仅客户端可用"
    ],
    "correctIndex": 1,
    "explanation": "Dynamic public 即使对服务器代码也只暴露 public 前缀变量。私有值属于 $env/dynamic/private。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "构建片段：export const prerender = true; 位于根 +layout.js，子 +page.server.js load 返回 { secret: process.env.TOKEN }，仅用于调用内部 API。预渲染文件包含……",
    "options": [
      "不含机密，因为预渲染会剥离服务器返回",
      "load 返回的任何内容，因为预渲染输出是已发布的静态内容",
      "仅 TOKEN 的哈希",
      "机密仅在 __data.json 中，从不在 HTML 中"
    ],
    "correctIndex": 1,
    "explanation": "预渲染的数据请求与任何页面资源一样是静态文件。只从预渲染 load 返回可安全公开的数据。",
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
    "question": "代码：throw error(418, { message: 'Teapot', hint: 'try coffee' }) 位于 load，+error.svelte 执行 let { status, error } = $props()。error.hint 是……",
    "options": [
      "被剥离；仅 message 存活",
      "名为 hint 的独立 prop",
      "仅开发中可见",
      "可用（自定义响应体被透传），如果自定义则按 App.Error 定类型"
    ],
    "correctIndex": 3,
    "explanation": "error() 响应体会把自定义字段传给错误组件。生产环境净化的是意外异常消息，而非有意设置的 error() 响应体。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "typescript"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "片段：<input id='email' type='email' required bind:value={email}> 位于无外围 label 的表单中。无障碍问题……",
    "options": [
      "该控件没有来自 label 的可访问名称，因此辅助技术播报不良",
      "没有 label 时 bind:value 失败",
      "SvelteKit 中表单无法提交",
      "没有 onMount 时 type=email 无效"
    ],
    "correctIndex": 0,
    "explanation": "Label（通过 for/id 或包裹）提供可访问名称。Playwright 的 getByLabel 也依赖它。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "testing"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "代码：adapter: adapter({ fallback: '200.html', strict: false }) 来自 adapter-static，应用使用依赖服务器 load 数据库查询的 [id] 页面。在静态托管上深链接 /items/9……",
    "options": [
      "在迷你 Node 运行时中运行服务器 load",
      "由静态托管返回 500",
      "提供外壳；基于数据库的服务器 load 无法运行，因此数据必须在水合后或从外部 API 获取",
      "构建时自动预渲染 id 9"
    ],
    "correctIndex": 2,
    "explanation": "静态托管没有服务器运行时。Web worker/边缘适配器是各自独立的选择，有各自的 API 限制。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "CI 片段：npm run check && npx vitest run && npm run build && npx playwright test。svelte-check 失败会阻止……",
    "options": [
      "仅 Playwright 步骤",
      "什么也不阻止；check 在 CI 中只是建议",
      "在测试/部署步骤运行前阻止流水线",
      "部署，但不阻止测试"
    ],
    "correctIndex": 2,
    "explanation": "链式命令在失败时短路。置于链条前部意味着把类型错误当作构建门失败。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "代码：const data = await load({ params, fetch: fetched, url, parent: async () => ({}) } satisfies PageServerLoad 事件形状...)，vi.fn fetch 解析为 { ok: false, status: 500, json: async () => ({}) }。在 !ok 时调用 error(502) 的 load……",
    "options": [
      "抛出 502 HttpError，测试可用 rejects.toThrow / 状态检查断言",
      "把 JSON 响应体作为数据返回",
      "被 mock 吞掉",
      "成为 fail(502) 的表单状态"
    ],
    "correctIndex": 0,
    "explanation": "error() 抛出；单元测试断言该抛出。fail() 只存在于 action 中，返回的是表单状态。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "testing",
      "error-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "片段：import type { Actions } from './$types'; const actions = { default: async () => fail(400, { e: 1 }) } satisfies Actions; 页面组件 form prop 类型包含……",
    "options": [
      "仅默认 action 的成功类型",
      "PageData 加 locals",
      "string，因为 fail 负载无类型",
      "所有 action 的成功返回与 fail() 负载的联合"
    ],
    "correctIndex": 3,
    "explanation": "ActionData 推断联合了 action 的返回形状，使 form?.error 有类型。satisfies Actions 在不扩大形状的情况下检查它。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "form-actions"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "代码：const { page } = await import('$app/state'); $effect(() => { document.title = page.url.pathname; }); 位于 Svelte 5。导航时标题 effect……",
    "options": [
      "只运行一次，像 onMount",
      "重新运行，因为 page.url 是来自 $app/state 的响应式状态",
      "只在整页重载时重新运行",
      "因 $app/state 需要 Svelte 4 stores 而抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 应用可读取响应式的 $app/state page 对象。跟踪 pathname 的 effect 会在路由变化时重新运行。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "typescript"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "SvelteKit service worker 的注册由配置中的什么控制？",
    "options": [
      "<link rel='serviceworker'> 标签",
      "仅 PWA 插件",
      "kit.serviceWorker.register（默认 true），worker 位于 src/service-worker.js",
      "仅部署响应头"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit 在存在时构建并注册 src/service-worker.js。其生命周期（install/activate/fetch）是标准的 Web 平台行为。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "kit.version.name 和 kit.version.pollInterval 配置什么？",
    "options": [
      "嵌入构建输出的版本标记，以及客户端轮询新部署的频率",
      "Node 引擎版本范围",
      "会话 cookie 版本控制",
      "静态资源的 Cache-Control"
    ],
    "correctIndex": 0,
    "explanation": "版本轮询让长生命周期标签页检测新部署并安全地重载分块。轮询间隔在时效性与请求量之间权衡。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "kit.csp 配置什么？",
    "options": [
      "Cookie SameSite 默认值",
      "CORS 允许的源",
      "TypeScript 严格程度标志",
      "注入到响应的 Content-Security-Policy 指令（及仅报告模式）"
    ],
    "correctIndex": 3,
    "explanation": "除非另有配置，CSP 按响应发出，并可为内联脚本提供 nonce。严格策略必须把你的脚本和样式列入白名单。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "哪个配置设置 adapter-node 在代理后为表单源检查所信任的对外可见源？",
    "options": [
      "仅 kit.csrf.checkOrigin = false",
      "与公开 URL 匹配的环境变量 ORIGIN（以及转发头处理）",
      "仅 Host 头就足够",
      "PUBLIC_ORIGIN 环境前缀"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node 重建请求源；ORIGIN 将其钉住，使 checkOrigin 比较在 TLS 终止代理后通过。",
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
    "question": "paths.assets 配置了什么而 paths.base 没配置？",
    "options": [
      "路由器基础路径",
      "不可变静态资源的 CDN/基础 URL 前缀，与应用的 URL 路径分开",
      "API 端点前缀",
      "构建输出目录"
    ],
    "correctIndex": 1,
    "explanation": "assets 把静态交付与页面路由分离，适合与 CDN 配合。base 仍控制应用自身提供的位置。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "src/app.html 的 %sveltekit.head% 和 %sveltekit.body% 占位符有何用途？",
    "options": [
      "仅生产构建中替换的占位符",
      "service worker 注册的槽位",
      "预渲染爬取指令",
      "SvelteKit 在此注入已渲染的 head 内容和应用主体标记的注入点"
    ],
    "correctIndex": 3,
    "explanation": "每个 SvelteKit 应用共享此 HTML 外壳。主题初始化脚本和字体通常放在其 head 中。",
    "docUrl": "https://svelte.dev/docs/kit/project-structure",
    "topics": [
      "sveltekit-config",
      "layouts-and-pages"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "`svelte-kit sync` 会重新生成哪些文件？",
    "options": [
      "生成的路由类型（$types）和 .svelte-kit 下的环境声明",
      "node_modules 许可证",
      "生产构建文件夹",
      "package-lock.json"
    ],
    "correctIndex": 0,
    "explanation": "sync 在 prepare/dev/build 时及路由变更后运行。过期的 $types 是幽灵 PageData 属性错误的常见原因。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "生成的 LayoutData 类型从路由的布局链合并了什么？",
    "options": [
      "仅最近布局的返回",
      "页面 load 的返回也包括",
      "从根布局依次到当前布局的各布局 load 返回",
      "自动包含 locals 字段"
    ],
    "correctIndex": 2,
    "explanation": "LayoutData 累积祖先各 load，正如运行时数据合并。PageData 则在此之上再合并页面 load。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "layouts-and-pages"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "为什么仅用 PageServerLoad 标注 load 会丢失 PageData 的返回类型推断？",
    "options": [
      "PageServerLoad 禁止对象返回",
      "推断仅在 .svelte 文件中工作",
      "标注会扩大函数类型；satisfies 则检查形状同时保留推断的字面返回",
      "类型按变量而非按函数生成"
    ],
    "correctIndex": 2,
    "explanation": "satisfies PageServerLoad 同时获得检查与推断。纯标注是新 load 字段在页面中“不存在”的经典原因。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "load-functions"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "路由 matcher 在 match(param) 中把参数收到的是什么？",
    "options": [
      "该参数的原始字符串段值",
      "所有 params 作为对象",
      "完整的 URL 对象",
      "布尔强制转换后的值"
    ],
    "correctIndex": 0,
    "explanation": "Matcher 纯粹根据段字符串决策。它们是同名路由段语法的运行时搭档。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "可选参数 [[lang]] 能否出现在必填段之间，例如 [[lang]]/about/[id]？",
    "options": [
      "可选参数只能作为最后一段合法",
      "每条路由只能有一个可选参数，且在末尾",
      "它会使 [id] 也变成可选",
      "可以；可选段可放在任何位置，缺失时 params.lang 为 undefined"
    ],
    "correctIndex": 3,
    "explanation": "支持任意位置的可选段；缺失时 params 为 undefined。嵌套可选段是本地化前缀的建模方式。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "当本来有效的 URL 完全不匹配任何路由时发生什么？",
    "options": [
      "总是显示浏览器内置的 404",
      "SvelteKit 以 404 状态渲染最近的 +error.svelte（没有更近时用根兜底）",
      "状态 200 的空白页",
      "自动重定向到首页"
    ],
    "correctIndex": 1,
    "explanation": "未匹配路径是由最近边界处理的错误。根 +error.svelte 是最后的兜底。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "用 @ 进行布局重置如何与错误边界交互？",
    "options": [
      "@ 只重置 CSS，不影响错误渲染",
      "重置布局（+layout@root.svelte 或 +page@segment.svelte）也会改变哪个布局包裹该分支的错误",
      "错误页面总是使用根布局，不论如何",
      "@ 会禁用 +error.svelte 继承"
    ],
    "correctIndex": 1,
    "explanation": "@ 重置选定新的布局祖先，错误渲染遵循由此形成的树。这是结构性选择，而非样式选择。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "error-handling"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "文件夹只有 +layout.svelte（没有 +page.js）时，其中的 +page.svelte 把什么作为 data 收到？",
    "options": [
      "Undefined，会导致运行时错误",
      "改为 error prop",
      "布局的 children snippet 作为 data",
      "仅合并的布局 load 数据（布局不返回时为空对象）"
    ],
    "correctIndex": 3,
    "explanation": "没有自身 load 的页面仍会收到继承的布局数据。子路由像往常一样在布局的 children 内渲染。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "load-functions"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "哪对 load 文件能保证数据在初始渲染时在服务器获取，并在客户端变更经失效后再次获取？",
    "options": [
      "返回数据的 +page.server.js load，变更后用 invalidate()/invalidateAll() 刷新",
      "直接访问私有数据库的通用 load",
      "用全局 fetch 的 onMount 获取",
      "返回机密的布局 +layout.js"
    ],
    "correctIndex": 0,
    "explanation": "服务器 load 在客户端导航时也会在服务器运行（经数据请求）。私有数据库访问天然只留在服务器。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "客户端导航期间，服务器 load 为浏览器返回什么？",
    "options": [
      "完整的已渲染 HTML 文档",
      "仅页面的 JS 分块",
      "序列化的数据响应（__data.json 样式），供路由器消费，而非完整 HTML",
      "强制 SSR 的重定向"
    ],
    "correctIndex": 2,
    "explanation": "客户端路由为服务器 load 获取数据负载。这就是为何数据虽到达、服务器机密/函数从不到达浏览器。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "navigation"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "何时应优先用 depends() 而非隐式依赖某个被获取的 URL？",
    "options": [
      "depends 取代 fetch 的 URL 跟踪",
      "仅在端点中",
      "当 load 的新鲜度与逻辑事件（如 'cart'）而非单个 URL 绑定，或多个 URL 共享同一触发器时",
      "想禁用失效时"
    ],
    "correctIndex": 2,
    "explanation": "命名依赖把刷新触发器与单个请求 URL 解耦。被获取的 URL 无论如何仍被跟踪。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "默认 action 成功返回 { ok: true } 且未重定向后，form prop 立即包含什么？",
    "options": [
      "action 返回的 { ok: true }，经 applyAction 应用到页面",
      "null；只有失败才设置 form",
      "提交的 FormData",
      "重定向位置字符串"
    ],
    "correctIndex": 0,
    "explanation": "成功返回也会填充 form。变更后重定向（PRG）仍是更好的模式，但返回值的合法状态也是状态。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "为什么只在浏览器中验证对表单 action 不够？",
    "options": [
      "浏览器在 POST 时禁用验证",
      "SvelteKit 会剥离经客户端验证的字段",
      "验证状态无法序列化",
      "任何人都可以直接 POST 到 action URL，完全绕过客户端代码"
    ],
    "correctIndex": 3,
    "explanation": "服务器 action 是公开 HTTP 端点。把 FormData 当作不可信输入，服务器端再验证一遍。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "当客户端未发送 multipart 字段时，action 中的 request.formData() 返回什么？",
    "options": [
      "null，调用 get 前需要判空",
      "空 FormData（字段不存在），除非内容类型根本不是表单数据",
      "总是抛出 TypeError",
      "仅命名 action 键"
    ],
    "correctIndex": 1,
    "explanation": "FormData.get 对缺失键返回 null；getAll 返回 []。会抛出的情况是内容类型不匹配。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "端点如何习惯性地表示“资源已创建”？",
    "options": [
      "总是 200 并带 { created: true }",
      "返回状态 201 及已创建资源的 Response（例如 json(data, { status: 201 })）",
      "302 重定向到列表页",
      "抛出 error(201)，因为 error() 接受任何状态码"
    ],
    "correctIndex": 1,
    "explanation": "REST 语义由你在处理程序中实现。error() 只用于真正的 HTTP 错误（4xx/5xx）。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "从端点处理程序返回 redirect() 做什么？",
    "options": [
      "像 load 中一样抛出 Redirect",
      "渲染错误页面",
      "无效；端点不能重定向",
      "产生一个客户端跟随的重定向 Response，适合 POST 端点之后使用"
    ],
    "correctIndex": 3,
    "explanation": "端点的 redirect() 是 Response 辅助函数，不同于在 load/action 中抛出。两者最终都是 HTTP 重定向。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "navigation"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "为什么公开 GET 资源端点可能需要显式缓存头？",
    "options": [
      "SvelteKit 不添加缓存语义；没有头时中间方/浏览器会应用启发式或无缓存",
      "端点默认永久缓存",
      "适配器总是设置 CDN 缓存",
      "json() 会自动添加 max-age"
    ],
    "correctIndex": 0,
    "explanation": "CDN 后的公开 GET 端点需要审慎的 Cache-Control。已认证响应通常应为 private/no-store。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "deployment"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "handleFetch 收到什么使它能区分内部 SSR 调用与外部调用？",
    "options": [
      "仅响应",
      "event.locals 对象",
      "正在发起的请求（带其 URL 和 headers）以及可委托的 fetch",
      "调用方的路由 id"
    ],
    "correctIndex": 2,
    "explanation": "handleFetch 检查/重写出发的 load fetch。它是出站请求的服务器端拦截点。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "data-fetching"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "src/hooks.client.js 的 handleError 相对于服务器 handleError 的窄职责是什么？",
    "options": [
      "渲染 +error.svelte 组件",
      "客户端错误后设置 cookies",
      "把浏览器中发生的错误（水合、客户端导航）报告/记录到你的错误追踪器",
      "替代服务器端日志"
    ],
    "correctIndex": 2,
    "explanation": "两个 hook 都负责报告；都不负责渲染。渲染是 +error.svelte 的工作，报告是 hook 的工作。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "页面设置 csr=false 但保留 ssr=true 时，SSR 输出会怎样？",
    "options": [
      "发送服务器渲染的 HTML，该页面没有客户端 JavaScript 水合",
      "水合仍运行，只是更慢",
      "页面自动成为静态文件",
      "全站所有链接都变成整页重载"
    ],
    "correctIndex": 0,
    "explanation": "csr=false 为该路由发送完成态 HTML，JS 成本为零。此后交互必须来自原生 HTML/表单或嵌套的启用 csr 路由。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "哪种组合产生由 adapter-static fallback 提供的预渲染 SPA 外壳？",
    "options": [
      "仅 prerender=true 配 adapter-node",
      "每个页面 csr=false",
      "trailingSlash='always' 配 strict true",
      "根 ssr=false 配 prerender=true（或 'auto' 爬取），并配置 adapter-static fallback"
    ],
    "correctIndex": 3,
    "explanation": "外壳预渲染一次；深链接经 fallback 由客户端路由器启动。内容数据随后在浏览器中或从 API 加载。",
    "docUrl": "https://svelte.dev/docs/kit/single-page-apps",
    "topics": [
      "ssr-prerendering",
      "adapters"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "kit.prerender.crawl=false 做什么？",
    "options": [
      "完全禁用预渲染",
      "停止通过跟随链接发现页面；只预渲染显式 entries",
      "阻止搜索引擎爬取",
      "让动态路由静默失败"
    ],
    "correctIndex": 1,
    "explanation": "关闭爬取适合通过 entries() 枚举页面的应用。否则链接发现是预渲染目标的默认来源。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "ssr-prerendering"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "kit.prerender.handleHttpError='warn' 在构建期间改变什么？",
    "options": [
      "忽略所有 HTTP 错误，包括 load 中的 500",
      "被爬取/预渲染的 4xx-5xx 响应记录警告而非让构建失败",
      "把错误转为重定向",
      "抑制生产运行时错误"
    ],
    "correctIndex": 1,
    "explanation": "它是构建期严格程度的拨盘。保持 'fail' 可在部署前捕获断裂链接和抛出错误的预渲染。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "error-handling"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "为什么动态 public 环境变量与静态托管配合时要格外谨慎？",
    "options": [
      "静态托管会自动在运行时注入环境变量",
      "PUBLIC_ 变量由托管逐请求读取",
      "适配器按环境重写代码包",
      "静态 public 值在构建时烘焙；更改它们需要重建并重新部署站点"
    ],
    "correctIndex": 3,
    "explanation": "一次构建 = 一套静态 public 值。运行时变化的公开配置需要动态模块或配置端点。",
    "docUrl": "https://svelte.dev/docs/kit/$env-static-private",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "在 SvelteKit 服务器代码中，$env/dynamic/private 与 process.env 有何区别？",
    "options": [
      "它通过类型化模块暴露同一运行时环境，不把机密打包进客户端代码",
      "process.env 把值包含进客户端包",
      "Dynamic private 仅构建期",
      "SvelteKit 中 process.env 不可用"
    ],
    "correctIndex": 0,
    "explanation": "两者都在服务器运行时读取；模块形式是文档化、lint 友好的访问路径。两者都永不发送到浏览器。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "哪个 App 接口定义组件中的 $page.error 形状？",
    "options": [
      "kit.csp 指令",
      "PageData 生成类型",
      "src/app.d.ts 中声明的 App.Error（message 加你的自定义字段）",
      "App.Locals 中的 locals 类型"
    ],
    "correctIndex": 2,
    "explanation": "错误体类型从 App.Error 流入错误组件。保持 handleError 返回的消息与其一致。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "typescript"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "生产环境的 handleError 对包含堆栈跟踪的意外异常应返回什么？",
    "options": [
      "原始 error.message，以帮助访客调试",
      "error.message 加堆栈跟踪响应体",
      "像 { message: 'Internal Error' } 这样的通用消息，细节改为在服务器端记录",
      "状态 200 并隐藏消息"
    ],
    "correctIndex": 2,
    "explanation": "意外错误可能泄漏内部信息（路径、SQL、机密）。展示特定消息的安全方式是有意设置的 error() 响应体。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "hooks"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "action 抛出 redirect() 时 use:enhance 默认做什么？",
    "options": [
      "经 applyAction 导航应用 redirect，无需整页重载",
      "在 +error.svelte 中显示 redirect URL",
      "把它转成 result.type 'failure'",
      "从服务器重载文档"
    ],
    "correctIndex": 0,
    "explanation": "Redirect 结果是 enhance 的一等结果。默认处理像正常成功的 POST-redirect 一样在客户端导航。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "form-actions"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "自定义 enhance 处理程序何时需要 $app/forms 的 deserialize()？",
    "options": [
      "每次默认 enhance 提交",
      "POST 前序列化 FormData",
      "服务器 action 返回 fail() 时",
      "你自己 fetch 一个 action，并必须把特殊的 action 响应信封解析成结果时"
    ],
    "correctIndex": 3,
    "explanation": "基于自定义 fetch 的提交绕过了 applyAction 的解析；deserialize 把它们桥接回类型化结果。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "哪个 cookie 属性可阻止会话 cookie 在跨站 POST 表单提交时发送？",
    "options": [
      "仅 httpOnly",
      "SameSite=Lax（或 Strict）配合源检查",
      "maxAge=0",
      "仅 Path=/app 作用域"
    ],
    "correctIndex": 1,
    "explanation": "SameSite=Lax 会在跨站 POST 时扣留该 cookie，从而削弱 CSRF。httpOnly 针对脚本访问这一不同威胁。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session",
      "form-actions"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "cookies.getAll() 返回了 get() 没有的东西，是什么？",
    "options": [
      "原始 Set-Cookie 头",
      "每个 cookie 的名称/值对（已解码），而不只是一个命名值",
      "仅 httpOnly cookies",
      "仅本次响应设置的 cookies"
    ],
    "correctIndex": 1,
    "explanation": "getAll 适合调试/转发；get(name) 是正常的会话读取。两者看到的都是请求 cookies，而非你刚设置的。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "cookies-and-session"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "导航后标题出现的正确 Playwright 断言风格是什么？",
    "options": [
      "立即 assert(page.content().includes('Dashboard'))",
      "sleep(100ms) 后检查一次",
      "page.waitForTimeout(5000) 后断言",
      "await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()（自动重试）"
    ],
    "correctIndex": 3,
    "explanation": "Web 优先断言会重试到超时，吸收流式/加载时序。固定 sleep 是经典的不稳定测试味道。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Vitest 的 'jsdom'（或 happy-dom）环境对组件测试提供了 'node' 没有的什么？",
    "options": [
      "DOM 实现，使 Svelte 组件可挂载、Testing Library 可查询",
      "带网络的真实浏览器",
      "Node 工作线程",
      "SSR 渲染"
    ],
    "correctIndex": 0,
    "explanation": "使环境与测试种类匹配：load/action 用 node，组件用 DOM 环境，真实浏览器用 Playwright。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "为什么在组件单元测试中要 mock $app/navigation 的 goto？",
    "options": [
      "Node 设计使 goto 在 Vitest 中不可用",
      "组件在测试中永不能导入 $app 模块",
      "goto 对 SvelteKit 运行时执行真实路由，而该运行时在应用外不存在",
      "Mock 只让导航更快"
    ],
    "correctIndex": 2,
    "explanation": "隔离路由器可使组件测试保持关于组件本身。Mock 记录调用而非导航。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "navigation"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "npm run preview 对适配器输出保证什么？",
    "options": [
      "它像生产一样运行 adapter-node start",
      "它在每次请求时重建",
      "它按配置提供生产构建，但不能替代生产中真正的适配器服务器",
      "它仅适用于 adapter-static"
    ],
    "correctIndex": 2,
    "explanation": "预览是对构建输出的本地冒烟测试。生产提供通过适配器完成（node build、平台运行时或静态托管）。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "adapter-cloudflare（Workers）改变了服务器代码可用的 API 中的什么？",
    "options": [
      "服务器代码运行在 Workers 运行时限制下，而非 Node API",
      "它自动预渲染一切",
      "它添加一个数据库",
      "它使环境变量不再需要"
    ],
    "correctIndex": 0,
    "explanation": "平台适配器约束运行时 API（不能假定 Node 流/fs）。可移植代码避免在通用/服务器路径中使用仅 Node 模块。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "adapter-static 选项 precompress 有何用途？",
    "options": [
      "压缩服务器 load 数据",
      "压缩组件 JS 代码",
      "打包整个构建文件夹",
      "生成 .gz/.br 压缩副本供静态托管提供"
    ],
    "correctIndex": 3,
    "explanation": "预压缩资源让简陋的静态托管无需运行时压缩即可提供 gzip/brotli。当托管无法即时压缩时启用。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "除非在代码中覆盖 HOST/PORT，adapter-node 读取哪个环境变量作为端口？",
    "options": [
      "PUBLIC_PORT",
      "进程环境中的 PORT",
      "ADAPTER_PORT",
      "NODE_PORT"
    ],
    "correctIndex": 1,
    "explanation": "容器平台会注入 PORT。硬编码 3000 在这类托管上会失败；默认值是为本地便利而设。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "afterNavigate 收到 beforeNavigate 的 cancel 无法影响的什么？",
    "options": [
      "阻止导航的能力",
      "导航完成后的通知，带 type/from/to 以供分析或滚动处理",
      "fetch 前的目标 load 数据",
      "要设置的 cookies"
    ],
    "correctIndex": 1,
    "explanation": "afterNavigate 负责观察；beforeNavigate 负责守卫。分析/滚动恢复 hook 应放在前者。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "客户端导航时 SvelteKit 如何处理指向外部源的链接？",
    "options": [
      "它获取外部页面并替换进来",
      "它把链接改写为同源代理",
      "它默认阻止外部链接",
      "它让其作为普通浏览器导航；路由器只拦截同应用链接"
    ],
    "correctIndex": 3,
    "explanation": "外部 URL 在应用路由器之外。data-sveltekit-reload 用于你想当作外部对待的同源链接。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "routing"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "默认情况下，正常客户端导航后跟随什么滚动行为？",
    "options": [
      "滚动重置到顶部，除非适用 data-sveltekit-noscroll 或 popstate 恢复",
      "总是保留滚动位置",
      "浏览器仅在重载时按历史条目记忆",
      "必须手动调用 scrollTo(0,0)"
    ],
    "correctIndex": 0,
    "explanation": "回顶部符合文档页面预期；后退/前进会恢复位置。Noscroll 显式让某链接退出。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "invalidateAll() 不做什么？",
    "options": [
      "在客户端导航时重运行活动 load 依赖",
      "刷新布局和页面数据",
      "它不重载文档，也不在活动 load 之外重运行服务器代码",
      "触发对已获取 URL 的重取"
    ],
    "correctIndex": 2,
    "explanation": "它重运行当前路由的 load 图。load 函数外的代码（onMount fetch）不受影响。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "为什么优先于一个默认 action 处理多个按钮，而用命名 action？",
    "options": [
      "默认 action 无法读取 formData",
      "命名 action 跳过 CSRF 检查",
      "?/delete 中的 action 名在服务器端选定处理程序，使每次变更可独立测试",
      "否则多个按钮无法提交同一表单"
    ],
    "correctIndex": 2,
    "explanation": "多个 formaction 按钮加命名 action 是干净的分发模式。单一用途表单用默认 action 即可。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "返回 redirect 链的 GET 端点在静态托管上的代价是什么？",
    "options": [
      "重定向必须由托管编码为静态页面/规则；SvelteKit 无法运行处理程序逻辑",
      "无代价；托管会执行 +server.js",
      "它会预渲染每个重定向目标",
      "适配器会自动生成托管重定向规则"
    ],
    "correctIndex": 0,
    "explanation": "静态托管完全剥离服务器。动态逻辑（重定向、认证）需要服务器/边缘适配器或托管规则。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-static",
    "topics": [
      "adapters",
      "api-endpoints"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "代码：src/routes/[[lang]]/about/+page.svelte 以 /about 访问。params.lang 是……",
    "options": [
      "'about' 被当作 lang 消费",
      "'' 空字符串",
      "404，因为 lang 槽位为空",
      "undefined；可选段匹配为空"
    ],
    "correctIndex": 3,
    "explanation": "可选段在缺失时折叠。/en/about 则会设 lang='en'。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "文件：(auth)/login/+page.svelte 的内容被 (auth)/+layout.svelte 包裹；根 +layout.svelte 有站点标题栏。/login 显示……",
    "options": [
      "只有 auth 布局，跳过根布局",
      "根标题栏加 auth 布局外壳包围登录",
      "只有根标题栏",
      "404，因为路由组需要在组根有页面"
    ],
    "correctIndex": 1,
    "explanation": "路由组布局与祖先布局叠加。路由组去掉的是 URL 段，而非布局嵌套。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "routing"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "片段：export const load = async ({ params }) => { const res = await fetch('/api/posts/' + params.slug); if (res.status === 404) error(404, 'No post'); return { post: await res.json() }; } 位于 +page.js。客户端未知 slug 显示……",
    "options": [
      "空白页，因为通用 load 不能抛出错误",
      "带 404 状态的最近 +error.svelte",
      "把 API JSON 作为页面渲染",
      "表单失败状态"
    ],
    "correctIndex": 1,
    "explanation": "error() 在通用 load 中同样工作并渲染错误边界。这里用 fail() 是错的：这是导航数据，不是表单结果。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "error-handling"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "代码：let { form } = $props(); <p>{form?.error}</p> 位于 fail(400, { error: 'Bad qty' }) 之后。显示的消息是……",
    "options": [
      "改为 +error.svelte 的消息",
      "undefined，因为成功返回会清空 form",
      "formData 的 error 字段",
      "'Bad qty'，来自序列化后的 fail 负载"
    ],
    "correctIndex": 3,
    "explanation": "fail 负载原样落到 form prop 上。这就是行内验证消息的通道。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "片段：export const POST = async ({ request }) => { const { name } = await request.json().catch(() => error(400, 'Bad JSON')); ... } 客户端发送 'not json'。处理程序……",
    "options": [
      "抛出 error(400)，客户端收到 400 错误响应",
      "返回 name=undefined 并继续",
      "吞成 200 空响应体",
      "重定向到表单页面"
    ],
    "correctIndex": 0,
    "explanation": "解析不可信请求体需要失败路径。error() 让端点获得与 load 相同的受控错误语义。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "error-handling"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "代码：export async function handle({ event, resolve }) { event.locals.start = Date.now(); const res = await resolve(event); res.headers.set('x-response-ms', String(Date.now() - event.locals.start)); return res; } 每个响应都获得……",
    "options": [
      "发送到客户端的 locals",
      "自动 cookie",
      "x-response-ms 计时头",
      "仅端点响应"
    ],
    "correctIndex": 2,
    "explanation": "在 handle 中装饰已解析的 Response 同样适用于页面和端点。locals 全程只留在服务器。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "片段：export const prerender = true; 位于 src/routes/+layout.js，子路由导出 prerender=false，孙路由未声明。孙路由是否预渲染……",
    "options": [
      "是：根 true 覆盖子 false",
      "是：未声明重置为 true",
      "否：最近显式祖先设置（false）决定其子树",
      "因选项冲突而构建失败"
    ],
    "correctIndex": 2,
    "explanation": "页面选项沿布局链最近优先解析。某节区可有意退出根的预渲染。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "layouts-and-pages"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "代码：import { building } from '$app/environment'; export const load = () => building ? { posts: [] } : fetchPosts(); 仅在预渲染构建中使用。building 是……",
    "options": [
      "预渲染/构建执行时为 true，正常运行时为 false",
      "仅开发中为 true",
      "水合后在客户端为 true",
      "SvelteKit 中总是 false"
    ],
    "correctIndex": 0,
    "explanation": "building 标志区分构建期执行与提供服务。用它守卫仅构建期的工作可避免开发/生产意外。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "ssr-prerendering"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "片段错误：export const prerender = true; 放在 +page.svelte <script> 模块而非 +page.js 内。路由行为……",
    "options": [
      "放错导出导致构建错误",
      "不带 JS 数据地预渲染",
      "完全禁用页面",
      "选项被忽略；应用默认预渲染行为"
    ],
    "correctIndex": 3,
    "explanation": "选项由路由器从 load/服务器文件中读取。组件导出对该机制不可见，静默无效。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "代码：await invalidateAll(); 位于成功、无 enhance 的 POST 重定向到 /items 之后。Items load……",
    "options": [
      "提供过期的已缓存 items",
      "到达时重新运行最新数据，显示新条目",
      "仅在 onMount 组件中运行",
      "因 invalidateAll 需要键而失败"
    ],
    "correctIndex": 1,
    "explanation": "变更后完全失效是安全的（虽然更重)。重定向再失效是标准 PRG 刷新。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "data-fetching"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "代码：const res = await fetch('/api/me'); 位于通用 load 中，客户端导航期间发送凭据……",
    "options": [
      "无 cookies；端点看到匿名用户",
      "SvelteKit fetch 默认对同源发送 cookies",
      "仅手动添加头时才发送 cookies",
      "来自 locals 的 Basic auth"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit fetch 在两种环境中都会为同源调用转发凭据。手动复制 cookie 是 bug 滋生之处。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "片段：depends('me'); const user = await fetch('/api/me').then(...) 位于根布局 load；设置页在编辑资料后调用 invalidate('me')。标题栏（根布局）显示……",
    "options": [
      "过时用户，直到硬重载",
      "只有设置页更新",
      "整文档重载",
      "下一 load 周期重取用户，更新标题栏"
    ],
    "correctIndex": 3,
    "explanation": "布局级命名依赖正是共享外壳刷新的方式。页面局部的 invalidate(url) 会漏掉它。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "代码：<button formaction='?/publish' formmethod='post'>Publish</button> 覆盖表单的 action。提交运行……",
    "options": [
      "publish 命名 action",
      "表单的默认 action",
      "两个 action 依次运行",
      "GET 端点"
    ],
    "correctIndex": 0,
    "explanation": "每按钮 formaction 为该提交选定命名 action。一个表单可用这种方式承载多个意图。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "代码：export async function GET({ cookies }) { return json({ theme: cookies.get('theme') ?? 'light' }); } 匿名请求返回……",
    "options": [
      "{ theme: undefined } 序列化错误",
      "401，因为缺少 cookie",
      "{ theme: 'light' }",
      "删除 Set-Cookie"
    ],
    "correctIndex": 2,
    "explanation": "在处理程序中为缺失 cookie 提供默认值与 load 模式一致。端点通过 event 收到相同的 cookies 辅助对象。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "片段：组件中 await goto('/search?q=hats')，目标 load 读取 url.searchParams.get('q')。它收到……",
    "options": [
      "undefined；goto 会剥离查询字符串",
      "formData 的 q",
      "'hats'",
      "哈希片段"
    ],
    "correctIndex": 2,
    "explanation": "goto 导航携带完整 URL，包括搜索参数。Load 照常从 url 参数读取它们。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation",
      "load-functions"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "代码：export const config = { trailingSlash: 'always' } 误放在 +page.js 而非单独的页面选项导出中。效果……",
    "options": [
      "被忽略；trailingSlash 必须是独立的 export const trailingSlash = 'always'",
      "逐页应用尾随斜杠",
      "仅构建警告，仍会应用",
      "覆盖布局设置"
    ],
    "correctIndex": 0,
    "explanation": "页面选项是单独的命名导出，而不是配置对象。放错位置会静默失败，因此需要仔细审查。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "sveltekit-config"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "片段：const { data } = $props(); {#if data.session}...{/if} 位于服务器 load 在登出时返回 { session: undefined } 的页面。登出渲染……",
    "options": [
      "读取 undefined.session 抛出错误",
      "显示已登录分支",
      "服务器 load 必须改为抛出重定向",
      "渲染假值分支（session undefined 被序列化为缺失）"
    ],
    "correctIndex": 3,
    "explanation": "返回 undefined 字段是正常的登出形状。应基于它们分支，而不是假定其存在。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "layouts-and-pages",
      "cookies-and-session"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "代码：export function GET() { return new Response('ok', { headers: { 'content-type': 'text/plain', 'cache-control': 'public, max-age=3600' } }); } 位于 /health。CDN 缓存……",
    "options": [
      "什么都不缓存；端点忽略缓存头",
      "按头缓存健康响应一小时",
      "仅开发中缓存",
      "适配器覆盖为 no-store"
    ],
    "correctIndex": 1,
    "explanation": "公开端点上的显式缓存头会被中间方遵循。健康端点是经典的可缓存案例。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "deployment"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "片段：page.goto('/login'); await page.getByLabel('Email').fill('a@b.c'); await page.getByRole('button', { name: 'Sign in' }).click(); await expect(page).toHaveURL(/dashboard/); 这覆盖了……",
    "options": [
      "load 函数的单元测试",
      "真实浏览器中的端到端登录流程",
      "jsdom 中的组件渲染",
      "PageData 的类型检查"
    ],
    "correctIndex": 1,
    "explanation": "Playwright 驱动已构建的浏览器应用，包括 cookies 和 action。单元/组件测试位于这一层级之下。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "代码：import { render, screen } from '@testing-library/svelte'; render(Page, { props: { data: { items: [] } } }); screen.getByText('No items') 通过的条件是……",
    "options": [
      "服务器 load 先运行了",
      "Playwright 启动了浏览器",
      "svelte-check 批准了 props",
      "组件为空数据渲染其空状态"
    ],
    "correctIndex": 3,
    "explanation": "组件测试直接喂入 props。它们验证标记分支，而非路由/数据管道。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "layouts-and-pages"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "片段：const res = await load({ params: { slug: 'x' }, parent: async () => ({}), fetch, url, cookies: fakeCookies, isDataRequest: false, request, setHeaders, depends, untrack } as any); 测试中为何用 'as any'？……",
    "options": [
      "手动构造完整 event 很冗长，所以测试把按 load 所读形状裁剪的最小桩断言为任意类型",
      "因为 load 在生产中需要 any",
      "Vitest 文件中 TypeScript 被禁用",
      "运行时 event 是字符串"
    ],
    "correctIndex": 0,
    "explanation": "部分 event 桩在测试中很务实；断言可让焦点保持在行为上。生产代码应改用 satisfies 标注的签名。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "代码：export const GET: RequestHandler = async ({ params }) => json({ id: params.id }); 路由为 /api/items/[id]。params.id 的 TS 类型是……",
    "options": [
      "number",
      "自定义 matcher 类型的 RouteParams['id']",
      "string（来自生成的路由参数）",
      "除非断言否则为 any"
    ],
    "correctIndex": 2,
    "explanation": "生成的处理程序类型把参数从段名派生为字符串。需要时在处理程序中按数字解析/验证。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "api-endpoints"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "配置片段：paths: { base: '/app', assets: 'https://cdn.example.com/app' } 配 adapter-node。HTML 中的资源 URL 指向……",
    "options": [
      "一切指向 CDN，包括页面",
      "assets 时忽略 base",
      "静态资源指向 CDN 前缀；页面 URL 仍在 /app 下",
      "无前缀相对 assets"
    ],
    "correctIndex": 2,
    "explanation": "分离 assets/base 用于 CDN 支撑的部署。忘记 assets 会使不可变资源留在源站。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "代码：<a href='/settings#profile' data-sveltekit-noscroll> 在已向下滚动时被点击。导航……",
    "options": [
      "不滚动到顶部地改变路由/哈希",
      "重载文档",
      "剥离哈希",
      "忽略该链接"
    ],
    "correctIndex": 0,
    "explanation": "noscroll 让页内跳转退出回顶部。哈希锚点还会结合滚动恢复规则。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "片段：const userId = data.get('userId')?.toString(); if (!userId) return fail(400, { error: 'Missing userId' }); 位于删除 action。字段缺失得到……",
    "options": [
      "404 错误页面",
      "空成功结果",
      "抛出的 TypeError",
      "页面行内渲染的 400 表单失败"
    ],
    "correctIndex": 3,
    "explanation": "FormData.get 对缺失字段返回 null；?.toString() 对其加守卫。fail() 将其呈现为预期验证，而非崩溃。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "error-handling"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "代码：throw redirect(307, '/login?next=' + url.pathname) 位于根 +layout.server.js，用于匿名访问 /settings。浏览器落到……",
    "options": [
      "登录后自动 /settings",
      "/login?next=/settings，并保留方法语义",
      "显示 307 细节的错误页面",
      "带 form prop 的登录页"
    ],
    "correctIndex": 1,
    "explanation": "307 重定向保留方法，next 携带登录后 goto 的预期目的地。布局守卫保护整个子树。",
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
    "question": "片段：export async function load({ fetch }) { const [me, posts] = await Promise.all([fetch('/api/me').then(r=>r.json()), fetch('/api/posts').then(r=>r.json())]); return { me, posts }; } 两个 fetch……",
    "options": [
      "按数组顺序依次运行",
      "并发运行；总时间约等于两者中的最大值（而非之和）",
      "第二个等待导航",
      "自动去重为一个请求"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all 并行化独立 load。依次 await 是手写 load 中常见的瀑布 bug。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "load-functions"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "代码：<form method='POST' use:enhance={submitUpdate}>，其中 submitUpdate 返回 async ({ result, update }) => { if (result.type === 'success') { toast('Saved'); await update(); } }。成功时……",
    "options": [
      "页面整页重载",
      "action 运行两次",
      "结果被丢弃",
      "Toast 显示，表单状态无导航地刷新"
    ],
    "correctIndex": 3,
    "explanation": "自定义结果处理加 update() 是 enhance 的甜蜜点：通知加新鲜的表单/布局数据。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "progressive-enhancement",
      "forms"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "片段：data.get('avatar') 是 size 为 0、name 为 '' 的 File，来自未触碰的文件 input（服务器端检查无需 multipart enctype）。可靠的空检查……",
    "options": [
      "file instanceof File && file.size > 0 / file.name !== ''",
      "file === undefined",
      "file 恒等于 null",
      "data.has('avatar') === false"
    ],
    "correctIndex": 0,
    "explanation": "未触碰的文件 input 会提交一个空 File。用大小/名称检查区分“未选文件”与真实上传。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "form-actions",
      "forms"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "代码：export function GET({ url }) { return json({ q: url.searchParams.get('q') }); } 位于 /api/search。GET /api/search（无 q）返回……",
    "options": [
      "{ q: '' } 空字符串",
      "框架 404",
      "{ q: null }",
      "{ q: undefined } 省略键"
    ],
    "correctIndex": 2,
    "explanation": "URLSearchParams.get 缺失时返回 null。若 API 契约需要 '' 或 400，请在处理程序中规范化。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "片段（hooks.server.js）：export const handle = sequence(logRequests, requireAuth); requireAuth 对公开路径自行调用 resolve(event)。对 /protected 的请求遍历……",
    "options": [
      "requireAuth 在 logRequests 之前",
      "两者并行",
      "logRequests，然后 requireAuth 的守卫，然后 resolve",
      "只有 requireAuth（跳过 logRequests）"
    ],
    "correctIndex": 2,
    "explanation": "sequence 顺序即声明顺序，各自包裹下一个 resolve。守卫外侧的日志也能看到被拒响应。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "代码：export const ssr = false; 位于 /editor 的 +page.js，从预渲染首页链接。/editor 首屏（JS 开启）显示……",
    "options": [
      "先显示 SPA 外壳，水合后显示编辑器",
      "立即显示完整服务器 HTML",
      "等适配器运行前为 404",
      "复用首页内容"
    ],
    "correctIndex": 0,
    "explanation": "ssr=false 页面在客户端渲染。若托管是静态的，可配 prerender=true 得到静态外壳。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "ssr-prerendering"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "片段：通用 +page.js load 中读取 import.meta.env.PUBLIC_X，其中 PUBLIC_X=from-dotenv。SvelteKit 惯例是……",
    "options": [
      "import.meta.env.PUBLIC_ 处处完全一致工作",
      "import.meta.env 优先于 $env 模块",
      "两者都向客户端暴露机密",
      "使用 $env 模块；import.meta.env 是 Vite 的接口，PUBLIC_ 变量仍须遵守 SvelteKit 暴露规则"
    ],
    "correctIndex": 3,
    "explanation": "文档化的 $env 模块强制客户端/服务器划分。混用 Vite 环境读取会招致机密意外泄漏。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "sveltekit-config"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "代码：catch (e) { console.error(e); throw error(503, 'Service unavailable'); } 包裹 load 中的支付调用。用户看到……",
    "options": [
      "提供方原始异常消息",
      "带安全消息的 503 错误页面；细节仅在日志中",
      "空白 200 页面",
      "503 表单失败状态"
    ],
    "correctIndex": 1,
    "explanation": "把上游失败包装成 error() 可净化消息，同时保留状态语义。在服务器端记录原因。",
    "docUrl": "https://svelte.dev/docs/kit/errors",
    "topics": [
      "error-handling",
      "load-functions"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "片段：<label>Email <input name='email' type='email'></label> 位于增强表单内，Playwright getByLabel('Email') 工作，是因为……",
    "options": [
      "Svelte 自动为 input 添加 id",
      "包裹使 label 与控件关联，从而提供可访问命名",
      "Playwright 读取 placeholder 文本",
      "仅 name 属性就创建了 label"
    ],
    "correctIndex": 1,
    "explanation": "显式或隐式 label 关联同时驱动无障碍与按角色/标签的查询。把关联放在标记中，而非 title 属性。",
    "docUrl": "https://svelte.dev/docs/kit/$app-forms",
    "topics": [
      "forms",
      "testing"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "代码：adapter: adapterNode({ out: 'server' }) 配 Dockerfile COPY server ./server。容器启动运行……",
    "options": [
      "npm run dev",
      "生产环境 npm run preview",
      "仅静态文件服务",
      "node server（按你的 CMD），监听 HOST/PORT 环境变量"
    ],
    "correctIndex": 3,
    "explanation": "adapter-node 输出可直接运行的 Node 服务器目录。Docker 只需要正确的启动命令和 PORT/HOST 环境变量。",
    "docUrl": "https://svelte.dev/docs/kit/adapter-node",
    "topics": [
      "adapters",
      "deployment"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "片段：await expect(page.getByRole('button', { name: 'Delete' })).toBeDisabled() 位于 goto('/items/1') 之后，delete 仅所有者可用。这断言……",
    "options": [
      "端到端、授权可见的 UI 状态",
      "action 处理程序的单元行为",
      "Load 返回类型",
      "Cookie 属性"
    ],
    "correctIndex": 0,
    "explanation": "E2E 断言覆盖组合后的应用：认证 cookie、load 与标记。单元测试会直接调用 load/action。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "cookies-and-session"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "代码：type PageData = import('./$types').PageData; const d: PageData = await parent(); 位于页面 load 测试桩中。这里的 PageData 包括……",
    "options": [
      "仅 locals",
      "端点 Response 类型",
      "该路由合并后的布局 + 页面 load 返回",
      "默认无类型的 any"
    ],
    "correctIndex": 2,
    "explanation": "生成的 PageData 是页面组件的数据契约。测试中模拟 parent() 应尊重祖先布局的形状。",
    "docUrl": "https://svelte.dev/docs/kit/project-types",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "片段：export const actions = { default: async ({ locals }) => { if (!locals.user) error(401, 'Sign in'); ... } } 增强表单。匿名提交 result.type 是……",
    "options": [
      "带 401 负载的 'failure'",
      "用户为 null 的 success",
      "带状态 401 的 'error'",
      "无需 error() 配置即重定向到 /login"
    ],
    "correctIndex": 2,
    "explanation": "action 中的 error() 产生错误结果，不同于 fail()。action 内的认证守卫仍须逐个 action 显式设置。",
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
    "question": "代码：const res = await fetch('/api/private', { headers: { cookie: `session=${id}` } }) 位于向自身端点的服务器 load fetch 中。更简单正确的做法……",
    "options": [
      "依靠 SvelteKit fetch 对同源内部调用自动转发 cookies",
      "按原样硬编码 cookie 头",
      "在 JSON 请求体中发送会话",
      "用 localhost 源的全局 fetch"
    ],
    "correctIndex": 0,
    "explanation": "手动转发重复了框架行为并破坏轮换。对内部凭据应信赖所提供的 fetch。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "data-fetching",
      "cookies-and-session"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "片段：export const trailingSlash = 'never'; + 在浏览器中通过链接 href='/docs' 访问 /docs/，客户端路由。路由器……",
    "options": [
      "因文件夹是 docs/ 而 404",
      "总是服务器端重定向",
      "在显示的 URL 中保留斜杠副本",
      "匹配 /docs 路由，并按选项规范化为无尾随斜杠"
    ],
    "correctIndex": 3,
    "explanation": "trailingSlash 管理该路由集合的 URL 规范化。链接仍应写得斜杠一致，避免跳跃。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "page-options",
      "routing"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "代码：if (event.locals.user?.role !== 'admin') return new Response('Forbidden', { status: 403 }); 位于 handle，针对 /admin 路径。非管理员 GET /admin/users 收到……",
    "options": [
      "带 403 +error.svelte 的错误页面",
      "路由前 403 纯文本响应",
      "总是重定向到 /login",
      "页面 load 运行后抛出"
    ],
    "correctIndex": 1,
    "explanation": "在 handle 中返回 Response 会短路。在此渲染样式化错误意味着自己构建 Response。",
    "docUrl": "https://svelte.dev/docs/kit/hooks",
    "topics": [
      "hooks",
      "error-handling"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "片段：kit: { serviceWorker: { register: false } }，且 src/service-worker.js 存在。新访客……",
    "options": [
      "仍经 app.html 脚本注册",
      "不会注册 service worker",
      "仅生产预览时得到 SW",
      "SW 运行但 fetch 处理程序被忽略"
    ],
    "correctIndex": 1,
    "explanation": "退出注册会使 worker 文件休眠。要离线/PWA 缓存时再显式启用。",
    "docUrl": "https://svelte.dev/docs/kit/building-your-app",
    "topics": [
      "sveltekit-config",
      "deployment"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "代码：await goto('/dashboard', { keepFocus: true, noScroll: true }) 位于后台刷新导航之后。焦点/滚动……",
    "options": [
      "重置到顶部并聚焦 body",
      "聚焦页面 <h1>",
      "两者仅适用于 <a> 链接",
      "停留在原处，而非重置到顶部"
    ],
    "correctIndex": 3,
    "explanation": "goto 选项程序化地镜像链接属性。keepFocus/noScroll 适合不应使人迷失的就地刷新。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "片段：return { stream: getSlowData() } 来自 +page.server.js（未 await），页面使用 {#await data.stream}...{/await}。初始 HTML 包含……",
    "options": [
      "待决分支的外壳，随后流式解析的数据",
      "完整数据行内（隐式 await）",
      "404，因为 Promise 无法序列化",
      "等待客户端再次 fetch 前什么都没有"
    ],
    "correctIndex": 0,
    "explanation": "流式 Promise 序列化为稍后解析的占位符。改为 await 会阻塞整个响应。",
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
    "question": "代码：export const DELETE = async ({ params, cookies }) => { if (!cookies.get('session')) error(401); ... } 未认证 DELETE 得到……",
    "options": [
      "204，因为 DELETE 幂等",
      "405 Method Not Allowed",
      "按错误处理为 JSON/纯文本的 401 错误响应，守卫后处理逻辑跳过",
      "重定向到登录页"
    ],
    "correctIndex": 2,
    "explanation": "带 error() 的守卫子句在端点中一致工作。REST 客户端处理的是 401 JSON 而非 HTML 页面。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "api-endpoints",
      "cookies-and-session"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "片段测试：vi.spyOn(console, 'error').mockImplementation(() => {}) 包裹记录失败的 load。用途……",
    "options": [
      "抑制抛出的脏输出",
      "使 error() 返回成功",
      "静默预期的错误日志，保持测试输出干净同时断言行为",
      "禁用 handleError"
    ],
    "correctIndex": 2,
    "explanation": "Spy 隔离单元测试中嘈杂的副作用。应对返回/抛出断言，而非对控制台输出断言。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "testing",
      "error-handling"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "代码：const version = import('$env/dynamic/public').then(m => m.env.PUBLIC_VERSION) 位于部署后未重建（动态）的服务器 load。值……",
    "options": [
      "反映新的运行时 PUBLIC_VERSION",
      "过期的构建时烘焙值",
      "undefined，因为 dynamic 仅服务器可用",
      "需要客户端重载清缓存"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic public 读取运行时环境，可无重建改配置。Static public 需要全新构建。",
    "docUrl": "https://svelte.dev/docs/kit/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "片段：<a href='/external' data-sveltekit-reload> 同源特殊页面。点击……",
    "options": [
      "客户端路由但跳过预加载",
      "在新标签页打开",
      "用 beforeNavigate 阻止导航",
      "执行整文档加载（无客户端路由）"
    ],
    "correctIndex": 3,
    "explanation": "reload 对同源 URL 强制文档语义，例如有意离开 SPA 外壳。外部源默认就是这样。",
    "docUrl": "https://svelte.dev/docs/kit/$app-navigation",
    "topics": [
      "navigation"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "代码：export async function load({ cookies, fetch }) { const t = cookies.get('token'); const r = await fetch('https://api.example.com/me', { headers: { authorization: `Bearer ${t}` } }); ... } 到达外部 API 的 token 是……",
    "options": [
      "被 CORS 自动剥离",
      "作为 Bearer 头转发的 cookie 值（你的代码的选择）",
      "按同源规则作为 cookie 发送",
      "fetch 从不跨源发送"
    ],
    "correctIndex": 1,
    "explanation": "跨源调用是显式的：头由你选择。把绝对 URL 和机密只放在服务器 load 中。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "data-fetching",
      "cookies-and-session"
    ]
  }
];
