import type { Plan } from "@/types";

export const plans: Plan[] = [
  {
    id: "free",
    name: "免费版",
    tagline: "先学起来，核心功能不设门槛",
    monthly: 0,
    yearlyPerMonth: 0,
    quota: "每月 100 点 AI 额度",
    features: [
      "全部课程与教材资源",
      "教学互动演示",
      "AI 导师与课程内快速问答",
      "学习台：计划 / 任务 / 测评",
      "1 个班级（教师）",
    ],
    cta: "免费开始",
    href: "/courses",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "解锁双语导师与更高 AI 额度",
    monthly: 39,
    yearlyPerMonth: 31,
    featured: true,
    quota: "每月 3000 点 AI 额度",
    features: [
      "免费版全部能力",
      "语伴导师：8 种语言全解锁",
      "更高的 AI 对话与批改额度",
      "讲解视频与互动生成",
      "优先队列：高峰时段更快响应",
      "学习报告导出",
    ],
    cta: "升级 Pro",
    href: "/pricing",
  },
  {
    id: "team",
    name: "团队版",
    tagline: "为学校、教研组与培训机构准备",
    monthly: 99,
    yearlyPerMonth: 79,
    quota: "每席位 8000 点 AI 额度",
    features: [
      "Pro 全部能力",
      "多班级与教研组看板",
      "校本课件库共享",
      "专属席位与用量报表",
      "对接部署与培训支持",
    ],
    cta: "联系我们",
    href: "/about",
  },
];

export const pricingNotes = [
  "所有付费订阅均支持按月 / 按年，年付立省 20%。",
  "AI 额度按实际用量计，可单独充值，不与订阅绑定。",
  "订阅可随时取消，当期权益保留至计费周期结束。",
  "教育机构与公益组织可申请专项减免，详见文档或联系我们。",
];
