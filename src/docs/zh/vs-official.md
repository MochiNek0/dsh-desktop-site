---
title: 和官方桌面端的区别
headTitle: dsh desktop 与 DeepSeek Harness 官方桌面端的区别、完整功能对比与选型指南
description: 详细对比 dsh desktop 与 DeepSeek Harness 官方桌面端：从 Windows、macOS、Linux 平台支持，到安装包体积、手机远程访问、Quick Ask 与全局快捷键、工作区集成、从官方桌面端导入设置、插件、启动失败的 AI 修复和许可证，了解社区开源客户端与官方应用如何工作、能否同时安装，并选择更适合自己的工具。
order: 6
---

DeepSeek 推出了 DeepSeek Harness 官方桌面端（目前仍是预览版）。dsh desktop 是社区做的第三方客户端，与 DeepSeek 官方没有隶属关系，两者可以同时装在一台电脑上。

## 对比

官方桌面端一列摘自 [DeepSeek Harness 官网](https://www.deepseek.com/harness/)，安装包体积取自官网下载地址上 2026 年 12 月 12 日的文件。官网之后有更新的话以官网为准。

| | dsh desktop | 官方桌面端 |
| --- | --- | --- |
| 开发方 | 社区（第三方开源） | DeepSeek 官方 |
| 状态 | 正式版 | 预览版 |
| Windows | 支持（x64） | 支持（64 位） |
| macOS | 支持（通用二进制，Apple Silicon 与 Intel） | 支持（Apple 芯片，macOS 13 或更高） |
| Linux | 支持（.deb / .AppImage） | 有 x64 AppImage 构建（在更新渠道内提供），官网下载页暂未提供 |
| 安装包体积 | Windows 约 2.7 MB，macOS 约 6.7 MB，Debian 约 4.4 MB | Windows 约 297 MB，macOS 约 273 MB |
| 手机远程连接 | 支持：局域网、Tailscale、Cloudflare 三条通道，带连接门户与设备管理 | 支持（0.3 起内置 Web 远程连接：二维码、登录链接、设备配对） |
| 从官方桌面端导入设置 | 支持（v0.1.31 起，启动时列出可导入项，只加不改，导入前备份） | — |
| 快捷提问框与全局快捷键 | 支持（独立提问浮窗、主窗口显隐、剪贴板快速粘贴） | 官网未列出（仅应用内菜单快捷键） |
| 文件管理器与协议直达 | 支持（右键打开文件夹、dsh-desktop:// 协议；Linux 另有命令行） | 官网未列出 |
| 任务执行防休眠 | 支持（有任务运行时阻止系统睡眠，跑完自动恢复） | 官网未列出 |
| 托盘会话直达与状态 | 托盘列出等待/运行中会话，图标状态角标指示 | 官网未列出 |
| 插件管理 | 支持，内置插件面板（预设含 DSH Market）、本地文件夹 link 与 .tgz 安装 | 支持 |
| AI 修复（Beta） | 支持（启动失败时由你配置的模型诊断，报告先脱敏，改动先备份、可撤销） | 官网未列出 |
| 许可证 | MIT（v0.1.34 起） | MIT |

## dsh desktop 是怎么做的

dsh desktop 不改 dsh 的源码。它在后台启动本地的 `dsh web`，再把这个页面嵌进一个原生窗口，所以界面和功能就是你所装版本的 dsh web 本身。dsh 的会话、凭证与配置都在 `$DSH_HOME`（默认 `~/.dsh`），和命令行里的 dsh 共用。

两边的配置目录相同，但用的 profile 不同：官方桌面端是 `profiles/desktop`，本应用是 `profiles/web`。会话和凭证通用，自定义模型、主题、语言和插件设置各存各的，所以从官方桌面端换过来时设置不会自动出现 —— v0.1.31 起，应用在启动时会列出可导入的项问你要不要导入（只加不改，导入前先备份，读不了会自动恢复）。

这也决定了哪些能力是「自带」的。dsh web 本来就有的，dsh desktop 全都有，官方桌面端因为跑的也是 dsh web，所以同样有：

- 插件体系，包括对话式创建插件的「创造模式」
- 定时任务与自动化
- 完成各类任务（整理文档、分析表格、写代码、本地文件读写、后台运行）
- 终端、Agent 循环、子智能体，以及执行轨迹等开发者工具
- 实验性功能：智能体团队、自动授权审查、语音输入

而下面这些是 dsh desktop 在原生窗口之外额外加的，直接在浏览器里开 dsh web 没有这些，也是它和官方桌面端的主要差异：

- 托盘会话直达与状态角标
- 快速提问框与全局快捷键
- 文件管理器右键直达与 `dsh-desktop://` 协议
- 任务运行防休眠
- 带 dsh 环境的终端
- 从官方桌面端导入设置
- AI 修复（Beta）：启动失败时用你配置的模型诊断，只在你点击时运行、报告先脱敏、改动先备份

手机连接要单独说一句：dsh 0.3 起 dsh web 自己也有 Web 远程连接（二维码、登录链接、设备配对），所以「手机连电脑」本身不再是桌面端的独有功能。本应用在此之外提供局域网 / Tailscale / Cloudflare 三条通道、连接门户，以及配对码与设备管理。

它用系统自带的 WebView（Windows 的 WebView2、macOS 的 WebKit、Linux 的 WebKitGTK），不打包浏览器内核，这是安装包只有几 MB 的原因。Linux 的 AppImage 自带 WebKit，所以大一些。

## 怎么选

- 想用 DeepSeek 原厂出品的客户端：选 [官方桌面端](https://www.deepseek.com/harness/)。
- 想在手机上选通道连回来（局域网 / Tailscale / Cloudflare）、需要全局快捷键与快速提问、文件管理器右键直达、防休眠，或在意安装包体积：选 dsh desktop。

两者都可以和终端里的 `dsh` 一起用。使用指引见 [快捷操作与工作区](../shortcuts/) 与 [手机连接](../phone-connection/)。
