// SvelteKit questions (zh), from the standalone question bank.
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/layouts",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "question": "处理函数：export function GET({ cookies }) { cookies.set('seen', '1', { path: '/' }); return new Response('ok'); }。浏览器保存 cookie 是因为……",
    "options": [
      "SvelteKit 给 Response 添加了 Set-Cookie",
      "服务器端隐式运行 document.cookie",
      "cookie 存储在 locals 中",
      "只有 actions 能设置 cookie"
    ],
    "correctIndex": 0,
    "explanation": "事件 cookies API 可在端点、load、actions 和 hooks 中使用。它将正确的响应头附加到你的 Response 上。",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "question": "/api/search/[q]/+server.js 端点的 GET 返回 params.q 的结果。在同一文件夹添加 +page.svelte 后，/api/search/cats……",
    "options": [
      "渲染页面并对所有请求忽略端点",
      "端点总是覆盖页面",
      "所有版本都会以清晰的重复路由错误使构建失败",
      "存在歧义：该路由同时有叶子页面和 GET 端点——API 与页面应使用不同文件夹"
    ],
    "correctIndex": 3,
    "explanation": "一个文件夹应只暴露一种主要的 GET 行为。将页面和 API 分到不同路由可避免混淆和协商意外。",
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
    "question": "代码片段：if (!locals.user?.isAdmin) return json({ error: 'Forbidden' }, { status: 403 });。匿名调用者得到……",
    "options": [
      "403 JSON，处理逻辑在此停止",
      "重定向到 /login",
      "任何鉴权失败都是 401",
      "继续走成功路径"
    ],
    "correctIndex": 0,
    "explanation": "提前返回 403 是端点中标准的授权门控。未认证用 401，已认证但无权用 403。",
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
      "拦截 load/端点中发起的 fetch 调用，以添加响应头或重写 URL",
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
    "question": "数据获取应放在服务器 load 时机与放在 onMount 中获取有何区别？",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "explanation": "Pages 在 /<repo>/ 下提供静态文件。静态 adapter + 相对 base（或explicit base）是恰当组合。",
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
    "question": "SvelteKit load/action 逻辑常用的单元测试运行器是哪个？",
    "options": [
      "仅 Jest（强制）",
      "Vitest",
      "Playwright 组件模式",
      "禁止 Node --test"
    ],
    "correctIndex": 1,
    "explanation": "Vitest 与 Vite 集成并处理 TS/Svelte 转换。Playwright 覆盖浏览器 e2e；load 函数用伪造 event 调用做单元测试。",
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/env",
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
    "docUrl": "https://svelte.dev/docs/kit/endpoints",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/cookies",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "docUrl": "https://svelte.dev/docs/kit/getting-started",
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
    "question": "app.d.ts：declare global { namespace App { interface Locals { user: User | null } } }用途是？",
    "options": [
      "locals 的运行时默认值",
      "仅客户端类型",
      "跨 hooks/loads/actions/endpoints 为 event.locals.user 类型化",
      "环境变量 schema"
    ],
    "correctIndex": 2,
    "explanation": "App.Locals 扩充为整个服务器代码给出统一的类型化 locals 形状。运行时仍在 handle 中填充它。",
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/typescript",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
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
    "docUrl": "https://svelte.dev/docs/kit/build-options",
    "topics": [
      "sveltekit-config",
      "typescript"
    ]
  }
];
