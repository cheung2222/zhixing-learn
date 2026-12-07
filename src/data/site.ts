import type { NavItem, NavLink } from "@/types";

export const site = {
  name: "知行学",
  nameEn: "ZhiXing Learn",
  domain: "zhixing-learn.example.com",
  tagline: "教育 AI Agent 学习平台",
  description:
    "知行学是面向学生、教师与家长的教育 AI Agent 学习平台：目标规划、学习闭环、双语辅导与教学助手一体，核心功能永久免费。",
  titleTemplate: "%s · 知行学",
  version: "v1.0.2",
} as const;

export const navItems: NavItem[] = [
  { label: "学习台", href: "/feature/workspace" },
  {
    label: "探索",
    children: [
      { label: "全部课程", href: "/courses" },
      { label: "教材", href: "/textbooks" },
      { label: "视频", href: "/videos" },
      { label: "互动演示", href: "/interactives" },
      { label: "文章", href: "/article" },
    ],
  },
  {
    label: "产品",
    children: [
      { label: "学习台", href: "/feature/workspace" },
      { label: "语伴导师", href: "/feature/language-tutor" },
      { label: "教学台", href: "/feature/school-mode" },
      { label: "下载桌面端", href: "/download" },
    ],
  },
  { label: "文档", href: "/docs" },
  { label: "下载", href: "/download" },
  { label: "订阅", href: "/pricing" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "资源",
    links: [
      { label: "教材", href: "/textbooks" },
      { label: "视频", href: "/videos" },
      { label: "互动演示", href: "/interactives" },
      { label: "文章", href: "/article" },
      { label: "全部课程", href: "/courses" },
    ],
  },
  {
    title: "产品",
    links: [
      { label: "学习台", href: "/feature/workspace" },
      { label: "语伴导师", href: "/feature/language-tutor" },
      { label: "教学台", href: "/feature/school-mode" },
      { label: "桌面端下载", href: "/download" },
      { label: "订阅方案", href: "/pricing" },
    ],
  },
  {
    title: "公司",
    links: [
      { label: "关于我们", href: "/about" },
      { label: "文档中心", href: "/docs" },
      { label: "服务状态", href: "/docs" },
    ],
  },
  {
    title: "法务",
    links: [
      { label: "隐私政策", href: "/privacy" },
      { label: "服务条款", href: "/terms" },
    ],
  },
];

export const beian = {
  icp: "ICP 备案号：上线前填写",
  police: "公安备案号：上线前填写",
  icpHref: "https://beian.miit.gov.cn/",
  policeHref: "https://www.beian.gov.cn/",
};

export const homeCopy = {
  hero: {
    titleLine1: "说出你的目标，",
    titleLine2: "陪你一路学到会",
    underline: "学到会",
    sub: "知行学把规划、学习、练习、检测、复习串成一个闭环。学生有贴身 AI 导师，老师有教学助手，家长看得到每一步进步。",
    primaryCta: "开始学习",
    primaryHref: "/courses",
    secondaryCta: "看看怎么用",
    secondaryHref: "#demo",
    bubbles: [
      { icon: "💬", text: "听不懂？换母语讲一遍" },
      { icon: "📈", text: "数学 本周计划完成 64%" },
      { icon: "✅", text: "拍照阅卷 18/20" },
    ],
  },
  demo: {
    title: "一分钟，认识知行学",
    sub: "从一句话定目标，到自动生成计划、讲解、练习与复盘——整个流程只要一分钟就能看完。",
  },
  philosophy: {
    title: "原生教育 Agent，贯穿学习全过程",
    sub: "规划、学习、检测、强化连成闭环，让每一次练习都接得上上一步。",
    items: [
      {
        icon: "🔄",
        title: "学习要成闭环",
        desc: "定目标、拆计划、学内容、做检测、按遗忘曲线复习，五步首尾相连，不轻易掉队。",
      },
      {
        icon: "🤖",
        title: "原生教育 Agent",
        desc: "不是通用聊天窗口，而是懂课纲、懂进度、懂错题的学伴，知道下一步该做什么。",
      },
      {
        icon: "🎯",
        title: "差异即教学依据",
        desc: "每个人的错法不同。讲解、练习与复习都跟着你的差异走，而不是同一套题刷到底。",
      },
    ],
  },
  tools: {
    title: "学生和老师，各有趁手的工具",
    sub: "四个产品面，覆盖自学、口语、教学与本机工作。",
    items: [
      {
        name: "学习台",
        value: "说出目标，Agent 拆成每周做得到的里程碑",
        points: ["一句话生成学期计划", "每个知识点走完一整圈", "到点自动安排复习"],
        linkLabel: "了解学习台",
        href: "/feature/workspace",
      },
      {
        name: "语伴导师",
        value: "用你在学的语言对话，卡住了换母语讲清",
        points: ["8 种语言、三位导师", "随时切母语精讲", "练完给出可直接用的改法"],
        linkLabel: "了解语伴导师",
        href: "/feature/language-tutor",
      },
      {
        name: "教学台",
        value: "教案试卷一句话生成，按班布置、拍照批改",
        points: ["课件试卷一句话生成", "A3 试卷一键排版", "拍照阅卷看学情"],
        linkLabel: "了解教学台",
        href: "/feature/school-mode",
      },
      {
        name: "桌面端",
        value: "装进电脑，接 MCP、装 Skills，文件不出本机",
        points: ["生成讲解视频", "生成教学互动", "本机工作文件不外传"],
        linkLabel: "下载桌面端",
        href: "/download",
        download: true,
      },
    ],
  },
  subjects: {
    title: "多学科融合学习",
    sub: "16 个学科方向，同一套学习闭环与 AI 能力。点开任一学科，从第一节课开始。",
    linkLabel: "探索全部课程",
    href: "/courses",
  },
  compare: {
    title: "不止是回答问题，而是完整的学习平台",
    sub: "通用 AI 答完一个问题就结束；知行学把课程、计划、练习、批改与复习连成一条线。",
    note: "下表对比的是产品形态层面的一般性差异，具体能力以各产品实际功能为准。",
    columns: ["知行学", "通用 AI 聊天", "录播网课", "搜题类 App"],
    rows: [
      {
        dim: "课程与教材",
        cells: ["内置课纲与分节教材", "无系统课纲，需自行搜集", "有录播，教材分散", "题目库为主，教材少"],
      },
      {
        dim: "双语导师",
        cells: ["对话中一键切母语精讲", "可翻译，但无教学节奏", "双语课程需另购", "基本不支持"],
      },
      {
        dim: "目标规划",
        cells: ["一句话拆成每周里程碑", "可给建议，不跟进进度", "按课程表推进", "无规划"],
      },
      {
        dim: "记住学习情况",
        cells: ["按知识点记录掌握度", "会话外记忆有限", "有学习记录，颗粒度粗", "记录刷题量"],
      },
      {
        dim: "到点复习",
        cells: ["按遗忘曲线自动安排", "需自己记得复习", "有复习课，需主动跟", "错题本提醒"],
      },
      {
        dim: "拍照阅卷",
        cells: ["拍照批改 + 学情分析", "可拍照识别，无班级学情", "一般不支持", "以搜答案为主"],
      },
      {
        dim: "班级与学情",
        cells: ["教师端班级看板", "无班级概念", "机构内系统，门槛高", "个人使用为主"],
      },
      {
        dim: "桌面版",
        cells: ["Windows / macOS，可接 MCP", "多为网页或移动端", "部分有客户端", "多为移动端"],
      },
    ],
  },
  end: {
    title: "从今天开始，换一种学法",
    sub: "问一道题、定一个目标、练一段口语——先用起来，再决定要不要升级。",
    cta: "立刻体验",
    href: "/courses",
  },
};

export const featureNav: { slug: string; name: string }[] = [
  { slug: "workspace", name: "学习台" },
  { slug: "language-tutor", name: "语伴导师" },
  { slug: "school-mode", name: "教学台" },
];
