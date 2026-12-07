import type { Resource, ResourceKind } from "@/types";

/**
 * 资源库示例数据。ID 形态模拟生产环境的不可读 ID
 * （SEO 靠 sitemap 与结构化数据，而不是关键词 URL）。
 */

const bodySample = [
  "这一节先把概念放进真实问题里：你需要知道它解决什么，再记定义就不再抽象。",
  "接下来用一个可动手的例子走一遍流程。每一步都给出判断依据，而不是直接丢答案。",
  "练习题按难度递进。做错时，系统会归因到具体知识点，并把复习安排进你的日程。",
  "最后是延伸阅读与互动演示入口。想深挖的读者可以继续，赶时间的同学到这里已经可以收工。",
];

function res(
  id: string,
  kind: ResourceKind,
  title: string,
  summary: string,
  tags: string[],
  extra?: Partial<Resource>
): Resource {
  return {
    id,
    kind,
    title,
    summary,
    tags,
    body: bodySample,
    ...extra,
  };
}

export const resources: Resource[] = [
  // 教材
  res("tb0a1qylkrhv82ufio9ir001", "textbook", "高中数学·函数与图像（上）", "从变量对应讲到图像变换，配 24 个互动坐标演示。", ["数学", "教材"], { subject: "math" }),
  res("tb0a1qylkrhv82ufio9ir002", "textbook", "Python 零基础讲义", "面向完全新手的讲义，每章都有可复制的代码块。", ["编程", "教材"], { subject: "programming" }),
  res("tb0a1qylkrhv82ufio9ir003", "textbook", "经济学原理图解", "用图表讲供给、需求与市场结构。", ["经济学", "教材"], { subject: "economics" }),
  res("tb0a1qylkrhv82ufio9ir004", "textbook", "英语时态手册", "十六个时态的时间轴对照表与练习。", ["英语", "教材"], { subject: "english" }),
  res("tb0a1qylkrhv82ufio9ir005", "textbook", "生物·细胞结构精要", "细胞器功能对照与高频考点梳理。", ["生物", "教材"], { subject: "biology" }),
  res("tb0a1qylkrhv82ufio9ir006", "textbook", "民法总则要点手册", "用案例讲清主体、行为与权利。", ["法律", "教材"], { subject: "law" }),
  // 视频
  res("vd0hmjwxqgtdztitrnxn4601", "video", "5 分钟看懂导数的几何意义", "切线斜率如何变成导数，动画一次讲透。", ["数学", "视频"], { subject: "math", duration: "5:12" }),
  res("vd0hmjwxqgtdztitrnxn4602", "video", "CSS 布局：Flex 与 Grid 怎么选", "两种布局模型的判断树与对照演示。", ["编程", "视频"], { subject: "programming", duration: "8:40" }),
  res("vd0hmjwxqgtdztitrnxn4603", "video", "牛顿第二定律的三种问法", "受力分析的固定套路。", ["物理", "视频"], { subject: "physics", duration: "6:25" }),
  res("vd0hmjwxqgtdztitrnxn4604", "video", "如何读懂一张财务报表", "三张表的勾稽关系。", ["商业", "视频"], { subject: "business", duration: "10:03" }),
  res("vd0hmjwxqgtdztitrnxn4605", "video", "古诗文断句三步法", "虚词、句式与对称结构。", ["语文", "视频"], { subject: "chinese", duration: "7:18" }),
  res("vd0hmjwxqgtdztitrnxn4606", "video", "记忆是如何被提取的", "编码、巩固与提取线索。", ["心理", "视频"], { subject: "psychology", duration: "9:02" }),
  // 互动演示
  res("in04kzegusvyppj626cpfz001", "interactive", "抛物线参数调节器", "拖动焦点与准线，看曲线实时变化。", ["数学", "互动"], { subject: "math" }),
  res("in04kzegusvyppj626cpfz002", "interactive", "电路搭积木", "串联并联自由组合，观察电流电压。", ["物理", "互动"], { subject: "physics" }),
  res("in04kzegusvyppj626cpfz003", "interactive", "选择排序可视化", "逐步执行算法，看数组如何被排好。", ["编程", "互动"], { subject: "programming" }),
  res("in04kzegusvyppj626cpfz004", "interactive", "化学平衡滑杆", "改变浓度与温度，平衡如何移动。", ["化学", "互动"], { subject: "chemistry" }),
  res("in04kzegusvyppj626cpfz005", "interactive", "供需曲线实验台", "拖动曲线，看均衡价格的形成。", ["经济", "互动"], { subject: "economics" }),
  res("in04kzegusvyppj626cpfz006", "interactive", "细胞结构拆装", "把细胞器拖到正确位置。", ["生物", "互动"], { subject: "biology" }),
  // 文章
  res("ar0exam-mind-blank-recovery-guide", "article", "考场上大脑空白怎么办", "三步恢复法：呼吸、定位与先拿稳基础分。", ["通用技能", "文章"], { subject: "general" }),
  res("ar0study-plan-stick-guide", "article", "计划总是完不成？把任务砍小一半", "从雄心勃勃到可持续的计划设计。", ["学习方法", "文章"], { subject: "general" }),
  res("ar0why-straight-line-shortest", "article", "为什么两点之间线段最短", "从直观到公理体系的思考路径。", ["数学", "文章"], { subject: "math" }),
  res("ar0biology-control-group-design", "article", "对照实验到底怎么设计", "变量控制的四个常见坑。", ["生物", "文章"], { subject: "biology" }),
  res("ar0english-input-vs-output", "article", "输入够多，为什么还是开不了口", "把被动词汇转成可用句型。", ["英语", "文章"], { subject: "english" }),
  res("ar0contract-pitfalls-guide", "article", "签合同前要看清的五个条款", "违约、管辖、付款与验收。", ["法律", "文章"], { subject: "law" }),
];

export const resourceKindLabels: Record<ResourceKind, { zh: string; path: string }> = {
  textbook: { zh: "教材", path: "/textbooks" },
  video: { zh: "视频", path: "/videos" },
  interactive: { zh: "互动演示", path: "/interactives" },
  article: { zh: "文章", path: "/article" },
};

export function getResourcesByKind(kind: ResourceKind): Resource[] {
  return resources.filter((r) => r.kind === kind);
}

export function getResource(kind: ResourceKind, id: string): Resource | undefined {
  return resources.find((r) => r.kind === kind && r.id === id);
}

export function getResourceBySlugId(id: string): Resource | undefined {
  return resources.find((r) => r.id === id || r.id.endsWith(id));
}
