import type { NextConfig } from "next";

/**
 * 双模式构建：
 * - 默认：标准 SSG + next start（Node 应用托管）
 * - EXPORT=1：静态导出（GitHub Pages），产物在 out/
 *   basePath 固定为 /zhixing-learn（GitHub Pages 项目页子路径）
 */
const isPagesExport = process.env.EXPORT === "1";

const nextConfig: NextConfig = {
  /* 内容型官网：使用标准 SSG 预渲染，关闭 cacheComponents 实验特性 */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isPagesExport
    ? {
        output: "export" as const,
        basePath: "/zhixing-learn",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
