---
title: 常见问题
headTitle: DeepSeek Harness 桌面客户端常见问题
description: 关于 dsh desktop 的来历、与 DeepSeek 官方的关系、需要什么运行环境、快捷键与工作区、系统兼容性，以及遇到问题去哪里反馈的常见问题解答。
order: 5
---

## dsh desktop 是 DeepSeek 官方产品吗？

不是。本项目是基于 DeepSeek Harness 开发的第三方开源桌面客户端，与 DeepSeek 官方没有隶属或合作关系，代码在 GitHub 完全开源。如需体验官方桌面端，可前往 [DeepSeek Harness 官网](https://www.deepseek.com/harness/) 下载，两者的区别见 [和官方桌面端的区别](../vs-official/)。

## 需要先安装 Node.js 和 dsh 吗？

不需要。应用会自动检测环境：如果机器上已有合适的 Node 和 dsh 就直接用；如果没有，应用会自动弹出「运行环境」面板，支持一键安装 Node 24 与 dsh。全程不需要管理员权限。

## 为什么安装包体积这么小（仅 2.7 MB 起）？

基于 Tauri v2 构建，直接调用操作系统自带的原生 WebView 内核（Windows WebView2 / macOS WebKit / Linux WebKitGTK），不打包上百兆的 Chromium 浏览器内核，内存与磁盘占用大幅缩减。

## 如何呼出快速提问框和自定义全局快捷键？

默认按下 `Ctrl+Alt+Space`（macOS 为 `Ctrl+Option+Q`）即可在任何应用前快速呼出极简提问框，直接派发任务、选择工作区或切换模型。在菜单 → **设置…** 中的「快捷键」分组可以自定义录制主窗口显隐、快速提问和剪贴板粘贴等快捷键，至少需要包含两个修饰键。详见 [快捷操作与工作区](../shortcuts/)。

## 为什么在 Linux 下全局快捷键有时不起作用？

全局快捷键依赖系统底层按键捕获。在传统的 X11 桌面环境下可正常工作；但在 Linux Wayland 协议下，出于安全性设计合成器默认禁止后台应用全局监听按键。如需在 Linux 下使用全局快捷键，可切换至 X11 会话。

## 如何通过链接或脚本直接打开某个工作区？

应用注册了自定义协议链接 `dsh-desktop://open?path=<绝对路径>`。在浏览器地址栏、网页超链接或任何自动化脚本中调用该链接，桌面端便会自动启动并载入对应的工作区目录。Linux 上需要 `.deb` 安装 —— AppImage 不注册协议，也没有文件管理器右键入口。

## 任务执行期间电脑会进入睡眠吗？

不会。桌面端内置了运行期间自动防休眠机制（Keep-Awake）：当有任务正在执行时，应用会自动向操作系统申请阻止系统休眠，避免长耗时任务中断；回合结束或等待人工确认时会自动恢复原有电源策略。你也可以在设置卡片中随时关闭此项功能。

## 遇到插件崩溃导致应用打不开怎么办？

用「安全模式」：插件在 dsh web 端口绑定前加载，若遇崩溃停在加载页，加载页会直接提供「不加载插件启动」按钮，一键把用户插件暂摘出层列表启动，直接打开面板卸掉出问题的插件，之后在菜单点「重新加载插件」原样装回。详见 [插件](../plugins/)。

## 会和我终端里的 dsh 冲突吗？

不会。应用采用动态空闲端口分配，可以和终端里手动运行的 dsh web 同时开着，也不会用自己装的 dsh 顶替你已有的环境。唯一的例外在 Windows：如果用的是应用自带的 Node，它会把 `dsh` 和 `pnpm` 两个入口加到用户 PATH，方便在终端里直接用，卸载时移除。

## 会话记录和配置存在哪里？支持哪些环境变量？

会话、凭证与 dsh 配置和 CLI 全局共享，存放在 `$DSH_HOME`（默认 `~/.dsh`），本应用跑的是其中的 `profiles/web`。桌面端自己的偏好（通知、快捷键、窗口位置等）放在系统应用数据目录的 `desktop.json`，不进 `$DSH_HOME`。支持 `DSH_BIN` 指定 dsh 可执行文件的绝对路径（优先级最高且跳过 Node 版本检查），支持 `DSH_HOME` 自定义数据与配置目录。

## 支持自动更新吗？

支持。桌面端启动时静默检查更新，有新版才提示，下载前征求同意。Linux 环境下推荐 AppImage 格式以获得最完整的自动更新支持。

## 支持哪些系统平台？

Windows（`.exe`）、macOS（`.dmg` 通用二进制，支持 Apple Silicon 与 Intel）和 Linux（`.deb` 与 `.AppImage`）。目前 Windows、macOS 与 Debian 系 Linux 均已完成验证。

## 有交流群或反馈渠道吗？

欢迎加入 QQ 交流群：1125671315，与大家探讨使用心得、反馈 Bug 与功能建议；也可随时在 [GitHub 仓库](https://github.com/MochiNek0/dsh-desktop/issues) 提交 Issue。如果发现安全问题，请按 [SECURITY.md](https://github.com/MochiNek0/dsh-desktop/blob/main/SECURITY.md) 通过 GitHub 的私密漏洞报告提交，不要发公开 Issue。
