export const site = {
  name: "FigCraft",
  version: "v0.21.0",
  tagline: "界面设计与原型：开源、可协作、纯 Rust 打造。",
  description:
    "FigCraft 是一个开源、洁净室、纯 Rust 重写的界面设计工具：画框、自动布局、组件与变体、矢量网络、画板、样式、变量与原型，在一个秒开的原生应用里完成，可离线使用。",
  repo: "https://github.com/storytold/figcraft",
  releases: "https://github.com/storytold/figcraft/releases",
  latest: "https://github.com/storytold/figcraft/releases/latest",
  docs: "https://github.com/storytold/figcraft/tree/main/docs",
  mcp: "https://github.com/storytold/figcraft/blob/main/docs/mcp.md",
  cli: "https://github.com/storytold/figcraft/blob/main/docs/cli.md",
  control: "https://github.com/storytold/figcraft/blob/main/docs/control-protocol.md",
  plugins: "https://github.com/storytold/figcraft/blob/main/docs/plugins.md",
  server: "https://github.com/storytold/figcraft/blob/main/docs/server.md",
  examples: "https://github.com/storytold/figcraft/tree/main/examples",
  discord: "https://discord.gg/artcraft",
  artcraft: "https://getartcraft.com/",
  appsIndex: "https://getartcraft.com/apps",
  figcraftApp: "https://getartcraft.com/apps/figcraft",
  icon: "/img/apps/figcraft.png",
};

export const nav = [
  { label: "一览", href: "#look" },
  { label: "画板", href: "#boards" },
  { label: "作品", href: "#made" },
  { label: "功能", href: "#features" },
  { label: "智能体", href: "#agents" },
  { label: "底层", href: "#under-the-hood" },
  { label: "创作应用", href: "#apps" },
];

/* ── Hero ─────────────────────────────────── */
export const hero = {
  eyebrow: "开源 · 洁净室 · 纯 Rust · 可协作",
  titleTop: "好设计，",
  titleMid: "始于一块",
  titleAccent: "干净的画布。",
  sub: "画框、自动布局、组件与变体、矢量网络、画板、样式、变量与原型——都在一个秒开的原生应用里。离线可用，开源，属于你。",
  primary: { label: "下载 FigCraft", href: site.latest },
  secondary: { label: "看源码", href: site.repo },
  platforms: ["macOS", "Windows", "Linux", "FreeBSD", "浏览器"],
  stats: [
    { value: "400+", label: "命令，一套注册表" },
    { value: "<1 ms", label: "两万节点里新建一个节点" },
    { value: "15", label: "种界面语言" },
    { value: "9", label: "个入门模板" },
    { value: "54", label: "枚手绘线性图标" },
    { value: "0", label: "个账号，0 条遥测" },
  ],
};

/* ── 一览：真实的编辑器截图 ─────────────────── */
export type LookItem = {
  id: string;
  title: string;
  kicker: string;
  desc: string;
  file?: string;
  src: string;
  w: number;
  h: number;
  alt: string;
};

export const look: LookItem[] = [
  {
    id: "components",
    title: "组件与变体",
    kicker: "Components",
    desc: "组件集、变体属性与带实时缩略图的资源面板。按钮组件集由九种变体以三乘三网格自动布局排布，样式与状态都是可切换的变体属性。",
    file: "examples/ridgeline-design-system.figcraft",
    src: "/img/shot-2-components.png",
    w: 1440,
    h: 900,
    alt: "Ridgeline UI 设计系统已打开，左侧资源面板显示按钮、难度、搜索框、开关与图标组件的实时缩略图；选中了一个由九种变体组成、以三乘三网格自动布局排布的按钮组件集，设计面板列出其样式（Primary、Tonal、Outline）与状态（Default、Hover、Disabled）变体属性",
  },
  {
    id: "prototype",
    title: "原型制作",
    kicker: "Prototype",
    desc: "连接线、触发器、转场与流程。四块引导注册的手机屏幕由蓝色连接曲线连向下一屏，选中按钮即可在原型面板里编辑它的 On click 交互。",
    file: "examples/ridgeline-onboarding.figcraft",
    src: "/img/shot-3-prototype.png",
    w: 1440,
    h: 900,
    alt: "原型标签页中四块引导注册的手机屏幕，由蓝色连接曲线从 Get started、Continue、Allow location 与 Not now 按钮连向下一屏；选中了 Get started 按钮，原型面板显示其 On click、Navigate to 2 Interests 交互",
  },
  {
    id: "devmode",
    title: "开发模式",
    kicker: "Developer Mode",
    desc: "就绪待开发状态、标注与代码。组件的属性直接成为生成代码的形参——选中一个路线行实例，检查面板立刻给出它对应的 React 代码。",
    file: "examples/ridgeline-app.figcraft",
    src: "/img/shot-4-devmode.png",
    w: 1440,
    h: 900,
    alt: "Ridgeline 首页的开发模式：画框带有 Ready for dev 徽标，一条 Development 标注指向精选路线卡片，选中了一个路线行实例，检查面板显示生成的 React 代码，含 TrailRow props 接口以及该实例的标题与详情值",
  },
  {
    id: "measure",
    title: "开发模式测量",
    kicker: "Measurements",
    desc: "红色标注线留在画布上，保存在文件里，并跟随图层移动。118.3、62.1、256.3，三条测量在检查面板里一清二楚。",
    file: "examples/ridgeline-app.figcraft",
    src: "/img/shot-9-devmode-measure.png",
    w: 1440,
    h: 900,
    alt: "Ridgeline 首页的开发模式，选中精选路线卡片：画布上的红色标注线显示卡片到搜索框为 118.3、到第一个路线行为 62.1、沿卡片左侧为 256.3，检查面板的 Measurements 区域列出这三条测量值以及 Add measurement 菜单",
  },
  {
    id: "vector",
    title: "矢量网络",
    kicker: "Vector networks",
    desc: "锚点与控制柄、可变宽度描边、保持可编辑的布尔运算。形状生成器、平滑圆角、多边形、星形、圆弧与圆环，一个不缺。",
    file: "examples/glass-and-vectors.figcraft",
    src: "/img/shot-5-vector.png",
    w: 1440,
    h: 900,
    alt: "一段带渐变、锥形可变宽度描边的波浪路径的矢量编辑模式：可见其锚点、贝塞尔控制柄以及选中点的变换框，底部是矢量编辑工具栏；其上方是一个由布尔运算构建的山形标记，以及一个由排除环组成的角向渐变结",
  },
  {
    id: "grid",
    title: "布局网格与样式",
    kicker: "Layout grids",
    desc: "12 列网格、填充 / 文本 / 效果 / 网格样式。仪表盘里的每一张图表都由图形与矢量绘制而成，填充绑定到 paint 样式。",
    file: "examples/ridgeline-studio-dashboard.figcraft",
    src: "/img/shot-6-dashboard-light.png",
    w: 1440,
    h: 900,
    alt: "浅色 UI 主题下一个虚构徒步运营商的网站分析仪表盘：深色侧边栏、带迷你走势图的 KPI 卡片、分组柱状图、环形图、热门路线表格与面积图，画框的 12 列布局网格显示为淡色列，其填充绑定到一个 paint 样式",
  },
  {
    id: "collab",
    title: "实时协作会话",
    kicker: "Live sessions",
    desc: "光标、选区、头像、跟随与光标聊天。三个应用同在一个 figcraft-server 文件上，撤销只撤回你自己的那一步。",
    src: "/img/shot-7-collab.png",
    w: 1440,
    h: 900,
    alt: "从一名参与者窗口看到的实时协作会话：右上角三个人的头像，一条 Priya Nair 正在聚焦的横幅带 Follow 按钮，Priya 的深色首页轨迹卡片上的绿色光标与选区，以及 Jonas Ortiz 在 Start hike 按钮上的紫色光标与选区，附带他的光标聊天气泡",
  },
  {
    id: "boards",
    title: "画板",
    kicker: "Boards",
    desc: "白板文件类型：便签、模板、连接线、共享计时器与投票——和设计文件活在同一个实时会话里。",
    src: "/img/shot-8-board.png",
    w: 1440,
    h: 900,
    alt: "点阵网格上的画板文件 Sprint retro：由回顾模板生成的 Sprint 14 回顾，含 Went well、To improve 与 Next steps 三列便签、投票后四张便签上的 3、2、1、1 票数；下方是一张流程图模板生成的拉取请求流程图，形状之间以直线与折线连接并标有 Yes 与 No，右上角计时器显示剩余 4:30 与暂停、加一分钟、停止、结果按钮",
  },
];

/* ── 画板：交互演示数据 ─────────────────────── */
export const boardDemo = {
  title: "Sprint 14 retro",
  timerStart: 300,
  columns: [
    {
      id: "well",
      label: "Went well",
      tone: "green",
      notes: [
        { id: "w1", text: "路线图加载快了一倍", votes: 3 },
        { id: "w2", text: "离线模式下的配对很顺", votes: 0 },
      ],
    },
    {
      id: "improve",
      label: "To improve",
      tone: "pink",
      notes: [
        { id: "i1", text: "评审队列积压了两天", votes: 2 },
        { id: "i2", text: "海拔数据该归谁管？", votes: 1 },
      ],
    },
    {
      id: "next",
      label: "Next steps",
      tone: "blue",
      notes: [
        { id: "n1", text: "每天一位评审值班", votes: 1 },
        { id: "n2", text: "周一问问数据团队", votes: 0 },
      ],
    },
  ] as const,
  flow: ["Open a PR", "Reviewer on call", "Approved?", "Merge", "Ship it", "Address comments"],
};

export const boardsCopy = {
  eyebrow: "Boards · 白板",
  title: "把讨论，也放上同一块画布。",
  lead: "画板是一种白板文件类型：便签、模板、连接线、共享计时器与投票。它和设计文件活在同一个实时会话里，团队想完就画，画完就做。",
  points: [
    "回顾、流程图等模板，开箱即用",
    "直线与折线连接线，自动吸附形状",
    "共享计时器、投票与结果排名",
    "画板内容按阅读顺序被屏幕阅读器朗读",
  ],
};

/* ── 由 FigCraft 制作 ───────────────────────── */
export type Print = {
  src: string;
  w: number;
  h: number;
  alt: string;
  title: string;
  meta: string;
  cat: "界面" | "矢量" | "玻璃" | "图表" | "编辑器";
  values: string[];
  span?: "wide" | "tall";
};

export const prints: Print[] = [
  {
    src: "/img/art-app-home.png",
    w: 786,
    h: 1704,
    alt: "浅色模式的 Ridgeline 首页：一句问候语、一个搜索框、筛选标签、一张带插画山景的精选路线卡片、附近路线列表，以及半透明标签栏",
    title: "Ridgeline · 首页（浅色）",
    meta: "ridgeline-app.figcraft",
    cat: "界面",
    values: ["390 × 844", "Light", "9 组件"],
    span: "tall",
  },
  {
    src: "/img/art-dashboard.png",
    w: 2880,
    h: 1920,
    alt: "Ridgeline Studio 仪表盘：深色海军蓝侧边栏带导航，活跃徒步者、签到、平均评分与未决事件的 KPI 卡片，按天分组的柱状图，难度环形图，带状态徽标的热门路线表格，以及访客面积图",
    title: "Ridgeline Studio · 仪表盘",
    meta: "ridgeline-studio-dashboard.figcraft",
    cat: "图表",
    values: ["1440 × 960", "12 列", "6 图表"],
    span: "wide",
  },
  {
    src: "/img/art-app-trail.png",
    w: 786,
    h: 1704,
    alt: "Ridgeline 路线详情屏幕：一张黄昏山景插画配玻璃按钮、一个带难度标签的表单、路线名称、距离、爬升与时长统计、一条爬升剖面图，以及一个 Start hike 按钮",
    title: "Ridgeline · 路线详情",
    meta: "ridgeline-app.figcraft",
    cat: "界面",
    values: ["390 × 844", "Light", "12 组件"],
    span: "tall",
  },
  {
    src: "/img/art-glass-weather.png",
    w: 2400,
    h: 1520,
    alt: "覆盖在模糊的青、紫、玫红与橙色色块之上的玻璃天气组件：一张显示 14 度、局部多云的 Lake Louise 磨砂卡片，背景是布尔并集云后的渐变太阳，一行逐时预报，以及更小的空气质量、风力与湿度玻璃卡片",
    title: "玻璃天气 · 玻璃与背景模糊",
    meta: "glass-and-vectors.figcraft",
    cat: "玻璃",
    values: ["1200 × 760", "玻璃", "折射 · 色散"],
    span: "wide",
  },
  {
    src: "/img/art-app-home-dark.png",
    w: 786,
    h: 1704,
    alt: "同一 Ridgeline 首页的深色模式，其颜色由主题变量集合的 Dark 模式切换",
    title: "Ridgeline · 首页（深色）",
    meta: "ridgeline-app.figcraft",
    cat: "界面",
    values: ["390 × 844", "Dark", "9 组件"],
    span: "tall",
  },
  {
    src: "/img/art-vector-marks.png",
    w: 1520,
    h: 1520,
    alt: "米色背景上的三块拼贴：一个由两座山峰并集再减去一个太阳得到的渐变山形标记，一个由三个排除环组成的角向渐变结，以及一段带叶子与发光四角星的锥形渐变波浪",
    title: "矢量标志 · 并集、减去与排除",
    meta: "glass-and-vectors.figcraft",
    cat: "矢量",
    values: ["760 × 760", "矢量", "3 标志"],
  },
  {
    src: "/img/art-ds-colour.png",
    w: 2784,
    h: 1098,
    alt: "Ridgeline UI 色阶：松绿、日落橙与石板灰各六个色板，每个都标有名称与十六进制值",
    title: "Ridgeline UI · 填充样式色阶",
    meta: "ridgeline-design-system.figcraft",
    cat: "界面",
    values: ["1392 × 549", "3 色阶", "18 色板"],
    span: "wide",
  },
  {
    src: "/img/shot-1-hero.png",
    w: 1440,
    h: 900,
    alt: "FigCraft 在深色主题下编辑 Ridgeline 徒步应用的画面：画布上是三块手机屏幕，选中了「精选路线卡片」实例，图层面板显示该屏幕的自动布局树，设计面板显示该实例的填充与包裹式自动布局尺寸、主题变量模式，以及绑定到 surface 颜色变量的一填充",
    title: "FigCraft · 编辑器本身",
    meta: "ridgeline-app.figcraft",
    cat: "编辑器",
    values: ["1440 × 900", "Dark UI", "1× 截屏"],
    span: "wide",
  },
];

/* ── 功能特性：三入口对照 ───────────────────── */
export const featureCols = ["界面点击", "命令行", "MCP / JSON"] as const;

export type FeatureRow = {
  name: string;
  ui: string;
  cli: string;
  mcp: string;
};

export const features: FeatureRow[] = [
  {
    name: "新建画框",
    ui: "工具栏取画框，在画布上拖出尺寸",
    cli: "<code>figcraft-cli run make-frame.json</code>",
    mcp: "<code>frame.create</code> 带上宽高与名字",
  },
  {
    name: "设置自动布局",
    ui: "设计面板里选方向、间距与内边距",
    cli: "<code>figcraft-cli commands layout.add</code>",
    mcp: "<code>layout.add</code> 支持 fr 轨道与跨列",
  },
  {
    name: "拖拽重排图层",
    ui: "选中一排图层，拖动中心圆环；Shift 多选",
    cli: "脚本一次排好，一步撤销",
    mcp: "同一批命令，保持间距与顺序",
  },
  {
    name: "建组件与变体",
    ui: "右键建组件集，拖出九个变体",
    cli: "<code>figcraft-cli run build-card.json --out card.figcraft</code>",
    mcp: "<code>component.createVariant</code> 批量铺开",
  },
  {
    name: "绑定变量与颜色计算",
    ui: "变量表里改模式，或点 Create calculation 做 Alpha / Mix",
    cli: "脚本改一处，全文件生效",
    mcp: "<code>variable.bind</code> 绑到填充、描边与属性",
  },
  {
    name: "画矢量与布尔",
    ui: "钢笔、形状生成器、并集 / 减去 / 相交 / 排除",
    cli: "按坐标描点，可复现",
    mcp: "<code>boolean.subtract</code> 操作数保持可编辑",
  },
  {
    name: "加原型交互",
    ui: "拖一条连接线，选 On click，写下 if / else",
    cli: "写成脚本，一次接通十屏",
    mcp: "<code>interaction.add</code> 支持条件变量",
  },
  {
    name: "导出点击原型",
    ui: "演示视图里一键导出单个 HTML 文件",
    cli: "一条命令导出，离线可点",
    mcp: "无界面也能产出可点的原型",
  },
  {
    name: "导出资源",
    ui: "选中图层，按倍率导出 PNG / JPG / WebP / SVG / PDF",
    cli: "<code>figcraft-cli export landing.figcraft -o out/ --format svg</code>",
    mcp: "<code>export.run</code> 无界面批量出图",
  },
];

/* ── 功能特性：六个方面 ─────────────────────── */
export type FeatureProseItem = {
  no: string;
  h: string;
  en: string;
  lead: string;
  body: string;
  tags: string[];
};

export const featureProse: FeatureProseItem[] = [
  {
    no: "01",
    h: "自行构建的布局",
    en: "Layouts that build themselves",
    lead: "双向自动布局同时支持流式换行与 CSS Grid 级二维轨道——固定、包裹、fr 轨道，以及跨列单元格。",
    body: "内边距、间距、包含文字基线的对齐方式、包裹 / 填充 / 固定尺寸、最小与最大宽高、绝对定位，还有画布上直接拖拽的内边距与间距手柄。选中一排、一列或网格里的图层，拖动图层中心的圆环即可换位，其余的图层带着间距合拢；按住 Shift 点圆环可多选，拖动任意一个就一起移动；Esc 取消，每次移动都只算一步撤销。其余场景交给约束与布局网格。",
    tags: ["换行与网格", "fr 轨道 · 跨列", "画布手柄", "圆环拖拽重排", "Shift 多选", "约束与布局网格"],
  },
  {
    no: "02",
    h: "可扩展的组件",
    en: "Components that scale",
    lead: "主组件、可保留覆盖的实例、多维变体组件集，以及带实时缩略图、可搜索、可拖入画框的资源面板。",
    body: "属性、交换实例、分离、重置覆盖与跳转主组件一应俱全。本地样式与变量（颜色、数字、字符串、布尔）支持多模式、别名与作用域，可在变量表中统一编辑，并绑定到填充、描边、效果、布局网格与实例属性。填充、描边、效果与布局网格的行可以拖动重排；样式可以 Copy style 后在另一个文件里 Paste here，得到一份独立副本。颜色变量还能在每个模式下由其他颜色计算得出：Alpha 调透明度，Mix 把 From 混入 To，拒绝会读取自己的计算。",
    tags: ["主组件与实例", "变体与属性", "实时缩略图", "多模式变量", "Alpha / Mix 颜色计算", "复制样式到另一个文件"],
  },
  {
    no: "03",
    h: "毫不妥协的矢量",
    en: "Vectors without compromise",
    lead: "真正的拓扑矢量网络，而不是简单的闭合路径；布尔运算的操作数在画布上始终保持可编辑。",
    body: "钢笔与铅笔、矢量编辑模式（可延伸分叉路径的钢笔、弯曲、任意闭合区域的油漆桶、套索、裁剪）、控制柄镜像、逐点圆角、连接、拆分与删除即愈合。形状生成器让你点击或拖过重叠图形、描边与开放路径，把它们合并成一块，按住 Alt 则移除。并集、减去、相交、排除随每次拖拽实时重算，每个操作数可执行独立操作。还有可变宽度描边与 Variable width 工具、平滑（squircle）圆角矩形、多边形、星形，以及用画布手柄或设计面板字段塑造圆弧与圆环。",
    tags: ["形状生成器", "布尔组实时重算", "可变宽度工具", "squircle 平滑圆角", "多边形 · 星形 · 圆弧", "箭头 · 虚线 · 逐边描边"],
  },
  {
    no: "04",
    h: "填充与效果",
    en: "Paints and effects",
    lead: "从多层混合渐变到物理感毛玻璃，再到可预览的视频填充与程序化着色器，全流程色彩管理。",
    body: "纯色、线性 / 径向 / 角向 / 菱形渐变（带画布控制手柄）、图像填充（填充、适配、裁剪、平铺，含调整与预设），以及桌面端的视频填充（H.264 的 MP4 / MOV，VP9 / VP8 / AV1 的 WebM），在填充选择器里播放、暂停、拖动预览。多重填充与描边、全部混合模式、投影与内阴影、均匀或渐进的图层与背景模糊、单色 / 双色 / 多色噪声、纹理、着色器（波浪、圆环、旋涡或等离子）、玻璃（折射、色散、磨砂、光照）与蒙版。文档原生支持 sRGB 或 Display P3，导出自动嵌入色彩配置。",
    tags: ["视频填充", "着色器 · 波浪 / 圆环 / 旋涡 / 等离子", "玻璃 · 折射 · 色散", "多重填充与描边", "噪声 · 纹理 · 蒙版", "sRGB 与 Display P3"],
  },
  {
    no: "05",
    h: "精美的文字排版",
    en: "Type that sets beautifully",
    lead: "画布就地编辑与内联输入法合成，由 HarfRust 驱动多语种与双向文字塑形。",
    body: "段落内富文本混排样式、自动宽度与自动高度、行高 / 字距 / 段间距、装饰、大小写、列表、OpenType 高级特性、可变字体轴与可复用文字样式。从右到左（阿拉伯语、希伯来语）及混合方向排版严格遵循 Unicode bidi 算法的方向，文字由 HarfRust 与 craft-fonts 的开源字体塑形，并可使用你的系统字体。",
    tags: ["画布就地编辑", "内联 IME 合成", "可变字体轴", "OpenType 特性", "Unicode bidi 双向排版", "craft-fonts"],
  },
  {
    no: "06",
    h: "原型与交付",
    en: "Prototype and hand off",
    lead: "内置条件逻辑的原型，以及把组件属性直接映射为形参的多端代码生成。",
    body: "连接线、触发器、操作与 Smart Animate 式转场，变量与 if / else if / else 条件、count + 1 这类表达式、流程、带设备边框与热点提示的演示视图、实时预览窗格，还能把点击原型导出为单个 HTML 文件，离线在任何浏览器里打开。按住 Alt 在画布测量距离与内边距；检查模式列出测量、彩色分类标注、就绪待开发清单、聚焦视图，以及从画框标记就绪起逐属性对比的 Compare changes。代码输出覆盖 CSS、HTML、React、Vue、Leptos、SwiftUI、Compose、Android XML、ArkUI、Flutter 与 Uno C# Markup；还有钉在画框上的评论线程（回复、@提及、表情、已读）与具名版本历史。",
    tags: ["单文件离线点击原型", "画布测量与标注", "Compare changes", "11 种代码输出", "评论线程", "命名版本历史"],
  },
];

/* ── 几何实验室 ─────────────────────────────── */
export const shapeOps = [
  {
    id: "union",
    label: "并集",
    en: "Union",
    cmd: `boolean.union {\n  "operands": ["peak-a", "peak-b", "sun"]\n}`,
    note: "两座山峰与太阳合并成一块完整的渐变标记，拖动任何一个操作数，结果实时跟随。",
  },
  {
    id: "subtract",
    label: "减去",
    en: "Subtract",
    cmd: `boolean.subtract {\n  "operands": ["peak-a", "peak-b"],\n  "subtract": "sun"\n}`,
    note: "从山形里挖掉一轮太阳，操作数在画布上仍可单独编辑，圆孔跟着太阳移动。",
  },
  {
    id: "intersect",
    label: "相交",
    en: "Intersect",
    cmd: `boolean.intersect {\n  "operands": ["peak-a", "peak-b"],\n  "subtract": "sun"\n}`,
    note: "只保留重叠的部分：形状生成器还能一次处理描边与开放路径。",
  },
  {
    id: "exclude",
    label: "排除",
    en: "Exclude",
    cmd: `boolean.exclude {\n  "operands": ["peak-a", "peak-b", "sun"]\n}`,
    note: "去掉重叠区域，三个环彼此穿插，再叠上一层角向渐变。",
  },
] as const;

export const shaderSwatches = [
  { id: "waves", label: "波浪", en: "waves" },
  { id: "rings", label: "圆环", en: "rings" },
  { id: "swirl", label: "旋涡", en: "swirl" },
  { id: "plasma", label: "等离子", en: "plasma" },
] as const;

/* ── 智能体：CLI 标签页 ─────────────────────── */
export const agentTabs = [
  {
    id: "render",
    label: "渲染与导出",
    lines: [
      { c: true, t: "# 无界面：渲染与导出" },
      { t: "figcraft-cli render landing.figcraft -o landing.png --scale 2" },
      { t: "figcraft-cli export landing.figcraft -o out/ --format svg" },
      { t: "" },
      { c: true, t: "# SVG、PNG、JPG、WebP 与 PDF，任意倍率" },
      { t: "figcraft-cli render ridgeline-app.figcraft -o app.pdf --scale 2" },
    ],
  },
  {
    id: "run",
    label: "运行脚本",
    lines: [
      { c: true, t: "# 不带窗口地运行一段命令脚本" },
      { t: "figcraft-cli run build-card.json --out card.figcraft" },
      { t: "" },
      { c: true, t: "# 列出全部命令，再看某一条的参数" },
      { t: "figcraft-cli commands" },
      { t: "figcraft-cli commands layout.add" },
    ],
  },
  {
    id: "mcp",
    label: "MCP 服务器",
    lines: [
      { c: true, t: "# 先在偏好设置 ▸ 集成 ▸ AI 智能体中打开，或在 ArtCraft 启动器里打开 AI-MCP 开关" },
      { c: true, t: "# 让智能体在打开的应用里工作（文件访问限定在给定文件夹）" },
      { t: "figcraft-cli mcp --automation-read-root AGENT_FOLDER --automation-write-root AGENT_FOLDER" },
      { t: "" },
      { c: true, t: "# 或者完全无界面，访问范围同样限定在这两个文件夹" },
      { t: "figcraft-cli mcp --headless --automation-read-root DIR --automation-write-root DIR" },
    ],
  },
  {
    id: "control",
    label: "控制通道",
    lines: [
      { c: true, t: "# 桌面应用自带仅回环的控制通道：检查界面状态、发送指针与按键事件、截图" },
      { t: "figcraft --control 47800" },
      { t: "" },
      { c: true, t: "# 文档：docs/control-protocol.md · docs/mcp.md · docs/cli.md" },
    ],
  },
] as const;

export const agentPoints = [
  { k: "一套注册表", v: "400+ 条命令，菜单项、工具、拖拽与手势都走同一套命令注册表。" },
  { k: "四个入口", v: "界面、CLI、JSON 控制通道与 MCP 服务器调用同一批命令。" },
  { k: "可复现", v: "在界面上做得到的，脚本与 AI 智能体同样做得到；文件访问范围由参数限定。" },
];

/* ── 底层实现 ───────────────────────────────── */
export const proofTiles = [
  { name: "Rust", note: "引擎、界面与插件，全部纯 Rust" },
  { name: "egui", note: "轻量、可替换的界面层" },
  { name: "tiny-skia", note: "每个核心并行，画布与导出" },
  { name: "kurbo", note: "几何：贝塞尔与布尔的底座" },
  { name: "linesweeper", note: "布尔运算的来源" },
  { name: "skrifa", note: "字体度量与可变字体轴" },
  { name: "HarfRust", note: "文字塑形，含阿拉伯语与希伯来语" },
  { name: "WebAssembly", note: "整套引擎与界面都能编译过去" },
  { name: "craft-fonts", note: "开源字体，缺了就回退系统字体" },
  { name: "MIT / Apache-2.0", note: "双重许可，任选其一" },
];

export const proofFacts = [
  {
    k: "引擎优先",
    v: "纯数据文档模型与命令引擎，上层是轻薄、可替换的 egui 界面。跨 crate 的层级依赖在构建时检查（cargo xtask layers）。",
  },
  {
    k: "持久化数据",
    v: "文档存在不可变有序映射里，撤销快照开销极低，布局、组件同步与文字测量只重访发生变化的部分；两万节点的文件里新建节点不到一毫秒。",
  },
  {
    k: "自有渲染器",
    v: "tiny-skia 在每个核心上渲染画布与导出，支持图层混合、效果与蒙版；布尔来自 linesweeper，几何来自 kurbo，文字来自 skrifa 与 HarfRust。",
  },
  {
    k: "可在浏览器运行",
    v: "安装 trunk 后跑 cargo xtask wasm，整套引擎与界面一起进浏览器；发版里也提供 web 构建。",
  },
  {
    k: "无障碍",
    v: "屏幕阅读器能取到工具、图层行、字段、下拉框、标签页与菜单的名称、角色、值与状态（桌面端 AccessKit）；画板的便签、形状、文字、代码块与连接线按阅读顺序朗读。F6 在工具栏、图层、画布与属性之间移动焦点，尊重系统的减弱动效设置，面板文字在明暗主题下都满足 WCAG AA 对比度。",
  },
  {
    k: "随你的习惯",
    v: "界面强调色是可选项：预设、取色器或十六进制值；偏好设置分为通用、外观、画布与协作，桌面上还有文件。英语、俄语、土耳其语经母语者审校，另有 12 种语言草稿，可在偏好设置里或跟随系统实时切换，新增一门语言只需一个目录文件。",
  },
  {
    k: "沙箱插件",
    v: "WebAssembly 插件运行在带计量、带内存上限、无文件与网络访问的纯 Rust 解释器里，通过同一批命令动手，每次运行算一步撤销；附带 Rust SDK 与九个示例插件，含 Watchface layer names 与 Tick ring。",
  },
  {
    k: "实时会话（预览）",
    v: "从应用里分享当前文件：通过服务器在线，或在本地网络。别人用短加入码或邀请链接从桌面应用或浏览器加入，更改实时同步，带光标、选区、头像与跟随，撤销只撤回你自己的更改。",
  },
  {
    k: "自建服务器（预览）",
    v: "figcraft-server 保管团队的多个文件，发放编辑或只读的分享链接与加入码；重启后文件仍在，应用原地重连。目前还没有账号：链接即权限。发版为 Linux 提供它，桌面应用通过 wss:// 连接。",
  },
  {
    k: "永不崩溃",
    v: "已发布的代码里没有 unwrap、expect 或 panic，由 clippy 强制保证；命令运行在守卫之后，一个 bug 只会让单个操作失败，而不会毁掉整个会话。",
  },
  {
    k: "洁净室",
    v: "仅依据公开文档与可观察的行为实现，不含专有代码、文件格式、图标或图像。",
  },
];

/* ── 快速开始：模板与命令 ───────────────────── */
export const templates = [
  { id: "mobile-app", label: "移动应用", spec: "390 × 844 · 3 画框 · Light/Dark 变量" },
  { id: "landing", label: "落地页", spec: "1440 × 3200 · 12 列网格 · 响应式自动布局" },
  { id: "dashboard", label: "仪表盘", spec: "1440 × 960 · 12 列网格 · 6 张纯矢量图表" },
  { id: "design-system", label: "设计系统入门", spec: "色阶样式 · 按钮 9 变体 · 令牌变量表" },
  { id: "wireframe", label: "线框套件", spec: "24 个低保真区块 · 支持拖拽复用" },
  { id: "social", label: "社媒帖子尺寸", spec: "1:1 / 4:5 / 16:9 多画框导出预设" },
  { id: "slides", label: "演示幻灯片", spec: "1920 × 1080 · 16 页版式 · 切页原型" },
  { id: "icons", label: "图标集入门", spec: "54 枚线性图标 · 24 像素网格 · 布尔与可变描边" },
  { id: "watchface", label: "表盘入门", spec: "圆形画框 · 刻度环插件 · 主题命名" },
];

export const quickstart = [
  { c: true, t: "git clone https://github.com/storytold/figcraft" },
  { t: "cd figcraft" },
  { t: "cargo run --release -p figcraft            # 桌面应用" },
  { t: "cargo run --release -p figcraft-server     # 协作服务器" },
  { t: "cargo test --workspace                     # 测试套件" },
  { t: "cargo xtask ci                             # 格式化、clippy、测试、分层与资源检查" },
];

export const quickstartNotes = [
  "界面与文字工具所需的字体来自 craft-fonts，请克隆到仓库旁边（../craft-fonts）；缺少它时会回退到系统字体。",
  "macOS 11 及以上与 Linux 可用 Homebrew 安装：brew install --cask figcraft。",
  "最新发行版覆盖 macOS（Apple 芯片与 Intel，已签名公证）、Windows（x64 与 ARM64）、Linux（AppImage、Debian、RPM、Flatpak、Arch、tar 包）、FreeBSD（x86_64 与 ARM64）以及 web 构建。",
];

/* ── 隐私与在线分享 ─────────────────────────── */
export const privacy = [
  {
    no: "01",
    h: "分享会把文件上传到服务器",
    body: "分享 ▸ 在线会把文件上传到服务器，默认是公共服务器 collab.craftapps.dev，也可以在偏好设置里换成另一个或你自己的服务器。停止分享后文件仍会留在服务器上，直到你主动移除，或连续 14 天无人打开——届时默认服务器会自动删除它。",
  },
  {
    no: "02",
    h: "不是端到端加密",
    body: "到服务器的连接经过 TLS 加密，但服务器以未加密的形式存储文件，运营服务器的人可以读取。机密项目请别分享给不信任的服务器：跑一个自己的 figcraft-server，或改用本地网络分享。",
  },
  {
    no: "03",
    h: "代码或链接即权限",
    body: "没有账号：持有编辑码或链接的人就能打开并修改文件，持有查看码或链接的人只能打开它。停止分享会立即吊销这些口令，并断开其他所有人。",
  },
  {
    no: "04",
    h: "本地网络分享不经过服务器",
    body: "分享 ▸ 本地网络由你的应用直接托管会话，其他人直接连到你，同样没有加密。只在你信任的网络上使用它。",
  },
  {
    no: "05",
    h: "不作任何保证",
    body: "公共服务器按「原样」提供，不承诺备份或可用性，上面的文件也可能被移除。请始终保留你在本地保存的那一份。",
  },
];

/* ── 创作系列应用 ───────────────────────────── */
export type CraftApp = {
  name: string;
  icon: string;
  desc: string;
  href: string;
  site?: string;
  mine?: boolean;
};

export const craftingApps: CraftApp[] = [
  { name: "FigCraft", icon: "/img/apps/figcraft.png", desc: "界面设计与原型 · 你在这里", href: site.repo, site: site.figcraftApp, mine: true },
  { name: "PhotoCraft", icon: "/img/apps/photocraft.png", desc: "图像编辑：图层、蒙版、文字与真正的 PSD", href: "https://github.com/storytold/photocraft", site: "https://getartcraft.com/apps/photocraft" },
  { name: "VectorCraft", icon: "/img/apps/vectorcraft.png", desc: "矢量插画", href: "https://github.com/storytold/vectorcraft", site: "https://getartcraft.com/apps/vectorcraft" },
  { name: "FilmCraft", icon: "/img/apps/filmcraft.png", desc: "视频编辑、调色与声音", href: "https://github.com/storytold/filmcraft", site: "https://getartcraft.com/apps/filmcraft" },
  { name: "LightCraft", icon: "/img/apps/lightcraft.png", desc: "照片图库与 RAW 显影", href: "https://github.com/storytold/lightcraft", site: "https://getartcraft.com/apps/lightcraft" },
  { name: "PdfCraft", icon: "/img/apps/pdfcraft.png", desc: "PDF 阅读、整理与保护", href: "https://github.com/storytold/pdfcraft", site: "https://getartcraft.com/apps/pdfcraft" },
  { name: "EffectCraft", icon: "/img/apps/effectcraft.png", desc: "动态图形与视觉特效", href: "https://github.com/storytold/effectcraft", site: "https://getartcraft.com/apps/effectcraft" },
  { name: "DesignCraft", icon: "/img/apps/designcraft.png", desc: "页面排版与出版", href: "https://github.com/storytold/designcraft", site: "https://getartcraft.com/apps/designcraft" },
  { name: "WordCraft", icon: "/img/apps/wordcraft.png", desc: "文字处理与文档", href: "https://github.com/storytold/wordcraft", site: "https://getartcraft.com/apps/wordcraft" },
  { name: "SoundCraft", icon: "/img/apps/soundcraft.png", desc: "音频录制与编辑", href: "https://github.com/storytold/soundcraft", site: "https://getartcraft.com/apps/soundcraft" },
  { name: "DeckCraft", icon: "/img/apps/deckcraft.png", desc: "演示文稿与幻灯片", href: "https://github.com/storytold/deckcraft", site: "https://getartcraft.com/apps/deckcraft" },
  { name: "CADCraft", icon: "/img/apps/cadcraft.png", desc: "计算机辅助设计", href: "https://github.com/storytold/cadcraft", site: "https://getartcraft.com/apps/cadcraft" },
  { name: "GridCraft", icon: "/img/apps/gridcraft.png", desc: "电子表格与数据", href: "https://github.com/storytold/gridcraft", site: "https://getartcraft.com/apps/gridcraft" },
  { name: "TextureCraft", icon: "/img/apps/texturecraft.png", desc: "3D 纹理绘制", href: "https://github.com/storytold/texturecraft", site: "https://getartcraft.com/apps/texturecraft" },
  { name: "AniCraft", icon: "/img/apps/anicraft.png", desc: "2D 矢量动画", href: "https://github.com/storytold/anicraft", site: "https://getartcraft.com/apps/anicraft" },
  { name: "MaterialCraft", icon: "/img/apps/materialcraft.png", desc: "程序化材质", href: "https://github.com/storytold/materialcraft", site: "https://getartcraft.com/apps/materialcraft" },
  { name: "StencilCraft", icon: "/img/apps/stencilcraft.png", desc: "模板设计与切割准备", href: "https://github.com/storytold/stencilcraft" },
  { name: "Craft Anything", icon: "/img/apps/craft-anything.png", desc: "看懂任何软件，再亲手做一个", href: "https://github.com/storytold/craft-anything", site: "https://getartcraft.com/apps/craft-anything" },
  { name: "SolidCraft", icon: "/img/apps/solidcraft.png", desc: "参数化 3D CAD · Tangency Labs 社区应用", href: "https://github.com/tangency-labs/solidcraft" },
];

export const alsoApp = {
  name: "ArtCraft",
  icon: "/img/brand/artcraft-mark.png",
  desc: "给想要真正掌控的创作者的 AI 图像与视频工作室",
  href: site.artcraft,
};

export const footer = {
  statement: "没有账号，没有遥测。你的文件就是磁盘上普通的 .figcraft 归档——除非你分享它，没有任何数据离开你的电脑。",
  mail: { label: "discord.gg/artcraft", href: site.discord },
  invite: "来 Discord 和我们一起做点东西",
  legal:
    "MIT 或 Apache-2.0 双重许可 · 版权所有 (c) 2026 ArtCraft 团队与 FigCraft 贡献者。Figma 是 Figma, Inc. 的商标；FigCraft 是独立开源项目，与其无隶属、赞助或背书关系。",
};
