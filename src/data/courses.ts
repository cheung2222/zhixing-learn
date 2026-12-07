import type { Category, Chapter, Course } from "@/types";

/**
 * 课程数据源（示例数据）。
 * 生产环境应换成 CMS / 数据库，模板与路由不变——这是 19k+ 内容页的硬要求：
 * 页面必须由数据驱动生成，而不是手写。
 */

type RawCat = { zh: string; courses: string[] };

const catalog: Record<string, RawCat[]> = {
  programming: [
    {
      zh: "计算机语言",
      courses: [
        "Python 入门：从第一行代码到小工具",
        "C++ 核心语法与内存模型",
        "JavaScript 现代语法全解",
        "Go 并发编程入门",
      ],
    },
    {
      zh: "数据结构与算法",
      courses: ["复杂度分析与常用数据结构", "刷题思维：从暴力到最优"],
    },
    {
      zh: "前端",
      courses: ["HTML/CSS 布局实战", "React 组件化开发", "TypeScript 类型体操入门"],
    },
    {
      zh: "后端",
      courses: ["Node.js 服务端实战", "数据库设计与 SQL 进阶", "API 设计与鉴权"],
    },
    {
      zh: "人工智能",
      courses: ["机器学习基础概念", "神经网络入门", "用 Python 做数据清洗"],
    },
    {
      zh: "计算机科学",
      courses: ["计算机是怎么算的", "操作系统核心概念"],
    },
  ],
  math: [
    {
      zh: "代数",
      courses: ["方程与不等式精讲", "函数概念一次讲透", "数列与数学归纳法"],
    },
    {
      zh: "几何",
      courses: ["平面几何证明思路", "解析几何入门"],
    },
    {
      zh: "微积分",
      courses: ["极限与连续", "导数的直觉与应用", "积分入门与面积"],
    },
  ],
  economics: [
    {
      zh: "微观",
      courses: ["供给与需求：看懂价格", "弹性、效用与市场结构"],
    },
    {
      zh: "宏观",
      courses: ["GDP、通胀与失业", "货币政策与财政政策"],
    },
  ],
  design: [
    {
      zh: "视觉设计",
      courses: ["配色与排版基础", "版式设计的呼吸感"],
    },
    {
      zh: "交互设计",
      courses: ["用户研究入门", "从流程图到原型"],
    },
  ],
  english: [
    {
      zh: "听说",
      courses: ["发音与连读训练", "日常口语 100 句型"],
    },
    {
      zh: "读写",
      courses: ["学术阅读策略", "英语写作结构化表达"],
    },
    {
      zh: "语法",
      courses: ["时态体系一次理清", "从句与非谓语"],
    },
  ],
  chemistry: [
    {
      zh: "基础",
      courses: ["原子结构与元素周期表", "化学键与分子"],
    },
    {
      zh: "反应",
      courses: ["酸碱与氧化还原", "化学平衡移动"],
    },
  ],
  physics: [
    {
      zh: "力学",
      courses: ["运动学图像分析", "牛顿三定律的用法", "能量与动量"],
    },
    {
      zh: "电磁",
      courses: ["电场与电路", "磁场与电磁感应"],
    },
    {
      zh: "光学与近代",
      courses: ["几何光学成像", "波与光的干涉"],
    },
  ],
  biology: [
    {
      zh: "分子与细胞",
      courses: ["细胞结构与功能", "遗传的分子基础"],
    },
    {
      zh: "生态与进化",
      courses: ["种群与生态系统", "进化论入门"],
    },
  ],
  business: [
    {
      zh: "财务",
      courses: ["三张财务报表读法", "成本与定价决策"],
    },
    {
      zh: "市场",
      courses: ["市场定位与用户洞察", "增长模型入门"],
    },
  ],
  health: [
    {
      zh: "人体基础",
      courses: ["人体系统概览", "营养与代谢"],
    },
    {
      zh: "健康素养",
      courses: ["读懂体检报告", "睡眠、运动与压力管理"],
    },
  ],
  geography: [
    {
      zh: "自然地理",
      courses: ["气候类型判读", "地貌与水循环"],
    },
    {
      zh: "人文地理",
      courses: ["城市与人口", "产业区位分析"],
    },
  ],
  law: [
    {
      zh: "法学基础",
      courses: ["法律关系与法律解释", "民法总则要点"],
    },
    {
      zh: "部门法",
      courses: ["合同法入门", "刑法总论框架"],
    },
  ],
  chinese: [
    {
      zh: "阅读",
      courses: ["现代文阅读方法", "古诗文精读"],
    },
    {
      zh: "写作",
      courses: ["记叙文的结构与细节", "议论文论证升级"],
    },
  ],
  architecture: [
    {
      zh: "历史与理论",
      courses: ["建筑史纲要", "空间与秩序"],
    },
    {
      zh: "技术",
      courses: ["结构概念入门", "建筑材料与构造"],
    },
  ],
  psychology: [
    {
      zh: "基础",
      courses: ["心理学入门地图", "认知与记忆"],
    },
    {
      zh: "发展与社会",
      courses: ["发展心理学要点", "社会影响与说服"],
    },
  ],
  general: [
    {
      zh: "学习方法",
      courses: ["如何制定可完成的计划", "笔记与知识管理"],
    },
    {
      zh: "表达与思维",
      courses: ["结构化表达", "批判性思维入门"],
    },
  ],
};

const chapterTitles = [
  "入门导览：这一章讲什么",
  "核心概念一次讲清",
  "动手案例：从零做出第一个",
  "常见误区与排查",
  "综合练习与自测",
];

function makeChapters(courseSlug: string, courseTitle: string): Chapter[] {
  return chapterTitles.map((title, i) => ({
    slug: `chapter-${i + 1}-${courseSlug.slice(0, 12)}`,
    title: i === 0 ? `${courseTitle} · ${title}` : title,
    summary:
      i === 0
        ? `建立整体地图，明确「${courseTitle}」的学习目标与路径。`
        : `围绕${courseTitle}的关键能力展开，配互动演示与分节测验。`,
    sections: [
      "本节目标",
      "概念讲解",
      "示例拆解",
      "练一练",
      "小结与下节预告",
    ],
  }));
}

function slugify(title: string, index: number): string {
  // 稳定、可读的 slug；真实项目里由 CMS 生成
  const base = title
    .replace(/[：:，,。「」·]/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .toLowerCase();
  // 使用简单映射保证 ASCII slug（避免非 ASCII 路径问题）
  const map: Record<string, string> = {};
  const words = [
    "python-basics",
    "cpp-core",
    "js-modern",
    "go-concurrency",
    "algo-complexity",
    "algo-thinking",
    "html-css-layout",
    "react-components",
    "ts-types",
    "node-server",
    "sql-design",
    "api-auth",
    "ml-concepts",
    "nn-intro",
    "data-cleaning",
    "how-computers-compute",
    "os-concepts",
    "algebra-equations",
    "functions",
    "sequences",
    "plane-geometry",
    "analytic-geometry",
    "limits",
    "derivatives",
    "integrals",
    "supply-demand",
    "elasticity",
    "gdp-inflation",
    "monetary-fiscal",
    "color-typography",
    "layout-breath",
    "user-research",
    "flow-prototype",
    "pronunciation-linking",
    "spoken-patterns",
    "academic-reading",
    "english-writing",
    "tenses",
    "clauses",
    "atoms-periodic",
    "chemical-bonds",
    "acid-redox",
    "equilibrium",
    "kinematics",
    "newton-laws",
    "energy-momentum",
    "circuits",
    "electromagnetism",
    "geometric-optics",
    "waves-interference",
    "cell-structure",
    "molecular-genetics",
    "ecosystems",
    "evolution",
    "financial-statements",
    "cost-pricing",
    "positioning-insights",
    "growth-models",
    "human-systems",
    "nutrition-metabolism",
    "checkup-reports",
    "sleep-exercise",
    "climate-types",
    "landforms-water",
    "cities-population",
    "industry-location",
    "legal-relations",
    "civil-law",
    "contract-law",
    "criminal-framework",
    "modern-reading",
    "classical-texts",
    "narrative-writing",
    "argument-writing",
    "architecture-history",
    "space-order",
    "structure-intro",
    "materials-tectonics",
    "psych-intro",
    "cognition-memory",
    "development",
    "social-influence",
    "plans",
    "notes-pkm",
    "structured-expression",
    "critical-thinking",
  ];
  return words[index % words.length] || base || `course-${index}`;
}

// flatten to assign stable slugs
let courseIndex = 0;
const categoryIndexMap = new Map<string, string>();

function catSlug(subject: string, zh: string): string {
  const key = `${subject}:${zh}`;
  if (!categoryIndexMap.has(key)) {
    const n = categoryIndexMap.size + 1;
    categoryIndexMap.set(key, `cat-${n}`);
  }
  return categoryIndexMap.get(key)!;
}

export const categories: Category[] = [];
export const courses: Course[] = [];

for (const [subject, cats] of Object.entries(catalog)) {
  for (const cat of cats) {
    const cslug = catSlug(subject, cat.zh);
    categories.push({ slug: cslug, subject, zh: cat.zh });
    for (const title of cat.courses) {
      const slug = slugify(title, courseIndex);
      courseIndex += 1;
      courses.push({
        slug,
        subject,
        category: cslug,
        title,
        summary: `「${title}」用可操作的示例把概念讲透，配套互动演示、分节测验与错因回顾。`,
        hasInteractive: courseIndex % 3 !== 0,
        chapters: makeChapters(slug, title),
      });
    }
  }
}

export function getCoursesBySubject(subject: string): Course[] {
  return courses.filter((c) => c.subject === subject);
}

export function getCategoriesBySubject(subject: string): Category[] {
  return categories.filter((c) => c.subject === subject);
}

export function getCourse(subject: string, slug: string): Course | undefined {
  return courses.find((c) => c.subject === subject && c.slug === slug);
}

export function getChapter(course: Course, path: string[]): Chapter | undefined {
  const joined = path.join("/");
  return course.chapters.find((ch) => ch.slug === joined);
}

export function courseCount(subject: string): number {
  return getCoursesBySubject(subject).length;
}
