import type { Release } from "@/types";

export const releases: Release[] = [
  {
    id: "win-x64",
    platform: "windows",
    platformLabel: "Windows",
    arch: "x86_64",
    archLabel: "x64",
    version: "v1.0.2",
    size: "118 MB",
    sha256: "9f2c1a8e7d6b5a4c3b2a1908f7e6d5c4b3a29180f7e6d5c4b3a29180f7e6d5c4",
    date: "2026-12-01",
  },
  {
    id: "win-arm",
    platform: "windows",
    platformLabel: "Windows",
    arch: "aarch64",
    archLabel: "ARM64",
    version: "v1.0.2",
    size: "112 MB",
    sha256: "8e7d6c5b4a392817f6e5d4c3b2a1908f7e6d5c4b3a291807f6e5d4c3b2a1908f",
    date: "2026-12-01",
  },
  {
    id: "mac-arm",
    platform: "macos",
    platformLabel: "macOS 13.5+",
    arch: "aarch64",
    archLabel: "Apple 芯片",
    version: "v1.0.2",
    size: "126 MB",
    sha256: "7d6c5b4a3928170f6e5d4c3b2a19087f6e5d4c3b2a1908f7e6d5c4b3a2918076",
    date: "2026-12-01",
  },
  {
    id: "mac-x64",
    platform: "macos",
    platformLabel: "macOS 13.5+",
    arch: "x86_64",
    archLabel: "Intel",
    version: "v1.0.1",
    size: "131 MB",
    sha256: "6c5b4a39281706f5e4d3c2b1a098877f6e5d4c3b2a1908f7e6d5c4b3a2918076",
    date: "2026-11-18",
  },
];

export const downloadFeatures = [
  {
    icon: "🎬",
    title: "生成讲解视频",
    desc: "把一道题或一个知识点，直接生成可分享的讲解视频。",
  },
  {
    icon: "🧩",
    title: "生成教学互动",
    desc: "把课件变成可操作的小实验与互动练习。",
  },
  {
    icon: "🔌",
    title: "接 MCP 与 Skills",
    desc: "连接你的工具链，把重复工作交给 Agent。",
  },
  {
    icon: "🔒",
    title: "本机文件不外传",
    desc: "直接读写电脑上的工作文件，处理过程留在本机。",
  },
];

export const installSteps: Record<
  "windows" | "macos",
  { title: string; desc: string }[]
> = {
  windows: [
    {
      title: "确认系统类型",
      desc: "设置 → 系统 → 系统信息，查看「系统类型」是 x64 还是 ARM64，下载对应安装包。",
    },
    {
      title: "运行安装程序",
      desc: "双击 .exe 开始安装。若出现 SmartScreen 提示，点击「更多信息」→「仍要运行」（安装包均已签名）。",
    },
    {
      title: "登录并同步",
      desc: "首次启动使用网页账号登录，学习计划与课程进度自动同步。",
    },
  ],
  macos: [
    {
      title: "确认芯片类型",
      desc: "点左上角  →「关于本机」，Apple 芯片选 aarch64，Intel 选 x86_64。",
    },
    {
      title: "拖入应用程序",
      desc: "打开 .dmg 后将知行学拖入「应用程序」文件夹。首次打开若被拦截，右键 App →「打开」。",
    },
    {
      title: "登录并同步",
      desc: "首次启动使用网页账号登录，学习计划与课程进度自动同步。",
    },
  ],
};
